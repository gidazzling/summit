import { useState } from 'react';
import { MessageCircle, Send, Mail, MapPin, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { createTelegramContactUrl, TELEGRAM_CONFIG } from '@/config/telegram';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTelegramContact = () => {
    const telegramUrl = createTelegramContactUrl(formData.name, formData.message);
    window.open(telegramUrl, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      handleTelegramContact();
      // Reset form
      setFormData({ name: '', message: '' });
    }
  };

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="bg-accent/20 text-accent border-accent/30 mb-4">
            📞 Get in Touch
          </Badge>
          <h1 className="font-orbitron font-bold text-4xl md:text-5xl mb-4">
            <span className="gradient-text">Contact</span> Summit
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have questions about our products or want to place a custom order? 
            We're here to help you find the perfect anime-inspired clothing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-glow p-8 rounded-lg">
            <h2 className="font-orbitron font-bold text-2xl mb-6">Send us a message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your inquiry, custom order request, or any questions you have..."
                  rows={6}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                variant="glow-primary"
                className="w-full"
                disabled={!formData.name || !formData.message}
              >
                <Send className="h-5 w-5 mr-2" />
                Send via Telegram
              </Button>
            </form>

            <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-primary">
                <MessageCircle className="h-4 w-4 inline mr-1" />
                This will open Telegram with your message pre-filled for quick sending!
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-orbitron font-bold text-2xl mb-6">Get in touch</h2>
              <p className="text-muted-foreground leading-relaxed">
                We prefer Telegram for quick communication and order processing. 
                Follow us on TikTok for the latest updates and behind-the-scenes content.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {/* Telegram */}
              <div className="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron font-semibold mb-1">Telegram</h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    Our preferred method for orders and quick support
                  </p>
                  <a
                    href={`https://t.me/${TELEGRAM_CONFIG.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 font-medium"
                  >
                    @{TELEGRAM_CONFIG.username}
                  </a>
                </div>
              </div>

              {/* TikTok */}
              <div className="flex items-start space-x-4 p-4 bg-card rounded-lg border border-border/50 hover:border-accent/50 transition-colors">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron font-semibold mb-1">TikTok</h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    Follow for style inspiration and product updates
                  </p>
                  <a
                    href="https://www.tiktok.com/@summit.et?_t=ZM-8zQdW5Pm5LU&_r=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-accent/80 font-medium"
                  >
                    @summit.et
                  </a>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-border/50">
              <h3 className="font-orbitron font-semibold mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary" />
                Response Times
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Telegram Messages:</span>
                  <span className="text-foreground font-medium">Within 2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Custom Orders:</span>
                  <span className="text-foreground font-medium">Same day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">General Inquiries:</span>
                  <span className="text-foreground font-medium">Within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="font-orbitron font-semibold">Why choose Telegram?</h3>
              <div className="space-y-3">
                {[
                  'Instant notifications and quick responses',
                  'Easy image sharing for custom designs',
                  'Secure and private communication',
                  'Direct order placement with payment details'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="max-w-2xl mx-auto p-8 bg-gradient-to-r from-primary/10 to-purple/10 rounded-lg border border-border/50">
            <h2 className="font-orbitron font-bold text-2xl mb-4">
              Ready to order your <span className="gradient-text">Summit</span> gear?
            </h2>
            <p className="text-muted-foreground mb-6">
              Join thousands of satisfied customers who love our premium anime-inspired clothing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`https://t.me/${TELEGRAM_CONFIG.username}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="glow-primary">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Start Telegram Chat
                </Button>
              </a>
              <a href={`https://tiktok.com/@${TELEGRAM_CONFIG.tiktokUsername}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  <Mail className="h-5 w-5 mr-2" />
                  Follow on TikTok
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;