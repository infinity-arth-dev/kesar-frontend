import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant, CartItem, Coupon } from '../types';
import { couponService } from '../services/couponService';
import { productService } from '../services/productService';
import toast from 'react-hot-toast';

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  couponCode: string;
  discountAmount: number;
  availableCoupons: Coupon[];
  refetchCoupons: () => Promise<void>;
  applyCoupon: (code: string) => Promise<{ success: boolean; message?: string }>;
  removeCoupon: () => void;
  subtotal: number;
  shippingFee: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  total: number;
  totalCount: number;
}

const FREE_SHIPPING_THRESHOLD = 499;

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('mk_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string>(() => {
    return localStorage.getItem('mk_coupon_code') || '';
  });
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>([]);

  const fetchAvailableCoupons = async () => {
    try {
      const coupons = await couponService.getCoupons();
      setAvailableCoupons(coupons.filter((c) => c.isActive !== false));
    } catch (err) {
      toast.error('Failed to fetch coupons');
    }
  };

  useEffect(() => {
    fetchAvailableCoupons();
  }, []);

  useEffect(() => {
    localStorage.setItem('mk_cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const syncCartWithLatestProducts = async () => {
      if (items.length === 0) return;
      try {
        const latestProducts = await productService.getProducts();
        if (latestProducts.length > 0) {
          setItems((prevItems) => {
            let updated = false;
            const synced = prevItems.map((item) => {
              const latestProd = latestProducts.find((p) => p.id === item.productId || p.slug === item.product?.slug);
              if (latestProd) {
                const latestVariant = latestProd.variants.find((v) => v.id === item.variantId) || item.variant;
                if (
                  JSON.stringify(item.product?.images) !== JSON.stringify(latestProd.images) ||
                  item.product?.title !== latestProd.title ||
                  item.variant?.price !== latestVariant.price
                ) {
                  updated = true;
                  return {
                    ...item,
                    product: latestProd,
                    variant: latestVariant,
                  };
                }
              }
              return item;
            });
            return updated ? synced : prevItems;
          });
        }
      } catch (err) {
        toast.error('Failed to sync cart with latest products');
      }
    };

    syncCartWithLatestProducts();
  }, []);

  useEffect(() => {
    if (couponCode) {
      localStorage.setItem('mk_coupon_code', couponCode);
      revalidateCoupon(couponCode, items);
    } else {
      localStorage.removeItem('mk_coupon_code');
      setDiscountAmount(0);
    }
  }, [couponCode, items]);

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  const revalidateCoupon = async (code: string, currentItems: CartItem[]) => {
    const currentSubtotal = currentItems.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
    if (currentSubtotal === 0) {
      setDiscountAmount(0);
      return;
    }

    const res = await couponService.validateCoupon(code, currentSubtotal);
    if (res.valid && res.discountAmount !== undefined) {
      setDiscountAmount(res.discountAmount);
    } else {
      setDiscountAmount(0);
    }
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const addToCart = (product: Product, variant: ProductVariant, quantity = 1) => {
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (it) => it.productId === product.id && it.variantId === variant.id
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        copy[existingIdx].product = product;
        copy[existingIdx].variant = variant;
        return copy;
      } else {
        return [
          ...prev,
          {
            id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            productId: product.id,
            product,
            variantId: variant.id,
            variant,
            quantity,
          },
        ];
      }
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountAmount(0);
  };

  const applyCoupon = async (code: string) => {
    if (!code.trim()) {
      return { success: false, message: 'Please enter a coupon code' };
    }

    const res = await couponService.validateCoupon(code, subtotal);
    if (!res.valid) {
      return { success: false, message: res.message || 'Invalid coupon' };
    }
    setCouponCode(code.toUpperCase());
    setDiscountAmount(res.discountAmount || 0);
    return { success: true };
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountAmount(0);
  };

  const netSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee = netSubtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : 50;
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - netSubtotal);
  const total = Math.max(0, netSubtotal + shippingFee);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        couponCode,
        discountAmount,
        availableCoupons,
        refetchCoupons: fetchAvailableCoupons,
        applyCoupon,
        removeCoupon,
        subtotal,
        shippingFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
        total,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
