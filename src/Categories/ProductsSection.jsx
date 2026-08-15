import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';

function ProductsSection({ items, title, limit }) {
  const navigate = useNavigate();
  const displayedItems = limit ? items.slice(0, limit) : items;

  function handleViewAll() {
    navigate('/products');
  }

  return (
    <section>
      <div className="flex justify-between items-center mb-8">
        <h2 className="section-title mb-0">{title}</h2>
        <button onClick={handleViewAll} className="btn btn-outline">
          View All →
        </button>
      </div>
      <div className="products-continer grid grid-cols-2 md:grid-cols-4 gap-6">
        {displayedItems.map(function (item) {
          return <ProductCard key={item.id} item={item} />;
        })}
      </div>
    </section>
  );
}

export default ProductsSection;