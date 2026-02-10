import Image from 'next/image';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Toast from '../Toast';
import LoadingSpinner from '../LoadingSpinner';
import { PackagePopup } from '../PackagePopup';
import { useCartStore } from '../../store/useCartStore';
import { CartItem, PackageItem } from '@/types';

interface EditingPackage {
  index: number;
  items: PackageItem[];
  quantity: number;
}

const Cart = () => {
  const [isClient, setIsClient] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const { items, removeItem, getTotalPrice, clearCart, updatePackageItems, updateItemQuantity } = useCartStore();
  const router = useRouter();
  const [isPackagePopupOpen, setIsPackagePopupOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<EditingPackage | null>(null);
  const [currentPackageIndex, setCurrentPackageIndex] = useState(0);

  const FREE_SHIPPING_THRESHOLD = 50;
  const SHIPPING_COST = 4.99;

  useEffect(() => {
    setIsClient(true);
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }
    updateItemQuantity(id, quantity);
    showToast('Panier mis à jour', 'success');
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
    showToast('Article retiré du panier', 'success');
  };

  const handleClearCart = () => {
    clearCart();
    showToast('Panier vidé', 'success');
  };

  const handleEditPackage = (item: CartItem, index: number) => {
    if (item.isPackage && item.packageItems) {
      setEditingPackage({
        index,
        items: item.packageItems,
        quantity: item.quantity
      });
      setIsPackagePopupOpen(true);
    }
  };

  const handlePackageUpdate = (items: PackageItem[], quantity: number) => {
    if (editingPackage) {
      updatePackageItems(editingPackage.index, items);
      updateItemQuantity(items[0].id, quantity);

      if (quantity > 1 && currentPackageIndex < quantity - 1) {
        setCurrentPackageIndex(prev => prev + 1);
        setIsPackagePopupOpen(true);
      } else {
        setEditingPackage(null);
        setCurrentPackageIndex(0);
        setIsPackagePopupOpen(false);
      }
    }
  };

  if (!isClient) {
    return <LoadingSpinner />;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center">
            <div className="mb-6">
              <svg className="w-24 h-24 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Votre panier est vide</h2>
            <p className="text-gray-600 mb-6">Découvrez nos produits et commencez vos achats</p>
            <button
              onClick={() => router.push('/')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Continuer mes achats
            </button>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shippingCost;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-gray-900">
                  Panier ({items.length} {items.length === 1 ? 'article' : 'articles'})
                </h1>
                <button
                  onClick={handleClearCart}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Vider le panier
                </button>
              </div>

              <div className="divide-y divide-gray-200">
                {items.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="py-6 flex">
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="ml-6 flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-base font-medium text-gray-900">{item.name}</h3>
                          <p className="mt-1 text-sm text-gray-500">{item.price.toFixed(2)}€</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center border rounded-lg">
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              -
                            </button>
                            <span className="px-4">{item.quantity}</span>
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {item.isPackage && (
                        <div className="mt-4 bg-gray-50 p-3 rounded-md">
                          <button
                            onClick={() => handleEditPackage(item as CartItem, index)}
                            className="text-sm text-indigo-600 hover:text-indigo-700"
                          >
                            Modifier le pack
                          </button>
                          <ul className="mt-2 space-y-1 text-sm text-gray-600">
                            {item.packageItems?.map((packageItem, i) => (
                              <li key={`${packageItem.id}-${i}`}>
                                {packageItem.quantity}x {packageItem.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Récapitulatif</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>{subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>{shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)}€`}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>{total.toFixed(2)}€</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => router.push('/checkout')}
                className="w-full mt-6 bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium
                         hover:bg-indigo-700 transition-colors"
              >
                Passer la commande
              </button>

              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="mt-4 text-sm text-gray-600 text-center">
                  Plus que {(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)}€ pour la livraison gratuite
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {editingPackage && (
        <PackagePopup
          isOpen={isPackagePopupOpen}
          onClose={() => {
            setIsPackagePopupOpen(false);
            setEditingPackage(null);
            setCurrentPackageIndex(0);
          }}
          onSubmit={handlePackageUpdate}
          packageType={items[editingPackage.index].name}
          initialItems={editingPackage.items}
          packageIndex={currentPackageIndex}
          quantity={editingPackage.quantity}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Cart;