import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { WhatsAppBubble } from "@/components/WhatsAppBubble";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Wholesale from "@/pages/Wholesale";
import Retail from "@/pages/Retail";
import Orders from "@/pages/Orders";
import TrackOrder from "@/pages/TrackOrder";
import OurStory from "@/pages/OurStory";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/wholesale" component={Wholesale} />
      <Route path="/retail" component={Retail} />
      <Route path="/orders" component={Orders} />
      <Route path="/track" component={TrackOrder} />
      <Route path="/our-story" component={OurStory} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
            <CartDrawer />
            <WhatsAppBubble />
          </WouterRouter>
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
