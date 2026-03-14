import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  price: number;
  image?: string;
  ingredients: string[];
  allergens: string[];
  nutrition: {
    energy: string;
    fat: string;
    carbs: string;
    protein: string;
    salt: string;
  };
  healthScore: number;
  isBoycotted: boolean;
  boycottReason?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  checked: boolean;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  shoppingList: ShoppingListItem[];
  addToShoppingList: (item: Omit<ShoppingListItem, 'id'>) => void;
  removeFromShoppingList: (itemId: string) => void;
  toggleShoppingListItem: (itemId: string) => void;
  
  allergenPreferences: string[];
  setAllergenPreferences: (allergens: string[]) => void;
  
  scannedProducts: Product[];
  addScannedProduct: (product: Product) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [allergenPreferences, setAllergenPreferences] = useState<string[]>([]);
  const [scannedProducts, setScannedProducts] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToShoppingList = (item: Omit<ShoppingListItem, 'id'>) => {
    const newItem: ShoppingListItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setShoppingList(prev => [...prev, newItem]);
  };

  const removeFromShoppingList = (itemId: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== itemId));
  };

  const toggleShoppingListItem = (itemId: string) => {
    setShoppingList(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const addScannedProduct = (product: Product) => {
    setScannedProducts(prev => [product, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        shoppingList,
        addToShoppingList,
        removeFromShoppingList,
        toggleShoppingListItem,
        allergenPreferences,
        setAllergenPreferences,
        scannedProducts,
        addScannedProduct,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
