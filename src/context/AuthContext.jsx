import { createContext, useEffect, useState } from "react";
import { getMe } from "../api/authapi";

//Create the context
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Store logged in user
  const [loading, setLoading] = useState(true); // Controls UI until auth check complete

  useEffect(() => {
    const checkAuth = async () => {
      try {
        //Only one call here: backend is source of truth
        const res = await getMe();
        setUser(res.data.user); // user object returned from backend
      } catch (error) {
        setUser(null); //token missing or invalid
      } finally {
        setLoading(false); //finished checking session
      }
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
