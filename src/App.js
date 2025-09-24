import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage'
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import Basketball from './pages/Basketball';
import Volleyball from './pages/Volleyball';
import Baseball from './pages/Baseball';
import Tennis from './pages/Tennis';
import Soccer from './pages/Soccer';
import Reciept from './pages/Reciept';
function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/add-products' element={<AddProduct/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/reciept' element={<Reciept/>}/>
        
        <Route path='/basketballs' element={<Basketball/>}/>
        <Route path='/baseballs' element={<Baseball/>}/>
        <Route path='/volleyballs' element={<Volleyball/>}/>
        <Route path='/tennis-balls' element={<Tennis/>}/>
        <Route path='/soccer-balls' element={<Soccer/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
