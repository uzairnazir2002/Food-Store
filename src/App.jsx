import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Template3/Pages/LandingPage";
import ProductPage from "./Template3/Pages/ProductPage";
import AboutUsPage from "./Template3/Pages/AboutUsPage";
import ContactUs from "./Template3/Pages/ContactUs";
import Delivery from "./Template3/Pages/Delivery";
import Checkout from "./Template3/Layout/LandingPage/AddToCart/Checkout";
import CartSidebar from "./Template3/Layout/LandingPage/AddToCart/CartSidebar"; // ✅ Make sure this path is correct
import OrderHistory from "./Template3/Pages/OrderHistory";
import UserProfile from "./Template3/Pages/UserProfile";
import { WishlistProvider } from "./Template3/Layout/LandingPage/AddToCart/WishlistContext";
import Wishlist from "./Template3/Pages/Wishlist";
import AdminDashboard from "./Template3/Pages/AdminDashboard";
import Navbar from "./Template3/Layout/LandingPage/Navbar";

function App() {
  return (
    <WishlistProvider>
      <Router>
        <Navbar />
        {/* Always show Navbar at the top */}
        {/* Remove Navbar from here */}
        {/* ✅ Render CartSidebar outside Routes so it's always in the DOM */}
        <CartSidebar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/account" element={<UserProfile />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Remove or comment out Main and other unrelated routes */}
          {/* <Route path="/pageWrapper" element={<Page_Wrapper />} /> */}
        </Routes>
      </Router>
    </WishlistProvider>
  );
}

export default App;
