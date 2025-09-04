import { Link } from 'react-router-dom';
import { ArrowRight, Star, Zap, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/data/products';

const Home = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/5">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjAwNmUiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWMGgtMnY0aC00djJoNHY0aDJWNmg0VjRoLTR6TTYgMzR2LTRINHY0SDB2Mmg0djRoMnYtNGg0di0ySDZ6TTYgNFYwSDR2NEgwdjJoNHY0aDJWNmg0VjRINnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
            {/* Badge */}
            <Badge className="bg-primary/20 text-primary border-primary/30 mb-4">
              ✨ Premium Anime Streetwear
            </Badge>

            {/* Main Heading */}
            <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl leading-tight">
              <span className="gradient-text">SUMMIT</span>
              <br />
              <span className="text-foreground">Anime Hoodies</span>
              <br />
              <span className="text-accent">& T-Shirts</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Elevate your style with premium anime-inspired clothing. 
              Where culture meets comfort in every stitch.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/products">
                <Button size="lg" variant="glow-primary" className="text-lg px-8 py-6 animate-glow">
                  Shop Collection
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  Custom Orders
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
              {[
                { icon: Star, text: 'Premium Quality' },
                { icon: Zap, text: 'Fast Delivery' },
                { icon: Shield, text: 'Authentic Design' },
                { icon: Truck, text: 'Worldwide Shipping' }
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-float" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-purple/20 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }} />
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-accent/20 text-accent border-accent/30 mb-4">
              🔥 Trending Now
            </Badge>
            <h2 className="font-orbitron font-bold text-3xl md:text-4xl mb-4">
              <span className="gradient-text">Featured</span> Collection
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our most popular anime-inspired pieces loved by fans worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${featuredProducts.indexOf(product) * 0.1}s` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-orbitron font-bold text-3xl md:text-4xl">
              About <span className="gradient-text">Summit</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-left">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Summit was born from a passion for anime culture and premium streetwear. 
                  We believe that clothing should be more than just fabric—it should tell a story, 
                  express your identity, and connect you with a community of like-minded fans.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every piece in our collection is carefully crafted with attention to detail, 
                  using premium materials that ensure comfort, durability, and style. 
                  From subtle references to bold statements, we have something for every anime enthusiast.
                </p>
                <div className="flex flex-wrap gap-4">
                  {['Premium Materials', 'Authentic Designs', 'Limited Editions', 'Community Driven'].map((feature) => (
                    <Badge key={feature} variant="outline" className="text-sm">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    {/* <div className="w-24 h-24 bg-gradient-to-r from-primary to-purple rounded-full flex items-center justify-center mx-auto pulse-glow">
                      <span className="text-4xl font-orbitron font-bold text-white">S</span>
                    </div> */}
                    <img 
  src="https://res.cloudinary.com/deccf5t8k/image/upload/v1756909202/logo_mgeixd.jpg" 
  alt="Summit Logo" 
  className="w-24 h-24 rounded-lg object-cover"
/>
                    
                    <p className="font-orbitron font-semibold text-xl gradient-text">
                      Reach Your Summit
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;