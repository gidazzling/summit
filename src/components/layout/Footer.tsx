import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              {/* <div className="w-8 h-8 bg-gradient-to-r from-primary to-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-orbitron font-bold text-sm">S</span>
              </div> */}
              <img 
  src="https://res.cloudinary.com/deccf5t8k/image/upload/v1756909202/logo_mgeixd.jpg" 
  alt="Summit Logo" 
  className="w-8 h-8 rounded-lg object-cover"
/>
              <span className="font-orbitron font-bold text-xl gradient-text">
                SUMMIT
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Premium anime-inspired streetwear for the next generation.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://t.me/summit_anime"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://tiktok.com/@summit_anime"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-orbitron font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/products" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-orbitron font-semibold text-foreground">Categories</h3>
            <div className="space-y-2">
              <Link to="/products?category=hoodie" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Hoodies
              </Link>
              <Link to="/products?category=t-shirt" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                T-Shirts
              </Link>
              <Link to="/products?category=jacket" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Jackets
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-orbitron font-semibold text-foreground">Get in Touch</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Order via Telegram for fast delivery</p>
              <p>Custom designs available</p>
              <p>Worldwide shipping</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Summit Anime. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-primary" /> for anime fans
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;