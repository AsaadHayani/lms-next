"use client";
import { createContext, useState, ReactNode } from "react";

interface AppContextProps {
  globalSearch: string;
  setGlobalSearch: (value: string) => void;
}

export const Context = createContext<AppContextProps | undefined>(undefined);

const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [globalSearch, setGlobalSearch] = useState<string>("");

  return (
    <Context.Provider
      value={{
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
