"use client";

import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();
const ContextProvider = ({ children }) => {
  const [mode, setMode] = useState("dark");

  const toggle = () => {
    setMode((prev) => (prev == "dark" ? "light" : "dark"));
  };

  return (
    <AppContext.Provider value={{ toggle, mode }}>
      <section className={`theme ${mode}`}>{children}</section>
    </AppContext.Provider>
  );
};

export const useContextApp = () => {
  return useContext(AppContext);
};

export default ContextProvider;
