import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowRightLeft, Search, Clock, Shield, Star, TrendingUp, User, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { cities, popularRoutes } from '../data/mockData';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const handleSwap = () => {
    setSearchData(prev => ({ ...prev, from: prev.to, to: prev.from }));
  };

  const handleSearch = () => {
    if (searchData.from && searchData.to && searchData.date) {
      navigate(`/buses?from=${searchData.from}&to=${searchData.to}&date=${searchData.date}`);
    }
  };

  const filteredFromCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchData.from.toLowerCase())
  );

  const filteredToCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchData.to.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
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
            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost" className="text-gray-700 hover:text-[#C22126]">Bus Tickets</Button>
              {user && (
                <Button 
                  variant="ghost" 
                  className="text-gray-700 hover:text-[#C22126]"
                  onClick={() => navigate('/my-bookings')}
                >
                  My Bookings
                </Button>
              )}
              <Button variant="ghost" className="text-gray-700 hover:text-[#C22126]">Help</Button>
              {user ? (
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost"
                    onClick={() => navigate('/profile')}
                    className="flex items-center gap-2 text-gray-700 hover:text-[#C22126]"
                  >
                    <User className="h-4 w-4" />
                    {user.name}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={signOut}
                    className="border-[#C22126] text-[#C22126] hover:bg-red-50"
                    size="sm"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button 
                  className="bg-[#C22126] hover:bg-[#551615] text-white"
                  onClick={() => navigate('/signin')}
                >
                  Sign In
                </Button>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Book Bus Tickets Online
            </h1>
            <p className="text-xl text-gray-600">
              Travel Safe, Travel Smart with 4000+ Bus Operators
            </p>
          </div>

          {/* Search Box */}
          <Card className="max-w-5xl mx-auto shadow-2xl">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                {/* From */}
                <div className="md:col-span-4 relative">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">From</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Enter source city"
                      value={searchData.from}
                      onChange={(e) => {
                        setSearchData({ ...searchData, from: e.target.value });
                        setShowFromDropdown(true);
                      }}
                      onFocus={() => setShowFromDropdown(true)}
                      className="pl-10 h-12 text-base"
                    />
                  </div>
                  {showFromDropdown && searchData.from && filteredFromCities.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {filteredFromCities.map(city => (
                        <div
                          key={city.id}
                          className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                          onClick={() => {
                            setSearchData({ ...searchData, from: city.name });
                            setShowFromDropdown(false);
                          }}
                        >
                          <div className="font-medium text-gray-900">{city.name}</div>
                          <div className="text-sm text-gray-500">{city.state}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Swap Button */}
                <div className="md:col-span-1 flex justify-center">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleSwap}
                    className="h-12 w-12 rounded-full border-2 hover:border-[#C22126] hover:text-[#C22126]"
                  >
                    <ArrowRightLeft className="h-5 w-5" />
                  </Button>
                </div>

                {/* To */}
                <div className="md:col-span-4 relative">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">To</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="Enter destination city"
                      value={searchData.to}
                      onChange={(e) => {
                        setSearchData({ ...searchData, to: e.target.value });
                        setShowToDropdown(true);
                      }}
                      onFocus={() => setShowToDropdown(true)}
                      className="pl-10 h-12 text-base"
                    />
                  </div>
                  {showToDropdown && searchData.to && filteredToCities.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {filteredToCities.map(city => (
                        <div
                          key={city.id}
                          className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                          onClick={() => {
                            setSearchData({ ...searchData, to: city.name });
                            setShowToDropdown(false);
                          }}
                        >
                          <div className="font-medium text-gray-900">{city.name}</div>
                          <div className="text-sm text-gray-500">{city.state}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Date */}
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      type="date"
                      value={searchData.date}
                      onChange={(e) => setSearchData({ ...searchData, date: e.target.value })}
                      min={format(new Date(), 'yyyy-MM-dd')}
                      className="pl-10 h-12 text-base"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <div className="md:col-span-1">
                  <Button
                    onClick={handleSearch}
                    className="w-full h-12 bg-[#C22126] hover:bg-[#551615] text-white font-semibold"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[#C22126]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">100% Safe & Secure</h3>
                <p className="text-gray-600 text-sm">Your payment information is safe with us</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-[#C22126]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                <p className="text-gray-600 text-sm">Round the clock customer service</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-[#C22126]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Best Price Guarantee</h3>
                <p className="text-gray-600 text-sm">Get the best deals on bus tickets</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-[#C22126]" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Easy Booking</h3>
                <p className="text-gray-600 text-sm">Quick and hassle-free booking process</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Popular Bus Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularRoutes.map((route, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-lg text-gray-900">{route.from}</div>
                      <div className="text-sm text-gray-500">to</div>
                      <div className="font-semibold text-lg text-gray-900">{route.to}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#C22126]">{route.buses}</div>
                      <div className="text-sm text-gray-500">Buses</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#551615] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4">AbhiBus</h3>
              <p className="text-gray-300">India's No. 1 Online Bus Ticket Booking Site</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-300">
                <li>About Us</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Info</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Help & Support</li>
                <li>Partner with Us</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
            <p>© 2025 AbhiBus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;