import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id, session.user);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id, session.user);
      } else {
        setUserData(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId, authUser) => {
    try {
      // Try to fetch profile from 'profiles' table
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle(); // Use maybeSingle instead of single to avoid 406 error

      if (error) {
        console.error("Error fetching profile:", error);
      }

      if (data) {
        setUserData(data);
      } else {
        // No profile exists - use metadata from auth user or default to employee
        const role = authUser?.user_metadata?.role || 'employee';
        const firstName = authUser?.user_metadata?.first_name || authUser?.email?.split('@')[0] || 'User';
        setUserData({ 
          id: userId,
          role: role,
          first_name: firstName,
          email: authUser?.email
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      // Fallback on error
      setUserData({ 
        id: userId,
        role: 'employee',
        first_name: authUser?.email?.split('@')[0] || 'User',
        email: authUser?.email
      });
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setUserData(null);
  };

  return (
    <AuthContext.Provider value={{ user, session, userData, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
