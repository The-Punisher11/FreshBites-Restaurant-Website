import { Link } from 'react-router-dom';
import useCart from '../hooks/UseCart';

function Header() {
  const { cart } = useCart();

  let totalItems = 0;
  for (let i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].quantity;
  }

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 border-b border-[#e5e7eb]">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-bold text-[#2d6a4f] hover:text-[#1b4332] transition">
           FreshBites
        </Link>
        <nav className="flex items-center gap-8">
          <ul className="flex gap-6 list-none">
            <li>
              <Link to="/" className="hover:text-[#2d6a4f] transition font-medium">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-[#2d6a4f] transition font-medium">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#2d6a4f] transition font-medium">
                About
              </Link>
            </li>
            <li>
              <Link to="/team" className="hover:text-[#2d6a4f] transition font-medium">
                Team
              </Link>
            </li>
          </ul>
          <Link to="/cart" className="btn btn-primary">
            🛒 Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;