import { useCartStore } from '@/store/useCartStore';
const CartSummary = () => {
  const { getTotalPrice } = useCartStore();
  const subtotal = getTotalPrice();
  const deliveryFee = 5.00;
  const tax = subtotal * 0.20; // 20% tax

  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-gray-100 
                    transform hover:scale-[1.02] transition-all duration-500 sticky top-24">
      <h3 className="text-2xl font-playfair font-bold bg-gradient-to-r from-[#1a472a] to-[#2c5545] 
                     bg-clip-text text-transparent mb-8">
        Récapitulatif de la commande
      </h3>
      
      <div className="space-y-6 mb-8">
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
          <span className="text-black font-medium">Sous-total</span>
          <span className="font-bold text-[#1a472a]">{subtotal.toFixed(2)}€</span>
        </div>
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
          <span className="text-gray-700">Frais de livraison</span>
          <span className="font-bold text-[#2c5545]">{deliveryFee.toFixed(2)}€</span>
        </div>
        <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
          <span className="text-gray-700">TVA (20%)</span>
          <span className="font-bold text-[#2c5545]">{tax.toFixed(2)}€</span>
        </div>
        
        <div className="border-t-2 border-dashed border-[#1a472a]/20 pt-6">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-[#1a472a] to-[#2c5545] bg-clip-text text-transparent">
              Total
            </span>
            <span className="text-xl font-bold bg-gradient-to-r from-[#1a472a] to-[#2c5545] bg-clip-text text-transparent">
              {(subtotal + deliveryFee + tax).toFixed(2)}€
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3 bg-green-50 p-4 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a472a] to-[#2c5545] 
                         flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-[#1a472a] font-medium">
            Livraison en 30-45 minutes
          </p>
        </div>
        
        <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a472a] to-[#2c5545]
                         flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-[#1a472a] font-medium">
            Livraison gratuite à partir de 50€
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;