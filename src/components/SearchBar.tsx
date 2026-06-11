"use client";
import { useContext } from "react";
import { Context } from "@/exports";

const SearchBar = () => {
  const context = useContext(Context);
  if (!context) return null;
  const { setGlobalSearch } = context;

  return (
    <input
      type="search"
      placeholder="Search here..."
      onChange={(e) => setGlobalSearch(e.target.value)}
      className="text-white w-full"
      style={{ borderColor: "white", borderWidth: 1 }}
    />
  );
};

export default SearchBar;
