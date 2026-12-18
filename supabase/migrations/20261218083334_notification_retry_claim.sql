-- Safely claim due notification rows for a single retry worker.
alter table public.notifications
  add column if not exists locked_until timestamptz;

create or replace function public.claim_due_notifications(p_limit integer default 20)
returns setof public.notifications
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
begin
  return query
  with due as (
    select n.id
    from public.notifications n
    where n.attempts < 5
      and (
        (n.status = 'failed' and n.next_attempt_at is not null and n.next_attempt_at <= now())
        or
        (n.status = 'pending' and coalesce(n.next_attempt_at, n.created_at) <= now() - interval '5 minutes')
      )
      and (n.locked_until is null or n.locked_until <= now())
    order by coalesce(n.next_attempt_at, n.created_at) asc
    for update skip locked
    limit greatest(1, least(coalesce(p_limit, 20), 50))
  )
  update public.notifications n
  set locked_until = now() + interval '10 minutes',
      next_attempt_at = now() + interval '10 minutes'
  from due
  where n.id = due.id
  returning n.*;
end;
$function$;

revoke all on function public.claim_due_notifications(integer) from public, anon, authenticated;
grant execute on function public.claim_due_notifications(integer) to service_role;

-- Trigger-only functions do not need direct API execution grants.
revoke all on function public.handle_canvas_clothes_auth_user() from public, anon, authenticated;
revoke all on function public.prevent_canvas_clothes_role_escalation() from public, anon, authenticated;
