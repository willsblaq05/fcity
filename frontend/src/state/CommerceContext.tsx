import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { products } from '../data/products';
import type { Product } from '../types';
import { useToast } from '../components/ui/Toast';

const STORAGE_KEY = 'furniture-city-demo:commerce:v1';
const STORAGE_VERSION = 1;

interface StoredCartItem {
  productId: string;
  quantity: number;
}

interface CommerceState {
  cart: StoredCartItem[];
  wishlist: string[];
}

export interface CartProductLine {
  product: Product;
  quantity: number;
}

interface CommerceContextValue {
  cartLines: CartProductLine[];
  cartCount: number;
  cartSubtotal: number;
  wishlistProducts: Product[];
  wishlistCount: number;
  addToCart: (product: Product, quantity?: number) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

type RestoreResult = {
  state: CommerceState;
  issue?: 'unavailable' | 'corrupt' | 'reconciled';
};

const CommerceContext = createContext<CommerceContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function emptyState(): CommerceState {
  return { cart: [], wishlist: [] };
}

function restoreState(): RestoreResult {
  let serialized: string | null;
  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return { state: emptyState(), issue: 'unavailable' };
  }

  if (serialized === null) return { state: emptyState() };

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return { state: emptyState(), issue: 'corrupt' };
  }

  if (
    !isRecord(parsed) ||
    parsed.version !== STORAGE_VERSION ||
    !Array.isArray(parsed.cart) ||
    !Array.isArray(parsed.wishlist)
  ) {
    return { state: emptyState(), issue: 'corrupt' };
  }

  const knownProductIds = new Set(products.map((product) => product.id));
  const cartByProduct = new Map<string, number>();
  const wishlist = new Set<string>();
  let reconciled = false;

  for (const entry of parsed.cart) {
    if (
      !isRecord(entry) ||
      typeof entry.productId !== 'string' ||
      !knownProductIds.has(entry.productId) ||
      typeof entry.quantity !== 'number' ||
      !Number.isSafeInteger(entry.quantity) ||
      entry.quantity < 1
    ) {
      reconciled = true;
      continue;
    }

    const previousQuantity = cartByProduct.get(entry.productId);
    if (previousQuantity !== undefined) {
      const mergedQuantity = previousQuantity + entry.quantity;
      if (!Number.isSafeInteger(mergedQuantity)) {
        reconciled = true;
        continue;
      }
      cartByProduct.set(entry.productId, mergedQuantity);
      reconciled = true;
    } else {
      cartByProduct.set(entry.productId, entry.quantity);
    }
  }

  for (const productId of parsed.wishlist) {
    if (typeof productId !== 'string' || !knownProductIds.has(productId)) {
      reconciled = true;
      continue;
    }
    if (wishlist.has(productId)) reconciled = true;
    wishlist.add(productId);
  }

  return {
    state: {
      cart: Array.from(cartByProduct, ([productId, quantity]) => ({ productId, quantity })),
      wishlist: [...wishlist],
    },
    issue: reconciled ? 'reconciled' : undefined,
  };
}

export function CommerceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CommerceState>(emptyState);
  const [ready, setReady] = useState(false);
  const restoreStarted = useRef(false);
  const storageAvailable = useRef(true);
  const storageErrorShown = useRef(false);
  const { toast } = useToast();

  useEffect(() => {
    if (restoreStarted.current) return;
    restoreStarted.current = true;

    const restored = restoreState();

    if (restored.issue === 'unavailable') {
      storageAvailable.current = false;
      storageErrorShown.current = true;
      toast({
        title: 'Saved data is unavailable',
        description: 'Cart and wishlist changes will only last for this session.',
        tone: 'error',
      });
    } else if (restored.issue === 'corrupt') {
      toast({
        title: 'Saved data could not be read',
        description: 'The cart and wishlist were reset. You can continue browsing.',
        tone: 'error',
      });
    } else if (restored.issue === 'reconciled') {
      toast({
        title: 'Saved list updated',
        description: 'Items no longer in the sample catalogue were removed.',
      });
    }

    setState(restored.state);
    setReady(true);
  }, [toast]);

  useEffect(() => {
    if (!ready || !storageAvailable.current) return;

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: STORAGE_VERSION, ...state }),
      );
    } catch {
      storageAvailable.current = false;
      if (!storageErrorShown.current) {
        storageErrorShown.current = true;
        toast({
          title: 'Changes could not be saved',
          description: 'Cart and wishlist changes will only last for this session.',
          tone: 'error',
        });
      }
    }
  }, [ready, state, toast]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('Cart quantity must be a positive safe integer.');
    }
    if (!products.some((item) => item.id === product.id)) {
      throw new Error(`Unknown product id "${product.id}".`);
    }

    setState((current) => {
      const existing = current.cart.find((item) => item.productId === product.id);
      if (!existing) {
        return {
          ...current,
          cart: [...current.cart, { productId: product.id, quantity }],
        };
      }

      const mergedQuantity = existing.quantity + quantity;
      if (!Number.isSafeInteger(mergedQuantity)) {
        throw new RangeError('Combined cart quantity exceeds the supported range.');
      }

      return {
        ...current,
        cart: current.cart.map((item) =>
          item.productId === product.id ? { ...item, quantity: mergedQuantity } : item,
        ),
      };
    });
  }, []);

  const setCartQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('Cart quantity must be a positive safe integer.');
    }

    setState((current) => ({
      ...current,
      cart: current.cart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    }));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setState((current) => ({
      ...current,
      cart: current.cart.filter((item) => item.productId !== productId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((current) => ({ ...current, cart: [] }));
  }, []);

  const toggleWishlist = useCallback((product: Product) => {
    if (!products.some((item) => item.id === product.id)) {
      throw new Error(`Unknown product id "${product.id}".`);
    }

    setState((current) => ({
      ...current,
      wishlist: current.wishlist.includes(product.id)
        ? current.wishlist.filter((productId) => productId !== product.id)
        : [...current.wishlist, product.id],
    }));
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setState((current) => ({
      ...current,
      wishlist: current.wishlist.filter((item) => item !== productId),
    }));
  }, []);

  const cartLines = useMemo(
    () =>
      state.cart.flatMap((line) => {
        const product = products.find((item) => item.id === line.productId);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [state.cart],
  );
  const wishlistProducts = useMemo(
    () =>
      state.wishlist.flatMap((productId) => {
        const product = products.find((item) => item.id === productId);
        return product ? [product] : [];
      }),
    [state.wishlist],
  );
  const cartCount = cartLines.reduce((count, line) => count + line.quantity, 0);
  const cartSubtotal = cartLines.reduce(
    (subtotal, line) => subtotal + line.product.price * line.quantity,
    0,
  );
  const isWishlisted = useCallback(
    (productId: string) => state.wishlist.includes(productId),
    [state.wishlist],
  );

  const value = useMemo<CommerceContextValue>(
    () => ({
      cartLines,
      cartCount,
      cartSubtotal,
      wishlistProducts,
      wishlistCount: wishlistProducts.length,
      addToCart,
      setCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted,
    }),
    [
      cartLines,
      cartCount,
      cartSubtotal,
      wishlistProducts,
      addToCart,
      setCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted,
    ],
  );

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}

export function useCommerce(): CommerceContextValue {
  const context = useContext(CommerceContext);
  if (!context) throw new Error('useCommerce must be used within <CommerceProvider>');
  return context;
}
