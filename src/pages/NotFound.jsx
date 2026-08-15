import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-[#2d6a4f]">404</h1>
      <p className="text-xl text-gray-600 mt-4">Page not found.</p>
      <Link to="/" className="text-[#2d6a4f] hover:underline mt-4 block">
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;