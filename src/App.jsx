import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './views/Home/Home.jsx'
import Footer from './components/Footer/Footer.jsx'
import RegisterPage from './views/RegisterPage/RegisterPage.jsx'
import LoginPage from './views/LoginPage/LoginPage.jsx'
import Cart from './views/Cart/Cart.jsx'
import Pizza from './views/Pizza/Pizza.jsx'
import Profile from './views/Profile/Profile.jsx'
import NotFound from './views/NotFound/NotFound.jsx'
import CartProvider from './context/CartContext.jsx'
import { useContext } from 'react'
import { UserContext } from './context/UserContext.jsx'


function App() {

  const { token } = useContext(UserContext)

  return (
    <>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={!token ? <RegisterPage /> : <Navigate to="/" />} />
          <Route path="/login" element={!token ? <LoginPage /> : <Navigate to="/" />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/pizza/:id" element={<Pizza />} />
          <Route path="/profile" element={token ? <Profile /> : <Navigate to="/login" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </CartProvider>

    </>
  )
}

export default App
