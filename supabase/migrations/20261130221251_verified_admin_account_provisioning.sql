create or replace function private.provision_darkchain_admin()
returns trigger
language plpgsql
security definer
set search_path = public, private
as $$
begin
  if lower(coalesce(new.email, '')) = 'kallyhonn@gmail.com'
     and new.email_confirmed_at is not null then

    insert into public.admin_users (user_id, email)
    values (new.id, lower(new.email))
    on conflict (user_id)
    do update set email = excluded.email;
  end if;

  return new;
end;
$$;

drop trigger if exists darkchain_admin_provision on auth.users;

create trigger darkchain_admin_provision
after insert or update of email, email_confirmed_at
on auth.users
for each row
execute function private.provision_darkchain_admin();
