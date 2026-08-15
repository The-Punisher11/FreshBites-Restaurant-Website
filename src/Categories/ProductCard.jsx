import { Link } from 'react-router-dom';
import useCart from '../hooks/UseCart';

function ProductCard({ item }) {
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(item);
  }

  return (
    <article className="product-card">
      <Link to={`/products/${item.id}`}>
        <img
          src={item.image}
          alt={item.name}
          className="h-48 w-full object-cover rounded-xl hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <h3 className="font-bold text-lg truncate">{item.name}</h3>
      <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>
      <div className="flex items-center justify-between mt-1">
        <span className="font-bold text-[#2d6a4f] text-lg">${item.price.toFixed(2)}</span>
        <span className="text-sm text-yellow-500">⭐ {item.rating}</span>
      </div>
      <button onClick={handleAddToCart} className="btn btn-primary w-full">
        Add to Cart 🛒
      </button>
    </article>
  );
}

export default ProductCard;