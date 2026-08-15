function getSeedData() {
  return [
    // ===== SALADS =====
    {
      id: 1,
      name: "Kale Caesar Salad",
      description: "Roasted chicken, tomatoes, parmesan crisps, shaved parmesan, shredded kale, chopped romaine, lime squeeze, caesar dressing",
      price: 14.99,
      category: "Salads",
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
      rating: 4.8
    },
    {
      id: 2,
      name: "Guacamole Greens",
      description: "Roasted chicken, avocado, tomatoes, red onions, shredded cabbage, tortilla chips, spring mix, chopped romaine, lime cilantro jalapeño vinaigrette",
      price: 15.99,
      category: "Salads",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
      rating: 4.9
    },
    // ===== WARM BOWLS =====
    {
      id: 3,
      name: "Mediterranean Bowl",
      description: "Grilled chicken, hummus, tabbouleh, cucumber, tomatoes, olives, feta cheese, mixed greens",
      price: 16.99,
      category: "Warm Bowls",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
      rating: 4.7
    },
    {
      id: 4,
      name: "Buffalo Chicken Bowl",
      description: "Blackened chicken, pickled carrots + celery, tomatoes, cilantro, blue cheese, zatar breadcrumbs, shredded kale, chopped romaine, sweetgreen hot sauce",
      price: 17.99,
      category: "Warm Bowls",
      image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop",
      rating: 4.6
    },
    {
      id: 5,
      name: "Harvest Bowl",
      description: "Roasted chicken, sweet potatoes, apples, goat cheese, toasted almonds, wild rice, mixed greens, balsamic vinaigrette",
      price: 15.99,
      category: "Warm Bowls",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
      rating: 4.8
    },
    {
      id: 6,
      name: "Spicy Thai Bowl",
      description: "Grilled chicken, coconut rice, edamame, carrots, cucumber, peanuts, spicy Thai dressing",
      price: 16.99,
      category: "Warm Bowls",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
      rating: 4.7
    },
    // ===== SIDES =====
    {
      id: 7,
      name: "Doritos Fries",
      description: "Crispy sweet potato fries served with chipotle aioli dipping sauce",
      price: 6.99,
      category: "Sides",
      image: "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=400&h=300&fit=crop",
      rating: 4.5
    },
    {
      id: 8,
      name: "Garlic Parmesan Bread",
      description: "Warm toasted bread with garlic butter, parmesan cheese, and herbs",
      price: 5.99,
      category: "Sides",
      image: "https://placehold.co/400x300",
      rating: 4.4
    },
    {
      id: 9,
      name: "Avocado Toast",
      description: "Sourdough toast topped with smashed avocado, cherry tomatoes, and sea salt",
      price: 8.99,
      category: "Sides",
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=400&h=300&fit=crop",
      rating: 4.6
    },
    // ===== DRINKS =====
    {
      id: 10,
      name: "Fresh Lemonade",
      description: "Hand-squeezed lemonade with a hint of mint and honey",
      price: 4.99,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
      rating: 4.3
    },
    {
      id: 11,
      name: "Iced Matcha Latte",
      description: "Ceremonial grade matcha with oat milk and a touch of honey",
      price: 5.99,
      category: "Drinks",
      image: "https://placehold.co/400x300",
      rating: 4.7
    },
    {
      id: 12,
      name: "Cold Brew Coffee",
      description: "Smooth cold brew coffee served over ice with oat milk option",
      price: 5.99,
      category: "Drinks",
      image: "https://placehold.co/400x300",
      rating: 4.4
    },
    // ===== DESSERTS =====
    {
      id: 13,
      name: "Chocolate Chip Cookie",
      description: "Warm, gooey chocolate chip cookie with sea salt",
      price: 3.99,
      category: "Desserts",
      image: "https://placehold.co/400x300",
      rating: 4.8
    },
    {
      id: 14,
      name: "Cheesecake",
      description: "Creamy New York style cheesecake with berry compote",
      price: 6.99,
      category: "Desserts",
      image: "https://placehold.co/400x300",
      rating: 4.9
    },
    {
      id: 15,
      name: "Fruit Tart",
      description: "Buttery tart shell filled with vanilla custard and fresh seasonal fruits",
      price: 5.99,
      category: "Desserts",
      image: "https://placehold.co/400x300",
      rating: 4.6
    }
  ];
}

function initDatabase() {
  let data = localStorage.getItem('menuItems');
  if (!data) {
    localStorage.setItem('menuItems', JSON.stringify(getSeedData()));
  }
}

async function getMenuItems() {
  try {
    initDatabase();
    await new Promise(resolve => setTimeout(resolve, 400));
    let data = localStorage.getItem('menuItems');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function getCategories() {
  try {
    await new Promise(resolve => setTimeout(resolve, 200));
    return ["Salads", "Warm Bowls", "Sides", "Drinks", "Desserts"];
  } catch (error) {
    return [];
  }
}

async function getMenuItemById(id) {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    let items = JSON.parse(localStorage.getItem('menuItems'));
    let item = items.find(function(item) {
      return item.id === id;
    });
    return item || null;
  } catch (error) {
    return null;
  }
}

export { getMenuItems, getCategories, getMenuItemById };