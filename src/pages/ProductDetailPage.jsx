
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Heart, MessageSquare, Star, ShoppingBag, ArrowLeft, Send } from 'lucide-react';
import { toast } from "sonner";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const productData = getProductById(parseInt(id));
    if (productData) {
      setProduct(productData);
      setComments(productData.comments || []);
    } else {
      // Product not found, redirect to home
      navigate('/');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleLike = () => {
    if (!isAuthenticated) {
      toast.error("Please log in to like products");
      return;
    }
    
    setIsLiked(!isLiked);
    if (product) {
      // Toggle like - in a real app, this would update the server
      setProduct({
        ...product,
        likes: isLiked ? product.likes - 1 : product.likes + 1
      });
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error("Please log in to comment");
      return;
    }
    
    if (!newComment.trim()) return;
    
    // In a real app, this would send to the server
    const newCommentObj = {
      id: Date.now(),
      user: "You",
      text: newComment.trim()
    };
    
    setComments([...comments, newCommentObj]);
    setNewComment('');
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center min-h-[50vh]">
        <div className="animate-pulse text-xl">Loading product...</div>
      </div>
    );
  }

  // Calculate discounted price if there's a discount
  const discountedPrice = product.discount 
    ? Math.round(product.price * (1 - product.discount / 100)) 
    : product.price;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-600 hover:text-tendora-secondary mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">{product.name}</h1>
          
          <div className="flex items-center mb-4">
            <span className="text-sm text-gray-500 mr-4">{product.category}</span>
            <div className="flex items-center">
              <Heart 
                className={`h-5 w-5 mr-1 ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} 
                onClick={handleLike}
              />
              <span className="text-sm text-gray-500">{product.likes} likes</span>
            </div>
          </div>

          <div className="mb-6">
            {product.discount > 0 ? (
              <div className="flex items-center">
                <span className="text-2xl font-bold text-gray-900 mr-2">₹{discountedPrice}</span>
                <span className="text-lg text-gray-500 line-through">₹{product.price}</span>
                <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2 py-0.5 rounded">
                  {product.discount}% OFF
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
            )}
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          {/* Quantity Selector */}
          <div className="flex items-center mb-6">
            <span className="mr-4 text-gray-700">Quantity:</span>
            <div className="flex border border-gray-300 rounded">
              <button 
                onClick={() => handleQuantityChange(quantity - 1)}
                className="px-3 py-1 bg-gray-100 text-gray-600"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="px-4 py-1 border-x border-gray-300">{quantity}</span>
              <button 
                onClick={() => handleQuantityChange(quantity + 1)}
                className="px-3 py-1 bg-gray-100 text-gray-600"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            className="btn-primary flex items-center justify-center w-full mb-4"
          >
            <ShoppingBag className="h-5 w-5 mr-2" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews and Comments Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <MessageSquare className="h-5 w-5 mr-2" /> Comments
        </h2>
        
        {/* Comment Form */}
        <form onSubmit={handleAddComment} className="mb-6">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={isAuthenticated ? "Add a comment..." : "Login to comment"}
              disabled={!isAuthenticated}
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-tendora-secondary"
            />
            <button 
              type="submit" 
              disabled={!isAuthenticated || !newComment.trim()} 
              className="btn-primary flex items-center"
            >
              <Send className="h-4 w-4 mr-1" /> Post
            </button>
          </div>
        </form>
        
        {/* Comments List */}
        <div className="space-y-4">
          {comments.length > 0 ? (
            comments.map(comment => (
              <div key={comment.id} className="border-b border-gray-100 pb-3">
                <div className="font-medium text-gray-800">{comment.user}</div>
                <p className="text-gray-600">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No comments yet. Be the first to comment!</p>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Star className="h-5 w-5 mr-2" /> Reviews
          </h2>
          
          <div className="space-y-4">
            {product.reviews.map(review => (
              <div key={review.id} className="border-b border-gray-100 pb-3">
                <div className="flex items-center mb-1">
                  <div className="font-medium text-gray-800 mr-2">{review.user}</div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="ml-1 text-gray-600">{review.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
