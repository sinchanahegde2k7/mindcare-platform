import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../lib/api";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  const loadProfileAndFavorites = useCallback(async () => {
    try {
      const [meRes, favRes] = await Promise.all([
        api.get("/auth/me"),
        api.get("/favorites"),
      ]);
      setProfile(meRes.user || null);
      setFavorites(favRes.favorites || []);
    } catch {
      setProfile(null);
      setFavorites([]);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const activeSession = data?.session || null;
      setSession(activeSession);
      if (activeSession) {
        loadProfileAndFavorites().finally(() => {
          if (mounted) setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) {
        loadProfileAndFavorites();
      } else {
        setProfile(null);
        setFavorites([]);
      }
    });

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, [loadProfileAndFavorites]);

  const signUp = async ({ email, password, fullName }) => {
    if (!supabase) {
      throw new Error("Supabase Auth is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });
    if (error) throw error;
    return data;
  };

  const signIn = async ({ email, password }) => {
    if (!supabase) {
      throw new Error("Supabase Auth is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    await loadProfileAndFavorites();
    return data;
  };

  const signOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setProfile(null);
    setFavorites([]);
  };

  const resetPassword = async (email) => {
    if (!supabase) {
      throw new Error("Supabase Auth is not configured yet.");
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth?mode=reset`,
    });
    if (error) throw error;
  };

  const updatePassword = async (newPassword) => {
    if (!supabase) {
      throw new Error("Supabase Auth is not configured yet.");
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  };

  const toggleFavorite = async (itemType, itemId) => {
    if (!session) {
      return { requiresAuth: true };
    }
    const exists = favorites.some(
      (fav) => fav.item_type === itemType && fav.item_id === itemId
    );
    if (exists) {
      await api.delete(`/favorites/${itemType}/${itemId}`);
      setFavorites((prev) =>
        prev.filter((fav) => !(fav.item_type === itemType && fav.item_id === itemId))
      );
      return { saved: false };
    } else {
      const res = await api.post("/favorites", { item_type: itemType, item_id: itemId });
      setFavorites((prev) => [...prev, res.favorite]);
      return { saved: true };
    }
  };

  const isFavorite = (itemType, itemId) =>
    favorites.some((fav) => fav.item_type === itemType && fav.item_id === itemId);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: profile,
        isAuthenticated: Boolean(session),
        isAdmin: profile?.role === "admin",
        isSupabaseConfigured,
        loading,
        favorites,
        signUp,
        signIn,
        signOut,
        resetPassword,
        updatePassword,
        toggleFavorite,
        isFavorite,
        refreshProfile: loadProfileAndFavorites,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
