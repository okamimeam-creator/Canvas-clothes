/* First-party analytics: consent-based, pseudonymous visitor IDs, coarse Vercel geo only. */
(() => {
 'use strict';
 const CONSENT='cc_analytics_consent_v1', VISITOR='cc_analytics_visitor_v1';
 const $=id=>document.getElementById(id);
 function visitorId(){
  let id=localStorage.getItem(VISITOR);
  if(!/^[0-9a-f-]{36}$/i.test(id||'')){id=crypto.randomUUID();localStorage.setItem(VISITOR,id);}
  return id;
 }
 async function send(eventType,session){
  if(localStorage.getItem(CONSENT)!=='yes'||sessionStorage.getItem('cc_admin_session'))return;
  const headers={'Content-Type':'application/json'};
  if(session?.access_token)headers.Authorization='Bearer '+session.access_token;
  try{await fetch('/api/analytics',{method:'POST',headers,keepalive:true,body:JSON.stringify({
   event_type:eventType,visitor_id:visitorId(),page_path:location.pathname,
   referrer:document.referrer||''
  })});}catch{}
 }
 function showNotice(){
  const notice=$('analyticsConsentNotice');if(!notice)return;
  if(localStorage.getItem(CONSENT)){notice.hidden=true;return;}
  notice.hidden=false;
  $('analyticsAcceptBtn')?.addEventListener('click',()=>{localStorage.setItem(CONSENT,'yes');notice.hidden=true;trackPageView();});
  $('analyticsDeclineBtn')?.addEventListener('click',()=>{localStorage.setItem(CONSENT,'no');notice.hidden=true;});
 }
 async function trackPageView(){
  if(localStorage.getItem(CONSENT)!=='yes')return;
  let session=null;try{session=(await window.ccSupabase?.auth.getSession())?.data?.session||null;}catch{}
  send('page_view',session);
 }
 window.ccRecordCustomerLogin=session=>send('login',session);
 window.ccLoadAnalyticsTracking=trackPageView;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',showNotice);else showNotice();
 trackPageView();
 window.addEventListener('hashchange',trackPageView);
})();
