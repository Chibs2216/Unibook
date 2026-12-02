revoke all on all tables in schema public from anon, authenticated;

grant select, insert, update, delete on all tables in schema public to authenticated;

revoke all on public.email_outbox, public.mfa_recovery_codes from authenticated;

revoke insert, update, delete on public.audit_logs, public.material_summaries, public.course_results from authenticated;
revoke insert on public.notifications from authenticated;

grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;

alter default privileges in schema public grant select, insert, update, delete on tables to authenticated, service_role;
alter default privileges in schema public grant usage, select on sequences to authenticated, service_role;
