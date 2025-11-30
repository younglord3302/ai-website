# Photography Portfolio Website

A modern, responsive photography portfolio website built with React. This website showcases the work of Alex Johnson, a professional photographer specializing in portraits, weddings, and landscape photography.

## ✨ Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Multiple Categories**: Organized gallery with portrait, wedding, and landscape photography
- **Interactive Gallery**: Beautiful image gallery with hover effects and smooth transitions
- **Contact Integration**: Contact form and booking system for client inquiries
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **SEO Optimized**: Proper meta tags and semantic HTML for better search visibility

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks and functional components
- **React Router** - Client-side routing for seamless navigation
- **CSS3** - Custom styling with modern CSS features
- **Create React App** - Build setup and development environment

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (version 14 or higher) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/photography-website.git
   cd photography-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `build` folder.

## 📁 Project Structure

```
photography-website/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Header.js/css
│   │   ├── Homepage.js/css
│   │   ├── Gallery.js/css
│   │   ├── About.js/css
│   │   ├── Contact.js/css
│   │   └── Booking.js/css
│   ├── mockData.js
│   ├── App.js/css
│   └── index.js
├── package.json
└── README.md
```

## 📄 Pages

- **Homepage**: Hero section with call-to-action and featured work
- **Gallery**: Filterable photo gallery with categories (Portrait, Wedding, Landscape)
- **About**: Photographer biography and experience
- **Contact**: Contact form and business information
- **Booking**: Client booking system

## 🎨 Customization

### Adding New Photos

Edit `src/mockData.js` to add new photos to the gallery:

```javascript
{
  id: 10,
  category: 'portrait',
  title: 'New Photo Title',
  url: 'path/to/image.jpg',
  description: 'Photo description'
}
```

### Styling

All component styles are located in their respective `.css` files within the `src/components/` directory. The main app styles are in `src/App.css`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Alex Johnson**
- Email: alex@photography.com
- Phone: +1 (555) 123-4567
- Instagram: [@alexjohnsonphoto](https://instagram.com/alexjohnsonphoto)
- Website: [alexjohnsonphotography.com](https://alexjohnsonphotography.com)
