import { useState, useEffect, useCallback } from 'react';
import { getValidToken, isLoggedIn, logout, getCurrentUser } from '../utils/spotifyApi';

export function useSpotifyAuth() {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (!isLoggedIn()) {
        setLoading(false);
        return;
      }
      const t = await getValidToken();
      if (cancelled) return;
      if (t) {
        setToken(t);
        try {
          const u = await getCurrentUser(t);
          if (!cancelled) setUser(u);
        } catch {
          // User fetch failed but token is still valid
        }
      }
      setLoading(false);
    }
    init();
    return () => { cancelled = true; };
  }, []);

  const handleLogout = useCallback(() => {
    setToken(null);
    setUser(null);
    logout();
  }, []);

  return { token, user, loading, logout: handleLogout, isAuthenticated: !!token };
}
