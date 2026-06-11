import { ThemeSwitcher, SearchBar, ListButton } from "@/exports";

const NavDash = () => (
  <div className="flex gap-4 p-4 border-b border-white border-dashed bg-gradient">
    <SearchBar />
    <ListButton />
    <ThemeSwitcher />
  </div>
);

export default NavDash;
