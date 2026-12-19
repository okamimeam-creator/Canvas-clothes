-- Privacy-conscious first-party analytics. Anonymous visitors receive a random
-- first-party ID; IP addresses and precise GPS coordinates are never stored.
alter table public.daily_store_summaries
  add column if not exists page_views integer not null default 0,
  add column if not exists unique_visitors integer not null default 0;

create table if not exists public.visitor_events (
  id bigint generated always as identity primary key,
  event_type text not null check (event_type in ('page_view','login','order_placed','order_status_changed')),
  visitor_id text,
  auth_user_id uuid,
  email text,
  page_path text,
  referrer_host text,
  country text,
  region text,
  city text,
  device_type text,
  order_id uuid references public.orders(id) on delete set null,
  order_status text,
  created_at timestamptz not null default now()
);

create index if not exists visitor_events_created_at_idx on public.visitor_events(created_at desc);
create index if not exists visitor_events_type_created_idx on public.visitor_events(event_type, created_at desc);
create index if not exists visitor_events_visitor_created_idx on public.visitor_events(visitor_id, created_at desc);
create index if not exists visitor_events_user_created_idx on public.visitor_events(auth_user_id, created_at desc);

alter table public.visitor_events enable row level security;
-- Intentionally no anon/authenticated policies: only server-side service credentials
-- and admin-verified API routes may read or write visitor analytics.

create or replace function public.record_order_analytics_event()
returns trigger language plpgsql set search_path = pg_catalog, public as $function$
begin
  insert into public.visitor_events(event_type, auth_user_id, email, city, order_id, order_status)
  values ('order_placed', new.auth_user_id, lower(new.customer_email), new.city, new.id, new.status);
  return new;
end;
$function$;

drop trigger if exists orders_analytics_insert on public.orders;
create trigger orders_analytics_insert after insert on public.orders
for each row execute function public.record_order_analytics_event();

create or replace function public.record_order_status_analytics_event()
returns trigger language plpgsql set search_path = pg_catalog, public as $function$
declare
  v_order public.orders%rowtype;
begin
  select * into v_order from public.orders where id = new.order_id;
  insert into public.visitor_events(event_type, auth_user_id, email, city, order_id, order_status)
  values ('order_status_changed', v_order.auth_user_id, lower(v_order.customer_email), v_order.city, new.order_id, new.new_status);
  return new;
end;
$function$;

drop trigger if exists order_status_analytics_insert on public.order_status_history;
create trigger order_status_analytics_insert after insert on public.order_status_history
for each row execute function public.record_order_status_analytics_event();

create or replace function public.refresh_daily_store_summary(target_date date default (now() at time zone 'Asia/Karachi')::date)
returns public.daily_store_summaries
language plpgsql security definer set search_path = pg_catalog, public as $function$
declare
  start_at timestamptz := target_date::timestamp at time zone 'Asia/Karachi';
  end_at timestamptz := (target_date + 1)::timestamp at time zone 'Asia/Karachi';
  result public.daily_store_summaries%rowtype;
begin
  insert into public.daily_store_summaries(
    summary_date, login_count, unique_login_count, orders_placed,
    delivered_orders, open_orders, revenue_pkr, page_views, unique_visitors, generated_at
  )
  select
    target_date,
    count(*) filter (where event_type = 'login')::integer,
    count(distinct auth_user_id) filter (where event_type = 'login')::integer,
    (select count(*)::integer from public.orders where created_at >= start_at and created_at < end_at),
    (select count(*)::integer from public.orders where created_at >= start_at and created_at < end_at and status = 'delivered'),
    (select count(*)::integer from public.orders where created_at >= start_at and created_at < end_at and status not in ('delivered','cancelled')),
    (select coalesce(sum(total_pkr),0)::bigint from public.orders where created_at >= start_at and created_at < end_at and status = 'delivered'),
    count(*) filter (where event_type = 'page_view')::integer,
    count(distinct visitor_id) filter (where event_type = 'page_view')::integer,
    now()
  from public.visitor_events
  where created_at >= start_at and created_at < end_at
  on conflict (summary_date) do update set
    login_count = excluded.login_count,
    unique_login_count = excluded.unique_login_count,
    orders_placed = excluded.orders_placed,
    delivered_orders = excluded.delivered_orders,
    open_orders = excluded.open_orders,
    revenue_pkr = excluded.revenue_pkr,
    page_views = excluded.page_views,
    unique_visitors = excluded.unique_visitors,
    generated_at = now()
  returning * into result;
  return result;
end;
$function$;

revoke all on public.visitor_events from public, anon, authenticated;
grant select, insert, update, delete on public.visitor_events to service_role;
revoke all on sequence public.visitor_events_id_seq from public, anon, authenticated;
grant usage, select on sequence public.visitor_events_id_seq to service_role;
revoke all on function public.record_order_analytics_event() from public, anon, authenticated;
revoke all on function public.record_order_status_analytics_event() from public, anon, authenticated;
revoke all on function public.refresh_daily_store_summary(date) from public, anon, authenticated;
grant execute on function public.refresh_daily_store_summary(date) to service_role;
