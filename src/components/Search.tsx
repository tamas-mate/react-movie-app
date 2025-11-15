import type { SearchProps } from "../types";

const Search = ({ searchTerm, onSearch }: SearchProps) => {
  return (
    <div className="search">
      <div>
        <img src="/search.svg" alt="Search" />
        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
