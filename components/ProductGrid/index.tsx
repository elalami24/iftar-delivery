import { useState } from 'react';
import Image from 'next/image';
import productsData from '@/data/products.json';
import { useFilterStore } from '@/store/useFilterStore';
import { useCartStore } from '@/store/useCartStore';
import ToastNotification from '../ToastNotification';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  tags: string[];
  category: string;
}

const categories = [
  { name: "Tout", emoji: "✨", tags: [] },
  { name: "Traditionnel", emoji: "🍲", tags: ["Épicé", "Sucré", "Salé", "Soupe"] },
  { name: "Fast Food", emoji: "🍔", tags: ["Burger", "Pizza", "Wrap", "Sandwich"] },
  { name: "Desserts", emoji: "🍮", tags: ["Cake", "Tarte", "Muffin"] },
  { name: "Drinks", emoji: "🥤", tags: ["Jus", "Eau", "Café", "Thé"] },
  { name: "Boulangerie", emoji: "🥐", tags: ["Pain", "Croissant", "Bagel"] },
];

const ProductCard = ({ product, onAddToCart }: { product: Product; onAddToCart: (item: Omit<Product, 'tags' | 'category'> & { quantity: number }) => void }) => {

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      <div className="flex flex-col md:block">
        <div className="flex items-center md:block">
          <div className="relative h-24 w-24 md:h-44 md:w-full flex-shrink-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          <div className="flex-1 p-4 md:p-4 flex items-center justify-between md:block md:space-y-3">
            <div className="space-y-2 md:space-y-3">
              <div className="flex flex-col md:flex-row justify-between items-start">
                <h3 className="font-playfair text-sm md:text-lg font-bold text-gray-800 group-hover:text-[#1a472a] transition-colors duration-300">
                  {product.name}
                </h3>
                <span className="text-sm md:text-xl font-bold text-[#1a472a] bg-[#1a472a]/10 px-3 md:px-3 py-1 rounded-full">
                  ${product.price}
                </span>
              </div>

             
            </div>

            <button 
              onClick={() => onAddToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
              })}
              className="w-auto md:w-full bg-[#1a472a] text-white px-4 md:px-0 py-2 rounded-xl
                        font-bold tracking-wide
                        transition-all duration-500
                        relative overflow-hidden
                        transform hover:scale-[1.02]
                        shadow-lg hover:shadow-[#1a472a]/30
                        flex items-center justify-center gap-2 md:gap-3
                        before:absolute before:inset-0 
                        before:bg-gradient-to-r before:from-[#2c5545] before:to-[#1a472a]
                        before:opacity-0 hover:before:opacity-100
                        before:transition-opacity before:duration-500"
            >
              <span className="relative z-10 hidden md:inline text-sm">Ajouter au panier</span>
              <svg className="w-5 h-5 relative z-10 group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


const FilterModal = ({
  isOpen,
  onClose,
  category,
  setCategory,
  priceRange,
  setPriceRange,
  selectedTags,
  setSelectedTags,
}: {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  setCategory: (category: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  products: Product[];
}) => {
  if (!isOpen) return null;

    // Get tags based on selected category
  const availableTags =
  category === "Tout"
    ? Array.from(new Set(categories.flatMap((c) => c.tags)))
    : categories.find((c) => c.name === category)?.tags || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-playfair text-3xl text-[#1a472a] font-bold">Filtres</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
 {/* Category Selection */}
        <div className="space-y-8">
          <div>
            <label className="block text-lg font-medium mb-4 text-[#1a472a]">Catégorie</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSelectedTags([]); // Reset selected tags when changing category
              }}
              className="w-full px-5 py-4 rounded-2xl border-2 border-[#78c30a]/30 focus:border-[#78c30a] bg-white text-[#1a472a] font-medium"
            >
              {categories.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-lg font-medium mb-4 text-[#1a472a]">Prix</label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#78c30a]/30 focus:border-[#78c30a]"
                min="0"
              />
              <span className="text-[#1a472a] font-bold">-</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#78c30a]/30 focus:border-[#78c30a]"
                min="0"
              />
            </div>
          </div>
               
          <div>
            <label className="block text-lg font-medium mb-4 text-[#1a472a]">Tags</label>
            <div className="grid grid-cols-2 gap-4">
              {availableTags.length > 0 ? (
                availableTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      setSelectedTags(
                        selectedTags.includes(tag)
                          ? selectedTags.filter((t) => t !== tag)
                          : [...selectedTags, tag]
                      )
                    }
                  className={`flex items-center justify-center gap-2 p-4 rounded-2xl transition-all duration-300 ${
                    selectedTags.includes(tag)
                      ? 'bg-[#78c30a] text-white'
                      : 'bg-gray-100 text-[#1a472a] hover:bg-gray-200'
                  }`}
                >
                  <span className="text-xl">
                    {tag === 'Épicé' && '🌶️'}
                    {tag === 'Végétarien' && '🥬'}
                    {tag === 'Halal' && '🥩'}
                    {tag === 'Sucré' && '🍯'}
                  </span>
                  <span className="font-medium">{tag}</span>
                </button>
              ))
            ) : (
              <p className="text-gray-500">Aucun tag disponible pour cette catégorie</p>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = () => {
  const { category, setCategory } = useFilterStore();
  const { addItem, items } = useCartStore();
  const [page, setPage] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const itemsPerPage = 8;
  const [isToastVisible, setIsToastVisible] = useState(false);
  const freeDeliveryThreshold = 50;

  const products = productsData.products;
  const filteredProducts = products.filter(product => 
    (category === 'Tout' || product.category === category) &&
    (product.price >= priceRange[0] && product.price <= priceRange[1]) &&
    (selectedTags.length === 0 || product.tags.some(tag => selectedTags.includes(tag)))
  );

  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleAddToCart = (item: Omit<Product, 'tags' | 'category'> & { quantity: number }) => {
    addItem(item);
    setIsToastVisible(true);
    setTimeout(() => {
      setIsToastVisible(false);
    }, 5000);
  };

  const itemCount = items.length;
  const itemsNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - itemCount);
  const toastMessage = itemsNeededForFreeDelivery > 0
    ? `You have ${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart. Add ${itemsNeededForFreeDelivery} more item${itemsNeededForFreeDelivery !== 1 ? 's' : ''} for free delivery!`
    : `Congratulations! You qualify for free delivery!`;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#1a472a] text-white rounded-xl hover:bg-[#2c5545] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtres
          </button>
        </div>

        <FilterModal
          isOpen={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          category={category}
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
          products={products}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-5 py-2.5 rounded-xl border border-[#1a472a]/20 text-[#1a472a] disabled:opacity-50 hover:bg-[#1a472a]/5 transition-colors"
          >
            Précédent
          </button>
          {[...Array(pageCount)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-5 py-2.5 rounded-xl border ${
                page === i + 1 
                  ? 'bg-[#1a472a] text-white border-[#1a472a]' 
                  : 'border-[#1a472a]/20 text-[#1a472a] hover:bg-[#1a472a]/5'
              } transition-colors`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(pageCount, p + 1))}
            disabled={page === pageCount}
            className="px-5 py-2.5 rounded-xl border border-[#1a472a]/20 text-[#1a472a] disabled:opacity-50 hover:bg-[#1a472a]/5 transition-colors"
          >
            Suivant
          </button>
        </div>

        <ToastNotification 
          message={toastMessage}
          isVisible={isToastVisible}
          onClose={() => setIsToastVisible(false)}
        />
      </div>
    </section>
  );
};

export default ProductGrid;