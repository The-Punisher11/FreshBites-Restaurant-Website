import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import SearchBar from './SearchBar';

function ProductsList({ items, categories, initialCategory }) {
  const [filteredItems, setFilteredItems] = useState(items);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(function () {
    let result = items;

    if (selectedCategory !== 'All') {
      result = result.filter(function (item) {
        return item.category === selectedCategory;
      });
    }

    if (searchTerm.trim() !== '') {
      result = result.filter(function (item) {
        return item.name.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    setFilteredItems(result);
  }, [selectedCategory, searchTerm, items]);

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold text-[#2d6a4f]">Our Menu</h2>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={function () { setSelectedCategory('All'); }}
          className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
            selectedCategory === 'All'
              ? 'bg-[#2d6a4f] text-white'
              : 'bg-white border border-[#e5e7eb] hover:bg-[#f8f4f0]'
          }`}
        >
          All
        </button>
        {categories.map(function (cat) {
          return (
            <button
              key={cat}
              onClick={function () { setSelectedCategory(cat); }}
              className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#2d6a4f] text-white'
                  : 'bg-white border border-[#e5e7eb] hover:bg-[#f8f4f0]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <p className="text-gray-500 mb-4">
        Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
      </p>

      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500">No items found</p>
          <p className="text-gray-400">Try adjusting your search or filter</p>
        </div>
      ) : (
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredItems.map(function (item) {
            return <ProductCard key={item.id} item={item} />;
          })}
        </section>
      )}
    </div>
  );
}

export default ProductsList;