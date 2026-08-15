import { Link } from 'react-router-dom';
import useCart  from '../hooks/UseCart';
import OrderSummary from '../Categories/OrderSummary';

function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].quantity;
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-600">Your cart is empty</h2>
        <p className="text-gray-400 mt-2">No Items Added Yet.</p>
        <Link to="/products" className="text-[#2d6a4f] hover:underline mt-4 block">
          Browse our menu →
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h2 className="text-3xl font-bold text-[#2d6a4f] mb-6">Your Cart</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 bg-white rounded-2xl shadow-lg overflow-hidden">
          <ul className="divide-y divide-[#e5e7eb]">
            {cart.map(function (item) {
              return (
                <li key={item.id} className="flex flex-col md:flex-row items-center gap-4 p-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-gray-500">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={function () {
                        updateQuantity(item.id, item.quantity - 1);
                      }}
                      className="w-8 h-8 rounded-full border border-[#e5e7eb] hover:bg-[#f8f4f0] transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={function () {
                        updateQuantity(item.id, item.quantity + 1);
                      }}
                      className="w-8 h-8 rounded-full border border-[#e5e7eb] hover:bg-[#f8f4f0] transition"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={function () {
                      removeFromCart(item.id);
                    }}
                    className="text-red-500 hover:text-red-700 hover:underline transition"
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:w-80">
          <OrderSummary items={cart} />
          <div className="flex gap-3 mt-4">
            <button
              onClick={clearCart}
              className="flex-1 bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition font-medium"
            >
              Clear Cart
            </button>
            <button className="flex-1 bg-[#2d6a4f] text-white px-6 py-3 rounded-xl hover:bg-[#1b4332] transition font-medium">
              Checkout →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;