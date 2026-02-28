
// Mock product data for Tendora shop
export const products = [
  {
    id: 1,
    name: "Premium Cotton T-Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Clothing",
    trending: true,
    discount: 10,
    description: "Luxurious cotton t-shirt with a comfortable fit. Perfect for everyday wear.",
    likes: 342,
    comments: [
      { id: 1, user: "Priya S.", text: "Love the fabric quality!" },
      { id: 2, user: "Rohit M.", text: "Great fit and very comfortable." }
    ],
    reviews: [
      { id: 1, user: "Amit K.", rating: 4.5, text: "Excellent quality and stitching. Highly recommend!" }
    ]
  },
  {
    id: 2,
    name: "Wireless Bluetooth Earbuds",
    price: 2499,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Electronics",
    trending: true,
    discount: 15,
    description: "High-quality wireless earbuds with noise cancellation and long battery life.",
    likes: 516,
    comments: [
      { id: 1, user: "Vikram S.", text: "The sound quality is amazing!" },
      { id: 2, user: "Neha R.", text: "Battery lasts longer than expected." }
    ],
    reviews: []
  },
  {
    id: 3,
    name: "Designer Tote Bag",
    price: 1299,
    image: "https://images.unsplash.com/photo-1548863227-3af567fc3b27?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Accessories",
    trending: false,
    discount: 0,
    description: "Stylish tote bag with ample space for all your essentials.",
    likes: 187,
    comments: [
      { id: 1, user: "Meera J.", text: "Perfect size and beautiful design!" }
    ],
    reviews: [
      { id: 1, user: "Sanya P.", rating: 5, text: "Exceeded my expectations. Great quality and design." }
    ]
  },
  {
    id: 4,
    name: "Smart Fitness Tracker",
    price: 3499,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd6b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Electronics",
    trending: true,
    discount: 20,
    description: "Track your fitness goals with this advanced smart tracker featuring heart rate monitoring and sleep analysis.",
    likes: 421,
    comments: [
      { id: 1, user: "Rahul D.", text: "The sleep tracking feature is so accurate!" }
    ],
    reviews: []
  },
  {
    id: 5,
    name: "Handcrafted Ceramic Mug",
    price: 499,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Home & Kitchen",
    trending: false,
    discount: 5,
    description: "Beautifully crafted ceramic mug, perfect for your morning coffee or tea.",
    likes: 132,
    comments: [],
    reviews: [
      { id: 1, user: "Kavita M.", rating: 4, text: "Beautiful design and solid build quality." }
    ]
  },
  {
    id: 6,
    name: "Organic Face Serum",
    price: 899,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Beauty",
    trending: true,
    discount: 0,
    description: "Revitalize your skin with this all-natural, organic face serum.",
    likes: 267,
    comments: [
      { id: 1, user: "Ananya P.", text: "My skin feels amazing after just a week!" }
    ],
    reviews: []
  },
  {
    id: 7,
    name: "Slim Fit Denim Jeans",
    price: 1599,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Clothing",
    trending: false,
    discount: 25,
    description: "Classic slim fit jeans with a modern twist. Comfortable and stylish for any occasion.",
    likes: 214,
    comments: [],
    reviews: [
      { id: 1, user: "Rajiv S.", rating: 4.5, text: "Great fit and very comfortable. Will buy more!" }
    ]
  },
  {
    id: 8,
    name: "Aromatherapy Essential Oils Set",
    price: 1299,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Wellness",
    trending: true,
    discount: 10,
    description: "A set of 6 essential oils for aromatherapy and relaxation.",
    likes: 319,
    comments: [
      { id: 1, user: "Divya K.", text: "These oils have helped me relax after long work days!" }
    ],
    reviews: []
  },
  {
    id: 9,
    name: "Professional Chef's Knife",
    price: 1999,
    image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Home & Kitchen",
    trending: false,
    discount: 0,
    description: "High-quality stainless steel chef's knife for precision cutting and food preparation.",
    likes: 156,
    comments: [],
    reviews: [
      { id: 1, user: "Kunal M.", rating: 5, text: "Exceptional quality knife. Makes cooking a joy!" }
    ]
  },
  {
    id: 10,
    name: "Boho Style Throw Pillows",
    price: 699,
    image: "https://images.unsplash.com/photo-1584856083986-71c6d197d5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Home & Kitchen",
    trending: true,
    discount: 15,
    description: "Set of 2 decorative throw pillows in beautiful Boho patterns.",
    likes: 278,
    comments: [
      { id: 1, user: "Riya J.", text: "These pillows transformed my living room!" }
    ],
    reviews: []
  },
  {
    id: 11,
    name: "Yoga Mat with Carrying Strap",
    price: 999,
    image: "https://images.unsplash.com/photo-1527580124328-5aec21a4390c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Fitness",
    trending: false,
    discount: 5,
    description: "Eco-friendly, non-slip yoga mat with convenient carrying strap.",
    likes: 192,
    comments: [],
    reviews: [
      { id: 1, user: "Deepa T.", rating: 4, text: "Great thickness and grip. Very happy with this purchase." }
    ]
  },
  {
    id: 12,
    name: "Stainless Steel Water Bottle",
    price: 599,
    image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    category: "Lifestyle",
    trending: true,
    discount: 0,
    description: "Double-walled, vacuum insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    likes: 341,
    comments: [
      { id: 1, user: "Aarav P.", text: "Best water bottle I've owned. Keeps water cold all day!" }
    ],
    reviews: []
  }
];

export const categories = [
  "All",
  "Clothing",
  "Electronics",
  "Accessories",
  "Home & Kitchen",
  "Beauty",
  "Wellness",
  "Fitness",
  "Lifestyle"
];

// Function to get trending products
export const getTrendingProducts = () => {
  return products.filter(product => product.trending);
};

// Function to get products with discounts (offers)
export const getDiscountedProducts = () => {
  return products.filter(product => product.discount > 0);
};

// Function to get products by category
export const getProductsByCategory = (category) => {
  if (category === "All") return products;
  return products.filter(product => product.category === category);
};

// Function to get a single product by id
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};
