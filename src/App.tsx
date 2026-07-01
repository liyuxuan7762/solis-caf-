import { useState, useEffect } from "react";
import { useAppState } from "./store";
import { View, Product, Order } from "./types";
import { TopBar } from "./components/TopBar";
import { BottomNav } from "./components/BottomNav";
import { Menu } from "./components/Menu";
import { ProductDetail } from "./components/ProductDetail";
import { Cart } from "./components/Cart";
import { Addresses } from "./components/Addresses";
import { Orders } from "./components/Orders";
import { Profile } from "./components/Profile";
import { StaffLogin } from "./components/StaffLogin";
import { TransitionWrapper } from "./components/TransitionWrapper";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>("menu");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const {
    state,
    toggleTheme,
    addToCart,
    removeFromCart,
    addAddress,
    removeAddress,
    placeOrder,
    updateOrderStatus,
    rateOrder,
  } = useAppState();

  useEffect(() => {
    const activeOrders = state.orders.filter(
      (o) => o.status === "Pending" || o.status === "Preparing" || o.status === "Ready"
    );

    if (activeOrders.length === 0) return;

    const timer = setTimeout(() => {
      activeOrders.forEach((order) => {
        if (order.status === "Pending") {
          updateOrderStatus(order.id, "Preparing");
        } else if (order.status === "Preparing") {
          updateOrderStatus(order.id, "Ready");
        } else if (order.status === "Ready") {
          updateOrderStatus(order.id, "Completed");
        }
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, [state.orders, updateOrderStatus]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView("product-detail");
  };

  const handleCheckout = () => {
    setIsCheckoutMode(true);
    setCurrentView("addresses");
  };

  const handleSelectAddress = (address: any) => {
    if (isCheckoutMode) {
      if (navigator.vibrate) navigator.vibrate(50);
      placeOrder(state.cart, address);
      setIsCheckoutMode(false);
      setCurrentView("orders");
    }
  };

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      addToCart({
        product: item.product,
        quantity: item.quantity,
        selections: item.selections,
        totalPrice: item.totalPrice,
      });
    });
    setCurrentView("cart");
  };

  const renderView = () => {
    switch (currentView) {
      case "menu":
        return <Menu onSelectProduct={handleSelectProduct} orders={state.orders} />;
      case "product-detail":
        return selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setCurrentView("menu")}
            onAddToCart={addToCart}
          />
        ) : null;
      case "cart":
        return (
          <Cart
            cart={state.cart}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
          />
        );
      case "addresses":
        return (
          <Addresses
            addresses={state.addresses}
            onAddAddress={addAddress}
            onRemoveAddress={removeAddress}
            isSelectionMode={isCheckoutMode}
            onSelectAddress={handleSelectAddress}
            onBack={
              isCheckoutMode
                ? () => {
                    setIsCheckoutMode(false);
                    setCurrentView("cart");
                  }
                : undefined
            }
          />
        );
      case "orders":
        return <Orders orders={state.orders} onRateOrder={rateOrder} onReorder={handleReorder} />;
      case "profile":
        return <Profile user={state.user} theme={state.theme} onToggleTheme={toggleTheme} onNavigate={setCurrentView} />;
      default:
        return <Menu onSelectProduct={handleSelectProduct} orders={state.orders} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="antialiased min-h-screen sm:bg-gray-100 flex justify-center items-center font-sans overflow-hidden selection:bg-solis-primary selection:text-solis-bg">
        <div className="w-full h-screen sm:w-[400px] sm:h-[800px] sm:max-h-[90vh] bg-solis-bg text-solis-primary relative overflow-hidden sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-gray-900 flex flex-col">
          <StaffLogin onLogin={() => setIsAuthenticated(true)} />
        </div>
      </div>
    );
  }

  return (
    <div className="antialiased min-h-screen sm:bg-gray-100 flex justify-center items-center font-sans overflow-hidden selection:bg-solis-primary selection:text-solis-bg">
      <div className="w-full h-screen sm:w-[400px] sm:h-[800px] sm:max-h-[90vh] bg-solis-bg text-solis-primary relative overflow-hidden sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-gray-900 flex flex-col">
        <TopBar currentView={currentView} setCurrentView={setCurrentView} />

        <main className="flex-1 overflow-y-auto no-scrollbar relative z-0 h-full">
          <TransitionWrapper viewKey={currentView}>
            {renderView()}
          </TransitionWrapper>
        </main>

        <BottomNav
          currentView={currentView}
          setCurrentView={setCurrentView}
          cartItemCount={state.cart.length}
        />
      </div>
    </div>
  );
}
