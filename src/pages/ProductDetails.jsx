import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMenuItemById } from '../services/api';
import useCart from '../hooks/UseCart';

function ProductDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(function () {
    async function fetchItem() {
      let data = await getMenuItemById(parseInt(id));
      setItem(data);
      setLoading(false);
    }
    fetchItem();
  }, [id]);

  function handleAddToCart() {
    if (item) {
      addToCart(item);
    }
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading item details...</div>;
  }

  if (!item) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-600">Item not found</h2>
        <Link to="/products" className="text-[#2d6a4f] hover:underline mt-4 block">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <Link to="/products" className="text-[#2d6a4f] hover:underline mb-6 block">← Back to Menu</Link>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2">
            <img src={item.image} alt={item.name} className="w-full h-80 md:h-full object-cover" />
          </div>
          <div className="p-8 md:w-1/2 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#f8f4f0] text-[#2d6a4f] px-3 py-1 rounded-full text-sm font-medium mb-3">{item.category}</span>
              <h2 className="text-3xl font-bold text-[#1b4332]">{item.name}</h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-500 text-xl">⭐</span>
                <span className="font-semibold">{item.rating}</span>
                <span className="text-gray-400">/ 5.0</span>
              </div>
              <p className="text-gray-600 mt-4 leading-relaxed">{item.description}</p>
              <p className="text-3xl font-bold text-[#2d6a4f] mt-6">${item.price.toFixed(2)}</p>
            </div>
            <button onClick={handleAddToCart} className="btn btn-primary mt-6 w-full py-4 text-lg">
              Add to Cart 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;