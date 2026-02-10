import { create } from 'zustand';
import { PackageItem } from '@/components/PackagePopup';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isPackage?: boolean;
  packageItems?: {
    id: string;
    name: string;
    quantity: number;
  }[];
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  addPackage: (packageItems: PackageItem[], packagePrice: number, packageName: string) => void;
  removeItem: (id: string) => void;
  updateItemQuantity: (id: string, quantity: number) => void;
  updatePackageItems: (index: number, packageItems: PackageItem[]) => void;
  clearCart: () => void;
  totalPrice: number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  addPackage: (packageItems, packagePrice, packageName) => set((state) => {
    const packageId = `package_${Date.now()}`;
    const newPackage: CartItem = {
      id: packageId,
      name: packageName,
      price: packagePrice,
      quantity: 1,
      image: packageItems[0].image,
      isPackage: true,
      packageItems: packageItems
    };
    return { items: [...state.items, newPackage] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  updateItemQuantity: (id, quantity) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, quantity } : item
    )
  })),
  updatePackageItems: (index, packageItems) => set((state) => ({
    items: state.items.map((item, i) => 
      i === index ? { ...item, packageItems } : item
    )
  })),
  clearCart: () => set({ items: [] }),
  totalPrice: 0,
  getTotalPrice: () => {
    const state = get();
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
})); 