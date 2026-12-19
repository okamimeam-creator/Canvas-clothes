/* Admin-only database views for inquiries, customer profiles and delivery logs. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const token=()=>sessionStorage.getItem('cc_admin_session')||'';
 function node(tag,text,className){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;}
 async function load(){
  const auth=token();if(!auth)return;
  const status=$('adminRecordsStatus');if(status)status.textContent='Loading database records…';
  try{
   const r=await fetch('/api/admin-data',{headers:{Authorization:'Bearer '+auth},cache:'no-store'});
   const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Could not load records.');
   renderInquiries(d.inquiries||[]);renderProfiles(d.profiles||[]);renderNotifications(d.notifications||[]);
   if(status)status.textContent='Loaded '+(d.inquiries||[]).length+' inquiries, '+(d.profiles||[]).length+' customer profiles and '+(d.notifications||[]).length+' notification records.';
  }catch(e){if(status)status.textContent=e.message;}
 }
 function renderInquiries(rows){
  const root=$('adminInquiriesList');if(!root)return;root.textContent='';
  if(!rows.length){root.append(node('p','No inquiries recorded yet.'));return;}
  rows.forEach(row=>{
   const card=node('article',undefined,'admin-order-card');
   card.append(node('strong',(row.inquiry_number||'Inquiry')+' · '+(row.customer_name||'Customer')+' · '+(row.status||'new')));
   card.append(node('p',(row.customer_email||'')+' · '+(row.customer_phone||'')+' · '+(row.city||'')));
   card.append(node('p',(row.garment||'')+' / '+(row.wash||'')+' · '+(row.theme||'')+' · '+(row.placement||'')));
   card.append(node('p',row.design_brief||''));
   card.append(node('small',new Date(row.created_at).toLocaleString()));
   (row.reference_images||[]).forEach(file=>{if(file.signed_url){const a=node('a','Open reference: '+(file.name||'file'));a.href=file.signed_url;a.target='_blank';a.rel='noopener noreferrer';a.style.display='inline-block';a.style.marginRight='12px';card.append(a);}});
   root.append(card);
  });
 }
 function renderProfiles(rows){
  const root=$('adminProfilesList');if(!root)return;root.textContent='';
  if(!rows.length){root.append(node('p','No customer profiles registered yet.'));return;}
  rows.forEach(row=>root.append(node('p',[row.full_name,row.email,row.phone,row.city].filter(Boolean).join(' · '))));
 }
 function renderNotifications(rows){
  const root=$('adminNotificationsList');if(!root)return;root.textContent='';
  if(!rows.length){root.append(node('p','No notification attempts recorded yet.'));return;}
  rows.forEach(row=>{
   const p=node('p');
   p.textContent=[row.channel,row.recipient,row.status,'attempts: '+row.attempts,row.error_message].filter(Boolean).join(' · ');
   root.append(p);
  });
 }
 window.ccLoadAdminData=load;
 window.addEventListener('load',()=>{if(token())load();});
})();
