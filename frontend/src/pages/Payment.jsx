import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Building, Smartphone, Wallet, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { format } from 'date-fns';
import { useToast } from '../hooks/use-toast';
import { useAuth } from '../context/AuthContext';

const Payment = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, saveBooking } = useAuth();
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [upiId, setUpiId] = useState('');

  useEffect(() => {
    const data = localStorage.getItem('completeBookingData');
    if (data) {
      setBookingData(JSON.parse(data));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!bookingData) {
    return <div>Loading...</div>;
  }

  const handlePayment = () => {
    // Validate based on payment method
    if (paymentMethod === 'card') {
      if (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv) {
        toast({
          title: "Error",
          description: "Please fill in all card details",
          variant: "destructive"
        });
        return;
      }
      if (cardDetails.number.replace(/\s/g, '').length !== 16) {
        toast({
          title: "Error",
          description: "Please enter a valid 16-digit card number",
          variant: "destructive"
        });
        return;
      }
      if (cardDetails.cvv.length !== 3) {
        toast({
          title: "Error",
          description: "Please enter a valid 3-digit CVV",
          variant: "destructive"
        });
        return;
      }
    } else if (paymentMethod === 'upi') {
      if (!upiId) {
        toast({
          title: "Error",
          description: "Please enter your UPI ID",
          variant: "destructive"
        });
        return;
      }
    }

    // Simulate payment processing
    setProcessing(true);
    setTimeout(() => {
      // Generate booking ID
      const bookingId = 'AB' + Math.random().toString(36).substring(2, 10).toUpperCase();
      
      // Store successful booking
      const successData = {
        ...bookingData,
        bookingId,
        paymentMethod,
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
      };
      
      // Save to user's booking history if logged in
      if (user) {
        saveBooking(successData);
      }
      
      localStorage.setItem('bookingSuccess', JSON.stringify(successData));
      localStorage.removeItem('bookingData');
      localStorage.removeItem('completeBookingData');
      
      navigate('/booking-success');
    }, 2500);
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ').slice(0, 19);
  };

  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: Smartphone },
    { id: 'netbanking', name: 'Net Banking', icon: Building },
    { id: 'wallet', name: 'Wallets', icon: Wallet }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)} disabled={processing}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Payment</h1>
              <div className="text-sm text-gray-500">Step 3 of 3</div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Payment Methods */}
          <div className="col-span-12 lg:col-span-8 space-y-4">
            {/* Payment Method Selection */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {paymentMethods.map(method => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-all ${
                          paymentMethod === method.id
                            ? 'border-[#C22126] bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon className={`h-6 w-6 ${
                          paymentMethod === method.id ? 'text-[#C22126]' : 'text-gray-600'
                        }`} />
                        <span className="text-sm font-medium">{method.name}</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Payment Details */}
            <Card>
              <CardContent className="p-6">
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold mb-4">Card Details</h3>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Card Number</label>
                      <Input
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
                        maxLength={19}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Cardholder Name</label>
                      <Input
                        placeholder="Name on card"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Expiry Date</label>
                        <Input
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: formatExpiry(e.target.value) })}
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">CVV</label>
                        <Input
                          type="password"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold mb-4">UPI Payment</h3>
                    <div>
                      <label className="text-sm font-medium mb-2 block">UPI ID</label>
                      <Input
                        placeholder="yourname@upi"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                    <div className="text-sm text-gray-600">
                      Enter your UPI ID and complete payment on your UPI app
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold mb-4">Net Banking</h3>
                    <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C22126]">
                      <option>Select your bank</option>
                      <option>State Bank of India</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                      <option>Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}

                {paymentMethod === 'wallet' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold mb-4">Select Wallet</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['Paytm', 'PhonePe', 'Google Pay', 'Amazon Pay'].map(wallet => (
                        <button
                          key={wallet}
                          className="p-4 border-2 rounded-lg hover:border-[#C22126] transition-all"
                        >
                          {wallet}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Security Info */}
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-white p-4 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <span>Your payment information is encrypted and secure</span>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="col-span-12 lg:col-span-4">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Payment Summary</h3>

                <div className="space-y-3 mb-4 pb-4 border-b">
                  <div className="flex justify-between text-sm">
                    <span>Base Fare ({bookingData.seats.length} seat{bookingData.seats.length > 1 ? 's' : ''})</span>
                    <span>₹{bookingData.totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Taxes & Service Fee</span>
                    <span>₹0</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total Amount</span>
                    <span className="text-[#C22126]">₹{bookingData.totalPrice}</span>
                  </div>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={processing}
                  className="w-full bg-[#C22126] hover:bg-[#551615] text-white"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Pay ₹${bookingData.totalPrice}`
                  )}
                </Button>

                <div className="mt-4 text-xs text-gray-500 text-center">
                  By proceeding, you agree to our terms and conditions
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;