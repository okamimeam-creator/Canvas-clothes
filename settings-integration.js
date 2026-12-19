/* Persist storefront settings in Supabase; localStorage is only a temporary cache. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  let adminToken=sessionStorage.getItem('cc_admin_session')||'';
  async function request(method='GET',body){
    const headers={'Content-Type':'application/json'};
    if(adminToken)headers.Authorization='Bearer '+adminToken;
    const r=await fetch('/api/store-settings',{method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store'});
    const d=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(d.error||'Store settings request failed.');
    return d;
  }
  async function load(){
    try{
      const data=await request();
      const notice=data.settings?.studio_notice;
      if(typeof notice==='string'&&notice){
        const node=$('studioNoticeText');if(node)node.textContent=notice;
        const input=$('adminNoticeInput');if(input)input.value=notice;
      }
    }catch(e){console.warn('Store settings unavailable:',e.message);}
  }
  document.addEventListener('click',async event=>{
    if(!event.target.closest('#adminSaveNoticeBtn'))return;
    adminToken=sessionStorage.getItem('cc_admin_session')||'';
    if(!adminToken)return;
    event.preventDefault();event.stopImmediatePropagation();
    const value=($('adminNoticeInput')?.value||'').trim();
    const button=$('adminSaveNoticeBtn');if(button)button.disabled=true;
    try{
      await request('PUT',{key:'studio_notice',value});
      if($('studioNoticeText'))$('studioNoticeText').textContent=value;
      try{localStorage.setItem('cc_notice_v3',value);}catch{}
      if(button)button.textContent='Saved to database';
    }catch(e){window.alert(e.message);}
    finally{if(button)button.disabled=false;}
  },true);
  window.ccLoadStoreSettings=load;
  window.addEventListener('load',()=>{adminToken=sessionStorage.getItem('cc_admin_session')||'';load();});
})();
