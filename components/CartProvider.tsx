'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface FlyingItem {
  id: number;
  startX: number;
  startY: number;
  color: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, event?: React.MouseEvent | React.TouchEvent | { clientX: number, clientY: number }) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [animationIdCounter, setAnimationIdCounter] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('alerakopi_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart data');
      }
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('alerakopi_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, quantity: number = 1, event?: React.MouseEvent | React.TouchEvent | { clientX: number, clientY: number }) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });

    // Trigger animation if event coordinates are provided
    if (event) {
      let clientX = 0;
      let clientY = 0;

      // Extract coordinates based on event type
      if ('clientX' in event) {
        clientX = event.clientX;
        clientY = event.clientY;
      } else if ('touches' in event && event.touches.length > 0) {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
      }

      if (clientX > 0 && clientY > 0) {
        const id = animationIdCounter;
        setAnimationIdCounter(prev => prev + 1);

        const newItem: FlyingItem = {
          id,
          startX: clientX,
          startY: clientY,
          color: product.gradientFrom || '#3B2A21'
        };

        setFlyingItems(prev => [...prev, newItem]);

        // Remove item after animation completes (approx 800ms)
        setTimeout(() => {
          setFlyingItems(prev => prev.filter(item => item.id !== id));
        }, 800);
      }
    }
  };

  const removeFromCart = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        totalPrice,
      }}
    >
      {children}
      
      {/* Render Flying Items */}
      {flyingItems.map(item => (
        <FlyingDot key={item.id} item={item} />
      ))}
    </CartContext.Provider>
  );
}

// A separate component for the flying dot to manage its own animation lifecycle easily
function FlyingDot({ item }: { item: FlyingItem }) {
  const [position, setPosition] = useState({ x: item.startX, y: item.startY });
  const [opacity, setOpacity] = useState(1);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Need a tiny delay to allow the initial position to render before applying transition
    const timer1 = setTimeout(() => {
      const cartIcon = document.getElementById('cart-icon');
      if (cartIcon) {
        const rect = cartIcon.getBoundingClientRect();
        // Fly to the center of the cart icon
        setPosition({
          x: rect.left + rect.width / 2 - 10,
          y: rect.top + rect.height / 2 - 10,
        });
        setScale(0.5); // Shrink as it flies
      }
    }, 50);

    // Fade out right before it arrives
    const timer2 = setTimeout(() => {
      setOpacity(0);
    }, 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [item]);

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
        width: '20px',
        height: '20px',
        backgroundColor: item.color,
        borderRadius: '50%',
        opacity: opacity,
        transition: 'transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s ease-in 0.5s',
        zIndex: 9999,
        pointerEvents: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
      }}
    />
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
