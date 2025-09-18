import { Venue, Booking, User } from '../types';

export const MOCK_USERS: User[] = [
    { id: 'u1', name: 'Sopan Pathare', email: 'sopan@example.com', phone: '8767244752', password: 'password123' },
    { id: 'u2', name: 'Admin User', email: 'admin@example.com', phone: '1234567890', password: 'password123' },
];

export const MOCK_VENUES: Venue[] = [
  {
    id: '1',
    name: 'Royal Palace Pavilion',
    location: 'All India',
    city: 'Pune',
    capacity: 500,
    pricePerDay: 25000,
    rating: 4.5,
    reviewCount: 42,
    phone: '8767244752',
    images: [
      'https://picsum.photos/id/1018/1200/400',
      'https://picsum.photos/id/1015/800/600',
      'https://picsum.photos/id/1016/800/600',
    ],
    amenities: ['AC', 'Parking', 'Sound System', 'Decoration', 'Catering Area', 'Guest Rooms'],
    description: 'A beautiful traditional pavilion with modern amenities, perfect for grand wedding ceremonies and functions.',
    availableDates: ['2024-07-15', '2024-07-20', '2024-07-25', '2024-08-01', '2024-08-05'],
    isPremium: true,
    premiumTagline: 'Where royalty meets romance.',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    bookingType: 'contact',
    reviews: [
      { author: 'Anil Kumar', date: '2024-05-10', rating: 5, comment: 'अत्यंत सुंदर मंडप आणि उत्तम सेवा. ग्राहक व्यवस्थितीत होते.', language: 'mr' },
      { author: 'Sunita Deshpande', date: '2024-04-22', rating: 4, comment: 'Good facilities and helpful staff. Recommended for weddings.', language: 'en' },
    ],
  },
  {
    id: '2',
    name: 'Online Mandap',
    location: 'All India',
    city: 'Mumbai',
    capacity: 800,
    pricePerDay: 45000,
    rating: 4.8,
    reviewCount: 89,
    phone: '8767244752',
    images: [
      'https://picsum.photos/id/1025/1200/400',
      'https://picsum.photos/id/1028/800/600',
    ],
    amenities: ['AC', 'Parking', 'Sound System', 'Open Air', 'DJ Floor', 'Changing Rooms', 'Power Backup'],
    description: 'A stunning open-air mandap perfect for evening receptions under the stars for any function.',
    availableDates: ['2024-07-18', '2024-07-22', '2024-08-10', '2024-08-12'],
    coordinates: { lat: 19.0760, lng: 72.8777 },
    bookingType: 'contact',
    reviews: [
      { author: 'Rohan Sharma', date: '2024-06-01', rating: 5, comment: 'Absolutely breathtaking venue. The staff was incredibly cooperative.', language: 'en' },
    ],
  },
  {
    id: '3',
    name: 'Pratap Banquet Hall',
    location: 'All India',
    city: 'Nagpur',
    capacity: 300,
    pricePerDay: 18000,
    rating: 4.2,
    reviewCount: 28,
    phone: '8767244752',
    images: [
      'https://picsum.photos/id/103/1200/400',
      'https://picsum.photos/id/104/800/600',
    ],
    amenities: ['AC', 'Parking', 'Sound System', 'Basic Decoration'],
    description: 'An elegant and affordable hall for intimate gatherings and functions.',
    availableDates: ['2024-07-21', '2024-07-23', '2024-07-28', '2024-08-08'],
    coordinates: { lat: 21.1458, lng: 79.0882 },
    reviews: [
       { author: 'पूजा जोशी', date: '2024-05-15', rating: 4, comment: 'चांगली जागा आहे, किंमत पण योग्य आहे. लहान कार्यक्रमासाठी उत्तम.', language: 'mr' },
    ],
  },
  {
    id: '4',
    name: 'Lakeview Gardens Pavilion',
    location: 'Near Pawna Lake',
    city: 'Lonavala',
    capacity: 1000,
    pricePerDay: 75000,
    rating: 4.9,
    reviewCount: 112,
    phone: '8767244752',
    images: [
        'https://picsum.photos/id/20/1200/400',
        'https://picsum.photos/id/21/800/600',
    ],
    amenities: ['Parking', 'Sound System', 'Waterfront View', 'Guest Rooms', 'Catering Area'],
    description: 'Experience a magical event by the lake. Our premium venue offers unmatched views and services for all functions.',
    availableDates: ['2024-08-20', '2024-08-25', '2024-09-05'],
    isPremium: true,
    premiumTagline: 'An unforgettable celebration with a breathtaking backdrop.',
    coordinates: { lat: 18.7557, lng: 73.4091 },
    bookingType: 'contact',
    reviews: [
        { author: 'Vikram Singh', date: '2024-06-12', rating: 5, comment: 'The best wedding venue near Pune. The view is simply out of this world. Worth every penny.', language: 'en' },
    ],
  }
];

export const MOCK_BOOKINGS: Booking[] = [];