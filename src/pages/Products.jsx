import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMenuItems, getCategories } from '../services/api';
import ProductsList from '../Categories/ProductsList';

function Products() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const initialCategory = params.get('category') || 'All';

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

  return <ProductsList items={items} categories={categories} initialCategory={initialCategory} />;
}

export default Products;