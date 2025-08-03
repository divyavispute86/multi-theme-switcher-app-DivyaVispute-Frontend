import React, { useEffect, useState, useContext } from 'react';
import ProductCard from '../components/ProductCard';
import { ThemeContext } from '../context/ThemeContext';

const DUMMY_SMARTPHONES = [
  {
    id: 101,
    title: 'Nike Air Max 270',
    price: 129.99,
    image: 'https://m.media-amazon.com/images/I/61Tspqw1NEL._SY695_.jpg',
    description: 'Experience the comfort and style of Nike Air Max 270.'
  },
  {
    id: 102,
    title: 'Adidas Ultraboost 22',
    price: 149.99,
    image: 'https://m.media-amazon.com/images/I/61HqfmqXLgL._SY695_.jpg',
    description: 'Run with energy return and comfort in Adidas Ultraboost 22.'
  },
  {
    id: 103,
    title: 'Puma RS-X',
    price: 99.99,
    image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/369666/01/sv01/fnd/IND/fmt/png',
    description: 'Bold design and comfort with Puma RS-X.'
  },
  {
    id: 104,
    title: 'Reebok Classic Leather',
    price: 89.99,
    image: 'https://i.ebayimg.com/images/g/rAQAAOSw3jZdCj7n/s-l1600.webp',
    description: 'Timeless style with Reebok Classic Leather.'
  },
  {
    id: 105,
    title: 'New Balance 574',
    price: 79.99,
    image: 'https://m.media-amazon.com/images/I/61m7fnIF6mL._SY695_.jpg',
    description: 'Iconic silhouette and comfort in New Balance 574.'
  },
  {
    id: 106,
    title: 'Converse Chuck Taylor Star',
    price: 59.99,
    image: 'https://m.media-amazon.com/images/I/61X4Th94qqL._SY695_.jpg',
    description: 'Classic high-top sneakers for every occasion.'
  },
  {
    id: 107,
    title: 'Vans Old Skool',
    price: 64.99,
    image: 'https://assets.vans.com/images/t_img/c_fill,g_center,f_auto,h_573,w_458,e_unsharp_mask:100/dpr_2.0/v1747942437/VN000D3HY28-ALT1/Old-Skool-Shoe.png',
    description: 'Skate in style with Vans Old Skool for every occasion.'
  },
  {
    id: 108,
    title: 'ASICS GEL-Kayano 28',
    price: 139.99,
    image: 'https://m.media-amazon.com/images/I/61Z5gVk7AiL._SY695_.jpg',
    description: 'Stability and cushioning with ASICS GEL-Kayano 28.'
  },
  {
    id: 109,
    title: 'Nike Air Force 1',
    price: 109.99,
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png',
    description: 'Legendary style with Nike Air Force 1 for daily use.'
  },
  {
    id: 110,
    title: 'Adidas Stan Smith',
    price: 84.99,
    image: 'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/3bbecbdf584e40398446a8bf0117cf62_9366/Samba_OG_Shoes_White_B75806_01_00_standard.jpg',
    description: 'Timeless tennis style with Adidas Stan Smith.'
  },
  {
    id: 111,
    title: 'Saucony Jazz Original',
    price: 74.99,
    image: 'https://s7d4.scene7.com/is/image/WolverineWorldWide/S2044-396_1?$dw-pdp-primary$',
    description: 'Retro running style with Saucony Jazz Original.'
  },
  {
    id: 112,
    title: 'Brooks Ghost 14',
    price: 129.99,
    image: 'https://www.brooksrunning.com/dw/image/v2/BGPF_PRD/on/demandware.static/-/Sites-brooks-master-catalog/default/dw79b27b8d/original/110368/110368-004-a-ghost-14-gtx-mens-cushion-running-shoe.jpg?sw=1294&sh=1294&sm=fit&sfrm=png&bgcolor=F8F8F8',
    description: 'Smooth ride and comfort with Brooks Ghost 14.'
  },
  {
    id: 113,
    title: 'HOKA ONE ONE Bondi 7',
    price: 149.99,
    image: 'https://dms.deckers.com/hoka/image/upload/t_slider-grid-tile-2x/v1713309384/1110518-HST_2.png?_s=RAABAB0',
    description: 'Maximum cushioning with HOKA Bondi 7.'
  },
  {
    id: 114,
    title: 'Armour HOVR Phantom 2',
    price: 119.99,
    image: 'https://underarmour.scene7.com/is/image/Underarmour/3024152-001_DEFAULT?wid=900&hei=900&fmt=png-alpha',
    description: 'Responsive ride with Under Armour HOVR Phantom 2.'
  },
  {
    id: 115,
    title: 'Fila Disruptor II',
    price: 69.99,
    image: 'https://i.ebayimg.com/images/g/eqYAAOSwzcpbMejJ/s-l1600.webp',
    description: 'Chunky retro style with Fila Disruptor II.'
  },
  {
    id: 116,
    title: 'Jordan 1 Retro High OG',
    price: 179.99,
    image: 'https://i.ebayimg.com/images/g/JUkAAOSw1A9nEWoH/s-l1600.webp',
    description: 'Iconic basketball style with Jordan 1 Retro High OG.'
  }
];

const Home: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        // Try to filter for shoes
        const shoes = data.filter((p: any) =>
          (p.category && p.category.toLowerCase().includes('shoe')) ||
          (p.title && p.title.toLowerCase().includes('shoe'))
        );
        setProducts(shoes.length >= 4 ? shoes : DUMMY_SMARTPHONES);
        setLoading(false);
      })
      .catch(() => {
        setProducts(DUMMY_SMARTPHONES);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg font-medium">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  // Theme 3: Colorful Grid with Color Hunt palette
  if (theme === 'theme3') {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
                         <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-pacifico text-[#4A55A2]">
                 Colorful Smartphone Grid
               </h1>
               <p className="text-xl max-w-2xl mx-auto font-pacifico text-[#4A55A2]">
                 Vibrant, modern, and eye-catching! Browse our latest smartphone collection in a beautiful card-based grid layout.
               </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }} className="fade-in-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Theme 2: Dark mode with card list, serif font, sidebar layout
  if (theme === 'theme2') {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 font-serif text-white">Dark Mode Product List</h1>
          <p className="text-lg text-gray-300 font-serif max-w-2xl">
            Browse our exclusive collection in a bold, elegant layout.
          </p>
        </div>
        <div className="space-y-6">
          {products.map((product, index) => (
            <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }} className="fade-in-up">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Theme 1: Minimalist layout with light background, simple sans-serif
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">Minimalist Product Showcase</h1>
        <p className="text-base text-gray-500 max-w-xl mx-auto">
          Simple, clean, and distraction-free. Focus on the essentials.
        </p>
      </div>
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.id} style={{ animationDelay: `${index * 0.1}s` }} className="fade-in-up">
            <ProductCard product={product} />
          </div>
      ))}
      </div>
    </div>
  );
};

export default Home;