import { useEffect } from 'react';
import { useFilterStore } from '../../store/useFilterStore';

const categories = [
  {
    id: 'traditional',
    title: 'Plats Traditionnels',
    icon: '🍲',
    description: 'Plats authentiques pour l\'iftar',
    filterValue: 'Traditional'
  },
  {
    id: 'boulangerie',
    title: 'Boulangerie',
    icon: '🥖', 
    description: 'Produits frais de boulangerie',
    filterValue: 'Fast Food'
  },
  {
    id: 'fast-food',
    title: 'Fast Food',
    icon: '🍔',
    description: 'Options de repas rapides',
    filterValue: 'Fast Food'
  },
  {
    id: 'sweets',
    title: 'Boissons & Desserts',
    icon: '🍯',
    description: 'Desserts traditionnels',
    filterValue: 'Sweets'
  }
];

const Categories = () => {

  useEffect(() => {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate-pulse-scale');
      }, index * 200);
    });
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="md:text-5xl text-3xl text-center mb-16 font-extrabold">
          <span className="text-black ">Découvrez Nos</span>
          <span className="text-[#ec8b2a]"> Catégories</span>
        </h2>
        <div className="flex justify-center items-start md:items-center gap-2 md:gap-8 max-w-6xl mx-auto">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

function CategoryCard({ category }: { category: (typeof categories)[0] }) {
  const { setCategory } = useFilterStore();

  return (

      <div className="flex hover:border-[#ec8b2a]/50 flex-col items-center justify-center p-2 md:p-6 transform group-hover:scale-105 transition-all duration-500">
        <div 
            onClick={() => setCategory(category.filterValue)}
            className="text-2xl md:text-4xl flex justify-center items-center mb-2 md:mb-4
                    w-10 h-10 md:w-20 md:h-20 rounded-full
                    bg-gradient-to-br from-[#2a6a42]/10 to-[#ec8b2a]/10
                    border-2 border-[#2a6a42]/30
                    shadow-[0_4px_12px_rgba(42,106,66,0.15)]
                    transform group-hover:scale-110 
                    group-hover:rotate-6
                    group-hover:border-[#ec8b2a]/50
                    group-hover:bg-gradient-to-br 
                    group-hover:from-[#2a6a42]/20 
                    group-hover:to-[#ec8b2a]/20
                    group-hover:shadow-[0_8px_20px_rgba(236,139,42,0.25)]
                    transition-all duration-500 ease-out">
          {category.icon}
        </div>
        <h3 className="text-xs md:text-xl font-bold text-center text-[#2a6a42] font-playfair mb-1 md:mb-2 group-hover:text-[#ec8b2a] transition-colors duration-500">
          {category.title}
        </h3>
      </div>
  );
}