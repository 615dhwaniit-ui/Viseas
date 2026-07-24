import Header from './comp/header.js';
import Register from './pages/register.js';
import Login from './pages/login.js';
import Home from './pages/home.js';
import Services from './pages/services.js';
import About from './pages/about.js';
import Countries from './pages/countries.js';
import Contact from './pages/contact.js';
import ForgotPassword from './pages/forgotpass.js';
import AddService from './pages/AddService.js';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './comp/footer.js';


function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route exact path='/' element={ <Home /> } />
          <Route exact path="/register" element={<Register />} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/services" element={<Services />} />
          <Route exact path="/about" element={<About />} />
          <Route exact path='/countries' element={<Countries />} />
          <Route exact path="/contact" element={<Contact />} />
          <Route exact path="/forgotpass" element={<ForgotPassword />} />
          <Route exact path="/addservice" element={<AddService />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
