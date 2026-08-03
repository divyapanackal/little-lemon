import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import ConfirmedBooking from './components/ConfirmedBooking';
import MenuPage from './pages/Menu';
import OrderOnlinePage from './pages/OrderOnline';

function App() {
  return (
    <>
     <BrowserRouter>
    
<Layout>
    {/*  routes */}
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/confirmed" element={<ConfirmedBooking />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/order-online" element={<OrderOnlinePage />} />
    </Routes>
    </Layout>
    </BrowserRouter>
    </>
  );
}

export default App;
