
import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { toast } from "sonner";
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { CreditCard, IndianRupee, Smartphone } from 'lucide-react';

const CheckoutForm = ({ onClose }) => {
  const { clearCart, getCartTotal } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phoneNumber: '',
    email: '',
    address: '',
    paymentMethod: 'cod'
  });
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
    
    // Clear error when field is being edited
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.age.trim()) errors.age = "Age is required";
    else if (isNaN(formData.age) || parseInt(formData.age) < 18) errors.age = "Age must be at least 18";
    if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phoneNumber)) errors.phoneNumber = "Phone number must be 10 digits";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Email is invalid";
    if (!formData.address.trim()) errors.address = "Address is required";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (formData.paymentMethod === 'cod') {
      // For COD, directly place the order
      placeOrder();
    } else {
      // For other payment methods, show additional payment form or redirect
      handlePaymentMethodCheckout();
    }
  };

  const placeOrder = () => {
    // In a real app, you would send this data to your backend
    toast.success("Order placed successfully!");
    clearCart();
    navigate('/');
    if (onClose) onClose();
  };

  const handlePaymentMethodCheckout = () => {
    // In a real app, this would redirect to a payment gateway or show payment form
    toast.success("Redirecting to payment gateway...");
    // Simulate payment processing
    setTimeout(() => {
      placeOrder();
    }, 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Checkout Details</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              className={formErrors.name ? "border-red-500" : ""}
            />
            {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
          </div>
          
          <div>
            <Label htmlFor="age">Age</Label>
            <Input 
              id="age" 
              name="age" 
              type="number" 
              value={formData.age} 
              onChange={handleChange}
              className={formErrors.age ? "border-red-500" : ""}
            />
            {formErrors.age && <p className="text-red-500 text-sm mt-1">{formErrors.age}</p>}
          </div>
          
          <div>
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input 
              id="phoneNumber" 
              name="phoneNumber" 
              value={formData.phoneNumber} 
              onChange={handleChange}
              className={formErrors.phoneNumber ? "border-red-500" : ""}
            />
            {formErrors.phoneNumber && <p className="text-red-500 text-sm mt-1">{formErrors.phoneNumber}</p>}
          </div>
          
          <div>
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              value={formData.email} 
              onChange={handleChange}
              className={formErrors.email ? "border-red-500" : ""}
            />
            {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
          </div>
        </div>
        
        <div className="mb-6">
          <Label htmlFor="address">Shipping Address</Label>
          <Textarea 
            id="address" 
            name="address" 
            value={formData.address} 
            onChange={handleChange}
            className={formErrors.address ? "border-red-500" : ""}
            rows={3}
          />
          {formErrors.address && <p className="text-red-500 text-sm mt-1">{formErrors.address}</p>}
        </div>
        
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-2">Payment Method</h3>
          <RadioGroup 
            value={formData.paymentMethod} 
            onValueChange={(value) => setFormData({...formData, paymentMethod: value})}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-gray-50">
              <RadioGroupItem value="cod" id="cod" />
              <Label htmlFor="cod" className="flex items-center cursor-pointer">
                <IndianRupee className="mr-2 h-5 w-5" />
                Cash on Delivery
              </Label>
            </div>
            
            <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-gray-50">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex items-center cursor-pointer">
                <CreditCard className="mr-2 h-5 w-5" />
                Credit/Debit Card
              </Label>
            </div>
            
            <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:bg-gray-50">
              <RadioGroupItem value="upi" id="upi" />
              <Label htmlFor="upi" className="flex items-center cursor-pointer">
                <Smartphone className="mr-2 h-5 w-5" />
                UPI/GPay
              </Label>
            </div>
          </RadioGroup>
        </div>
        
        <div className="font-semibold text-lg mb-4">
          Total Amount: ₹{getCartTotal() + (getCartTotal() > 1000 ? 0 : 100)}
        </div>
        
        <div className="flex justify-end">
          <Button 
            type="button" 
            variant="outline" 
            className="mr-2"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button type="submit">
            {formData.paymentMethod === 'cod' ? 'Place Order' : 'Proceed to Payment'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
