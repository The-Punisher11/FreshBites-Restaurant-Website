function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search menu items..."
        value={searchTerm}
        onChange={function(e) {
          onSearchChange(e.target.value);
        }}
        className="w-full md:w-80 px-5 py-3 rounded-xl border border-[#e5e7eb] bg-white focus:outline-none focus:ring-2 focus:ring-[#2d6a4f] focus:border-transparent"
      />
      <span className="absolute right-4 top-3 text-gray-400"></span>
    </div>
  );
}

export default SearchBar;