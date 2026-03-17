import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const serviceRoleKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Admin client with service role (for user management)
// Note: In production, user creation should be done via a backend/edge function
const supabaseAdmin = serviceRoleKey 
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    })
  : null;

// Regular client for normal operations
import { supabase } from './supabaseClient';

// Create a new employee
export const createEmployee = async (email, password, firstName, department = '', position = '') => {
  if (!supabaseAdmin) {
    throw new Error('Admin client not available. Service role key required.');
  }

  // Create user in Auth
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role: 'employee', first_name: firstName }
  });

  if (authError) throw authError;

  // Create profile
  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .upsert({
      id: authData.user.id,
      first_name: firstName,
      email: email,
      department: department,
      position: position,
      role: 'employee'
    });

  if (profileError) throw profileError;

  return authData.user;
};

// Delete an employee
export const deleteEmployee = async (userId) => {
  if (!supabaseAdmin) {
    throw new Error('Admin client not available.');
  }

  // Delete from Auth (profile will cascade delete due to FK)
  const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
  if (error) throw error;
};

// Update employee profile
export const updateEmployee = async (userId, updates) => {
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId);
  
  if (error) throw error;
};

// Get all employees
export const getAllEmployees = async () => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'employee')
    .order('first_name');
  
  if (error) throw error;
  return data || [];
};

// Get all tasks with assignee info
export const getAllTasks = async () => {
  const { data, error } = await supabase
    .from('tasks')
    .select('*, profiles(first_name, email)')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

// Delete a task
export const deleteTask = async (taskId) => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', taskId);
  
  if (error) throw error;
};

// Update a task
export const updateTask = async (taskId, updates) => {
  const { error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', taskId);
  
  if (error) throw error;
};
