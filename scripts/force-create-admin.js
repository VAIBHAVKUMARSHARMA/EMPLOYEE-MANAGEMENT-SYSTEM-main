
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read .env file manually
const envPath = path.resolve(__dirname, '../.env');
let envConfig = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const value = parts.slice(1).join('=').trim();
      if (key && value) {
        envConfig[key] = value;
      }
    }
  });
}

const supabaseUrl = envConfig.VITE_SUPABASE_URL;
const serviceRoleKey = envConfig.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Error: VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env file');
  process.exit(1);
}

// Initialize Supabase with SERVICE_ROLE_KEY (Bypasses RLS)
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const forceCreateAdmin = async () => {
  const email = 'lakshyakumar5023@gmail.com';
  const password = 'Lakshya@123';
  const firstName = 'Lakshya';

  console.log(`🚀 Force creating admin: ${email}...`);

  // 1. Create User in Auth (Bypassing Email Confirmation)
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // Automatically confirms the email
    user_metadata: {
      role: 'admin',
      first_name: firstName
    }
  });

  let userId;

  if (authError) {
    if (authError.message.includes('already') && authError.message.includes('registered')) {
      console.log('ℹ️  User already exists in Auth. Fetching ID...');
      const { data: users, error: listError } = await supabase.auth.admin.listUsers();
      if (listError) {
        console.error('❌ Error listing users:', listError.message);
        return;
      }
      const existingUser = users.users.find(u => u.email === email);
      if (!existingUser) {
        console.error('❌ Could not find existing user.');
        return;
      }
      userId = existingUser.id;
      
      // Update existing user to ensure email is confirmed
      await supabase.auth.admin.updateUserById(userId, { email_confirm: true });
      console.log('✅ Existing user confirmed.');
    } else {
      console.error('❌ Auth Error:', authError.message);
      return;
    }
  } else {
    userId = authData.user.id;
    console.log('✅ User created and confirmed in Auth.');
  }

  // 2. Create Profile in 'profiles' table with all new fields (Bypassing RLS)
  console.log('Creating profile record...');
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert({
      id: userId,
      first_name: firstName,
      email: email,
      department: 'Management',
      position: 'Administrator',
      role: 'admin'
    });

  if (profileError) {
    console.error('❌ Profile Error:', profileError.message);
  } else {
    console.log('✨ SUCCESS: Admin account and profile are ready!');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
  }
};

forceCreateAdmin();
