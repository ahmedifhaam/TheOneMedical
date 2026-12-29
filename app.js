const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const services=[
['✚','OPD & general care','General consultations and outpatient nursing care.','Vital signs and blood sugar monitoring; ECG; wound care and dressing; nebulization and oxygen support; minor procedures; injections and IV fluids; stabilization and home visits. Confirm suitability and availability with the clinic.'],
['♧','Physiotherapy','Movement, mobility and rehabilitation support.','Outpatient and home-based physiotherapy and rehabilitation support. Contact the clinic for an assessment and individualized treatment plan.'],
['◉','Specialist consultations','Channel visiting medical specialists.','Find publicly listed specialists in the doctor directory and check current sessions on Doc990.'],
['◇','Dental care','Dental checkups and oral healthcare.','Dental consultation, preventive care and procedures. Call reception to confirm the appropriate appointment.'],
['✳','Occupational therapy','Support for everyday activities and independence.','Occupational therapy services are listed by the clinic; speak with the team about an assessment.'],
['◍','Speech therapy','Communication and speech support.','Ask the clinic about speech and language therapy appointments.'],
['▤','Laboratory & pharmacy','Diagnostic and medication services.','Contact reception to confirm laboratory tests, pharmacy hours and medicine availability.'],
['⌂','Home visits & rehab ward','Care beyond the consultation room.','Home visit and rehabilitation ward services are publicly listed. Contact the clinic to discuss care needs, eligibility and availability.']
];
const doctors=[
{name:'Dr. K. Vickneswaran',spec:'Urology',role:'Urologist · Genito Urinary Surgeon',link:'https://www.doc.lk/channel/24620?hospital=169&search=1&specialization=22'},
{name:'Dr. Azyan Shafeek',spec:'Family medicine',role:'Family Physician',link:'https://www.doc.lk/channel/25166'},
{name:'Dr. C. Prasanna',spec:'Oral & maxillofacial surgery',role:'Oral and Maxillofacial Surgeon',link:'https://www.doc.lk/'}
];
const seedNews=[
{id:'opd',title:'Comprehensive OPD services',date:'2026-12-10',category:'Clinic updates',body:'The One Rehab & Healthcare provides outpatient services including vital signs and blood sugar monitoring, ECG, wound care, dressing, nebulization, oxygen support and minor procedures. Advertised OPD hours: 8:00 AM–12:00 PM and 4:30 PM–8:00 PM. Sessions advertised with Dr. M. Raguram and Dr. T. Thiripurasundari. Call 011 768 8000 to confirm current availability.',status:'Published'},
{id:'therapy',title:'Introducing Matrix Rhythm Therapy',date:'2026-10-12',category:'Rehabilitation',body:'The clinic announced the introduction of Matrix Rhythm Therapy as an option within its physiotherapy services. Contact the physiotherapy team to discuss whether this is suitable for your care needs.',status:'Published'},
{id:'elders',title:'Celebrating our elders',date:'2026-10-01',category:'Community',body:'The One Rehab & Healthcare marked Elders’ Day by recognizing older people and the importance of supporting their health and wellbeing.',status:'Published'}
];
const fullBodies={
opd: `The One Rehab & Healthcare has announced a comprehensive range of outpatient services at its clinic in Wellawatte, Colombo 06. The outpatient department (OPD) brings general consultations and nursing procedures together in one location, helping patients access everyday medical care and discuss their next steps with the clinic's healthcare team.

Services available through the OPD include vital signs and blood sugar monitoring, ECG, wound care and dressing, nebulization and oxygen support, minor procedures, injections and IV fluids. The clinic also advertises home visits and emergency stabilization services. Please contact reception to confirm which services are available and whether an appointment is required.

Planning your visit

The advertised morning OPD session runs from 8:00 AM to 12:00 PM, with an evening session from 4:30 PM to 8:00 PM. The clinic's announcement names Dr. M. Raguram and Dr. T. Thiripurasundari as session doctors. Current doctor availability should be confirmed directly with reception or the relevant booking provider.

The clinic is located at 22 W.A. Silva Mawatha, Colombo 06. To ask about services or visiting arrangements, call 011 768 8000 or 077 774 4469.

Note: This article is a proposal sample summarized from the clinic's public announcements, not a new official announcement.`,
therapy:`The One Rehab & Healthcare announced the introduction of Matrix Rhythm Therapy as an option within its physiotherapy services. The update forms part of the clinic's broader rehabilitation offering in Wellawatte.

Rehabilitation plans are individual. If you are interested in this service, the physiotherapy team can discuss your circumstances, the suitability of available approaches and what an assessment may involve. The clinic also provides physiotherapy and other rehabilitation services.

Getting in touch

For an appointment or further information, speak to the clinic at 011 768 8000 or visit the facility at 22 W.A. Silva Mawatha, Colombo 06.

Note: This article is an illustrative summary of a public clinic update; it does not make claims about treatment outcomes.`,
elders:`The One Rehab & Healthcare marked Elders' Day by recognizing older people and their contribution to families and communities, and highlighting the importance of caring for their health and wellbeing.

The clinic offers a range of services, including rehabilitation, general medical care and specialist consultations. Patients and families can contact the team to discuss available services, appointments and visiting arrangements.

For information, call reception at 011 768 8000 or visit the clinic in Wellawatte.

Note: This article is a proposal sample based on the clinic's public announcement.`
};seedNews.forEach(n=>{if(fullBodies[n.id])n.body=fullBodies[n.id]});
let news=read('one-news-v1',seedNews),bookings=read('one-bookings-v1',[]),tasks=read('one-tasks-v1',[
{id:'R-001',patient:'Demo patient A',type:'Rehabilitation',context:'Illustrative post-operative visit',due:'Follow-up due',action:'Ask clinical team to review whether a physiotherapy referral is appropriate.',status:'Pending review'},
{id:'R-002',patient:'Demo patient B',type:'Pharmacy',context:'Recurring prescription on file (fictional)',due:'Upcoming collection',action:'Check current authorized prescription and stock; pharmacist to verify before preparation.',status:'Pending review'},
{id:'R-003',patient:'Demo patient C',type:'Rehabilitation',context:'Illustrative therapy follow-up',due:'Review due',action:'Review clinician-approved care plan before offering appointment reminders.',status:'Pending review'},
{id:'R-004',patient:'Demo patient D',type:'Pharmacy',context:'Recurring refill request (fictional)',due:'Upcoming collection',action:'Review refill authorization and stock before preparing a pack.',status:'Pending review'}
]);
const modal=$('#modal'), body=$('#modalBody');let toastTimer;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600)}
function open(k,t,html){$('#modalKicker').textContent=k;$('#modalTitle').textContent=t;body.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('.close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
if($('.menu'))$('.menu').onclick=()=>{const n=$('.nav nav');n.classList.toggle('open');$('.menu').setAttribute('aria-expanded',n.classList.contains('open'))};$$('.nav nav a').forEach(a=>a.onclick=()=>{$('.nav nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')});
if($('#serviceGrid'))$('#serviceGrid').innerHTML=services.map((s,i)=>'<button class="service-card" data-service="'+i+'"><span class="service-icon">'+s[0]+'</span><strong>'+s[1]+'</strong><p>'+s[2]+'</p><small>Learn more</small></button>').join('');
$$('[data-service]').forEach(b=>b.onclick=()=>{let s=services[+b.dataset.service];open('OUR SERVICES',s[1],'<p>'+esc(s[3])+'</p><div class="actions"><button class="btn primary" id="serviceBook">Find a doctor</button><a class="btn outline" href="tel:+94117688000">Call reception</a></div>');$('#serviceBook').onclick=()=>book()});
if($('#specialtyFilter'))$('#specialtyFilter').innerHTML+=[...new Set(doctors.map(d=>d.spec))].map(s=>'<option>'+esc(s)+'</option>').join('');
function renderDoctors(){let q=$('#doctorSearch').value.toLowerCase(),spec=$('#specialtyFilter').value;let list=doctors.map((d,i)=>({...d,i})).filter(d=>(!spec||d.spec===spec)&&(d.name+' '+d.role).toLowerCase().includes(q));$('#doctorGrid').innerHTML=list.map(d=>'<article class="doctor-card"><div class="doctor-top"><span class="avatar">'+esc(d.name.replace('Dr. ','').split(/\s+/).map(x=>x[0]).slice(0,2).join(''))+'</span><div><h3>'+esc(d.name)+'</h3><p>'+esc(d.role)+'</p></div></div><button class="btn outline" data-doctor="'+d.i+'">View booking options</button></article>').join('')||'<p class="empty">No matching doctors in this demo directory.</p>';$$('[data-doctor]').forEach(b=>b.onclick=()=>book(+b.dataset.doctor))}
if($('#doctorSearch')){ $('#doctorSearch').oninput=renderDoctors;$('#specialtyFilter').onchange=renderDoctors;renderDoctors(); }
function book(index=0){open('CHANNELING','Book an appointment','<div class="modal-note">This prototype does not reserve an actual session, collect patient details or process payments. For a real appointment, continue to Doc990.</div><label class="field">Choose a doctor<select id="bookDoctor">'+doctors.map((d,i)=>'<option value="'+i+'" '+(index===i?'selected':'')+'>'+esc(d.name+' · '+d.spec)+'</option>').join('')+'</select></label><div id="provider"></div><hr style="border:0;border-top:1px solid #dce8eb;margin:19px 0"><h3 style="margin:0">Try a sample booking</h3><label class="field">Illustrative session date<input id="date" type="date"></label><label class="field">Illustrative time</label><div class="slot-grid"><button data-slot="09:00 AM">9:00 AM</button><button data-slot="11:30 AM">11:30 AM</button><button data-slot="05:00 PM">5:00 PM</button></div><button class="btn primary" id="sampleBooking">Create demo booking</button>');let slot='';const date=new Date();date.setDate(date.getDate()+1);let ds=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0')+'-'+String(date.getDate()).padStart(2,'0');$('#date').value=ds;$('#date').min=ds;
function provider(){let d=doctors[+$('#bookDoctor').value];$('#provider').innerHTML='<a class="btn outline" target="_blank" rel="noopener" href="'+esc(d.link)+'">Open actual Doc990 website</a>'}provider();$('#bookDoctor').onchange=provider;$$('[data-slot]').forEach(b=>b.onclick=()=>{slot=b.dataset.slot;$$('[data-slot]').forEach(x=>x.classList.toggle('selected',x===b))});$('#sampleBooking').onclick=()=>{if(!slot||!$('#date').value||!$('#date').checkValidity()){toast('Choose a valid date and sample time.');return}let d=doctors[+$('#bookDoctor').value],id='DEMO-'+Date.now().toString().slice(-6);bookings.unshift({id,doctor:d.name,date:$('#date').value,time:slot,status:'Simulated'});save('one-bookings-v1',bookings);open('DEMONSTRATION ONLY','Sample booking created','<div class="modal-note">No actual appointment was reserved.</div><p><strong>'+esc(id)+'</strong><br>'+esc(d.name)+'<br>'+esc(bookings[0].date)+' · '+esc(slot)+'</p><a class="btn primary" target="_blank" rel="noopener" href="'+esc(d.link)+'">Continue to real Doc990</a>')}}
$$('[data-book]').forEach(b=>b.onclick=()=>book());
function formatDate(d){return new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}
function newsCard(n){let icon=n.category==='Rehabilitation'?'♧':n.category==='Community'?'♡':'✚';return '<article class="news-card"><div class="news-art" aria-hidden="true">'+icon+'</div><div class="news-content"><span class="news-meta">'+esc(n.category)+' · '+esc(formatDate(n.date))+'</span><h3>'+esc(n.title)+'</h3><p>'+esc(n.body.length>117?n.body.slice(0,117)+'…':n.body)+'</p><a class="link-button" href="article.html?id='+encodeURIComponent(n.id)+'">Read full article</a></div></article>'}
function newsList(){return news.filter(n=>n.status==='Published').sort((a,b)=>b.date.localeCompare(a.date))}
function attachNews(){ $$('[data-news]').forEach(b=>b.onclick=()=>{let n=news.find(x=>x.id===b.dataset.news);if(n)open(n.category+' · '+formatDate(n.date),n.title,'<p class="modal-bodytext">'+esc(n.body)+'</p>')})}
function renderNews(){if(!$('#newsGrid'))return;$('#newsGrid').innerHTML=newsList().slice(0,3).map(newsCard).join('')||'<p class="empty">No published updates yet.</p>';attachNews()}
renderNews();if($('#allNews'))$('#allNews').onclick=()=>{open('NEWSROOM','All updates','<div class="admin-list">'+newsList().map(n=>'<div class="admin-row"><div><strong>'+esc(n.title)+'</strong><small>'+esc(n.category)+' · '+esc(formatDate(n.date))+'</small></div><button class="btn outline" data-news="'+esc(n.id)+'">Read update</button></div>').join('')+'</div>');attachNews()};
let adminTab='insights';
function legacyAdmin(tab=adminTab){adminTab=tab;open('STAFF PORTAL · PROTOTYPE','Clinic management','<div class="modal-note">Demonstration only. All patient examples are fictional. Data is stored locally in this browser, not shared or connected to clinic records. No real patient information should be entered.</div><div class="tabs staff-tabs">'+[['insights','Care insights'],['news','News editor'],['bookings','Bookings']].map(([k,n])=>'<button data-tab="'+k+'" class="'+(tab===k?'active':'')+'">'+n+'</button>').join('')+'</div><div id="adminContent"></div>');$$('[data-tab]').forEach(b=>b.onclick=()=>admin(b.dataset.tab));if(tab==='news')adminNews();else if(tab==='bookings')adminBookings();else adminInsights()}
function adminInsights(){let pending=tasks.filter(x=>x.status==='Pending review').length,rehab=tasks.filter(x=>x.type==='Rehabilitation'&&x.status==='Pending review').length,pharm=tasks.filter(x=>x.type==='Pharmacy'&&x.status==='Pending review').length;$('#adminContent').innerHTML='<h3>Care coordination opportunities</h3><div class="admin-stats"><div><small>Rehabilitation reviews due</small><strong>'+rehab+'</strong></div><div><small>Pharmacy preparation reviews</small><strong>'+pharm+'</strong></div><div><small>Pending staff reviews</small><strong>'+pending+'</strong></div><div><small>Sample booking requests</small><strong>'+bookings.length+'</strong></div></div><p class="fineprint">Example rules: a post-surgery visit can create a clinical follow-up review; an authorized repeat prescription can create a pharmacy preparation review. No automatic care decisions, orders or patient notifications.</p><label class="field">Filter opportunities<select id="taskFilter"><option value="">All workflows</option><option>Rehabilitation</option><option>Pharmacy</option></select></label><div id="taskList"></div><h3>Illustrative visit overview</h3><div class="analytics">'+[['General OPD',46],['Physiotherapy',31],['Specialist',19],['Dental',12]].map(([name,n])=>'<div class="bar-row"><span>'+name+'</span><div><i style="width:'+n/46*100+'%"></i></div><strong>'+n+'</strong></div>').join('')+'</div><p class="fineprint">Fictional monthly visit counts, shown only to illustrate future analytics.</p>';function list(){let f=$('#taskFilter').value;$('#taskList').innerHTML=tasks.filter(t=>!f||t.type===f).map(t=>'<div class="task"><div class="task-top"><strong>'+esc(t.patient)+'</strong><span class="status">'+esc(t.status)+'</span></div><small>'+esc(t.type+' · '+t.context+' · '+t.due)+'</small><p>'+esc(t.action)+'</p><button class="btn outline" data-task="'+t.id+'">'+(t.status==='Pending review'?'Mark reviewed (demo)':'Return to review')+'</button></div>').join('');$$('[data-task]').forEach(b=>b.onclick=()=>{let t=tasks.find(x=>x.id===b.dataset.task);t.status=t.status==='Pending review'?'Reviewed (demo)':'Pending review';save('one-tasks-v1',tasks);adminInsights();toast('Demo review status updated')})}$('#taskFilter').onchange=list;list()}
function adminBookings(){$('#adminContent').innerHTML='<h3>Sample appointment requests</h3><div class="admin-stats"><div><small>Total sample requests</small><strong>'+bookings.length+'</strong></div><div><small>Simulated</small><strong>'+bookings.filter(b=>b.status==='Simulated').length+'</strong></div></div>'+ (bookings.length?bookings.map(b=>'<div class="admin-row"><div><strong>'+esc(b.doctor)+'</strong><small>'+esc(b.id+' · '+b.date+' · '+b.time+' · '+b.status)+'</small></div><div class="mini-actions"><button data-cancel="'+esc(b.id)+'">'+(b.status==='Cancelled'?'Restore':'Cancel demo')+'</button></div></div>').join(''):'<p>No sample bookings. Try the booking flow on the website.</p>')+'<p class="fineprint">These requests are not synced to Doc990.</p><button class="btn primary" id="tryBooking">Create sample booking</button>';$('#tryBooking').onclick=()=>book();$$('[data-cancel]').forEach(b=>b.onclick=()=>{let r=bookings.find(x=>x.id===b.dataset.cancel);r.status=r.status==='Cancelled'?'Simulated':'Cancelled';save('one-bookings-v1',bookings);adminBookings()})}
function adminNews(){$('#adminContent').innerHTML='<div class="actions" style="margin-top:0"><button class="btn primary" id="newArticle">New update</button></div><div>'+news.map(n=>'<div class="admin-row"><div><strong>'+esc(n.title)+'</strong><small>'+esc(n.status+' · '+formatDate(n.date))+'</small></div><div class="mini-actions"><button data-edit="'+esc(n.id)+'">Edit</button><button data-toggle="'+esc(n.id)+'">'+(n.status==='Published'?'Unpublish':'Publish')+'</button><button data-delete="'+esc(n.id)+'">Delete</button></div></div>').join('')+'</div>';$('#newArticle').onclick=()=>editor();$$('[data-edit]').forEach(b=>b.onclick=()=>editor(news.find(n=>n.id===b.dataset.edit)));$$('[data-toggle]').forEach(b=>b.onclick=()=>{let n=news.find(n=>n.id===b.dataset.toggle);n.status=n.status==='Published'?'Draft':'Published';saveNews();adminNews();toast('News updated')});$$('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this update from this browser?')){news=news.filter(n=>n.id!==b.dataset.delete);saveNews();adminNews()}})}
function saveNews(){save('one-news-v1',news);renderNews()}
function editor(n){let date=new Date().toISOString().slice(0,10);open('NEWS MANAGEMENT',n?'Edit update':'Create an update','<form id="articleForm"><label class="field">Title<input name="title" required maxlength="120" value="'+esc(n?.title||'')+'"></label><label class="field">Category<select name="category">'+['Clinic updates','Rehabilitation','Community','Announcement'].map(c=>'<option '+(n?.category===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label><label class="field">Date<input name="date" required type="date" value="'+esc(n?.date||date)+'"></label><label class="field">Full article (use blank lines between paragraphs)<textarea name="body" required rows="15" maxlength="24000">'+esc(n?.body||'')+'</textarea></label><label class="field">Visibility<select name="status"><option '+(n?.status==='Draft'?'selected':'')+'>Draft</option><option '+(n?.status==='Published'?'selected':'')+'>Published</option></select></label><div class="actions"><button class="btn primary" type="submit">Save update</button><button class="btn outline" type="button" id="backNews">Cancel</button></div></form>');$('#backNews').onclick=()=>admin('news');$('#articleForm').onsubmit=e=>{e.preventDefault();let obj=Object.fromEntries(new FormData(e.target));obj.id=n?.id||'news-'+Date.now();if(n)news=news.map(x=>x.id===n.id?obj:x);else news.unshift(obj);saveNews();admin('news');toast(obj.status==='Published'?'Published locally':'Draft saved locally')}}
 

function admin(tab=adminTab){
 if(!$('#staffPage')){legacyAdmin(tab);return}
 if(sessionStorage.getItem('one-admin-demo')!=='yes')return;
 if(modal.open)modal.close();
 adminTab=tab;
 const tabs=[['insights','Care insights'],['news','News management'],['bookings','Booking management']];
 $('#adminNav').innerHTML=tabs.map(([k,label])=>'<button class="side-link '+(k===tab?'selected':'')+'" data-tab="'+k+'">'+label+'</button>').join('');
 $('#staffTitle').textContent=tabs.find(t=>t[0]===tab)[1];
 $('#staffShell').innerHTML='<div id="adminContent"></div>';
 $$('[data-tab]').forEach(b=>b.onclick=()=>admin(b.dataset.tab));
 if(tab==='news')adminNews();else if(tab==='bookings')adminBookings();else adminInsights();
}
if($('#staffPage')){
 function showStaff(){
  let logged=sessionStorage.getItem('one-admin-demo')==='yes';
  $('#loginPanel').hidden=logged;$('#staffDashboard').hidden=!logged;
  if(logged)admin();
 }
 $('#loginForm').onsubmit=e=>{e.preventDefault();let d=new FormData(e.target);if(d.get('username')==='admin'&&d.get('password')==='OneMedicalDemo2026'){sessionStorage.setItem('one-admin-demo','yes');$('#loginError').hidden=true;e.target.reset();showStaff()}else{$('#loginError').hidden=false}};
 $('#logout').onclick=()=>{sessionStorage.removeItem('one-admin-demo');$('#staffShell').innerHTML='';showStaff()};showStaff();
}
if($('#fullNewsGrid')){
 let categories=[...new Set(newsList().map(n=>n.category))];
 $('#newsFilter').innerHTML+=categories.map(c=>'<option>'+esc(c)+'</option>').join('');
 function renderArchive(){let q=$('#newsSearch').value.toLowerCase().trim(),cat=$('#newsFilter').value;$('#fullNewsGrid').innerHTML=newsList().filter(n=>(!cat||n.category===cat)&&(n.title+' '+n.body).toLowerCase().includes(q)).map(newsCard).join('')||'<p class="empty">No matching news articles.</p>'}
 $('#newsSearch').oninput=renderArchive;$('#newsFilter').onchange=renderArchive;renderArchive();
}
if($('#articleContent')){
 const id=new URLSearchParams(location.search).get('id'), n=newsList().find(n=>n.id===id);
 if(n){
 document.title=n.title+' | The One Rehab & Healthcare';
 const parts=n.body.split(/\n\s*\n/);
 $('#articleContent').innerHTML='<div class="news-banner article-banner"><div class="wrap"><a class="breadcrumb" href="index.html">Home</a> / <a class="breadcrumb" href="news.html">News</a><div class="eyebrow">'+esc(n.category)+' · '+esc(formatDate(n.date))+'</div><h1>'+esc(n.title)+'</h1><p>'+Math.max(1,Math.ceil(n.body.split(/\s+/).length/200))+' min read</p></div></div><div class="article-body"><div class="article-cover"><span>✚</span><div>THE ONE<small>REHAB & HEALTHCARE</small></div></div>'+parts.map(p=>p.length<75&&!p.endsWith('.')?'<h2>'+esc(p)+'</h2>':'<p>'+esc(p).replace(/\n/g,'<br>')+'</p>').join('')+'<div class="article-cta"><div><h3>Contact the clinic</h3><p>For current service information and appointment availability.</p></div><a class="btn primary" href="tel:+94117688000">Call reception</a></div><a class="btn outline" href="news.html">Back to all news</a></div>';
 $('#relatedNews').innerHTML=newsList().filter(x=>x.id!==id).slice(0,3).map(newsCard).join('');
 }else{$('#articleContent').innerHTML='<section class="wrap section"><h1>Article unavailable</h1><p>This article may have been unpublished or created in a different browser.</p><a class="btn primary" href="news.html">Browse news</a></section>';$('.related-section').hidden=true}
}
