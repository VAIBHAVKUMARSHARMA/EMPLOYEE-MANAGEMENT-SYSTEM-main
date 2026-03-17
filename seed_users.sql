-- Create 1 Admin User
-- Default password: password123
WITH admin_user AS (
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token
  ) VALUES (
    gen_random_uuid(), '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"first_name": "Admin", "role": "admin"}', now(), now(), '', '', '', ''
  )
  RETURNING id
)
INSERT INTO public.profiles (id, first_name, email, department, position, role)
SELECT id, 'Admin', 'admin@example.com', 'Management', 'System Administrator', 'admin'
FROM admin_user;

-- Create Employee 1
-- Default password: password123
WITH emp1 AS (
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token
  ) VALUES (
    gen_random_uuid(), '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'employee1@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"first_name": "John", "role": "employee"}', now(), now(), '', '', '', ''
  )
  RETURNING id
)
INSERT INTO public.profiles (id, first_name, email, department, position, role)
SELECT id, 'John', 'employee1@example.com', 'Engineering', 'Frontend Developer', 'employee'
FROM emp1;

-- Create Employee 2
-- Default password: password123
WITH emp2 AS (
  INSERT INTO auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token
  ) VALUES (
    gen_random_uuid(), '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'employee2@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"first_name": "Jane", "role": "employee"}', now(), now(), '', '', '', ''
  )
  RETURNING id
)
INSERT INTO public.profiles (id, first_name, email, department, position, role)
SELECT id, 'Jane', 'employee2@example.com', 'Design', 'UI/UX Designer', 'employee'
FROM emp2;
