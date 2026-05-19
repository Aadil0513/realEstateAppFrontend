import { createContext, useEffect, useState } from "react";

// Context create karein
export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  // LocalStorage se data check karein taake page refresh par user na urray
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const updateUser = (data) => {
    setCurrentUser(data);
  };

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(currentUser));
  }, [currentUser]);

  return (
    /* 
       FIX: Yahan 'value' prop lazmi hona chahiye. 
       Iske baghair useContext undefined return karega.
    */
    <AuthContext.Provider value={{ currentUser, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};