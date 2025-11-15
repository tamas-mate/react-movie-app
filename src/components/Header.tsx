import Search from "./Search";

import type { HeaderProps } from "../types";

const Header = ({ searchTerm, setSearchTerm }: HeaderProps) => {
  return (
    <header>
      <img src="/hero.png" alt="Hero Banner" />
      <h1>
        Find <span className="text-gradient">Movies</span> You'll Enjoy
      </h1>
      <Search searchTerm={searchTerm} onSearch={setSearchTerm} />
    </header>
  );
};

export default Header;
