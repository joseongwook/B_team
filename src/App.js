import { useState } from 'react';
import './assets/styles/reset.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from './layout/Header';
import Main from './layout/Main';
import Footer from './layout/Footer';
import MobileHeader from './layout/Mobile_Header';
import MobileFooter from './layout/Mobile_Footer';
import Topbanner from './layout/Topbanner';
import Login from './components/Sub_Login/Login.jsx';
import SignUp from './components/Sub_SignUp/SignUp.jsx';
import SignUpComplete from './components/Sub_SignUpComplete/SignUpComplete.jsx';
import Business from './components/Sub_Business/Business.jsx';
import Cscenter from './components/Sub_Cscenter/Cscenter.jsx';
import ProductSearchList from './components/Sub_ProductList/ProductSearchList.jsx';
import Cart from './components/Sub_Cart/Cart.jsx';
import Notfound from './components/Sub_Notfound/Notfound.jsx';
import OrderPayment from './components/Sub_OrderPayment/OrderPayment.jsx';
import OrderPaymentComplete from './components/Sub_OrderPaymentComplete/OrderPaymentComplete.jsx';
import MyPage from './components/Sub_MyPage/MyPage.jsx';
import AdminApp from './AdminApp';
import ProductDetail from './components/Sub_ProductDetail/ProductDetail.jsx';
import ProductList from './components/Sub_ProductList/ProductList.jsx';
import MemberShip from './components/Sub_MemberShip/MemberShip.jsx';
import BestSale from './components/Sub_BestSale/BestSale.jsx';
import MobileQuickbar from './layout/Mobile_Quickbar.jsx';
import { CustomerAuthProvider, RequireCustomerAuth } from './context/CustomerAuthContext';

function CustomerApp() {
  const [isTopBannerOpen, setIsTopBannerOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <CustomerAuthProvider>
      {isTopBannerOpen && (
        <Topbanner onClose={() => setIsTopBannerOpen(false)} />
      )}
      <Header isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
      <MobileHeader onOpenSearch={() => setIsSearchOpen(true)} />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signupcomplete" element={<SignUpComplete />} />
        <Route path="/business" element={<Business />} />
        <Route path="/sub/cscenter" element={<Cscenter />} />
        <Route path="/sub/productList/:id?" element={<ProductList />} />
        <Route path="/sub/productSearch" element={<ProductSearchList />} />
        <Route path="/sub/order_payment_complete" element={<OrderPaymentComplete />} />
        <Route path="/sub/productDetail/:id" element={<ProductDetail />} />
        <Route path="/sub/membership" element={<MemberShip />} />
        <Route path="/sub/bestsale" element={<BestSale />} />
        <Route element={<RequireCustomerAuth />}>
          <Route path="/sub/order_payment" element={<OrderPayment />} />
          <Route path="/sub/order_payment/:productId/:optionId/:quantity" element={<OrderPayment />} />
          <Route path="/sub/cart" element={<Cart />} />
          <Route path="/sub/mypage" element={<MyPage />} />
        </Route>
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
      <MobileFooter />
      <MobileQuickbar />
    </CustomerAuthProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<CustomerApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
