import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Share2, Home, Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { format } from 'date-fns';
import { useToast } from '../hooks/use-toast';

const BookingSuccess = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('bookingSuccess');
    if (data) {
      setBookingData(JSON.parse(data));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!bookingData) {
    return <div>Loading...</div>;
  }

  const handleDownloadTicket = () => {
    toast({
      title: "Download Started",
      description: "Your ticket is being downloaded"
    });
  };

  const handleShareTicket = () => {
    toast({
      title: "Share",
      description: "Ticket details copied to clipboard"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#C22126] to-[#551615] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold text-[#C22126]">AbhiBus</span>
            </div>
            <Button onClick={() => navigate('/')} variant="outline">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-lg text-gray-600">Your bus ticket has been successfully booked</p>
          <div className="mt-4">
            <span className="text-sm text-gray-500">Booking ID: </span>
            <span className="text-lg font-bold text-[#C22126]">{bookingData.bookingId}</span>
          </div>
        </div>

        {/* Ticket Details */}
        <Card className="mb-6 shadow-lg">
          <CardContent className="p-8">
            {/* Journey Details */}
            <div className="mb-6 pb-6 border-b">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">From</div>
                  <div className="text-2xl font-bold">{bookingData.from}</div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-[#C22126] font-semibold">
                    {bookingData.bus.duration}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">To</div>
                  <div className="text-2xl font-bold">{bookingData.to}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{format(new Date(bookingData.date), 'EEEE, dd MMMM yyyy')}</span>
              </div>
            </div>

            {/* Bus Details */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="font-semibold mb-3">Bus Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Operator</div>
                  <div className="font-semibold">{bookingData.bus.operator}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Bus Type</div>
                  <div className="font-semibold">{bookingData.bus.busType}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Departure</div>
                  <div className="font-semibold">{bookingData.bus.departure}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Arrival</div>
                  <div className="font-semibold">{bookingData.bus.arrival}</div>
                </div>
              </div>
            </div>

            {/* Boarding & Dropping */}
            <div className="mb-6 pb-6 border-b">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span className="font-semibold">Boarding Point</span>
                  </div>
                  <div className="text-sm">{bookingData.boarding.name}</div>
                  <div className="text-xs text-gray-500">{bookingData.boarding.time}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    <span className="font-semibold">Dropping Point</span>
                  </div>
                  <div className="text-sm">{bookingData.dropping.name}</div>
                  <div className="text-xs text-gray-500">{bookingData.dropping.time}</div>
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-4 w-4 text-gray-600" />
                <h3 className="font-semibold">Passenger Details</h3>
              </div>
              <div className="space-y-3">
                {bookingData.passengers.map((passenger, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium">{passenger.name}</div>
                      <div className="text-sm text-gray-600">
                        {passenger.age} years, {passenger.gender}
                      </div>
                    </div>
                    <Badge className="bg-[#C22126]">Seat {passenger.seatNumber}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            <div>
              <h3 className="font-semibold mb-3">Payment Details</h3>
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm text-gray-500">Payment Method</div>
                  <div className="font-medium capitalize">{bookingData.paymentMethod}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total Paid</div>
                  <div className="text-2xl font-bold text-[#C22126]">₹{bookingData.totalPrice}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={handleDownloadTicket}
            className="bg-[#C22126] hover:bg-[#551615] text-white"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Ticket
          </Button>
          <Button
            onClick={handleShareTicket}
            variant="outline"
            className="border-[#C22126] text-[#C22126] hover:bg-red-50"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share Ticket
          </Button>
        </div>

        {/* Important Info */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3 text-blue-900">Important Information</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Please arrive at the boarding point at least 15 minutes before departure</li>
              <li>• Carry a valid ID proof for verification</li>
              <li>• Your ticket and booking details have been sent to {bookingData.contactDetails.email}</li>
              <li>• For any queries, contact our 24/7 helpline</li>
              <li>• Cancellation policy: {bookingData.bus.cancellationPolicy}</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookingSuccess;