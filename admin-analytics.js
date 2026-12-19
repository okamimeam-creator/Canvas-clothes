/* Private admin analytics dashboard. All data comes from the admin-verified API. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const token=()=>sessionStorage.getItem('cc_admin_session')||'';
 const fmt=n=>Number(n||0).toLocaleString();
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 async function load(){
  if(!token())return;
  const status=$('analyticsDashboardStatus');if(status)status.textContent='Loading analytics…';
  try{
   const r=await fetch('/api/admin-analytics',{headers:{Authorization:'Bearer '+token()},cache:'no-store'});
   const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Analytics unavailable.');
   render(d);if(status)status.textContent='Updated '+new Date().toLocaleString()+' · 30-day reporting window.';
  }catch(e){if(status)status.textContent=e.message;}
 }
 function render(d){
  const events=d.events||[],daily=(d.daily||[]).slice().reverse(),orders=d.orders||[],profiles=d.profiles||[];
  const profileById=new Map(profiles.filter(p=>p.auth_user_id).map(p=>[p.auth_user_id,p]));
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi'}).format(new Date());
  const todayEvents=events.filter(e=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi'}).format(new Date(e.created_at))===today);
  const pageViews=todayEvents.filter(e=>e.event_type==='page_view').length;
  const visitors=new Set(todayEvents.filter(e=>e.event_type==='page_view').map(e=>e.visitor_id).filter(Boolean)).size;
  const loginEvents=todayEvents.filter(e=>e.event_type==='login');
  const logins=loginEvents.length;
  const uniqueLogins=new Set(loginEvents.map(e=>e.auth_user_id).filter(Boolean)).size;
  const todaysOrders=orders.filter(o=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi'}).format(new Date(o.created_at))===today);
  const revenue=todaysOrders.filter(o=>o.status==='delivered').reduce((s,o)=>s+Number(o.total_pkr||0),0);
  const kpis=$('analyticsKpis');if(kpis){kpis.textContent='';[
   ['Page views today',pageViews],['Unique visitors today',visitors],['Unique customers logged in',uniqueLogins],['Login events today',logins],['Orders today',todaysOrders.length],['Delivered revenue today',fmt(revenue)+' PKR']
  ].forEach(([label,value])=>{const card=el('article',undefined,'analytics-kpi');card.append(el('span',label),el('strong',String(value)));kpis.append(card);});}
  renderTable($('analyticsDailyTable'),daily.slice().reverse(),[
   ['Date',e=>e.summary_date],['Page views',e=>fmt(e.page_views)],['Unique visitors',e=>fmt(e.unique_visitors)],['Login events',e=>fmt(e.login_count)],['Unique logins',e=>fmt(e.unique_login_count)],['Orders',e=>fmt(e.orders_placed)],['Delivered',e=>fmt(e.delivered_orders)],['Revenue',e=>fmt(e.revenue_pkr)+' PKR']
  ]);
  renderBars($('analyticsVisitsChart'),daily.slice(-14).map(x=>({label:String(x.summary_date).slice(5),value:Number(x.page_views||0)})),'Page views per day');
  const counts={page_view:0,login:0,order_placed:0,order_status_changed:0};events.forEach(e=>{if(counts[e.event_type]!==undefined)counts[e.event_type]++;});
  renderBars($('analyticsEventsChart'),Object.entries(counts).map(([label,value])=>({label:label.replaceAll('_',' '),value})),'Event activity · last 30 days');
  renderTable($('analyticsVisitorsTable'),events.filter(e=>e.event_type==='page_view').slice(0,100),[
   ['When',e=>new Date(e.created_at).toLocaleString()],['Visitor',e=>{const p=profileById.get(e.auth_user_id);return p?.full_name?(p.full_name+' · '+(e.email||p.email||'')):(e.email||('Visitor '+String(e.visitor_id||'').slice(0,8)));}],['Page',e=>e.page_path||'—'],['Approx. location',e=>[e.city,e.region,e.country].filter(Boolean).join(', ')||'Unavailable'],['Device',e=>e.device_type||'—'],['Referrer',e=>e.referrer_host||'Direct']
  ]);
  renderTable($('analyticsLoginsTable'),events.filter(e=>e.event_type==='login').slice(0,100),[
   ['When',e=>new Date(e.created_at).toLocaleString()],['Customer',e=>{const p=profileById.get(e.auth_user_id);return p?.full_name?(p.full_name+' · '+(e.email||p.email||'')):(e.email||'Signed-in customer');}],['Location',e=>[e.city,e.region,e.country].filter(Boolean).join(', ')||'Unavailable'],['Device',e=>e.device_type||'—']
  ]);
  renderTable($('analyticsOrdersTable'),orders.slice(0,100),[
   ['Order',e=>e.order_number||e.id],['Customer',e=>[e.customer_name,e.customer_email,e.customer_phone].filter(Boolean).join(' · ')],['Location',e=>e.city||'—'],['Status',e=>String(e.status||'').replaceAll('_',' ')],['Total',e=>fmt(e.total_pkr)+' PKR'],['Placed',e=>new Date(e.created_at).toLocaleString()]
  ]);
  renderTable($('analyticsCustomersTable'),profiles.slice(0,100),[
   ['Customer',e=>e.full_name||'Customer'],['Email',e=>e.email||'—'],['Phone',e=>e.phone||'—'],['Area',e=>[e.area_locality,e.city,e.country].filter(Boolean).join(', ')||'—'],['Joined',e=>new Date(e.created_at).toLocaleDateString()]
  ]);
  if($('analyticsSummaryNote'))$('analyticsSummaryNote').textContent='Daily summaries are stored in Supabase and refreshed automatically at midnight Pakistan time. Anonymous visitors use a random first-party ID; no IP address or precise GPS location is stored.';
 }
 function renderBars(root,items,title){
  if(!root)return;root.textContent='';if(!items.length){root.append(el('p','No analytics data yet.'));return;}
  const max=Math.max(1,...items.map(x=>x.value));const chart=el('div',undefined,'analytics-bars');
  items.forEach(item=>{const col=el('div',undefined,'analytics-bar-column');const value=el('strong',fmt(item.value));const bar=el('div',undefined,'analytics-bar-track');const fill=el('span',undefined,'analytics-bar-fill');fill.style.height=Math.max(3,Math.round(item.value/max*100))+'%';bar.append(fill);col.append(value,bar,el('small',item.label));chart.append(col);});
  root.append(el('p',title,'analytics-chart-caption'),chart);
 }
 function renderTable(root,rows,columns){
  if(!root)return;root.textContent='';if(!rows.length){root.append(el('p','No records for this period.'));return;}
  const wrap=el('div',undefined,'analytics-table-wrap'),table=el('table',undefined,'analytics-table'),thead=el('thead'),tr=el('tr');
  columns.forEach(([label])=>tr.append(el('th',label)));thead.append(tr);const tbody=el('tbody');
  rows.forEach(row=>{const line=el('tr');columns.forEach(([,value])=>line.append(el('td',String(value(row)||'—'))));tbody.append(line);});
  table.append(thead,tbody);wrap.append(table);root.append(wrap);
 }
 $('analyticsRefreshBtn')?.addEventListener('click',load);
 window.ccLoadAnalytics=load;
})();
