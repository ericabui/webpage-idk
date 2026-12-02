-- Let the app's two roles use the table. Row level security (above) still
-- decides whose rows each person may see and change: signed-in people only
-- ever get their own, and signed-out visitors get nothing.
grant select, insert, update, delete on public.todos to authenticated;
grant select, insert, update, delete on public.todos to anon;
