import { useCartStore } from '@/store/useCartStore';

interface CartInfoPopupProps {
  isOpen: boolean;
  onClose: () => void;
  freeDeliveryThreshold: number; // Define the threshold for free delivery
}

const CartInfoPopup = ({ isOpen, onClose, freeDeliveryThreshold }: CartInfoPopupProps) => {
  const { items } = useCartStore();
  const itemCount = items.length;
  const itemsNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - itemCount);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-xl font-bold">Shopping Cart Info</h2>
        <p className="mt-4">You have {itemCount} item{itemCount !== 1 ? 's' : ''} in your cart.</p>
        {itemsNeededForFreeDelivery > 0 ? (
          <p className="mt-2">Add {itemsNeededForFreeDelivery} more item{itemsNeededForFreeDelivery !== 1 ? 's' : ''} to get free delivery!</p>
        ) : (
          <p className="mt-2 text-green-600">Congratulations! You qualify for free delivery!</p>
        )}
        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="bg-blue-500 text-white px-4 py-2 rounded">Close</button>
        </div>
      </div>
    </div>
  );
};

export default CartInfoPopup; 