import { useState, useEffect } from 'react';
import { getMenuItems, getCategories } from '../services/api';
import Hero from '../Categories/Hero';
import CategoriesSection from '../Categories/CategoriesSection';
import ProductsSection from '../Categories/ProductsSection';

function Home() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    async function fetchData() {
      let itemsData = await getMenuItems();
      let categoriesData = await getCategories();
      setItems(itemsData);
      setCategories(categoriesData);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading our fresh menu...</div>;
  }

  return (
    <>
      <Hero />
      <CategoriesSection categories={categories} />
      <ProductsSection items={items} title="Popular Picks" limit={4} />
    </>
  );
}

export default Home;