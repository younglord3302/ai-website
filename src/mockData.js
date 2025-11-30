// Mock data for the photography website

export const photos = [
  // Portrait Photos
  {
    id: 1,
    category: 'portrait',
    title: 'Professional Headshot',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    description: 'Corporate headshot session'
  },
  {
    id: 2,
    category: 'portrait',
    title: 'Family Portrait',
    url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=600&fit=crop',
    description: 'Beautiful family moment captured'
  },
  {
    id: 3,
    category: 'portrait',
    title: 'Graduation Photo',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=600&fit=crop',
    description: 'Celebrating academic achievement'
  },
  // Wedding Photos
  {
    id: 4,
    category: 'wedding',
    title: 'Bridal Portrait',
    url: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=600&fit=crop',
    description: 'Elegant bridal photography'
  },
  {
    id: 5,
    category: 'wedding',
    title: 'Wedding Ceremony',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=600&fit=crop',
    description: 'Romantic ceremony moments'
  },
  {
    id: 6,
    category: 'wedding',
    title: 'Reception Dance',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=600&fit=crop',
    description: 'Joyful reception celebration'
  },
  // Landscape Photos
  {
    id: 7,
    category: 'landscape',
    title: 'Mountain Sunrise',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    description: 'Breathtaking mountain landscape'
  },
  {
    id: 8,
    category: 'landscape',
    title: 'Forest Path',
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    description: 'Serene forest pathway'
  },
  {
    id: 9,
    category: 'landscape',
    title: 'Ocean Sunset',
    url: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=400&h=300&fit=crop',
    description: 'Peaceful coastal scenery'
  }
];

export const aboutData = {
  name: 'Alex Johnson',
  title: 'Professional Photographer',
  bio: 'With over 10 years of experience in photography, I specialize in capturing life\'s most precious moments. From intimate portraits to grand weddings and stunning landscapes, I bring creativity and passion to every shoot. My work has been featured in various publications and exhibitions.',
  experience: '10+ years',
  specialties: ['Portrait Photography', 'Wedding Photography', 'Landscape Photography', 'Event Coverage'],
  awards: ['Best Wedding Photographer 2023', 'Landscape Photographer of the Year 2022']
};

export const contactInfo = {
  email: 'alex@photography.com',
  phone: '+1 (555) 123-4567',
  address: '123 Photography Lane, Creative City, CC 12345',
  socialMedia: {
    instagram: '@alexjohnsonphoto',
    facebook: 'facebook.com/alexjohnsonphotography',
    twitter: '@alexjohnsonphoto'
  }
};

// Mock bookings storage (in a real app, this would be in a database)
export const bookings = [];

export const categories = [
  { id: 'portrait', name: 'Portrait', description: 'Professional headshots and personal portraits' },
  { id: 'wedding', name: 'Wedding', description: 'Beautiful wedding photography and ceremonies' },
  { id: 'landscape', name: 'Landscape', description: 'Stunning nature and scenic photography' }
];
