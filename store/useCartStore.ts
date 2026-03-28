import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { IProduct } from '@/types'

// Define what each item in the cart looks like
interface CartItem extends IProduct {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  selected: boolean;
}

interface CartStore {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  removeOneFromCart: (item: CartItem) => void;
  clearCart: () => void;
  changeSelect: (id: string, size: string, color: string, isChecked: boolean) => void;
  removeSelectedItems: () => void;
}
export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (newItem) => set((state) => {
        // Check if the item (same ID, size, and color) already exists
        const existingItem = state.cart.find(item =>
          item._id === newItem._id &&
          item.selectedSize === newItem.selectedSize &&
          item.selectedColor === newItem.selectedColor
        );

        if (existingItem) {
          return {
            cart: state.cart.map(item =>
              item === existingItem ? { ...item, quantity: item.quantity + 1 } : item
            )
          };
        }
        return { cart: [...state.cart, { ...newItem, selected: true }] };
      }),
      removeOneFromCart: (item) => set((state) => {
        const itemFound = state.cart.find((i) => i._id === item._id && i.selectedColor === item.selectedColor && i.selectedSize === item.selectedSize)
        if (itemFound && itemFound?.quantity > 1) {
          return {
            cart: state.cart.map(item => item === itemFound ? { ...itemFound, quantity: item.quantity - 1 } : item)
          };
        }
        else {
        // Remove item entirely if quantity reaches zero
        return {
            cart: state.cart.filter(i => i !== itemFound)
        };
    }
      }),
      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item._id !== id)
      })),
      clearCart: () => set({ cart: [] }),
      changeSelect: (id, size, color, isChecked) => set((state) => ({
        cart: state.cart.map((item) =>
          item._id === id &&
            item.selectedSize === size &&
            item.selectedColor === color
            ? { ...item, selected: isChecked }
            : item
        ),
      })),
      removeSelectedItems: () => set((state) => ({
        cart: state.cart.filter((i) => !i.selected)
      }))
    }),
    { name: 'nexus-cart-storage' }
  ))