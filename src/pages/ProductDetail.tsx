import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, Share2, Heart, Truck, Shield, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ProductCard from '@/components/ProductCard';
import { getProductBySlug, getRelatedProducts } from '@/data/products';
import { createTelegramOrderUrl } from '@/config/telegram';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const product = slug ? getProductBySlug(slug) : null;
  const relatedProducts = product ? getRelatedProducts(product.id, product.category) : [];

  if (!product) {
    return (
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-orbitron font-bold text-2xl mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleTelegramOrder = () => {
    const telegramUrl = createTelegramOrderUrl(
      product.name,
      product.price,
      window.location.href,
      product.images[0],
      selectedSize,
      selectedColor
    );
    window.open(telegramUrl, '_blank');
  };

  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/products"
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-card rounded-lg overflow-hidden card-glow">
              <img
                src={product.images[selectedImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square bg-card rounded-lg overflow-hidden transition-all ${
                    selectedImageIndex === index
                      ? 'ring-2 ring-primary'
                      : 'hover:ring-2 hover:ring-primary/50'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <Badge className="bg-primary/20 text-primary border-primary/30 mb-2 capitalize">
                {product.category}
              </Badge>
              <h1 className="font-orbitron font-bold text-3xl md:text-4xl mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <span className="font-orbitron font-bold text-3xl text-primary">
                  ${product.price}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">(4.9)</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="font-orbitron font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-orbitron font-semibold mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSize(size)}
                    className={selectedSize === size ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-orbitron font-semibold mb-3">Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <Button
                    key={color}
                    variant={selectedColor === color ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedColor(color)}
                    className={selectedColor === color ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-orbitron font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button
                onClick={handleTelegramOrder}
                size="lg"
                variant="glow-primary"
                className="w-full text-lg py-6"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Order on Telegram
              </Button>

              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm">
                  <Heart className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Compare
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3 pt-4">
              {[
                { icon: Truck, text: 'Fast worldwide shipping' },
                { icon: Shield, text: 'Authentic Summit product' },
                { icon: RefreshCw, text: '30-day return policy' }
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <feature.icon className="h-4 w-4 text-primary" />
                  {feature.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="text-center mb-8">
              <h2 className="font-orbitron font-bold text-2xl md:text-3xl mb-4">
                Related <span className="gradient-text">Products</span>
              </h2>
              <p className="text-muted-foreground">
                More {product.category.replace('-', ' ')}s you might like
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;