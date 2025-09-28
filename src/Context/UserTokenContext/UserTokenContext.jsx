import { createContext, useEffect, useState } from "react";

export const TokenContext = createContext();

export default function TokenContextProvider({ children }) {
  useEffect(() => {
    if (localStorage.getItem("userToken") != null) {
      setUserToken(localStorage.getItem("userToken"));
    }
  },[]);
  const [userToken, setUserToken] = useState();

  return (
    <TokenContext.Provider value={{ userToken, setUserToken }}>
      {children}
    </TokenContext.Provider>
  );
}
