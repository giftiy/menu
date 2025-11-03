const menuData = [
  // ===== BREAKFAST =====
  {
    id: 1,
    name: "Breakfast Special",
    description: "Delicious eggs and toast",
    category: "breakfast",
    price: 50,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/47/0a/57/470a5707c29ce39c3af15cc829d8d1c9.jpg",
    is_vegetarian: true
  },
  {
    id: 2,
    name: "Pancakes Stack",
    description: "Fluffy pancakes with syrup",
    category: "breakfast",
    price: 45,
    currency: "ETB",
    image: "https://i.pinimg.com/736x/a7/c1/9c/a7c19c286bea1c21a4138310cb85dd03.jpg",
    is_vegetarian: true
  },
  {
    id: 3,
    name: "Fruit Bowl",
    description: "Seasonal fresh fruits",
    category: "breakfast",
    price: 35,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/e6/62/d3/e662d388960b31f62f51a216425e454d.jpg",
    is_vegetarian: true
  },
  {
    id: 4,
    name: "Omelette Delight",
    description: "Cheese and vegetable omelette",
    category: "breakfast",
    price: 55,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/95/18/f5/9518f5cc7f934563ffbe858312fa0176.jpg",
    is_vegetarian: true
  },

  // ===== LUNCH =====
  {
    id: 5,
    name: "Lunch Combo",
    description: "Rice, salad, and chicken",
    category: "lunch",
    price: 80,
    currency: "ETB",
    image: "https://i.pinimg.com/736x/d4/98/97/d49897511fba071c026ab5ecd0718aaf.jpg",
    is_vegetarian: false
  },
  {
    id: 6,
    name: "Vegetable Pasta",
    description: "Creamy pasta with vegetables",
    category: "lunch",
    price: 70,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/63/65/f8/6365f88660ed20b86e8b12498fcd4b3a.jpg",
    is_vegetarian: true
  },
  {
    id: 7,
    name: "Grilled Chicken Salad",
    description: "Healthy salad with grilled chicken",
    category: "lunch",
    price: 75,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/dd/61/29/dd6129be5b441d59859eb053c3075fc7.jpg",
    is_vegetarian: false
  },
  {
    id: 8,
    name: "Veggie Wrap",
    description: "Whole wheat wrap with fresh veggies",
    category: "lunch",
    price: 60,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/b5/9e/76/b59e76ba0980d92413a0ed8add3b5f90.jpg",
    is_vegetarian: true
  },

  // ===== DINNER =====
  {
    id: 9,
    name: "Grilled Fish",
    description: "Freshly grilled fish with herbs",
    category: "dinner",
    price: 120,
    currency: "ETB",
    image: "https://i.pinimg.com/1200x/1d/e8/b7/1de8b7f68adda0c2c53f4bd5bcd9cafa.jpg",
    is_vegetarian: false
  },
  {
    id: 10,
    name: "Steak & Veggies",
    description: "Juicy steak with seasonal vegetables",
    category: "dinner",
    price: 150,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?steak,dinner",
    is_vegetarian: false
  },
  {
    id: 11,
    name: "Vegetable Curry",
    description: "Spicy vegetable curry with rice",
    category: "dinner",
    price: 85,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?curry,vegetables",
    is_vegetarian: true
  },
  {
    id: 12,
    name: "Spaghetti Bolognese",
    description: "Classic spaghetti with meat sauce",
    category: "dinner",
    price: 90,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?spaghetti,meat",
    is_vegetarian: false
  },

  // ===== DRINKS =====
  {
    id: 13,
    name: "Fruit Juice",
    description: "Fresh orange juice",
    category: "drinks",
    price: 20,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?orange,juice",
    is_vegetarian: true
  },
  {
    id: 14,
    name: "Cappuccino",
    description: "Creamy coffee with froth",
    category: "drinks",
    price: 25,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?cappuccino,coffee",
    is_vegetarian: true
  },
  {
    id: 15,
    name: "Green Tea",
    description: "Refreshing green tea",
    category: "drinks",
    price: 15,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?green,tea",
    is_vegetarian: true
  },
  {
    id: 16,
    name: "Lemonade",
    description: "Cool lemon drink",
    category: "drinks",
    price: 18,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?lemonade,drink",
    is_vegetarian: true
  },

  // ===== DESSERTS =====
  {
    id: 17,
    name: "Chocolate Cake",
    description: "Rich chocolate cake slice",
    category: "desserts",
    price: 40,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?chocolate,cake",
    is_vegetarian: true
  },
  {
    id: 18,
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream with toppings",
    category: "desserts",
    price: 35,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?icecream,sundae",
    is_vegetarian: true
  },
  {
    id: 19,
    name: "Fruit Tart",
    description: "Fresh fruit tart with cream",
    category: "desserts",
    price: 45,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?fruit,tart",
    is_vegetarian: true
  },
  {
    id: 20,
    name: "Cheesecake",
    description: "Classic creamy cheesecake",
    category: "desserts",
    price: 50,
    currency: "ETB",
    image: "https://source.unsplash.com/400x300/?cheesecake",
    is_vegetarian: true
  }
];

export default menuData;
