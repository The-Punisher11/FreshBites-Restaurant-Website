import CategoryCard from './CategoryCard';

function CategoriesSection({ categories }) {
  const categoryIcons = {
    'Salads': '🥗',
    'Warm Bowls': '🍲',
    'Sides': '🍟',
    'Drinks': '🥤',
    'Desserts': '🍰'
  };

  return (
    <section>
      <h2 className="section-title">Our Categories</h2>
      <div className="categories grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {categories.map(function (cat) {
          return <CategoryCard key={cat} category={cat} icon={categoryIcons[cat] || '🍽️'} />;
        })}
      </div>
    </section>
  );
}

export default CategoriesSection;