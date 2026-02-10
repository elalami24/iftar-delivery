export interface PackageItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  isPackage?: boolean;
  packageItems?: PackageItem[];
} 