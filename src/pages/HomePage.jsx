
import React, { useState, useEffect } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { getProductsByCategory, getTrendingProducts, getDiscountedProducts } from '../data/products';
import { ArrowRight, Home, TrendingUp, Gift, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [offerProducts, setOfferProducts] = useState([]);
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState([]);
  const [unboughtTrending, setUnboughtTrending] = useState([]);
  const [unboughtOffers, setUnboughtOffers] = useState([]);
  const [needsReview, setNeedsReview] = useState(null);
  const { currentUser } = useAuth();

  useEffect(() => {
    // Get products based on selected category
    setProducts(getProductsByCategory(selectedCategory));
    
    // Get trending products for showcase
    setTrendingProducts(getTrendingProducts().slice(0, 4));
    
    // Get products with offers for showcase
    setOfferProducts(getDiscountedProducts().slice(0, 4));
    
    // Simulate recently viewed products (in a real app, this would be stored in user data)
    const mockRecentlyViewed = [1, 3, 5, 8].map(id => 
      getProductsByCategory('All').find(p => p.id === id)
    ).filter(Boolean);
    setRecentlyViewedProducts(mockRecentlyViewed);
    
    // Simulate unbought but trending products
    setUnboughtTrending(getTrendingProducts().slice(2, 6));
    
    // Simulate unbought but now on offer
    setUnboughtOffers(getDiscountedProducts().slice(1, 5));
    
    // Simulate a product that needs review
    setNeedsReview(getProductsByCategory('All').find(p => p.id === 2));
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <Tabs defaultValue="home" className="w-full">
        <TabsList className="w-full mb-6 grid grid-cols-4 h-auto">
          <TabsTrigger value="home" className="flex flex-col items-center py-3">
            <Home className="h-5 w-5 mb-1" />
            <span>Home 🏡</span>
          </TabsTrigger>
          <TabsTrigger value="trending" className="flex flex-col items-center py-3">
            <TrendingUp className="h-5 w-5 mb-1" />
            <span>Trending 🔥</span>
          </TabsTrigger>
          <TabsTrigger value="offers" className="flex flex-col items-center py-3">
            <Gift className="h-5 w-5 mb-1" />
            <span>Offers 🎁</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex flex-col items-center py-3">
            <User className="h-5 w-5 mb-1" />
            <span>Profile 👤</span>
          </TabsTrigger>
        </TabsList>
        
        {/* HOME TAB CONTENT */}
        <TabsContent value="home" className="space-y-8">
          {/* Hero Section */}
          <div className="bg-tendora-primary rounded-xl p-6 md:p-12 mb-8 relative overflow-hidden">
            <div className="max-w-lg relative z-10">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Discover Trending Products at Tendora
              </h1>
              <p className="text-gray-600 mb-6">
                Explore our curated collection of unique and high-quality products. 
                From fashion to electronics, we have everything you need.
              </p>
              <Link to="/trending" className="btn-primary inline-flex items-center">
                Shop Trending <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
            <div className="absolute right-0 bottom-0 opacity-10 md:opacity-20">
              <svg width="400" height="400" viewBox="0 0 200 200">
                <path
                  fill="#0F9E99"
                  d="M42.7,-76.4C53.8,-69.2,60.3,-53.9,69.2,-39.7C78.1,-25.5,89.5,-12.7,89.9,0.3C90.4,13.2,79.9,26.5,69.6,38.2C59.3,49.9,49.1,60.1,37.1,65.7C25.1,71.3,12.5,72.4,-0.5,73.2C-13.5,74.1,-27.1,74.6,-38.8,69.1C-50.5,63.5,-60.3,51.9,-65.7,39.1C-71.1,26.2,-72,13.1,-73.5,-1C-75.1,-15.1,-77.3,-30.2,-71.4,-41.2C-65.6,-52.2,-51.8,-59.2,-38.4,-65.5C-24.9,-71.7,-12.5,-77.3,1.9,-80.6C16.2,-83.9,32.5,-84.7,42.7,-76.4Z"
                  transform="translate(100 100)"
                />
              </svg>
            </div>
          </div>
          
          {/* Recently Viewed Section */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recently Viewed</h2>
            {recentlyViewedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {recentlyViewedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-gray-500">
                  You haven't viewed any products recently.
                </CardContent>
              </Card>
            )}
          </section>
          
          {/* Review Prompt Section - If a product needs review */}
          {needsReview && (
            <section className="mb-8">
              <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Share Your Thoughts</h2>
                <p className="text-gray-600 mb-4">How was your experience with the {needsReview.name}?</p>
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 overflow-hidden rounded-md">
                    <img src={needsReview.image} alt={needsReview.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-medium">{needsReview.name}</h3>
                    <Link 
                      to={`/product/${needsReview.id}`} 
                      className="text-tendora-secondary text-sm hover:underline"
                    >
                      Add a review
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Trending Products Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Trending Now</h2>
              <Link to="/trending" className="text-tendora-secondary font-medium hover:underline flex items-center">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {trendingProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* Special Offers Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Special Offers</h2>
              <Link to="/offers" className="text-tendora-secondary font-medium hover:underline flex items-center">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {offerProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          {/* All Products Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Browse Products</h2>
            <CategoryFilter 
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </TabsContent>
        
        {/* TRENDING TAB CONTENT */}
        <TabsContent value="trending" className="space-y-8">
          <div className="bg-tendora-primary rounded-xl p-6 md:p-10 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Trending Products 🔥</h1>
            <p className="text-gray-600">Discover what's hot and in-demand right now.</p>
          </div>
          
          {/* Recent Trending Products */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recent Trending Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {trendingProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          
          {/* Unbought but Trending Products */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">You Might Be Interested</h2>
            <p className="text-gray-600 mb-4">These trending products match your browsing history</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {unboughtTrending.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          
          {/* Category-Based Trends */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Category-Based Trends</h2>
            <div className="space-y-8">
              {['Clothing', 'Electronics', 'Home & Kitchen'].map(category => (
                <div key={category}>
                  <h3 className="text-xl font-medium text-gray-800 mb-4">Trending in {category}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {getTrendingProducts().filter(p => p.category === category).slice(0, 4).map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </TabsContent>
        
        {/* OFFERS TAB CONTENT */}
        <TabsContent value="offers" className="space-y-8">
          <div className="bg-red-50 rounded-xl p-6 md:p-10 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Special Offers 🎁</h1>
            <p className="text-gray-600">Great deals and discounts on your favorite products.</p>
          </div>
          
          {/* Discounts on Recently Viewed Items */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Discounts on Recently Viewed</h2>
            {recentlyViewedProducts.filter(p => p.discount > 0).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {recentlyViewedProducts.filter(p => p.discount > 0).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-gray-500">
                  No discounts available on your recently viewed items.
                </CardContent>
              </Card>
            )}
          </section>
          
          {/* Unbought Items Now on Offer */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Special Deals for You</h2>
            <p className="text-gray-600 mb-4">Items you've viewed are now on sale!</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {unboughtOffers.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          
          {/* Category-Wise Offers */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Category-Wise Offers</h2>
            <div className="space-y-8">
              {['Clothing', 'Electronics', 'Home & Kitchen'].map(category => (
                <div key={category}>
                  <h3 className="text-xl font-medium text-gray-800 mb-4">Offers in {category}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {getDiscountedProducts().filter(p => p.category === category).slice(0, 4).map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </TabsContent>
        
        {/* PROFILE TAB CONTENT */}
        <TabsContent value="profile" className="space-y-8">
          {currentUser ? (
            <>
              <div className="bg-tendora-primary rounded-xl p-6 md:p-10 mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">My Profile 👤</h1>
                <p className="text-gray-600">Manage your account and view your orders</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* User Information */}
                <div className="md:col-span-1">
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-center mb-6">
                      <div className="h-24 w-24 rounded-full bg-tendora-secondary flex items-center justify-center">
                        <User className="h-12 w-12 text-white" />
                      </div>
                    </div>
                    
                    <h2 className="text-xl font-semibold text-center mb-6">{currentUser.name}</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <span className="text-sm text-gray-500">Email</span>
                        <p className="font-medium">{currentUser.email}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Age</span>
                        <p className="font-medium">{currentUser.age}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Gender</span>
                        <p className="font-medium">{currentUser.gender}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">User ID</span>
                        <p className="font-medium">#{currentUser.id}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Order History */}
                <div className="md:col-span-2">
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Shopping History</h2>
                    
                    {/* Sample order history - In a real app, this would come from the user's data */}
                    <div className="space-y-6">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex flex-wrap justify-between items-center mb-4">
                          <div>
                            <h3 className="font-medium">Order #ORD12345</h3>
                            <p className="text-sm text-gray-500">April 15, 2023</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              Delivered
                            </span>
                            <p className="font-medium mt-1">₹2,599</p>
                          </div>
                        </div>
                        
                        <div className="divide-y divide-gray-100">
                          <div className="py-2 flex justify-between">
                            <div>
                              <p className="font-medium">Wireless Bluetooth Earbuds</p>
                              <p className="text-sm text-gray-500">Qty: 1</p>
                            </div>
                            <div className="text-right">
                              <p>₹2,599</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex flex-wrap justify-between items-center mb-4">
                          <div>
                            <h3 className="font-medium">Order #ORD12344</h3>
                            <p className="text-sm text-gray-500">March 22, 2023</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                              Delivered
                            </span>
                            <p className="font-medium mt-1">₹1,798</p>
                          </div>
                        </div>
                        
                        <div className="divide-y divide-gray-100">
                          <div className="py-2 flex justify-between">
                            <div>
                              <p className="font-medium">Premium Cotton T-Shirt</p>
                              <p className="text-sm text-gray-500">Qty: 2</p>
                            </div>
                            <div className="text-right">
                              <p>₹1,299</p>
                            </div>
                          </div>
                          <div className="py-2 flex justify-between">
                            <div>
                              <p className="font-medium">Handcrafted Ceramic Mug</p>
                              <p className="text-sm text-gray-500">Qty: 1</p>
                            </div>
                            <div className="text-right">
                              <p>₹499</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Please Login to View Your Profile</h2>
              <Link to="/login" className="btn-primary">
                Login Now
              </Link>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HomePage;
