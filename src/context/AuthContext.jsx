import { createContext, useEffect, useState } from "react";
import { getMe, logoutUser } from "../api/authapi";

//Create the context
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Store logged in user
  const [loading, setLoading] = useState(true); // Controls UI until auth check complete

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
  useEffect(() => {
    checkAuth();
  }, []);

  const logout = async () => {
    await logoutUser(); //delete cookie
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
