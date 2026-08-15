import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate();

  function handleViewMenu() {
    navigate('/products');
  }

  function handleOrderNow() {
    navigate('/products');
  }

  return (
    <section className="hero flex flex-col md:flex-row items-center gap-8 my-10 bg-liner-to-r from-[#f8f4f0] to-[#e8f0e8] rounded-3xl p-8">
      <div className="hero-text max-w-lg">
        <span className="text-[#2d6a4f] font-semibold text-sm uppercase tracking-wider">
           Menu
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 text-[#1b4332]">
          Premium Taste <span className="text-[#2d6a4f]">In Every Bite</span>
        </h1>
        <p className="text-gray-600 my-4 text-lg">
          Fresh and Healthy Delicious Meals.
          From Salads To Hearty Warm Bowls, We Have Got Something For Everyone.
        </p>
        <div className="cta-btns flex gap-4">
          <button onClick={handleOrderNow} className="btn btn-primary">
            Order Now →
          </button>
          <button onClick={handleViewMenu} className="btn btn-outline">
            View Menu
          </button>
        </div>
      </div>
      <img
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop"
        alt="Fresh food"
        className="w-full md:w-1/2 rounded-2xl shadow-lg object-cover h-64 md:h-auto"
      />
    </section>
  );
}

export default Hero;