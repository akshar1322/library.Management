
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from './Components/Footer';

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  return (
    <>
      {!isLoginPage && <Navbar />}
      <Outlet />
      {!isLoginPage && <Footer />}
    </>
  );
}

export default App
