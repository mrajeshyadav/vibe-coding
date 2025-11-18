export const cities = [
  { id: 1, name: 'Bangalore', state: 'Karnataka' },
  { id: 2, name: 'Mumbai', state: 'Maharashtra' },
  { id: 3, name: 'Hyderabad', state: 'Telangana' },
  { id: 4, name: 'Chennai', state: 'Tamil Nadu' },
  { id: 5, name: 'Pune', state: 'Maharashtra' },
  { id: 6, name: 'Delhi', state: 'Delhi' },
  { id: 7, name: 'Goa', state: 'Goa' },
  { id: 8, name: 'Mysore', state: 'Karnataka' },
  { id: 9, name: 'Coimbatore', state: 'Tamil Nadu' },
  { id: 10, name: 'Vijayawada', state: 'Andhra Pradesh' },
];

export const busOperators = [
  'VRL Travels',
  'SRS Travels',
  'Orange Travels',
  'Kaveri Travels',
  'Parveen Travels',
  'SRM Travels',
  'Jabbar Travels',
  'Sharma Travels',
  'KPN Travels',
  'Chamunda Travels'
];

export const buses = [
  {
    id: 'bus-1',
    operator: 'VRL Travels',
    busType: 'AC Sleeper',
    departure: '22:00',
    arrival: '06:30',
    duration: '8h 30m',
    price: 850,
    seatsAvailable: 15,
    rating: 4.5,
    reviews: 1250,
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket'],
    boardingPoints: [
      { id: 'bp1', name: 'Majestic Bus Stand', time: '22:00' },
      { id: 'bp2', name: 'Hebbal', time: '22:30' },
      { id: 'bp3', name: 'Yelahanka', time: '23:00' }
    ],
    droppingPoints: [
      { id: 'dp1', name: 'Dadar', time: '06:00' },
      { id: 'dp2', name: 'Kurla', time: '06:15' },
      { id: 'dp3', name: 'Andheri', time: '06:30' }
    ],
    busAge: 'Brand New',
    cancellationPolicy: 'Free cancellation till 6 hours before departure'
  },
  {
    id: 'bus-2',
    operator: 'SRS Travels',
    busType: 'AC Seater',
    departure: '06:00',
    arrival: '14:00',
    duration: '8h 00m',
    price: 650,
    seatsAvailable: 22,
    rating: 4.2,
    reviews: 890,
    amenities: ['WiFi', 'Charging Port', 'Water Bottle'],
    boardingPoints: [
      { id: 'bp1', name: 'Kempegowda Bus Stand', time: '06:00' },
      { id: 'bp2', name: 'Electronic City', time: '06:45' }
    ],
    droppingPoints: [
      { id: 'dp1', name: 'Thane', time: '13:30' },
      { id: 'dp2', name: 'Mumbai Central', time: '14:00' }
    ],
    busAge: 'New',
    cancellationPolicy: 'Cancellation charges applicable'
  },
  {
    id: 'bus-3',
    operator: 'Orange Travels',
    busType: 'Non-AC Sleeper',
    departure: '20:00',
    arrival: '05:00',
    duration: '9h 00m',
    price: 550,
    seatsAvailable: 8,
    rating: 3.8,
    reviews: 456,
    amenities: ['Water Bottle', 'Blanket'],
    boardingPoints: [
      { id: 'bp1', name: 'Shivaji Nagar', time: '20:00' },
      { id: 'bp2', name: 'Yeshwanthpur', time: '20:30' }
    ],
    droppingPoints: [
      { id: 'dp1', name: 'Borivali', time: '04:45' },
      { id: 'dp2', name: 'Goregaon', time: '05:00' }
    ],
    busAge: 'Regular',
    cancellationPolicy: 'Cancellation charges applicable'
  },
  {
    id: 'bus-4',
    operator: 'Kaveri Travels',
    busType: 'AC Semi Sleeper',
    departure: '23:30',
    arrival: '08:00',
    duration: '8h 30m',
    price: 750,
    seatsAvailable: 18,
    rating: 4.6,
    reviews: 2100,
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket', 'GPS'],
    boardingPoints: [
      { id: 'bp1', name: 'Satellite Bus Stand', time: '23:30' },
      { id: 'bp2', name: 'Tin Factory', time: '23:50' }
    ],
    droppingPoints: [
      { id: 'dp1', name: 'Bandra', time: '07:30' },
      { id: 'dp2', name: 'Santacruz', time: '08:00' }
    ],
    busAge: 'Brand New',
    cancellationPolicy: 'Free cancellation till 12 hours before departure'
  },
  {
    id: 'bus-5',
    operator: 'Parveen Travels',
    busType: 'AC Sleeper',
    departure: '21:00',
    arrival: '06:00',
    duration: '9h 00m',
    price: 900,
    seatsAvailable: 5,
    rating: 4.7,
    reviews: 1800,
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket', 'Reading Light'],
    boardingPoints: [
      { id: 'bp1', name: 'Silk Board', time: '21:00' },
      { id: 'bp2', name: 'BTM Layout', time: '21:20' },
      { id: 'bp3', name: 'Jayanagar', time: '21:40' }
    ],
    droppingPoints: [
      { id: 'dp1', name: 'Panvel', time: '05:30' },
      { id: 'dp2', name: 'Vashi', time: '05:45' },
      { id: 'dp3', name: 'Chembur', time: '06:00' }
    ],
    busAge: 'Brand New',
    cancellationPolicy: 'Free cancellation till 6 hours before departure'
  }
];

export const generateSeats = (busType) => {
  const seats = [];
  const isSeater = busType.includes('Seater');
  const rows = isSeater ? 12 : 10;
  const layout = isSeater ? ['A', 'B', 'C', 'D'] : ['L', 'U'];
  
  for (let row = 1; row <= rows; row++) {
    for (let col of layout) {
      const seatNumber = isSeater ? `${col}${row}` : `${col}${row}`;
      const isBooked = Math.random() > 0.7;
      const isLadies = Math.random() > 0.9;
      
      seats.push({
        id: `${seatNumber}`,
        number: seatNumber,
        type: isSeater ? 'seater' : col === 'L' ? 'lower' : 'upper',
        status: isBooked ? 'booked' : 'available',
        isLadies: !isBooked && isLadies,
        price: isSeater ? 650 : col === 'L' ? 850 : 800
      });
    }
  }
  
  return seats;
};

export const popularRoutes = [
  { from: 'Bangalore', to: 'Mumbai', buses: 45 },
  { from: 'Hyderabad', to: 'Bangalore', buses: 38 },
  { from: 'Chennai', to: 'Bangalore', buses: 52 },
  { from: 'Pune', to: 'Mumbai', buses: 65 },
  { from: 'Delhi', to: 'Jaipur', buses: 42 },
  { from: 'Bangalore', to: 'Goa', buses: 28 },
];