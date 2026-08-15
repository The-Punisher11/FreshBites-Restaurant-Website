import { useNavigate } from 'react-router-dom';

function CategoryCard({ category, icon }) {
  const navigate = useNavigate();

  function handleClick() {
    navigate('/products?category=' + category);
  }

  return (
    <div onClick={handleClick} className="category-card bg-white shadow-sm cursor-pointer">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-semibold text-lg">{category}</div>
    </div>
  );
}

export default CategoryCard;