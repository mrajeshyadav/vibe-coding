import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { format } from 'date-fns';
import { useToast } from '../hooks/use-toast';

const Booking = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bookingData, setBookingData] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [contactDetails, setContactDetails] = useState({
    email: '',
    phone: ''
  });
  const [agreeTerms, setAgreeTerms] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('bookingData');
    if (data) {
      const parsed = JSON.parse(data);
      setBookingData(parsed);
      // Initialize passenger forms
      setPassengers(parsed.seats.map((seat, idx) => ({
        id: idx,
        name: '',
        age: '',
        gender: 'Male',
        seatNumber: seat.number
      })));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!bookingData) {
    return <div>Loading...</div>;
  }

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const validateForm = () => {
    // Check contact details
    if (!contactDetails.email || !contactDetails.phone) {
      toast({
        title: "Error",
        description: "Please fill in all contact details",
        variant: "destructive"
      });
      return false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactDetails.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return false;
    }

    // Validate phone
    if (contactDetails.phone.length !== 10) {
      toast({
        title: "Error",
        description: "Please enter a valid 10-digit phone number",
        variant: "destructive"
      });
      return false;
    }

    // Check all passengers
    for (let passenger of passengers) {
      if (!passenger.name || !passenger.age) {
        toast({
          title: "Error",
          description: "Please fill in all passenger details",
          variant: "destructive"
        });
        return false;
      }
      if (passenger.age < 1 || passenger.age > 120) {
        toast({
          title: "Error",
          description: "Please enter valid age for all passengers",
          variant: "destructive"
        });
        return false;
      }
    }

    if (!agreeTerms) {
      toast({
        title: "Error",
        description: "Please agree to terms and conditions",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleProceedToPayment = () => {
    if (!validateForm()) return;

    const completeBookingData = {
      ...bookingData,
      passengers,
      contactDetails
    };

    localStorage.setItem('completeBookingData', JSON.stringify(completeBookingData));
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Passenger Details</h1>
              <div className="text-sm text-gray-500">Step 2 of 3</div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Passenger Forms */}
          <div className="col-span-12 lg:col-span-8 space-y-4">
            {/* Contact Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={contactDetails.email}
                        onChange={(e) => setContactDetails({ ...contactDetails, email: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="tel"
                        placeholder="Enter 10-digit phone"
                        value={contactDetails.phone}
                        onChange={(e) => setContactDetails({ ...contactDetails, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Ticket will be sent to this email and phone number</p>
              </CardContent>
            </Card>

            {/* Passenger Details */}
            {passengers.map((passenger, index) => (
              <Card key={passenger.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold">Passenger {index + 1}</h3>
                    <Badge className="bg-[#C22126]">Seat {passenger.seatNumber}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium mb-2 block">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Enter full name"
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Age</label>
                      <Input
                        type="number"
                        placeholder="Age"
                        value={passenger.age}
                        onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                        min="1"
                        max="120"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Gender</label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C22126]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Terms */}
            <Card>
              <CardContent className="p-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <Checkbox
                    checked={agreeTerms}
                    onCheckedChange={setAgreeTerms}
                  />
                  <div className="text-sm">
                    I agree to the <span className="text-[#C22126] font-medium">Terms and Conditions</span> and <span className="text-[#C22126] font-medium">Privacy Policy</span>
                  </div>
                </label>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="col-span-12 lg:col-span-4">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Trip Summary</h3>

                <div className="space-y-3 mb-4 pb-4 border-b">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{bookingData.from}</span>
                    <span className="text-gray-400">→</span>
                    <span className="font-semibold">{bookingData.to}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {format(new Date(bookingData.date), 'EEE, dd MMM yyyy')}
                  </div>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b">
                  <div className="font-semibold">{bookingData.bus.operator}</div>
                  <div className="text-sm text-gray-600">{bookingData.bus.busType}</div>
                  <div className="text-sm text-gray-600">
                    {bookingData.bus.departure} - {bookingData.bus.arrival}
                  </div>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium">Boarding</div>
                      <div className="text-gray-600">{bookingData.boarding.name}</div>
                      <div className="text-gray-500 text-xs">{bookingData.boarding.time}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                    <div>
                      <div className="font-medium">Dropping</div>
                      <div className="text-gray-600">{bookingData.dropping.name}</div>
                      <div className="text-gray-500 text-xs">{bookingData.dropping.time}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 pb-4 border-b">
                  <div className="text-sm font-medium mb-2">Selected Seats</div>
                  <div className="flex flex-wrap gap-2">
                    {bookingData.seats.map(seat => (
                      <Badge key={seat.id} className="bg-[#C22126]">{seat.number}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span className="text-[#C22126]">₹{bookingData.totalPrice}</span>
                  </div>
                </div>

                <Button
                  onClick={handleProceedToPayment}
                  className="w-full bg-[#C22126] hover:bg-[#551615] text-white"
                >
                  Proceed to Payment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;