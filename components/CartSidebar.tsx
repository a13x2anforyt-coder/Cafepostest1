import React from 'react';
import { CartItem } from '../types';

interface CartSidebarProps {
  cart: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onCharge: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ cart, onRemoveItem, onClearCart, onCharge }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="h-full flex flex-col bg-white shadow-xl border-l border-gray-100 z-10 relative">
      <div className="p-6 bg-gray-50 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">Payment Zone</h2>
        <p className="text-sm text-gray-500">Order ID: #{Math.floor(Math.random() * 10000)}</p>
      </div>

      <div className="flex-grow overflow-y-auto p-4">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="font-medium">No items in cart</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100 group">
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h6 className="font-semibold text-gray-800">{item.name}</h6>
                    <span className="text-gray-900 font-bold">{item.price * item.quantity}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <span>{item.price} x {item.quantity}</span>
                  </div>
                </div>
                <button 
                  onClick={() => onRemoveItem(item.id)}
                  className="ml-3 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-gray-200">
        <div className="flex justify-between items-end mb-6">
          <span className="text-gray-600 text-lg">Total</span>
          <span className="text-4xl font-bold text-blue-600">{total.toFixed(2)}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <button className="py-3 px-4 bg-amber-100 text-amber-700 font-semibold rounded-xl hover:bg-amber-200 transition-colors">
            Hold
          </button>
          <button 
            onClick={onClearCart}
            className="py-3 px-4 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-colors border border-red-100"
          >
            Cancel
          </button>
        </div>
        
        <button 
          onClick={onCharge}
          disabled={cart.length === 0}
          className={`w-full py-4 text-xl font-bold rounded-xl shadow-lg transition-all transform active:scale-95 ${
            cart.length === 0 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-green-500 text-white hover:bg-green-600 shadow-green-200'
          }`}
        >
          Charge {total > 0 && `฿${total}`}
        </button>
      </div>
    </div>
  );
};

export default CartSidebar;