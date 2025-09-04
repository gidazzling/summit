export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'hoodie' | 't-shirt' | 'jacket';
  sizes: string[];
  colors: string[];
  tags: string[];
  featured: boolean;
}

// Sample product data
export const products: Product[] = [
  {
    id: '1',
    slug: 'stray-kids',
    name: 'Stray Kids T-Shirt ',
    description: 'stray kids t-shirt, custome tees',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756909454/11_yyrxhe.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756909279/1_dawayr.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Pink', 'Purple'],
    tags: ['stray kids', 't-shirt', 'anime', 'stray', 'oversized'],
    featured: false
  },
  {
    id: '2',
    slug: 'luffy-white-tshirt',
    name: 'Luffy White T-Shirt',
    description: 'A simple and stylish white tee featuring Monkey D. Luffy, perfect for any one piece fan.',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756930785/2_njxr6u.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756930917/22_au1ffc.jpg'
    ],
    category: 't-shirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Cyan', 'Purple'],
    tags: ['t-shirt', 'anime', 'luffy', 'one', 'one piece'],
    featured: true
  },
  {
    id: '3',
    slug: 'luffy-black-tshirt',
    name: 'Luffy Black T-Shirt',
    description: 'A sleek black tee with a bold Monkey D. Luffy design, perfect for showing off your one piece spirit',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931171/3_d0s4kg.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931221/33_x1zjpa.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Red'],
    tags: ['t-shirt', 'anime', 'luffy', 'one', 'one piece'],
    featured: false
  },
  {
    id: '4',
    slug: 'gear5-tshirt',
    name: 'Gear 5 T-Shirt',
    description: 'A bold tee featuring Luffy epic gear 5 form,perfect for fans who want to showcase the peak of his power. ',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931482/44_k2zaoi.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931482/44_k2zaoi.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Green', 'Purple'],
    tags: ['t-shirt', 'anime', 'luffy', 'one', 'one piece', 'gear 5', 'gear5'],
    featured: true
  },
  {
    id: '5',
    slug: 'spider-tshirt',
    name: 'Spider T-Shirt',
    description: 'A cool tee with a striking spider design, perfect for casual wear and fans of edgy street style.',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931775/5_u7ik9l.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931830/55_a1z8iw.jpg'
    ],
    category: 't-shirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Gray'],
    tags: ['spider', 't-shirt', 'tshirt'],
    featured: false
  },
  {
    id: '6',
    slug: 'astro-world',
    name: 'Astro World',
    description: 'A stylish tee inspired by Travis Scott Astroworld, perfect for fans who love music, fashion, and streetwear vibes',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932053/66_fceowk.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756931991/6_wxge1s.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Pink', 'Purple', 'Cyan'],
    tags: ['astro', 'astro world', 'anime', 't-shirt', 'tshirt'],
    featured: true
  },
  {
    id: '7',
    slug: 'custome-tees',
    name: 'Customized T-Shirt',
    description: 'Stylish and Customized tees',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932312/77_uig5jv.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932251/7_zh6q5e.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Pink', 'Purple', 'Cyan'],
    tags: ['tshirt', 't shirt', 't-shirt', 'shirt', 'customized'],
    featured: false
  },
  {
    id: '8',
    slug: 'cr7-tshirt',
    name: 'Cr7 T-Shirt',
    description: 'A sleek tee celebrating Cristiano Ronaldo, perfect for football fans and style lovers alike.',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932796/888888_j1vty1.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932835/8888888_lur6cb.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932763/88888_a4pc8c.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932624/88_jkw0jp.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756932564/8_q09p3g.jpg'
    ],
    category: 't-shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Pink', 'Purple', 'Cyan'],
    tags: ['cr-7', 'cr7', 'ronaldo', 'cristiano', 'cristiano ronaldo'],
    featured: false
  },
  {
    id: '9',
    slug: 'berserk-hoodie',
    name: 'Berserk Hoodie',
    description: 'A dark and stylish hoodie featuring iconic Berserk artwork, perfect for fans of Guts and legendary manga.',
    price: 0,
    images: [
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756933297/9_ajqnjj.jpg',
      'https://res.cloudinary.com/deccf5t8k/image/upload/v1756933448/999_srgwam.jpg'
    ],
    category: 'hoodie',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Pink', 'Purple', 'Cyan'],
    tags: ['hoodie', 'berserk', 'manga', 'anime'],
    featured: true
  }
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getRelatedProducts = (currentProductId: string, category: string): Product[] => {
  return products
    .filter(product => product.id !== currentProductId && product.category === category)
    .slice(0, 3);
};