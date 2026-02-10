import Image from 'next/image';
import { useState, useEffect } from 'react';
import packagesData from '@/data/packages.json';
import PackagePopup from '../PackagePopup';

interface Package {
  id: string;
  title: string;
  price: number;
  description: string;
  elements: Element[];
  image: string;
  persons: number;
}
interface Element {
  name: string;
  number: number;
}
interface PackageInfo {
  id: string;
  persons: number;
}

const MealPackages = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageInfo | null>(null);
  const packages: Package[] = packagesData.packages;

  return (
    <section id="mealPackagesSection" className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl text-center mb-8 md:mb-16 font-extrabold">
          <span id='descoverPack' className='text-black'>Choose Your </span><span className='text-[#2a6a42]'>Package</span>
        </h2>
        <div className="flex overflow-x-auto md:overflow-visible md:flex-wrap md:justify-center gap-4 md:gap-8 max-w-5xl mx-auto pb-4 md:pb-0">
          {packages.map((pkg, index) => (
            <PackageCart 
              key={pkg.id} 
              pkg={pkg}
              index={index}
              onSelect={(packageInfo: PackageInfo) => {
                setSelectedPackage(packageInfo);
                setIsPopupOpen(true);
              }}
            />
          ))}
        </div>
        <PackagePopup 
          isOpen={isPopupOpen}
          onClose={() => {
            setIsPopupOpen(false);
            setSelectedPackage(null);
          }}
          packageInfo={selectedPackage}
        />
      </div>
    </section>
  );
};

export default MealPackages;

interface PackageCartProps {
  pkg: Package;
  index: number;
  onSelect: (packageInfo: PackageInfo) => void;
}

function PackageCart({pkg, index, onSelect}: PackageCartProps) {
  return(
  <div 
    className={`bg-white rounded-2xl w-60 text-black min-w-[300px] md:min-w-[250px] md:max-w-[280px] shadow-lg
                transform transition-all duration-300
                hover:shadow-2xl hover:-translate-y-2
                border border-gray-100 group flex-shrink-0 md:flex-shrink`}
  >
    <div className="overflow-hidden rounded-t-2xl">
      <h3 className="text-lg md:text-xl py-3 font-bold text-center text-black bg-gradient-to-r from-gray-50 to-white">
        {pkg.title}
      </h3>
      <div className="relative h-40 md:h-48">
        <Image
          src={pkg.image}
          alt={pkg.title}
          layout="fill"
          objectFit="cover"
          className="group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm
                       text-[#1a472a] px-3 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base font-bold
                       shadow-lg group-hover:shadow-xl transition-all duration-300
                       border-2 border-[#1a472a]/10">
          ${pkg.price}
        </div>
      </div>
    </div>
    <div className='p-3 md:p-4'>
      <div className="flex justify-center mb-3 md:mb-4">
        <div className="grid grid-cols-4 gap-1.5 md:gap-2 bg-gray-50 rounded-xl p-2 md:p-3 w-full">
          {pkg.elements.map((element) => (
            <div 
              className='flex flex-col items-center justify-center text-center hover:transform hover:scale-105 transition-transform duration-300' 
              key={element.name}
            >
              <div className="font-medium text-[#1a472a] text-xs md:text-sm">
                {element.name}
              </div>
              <div className="text-gray-600 text-[10px] md:text-xs">
                {element.number}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelect({
            id: pkg.id,
            persons: pkg.persons
          });
        }}
        className="w-full bg-gradient-to-r from-[#1a472a] to-[#2c6e44] text-white py-2 md:py-3 rounded-xl
                  font-bold tracking-wide text-sm md:text-base
                  transition-all duration-300
                  hover:shadow-[0_10px_20px_rgba(26,71,42,0.3)]
                  transform hover:scale-[1.02]
                  flex items-center justify-center gap-2"
      >
        Customize Package
      </button>
    </div>
  </div>)
}
