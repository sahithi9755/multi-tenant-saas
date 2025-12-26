-- Super Admin
INSERT INTO users (id, tenant_id, email, password_hash, full_name, role)
VALUES (
  gen_random_uuid(),
  NULL,
  'superadmin@system.com',
  '$2b$10$hashedpassword',
  'System Admin',
  'super_admin'
);