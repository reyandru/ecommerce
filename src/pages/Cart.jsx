import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../reusable/Header.jsx';
import { logo2, backArr, cancel, emptyCart } from '../assets/assets.js';
import { products } from '../data/productsData.jsx';
import '../css/cart.css';

function Cart() {
  const [cartSportFilter, setCartSportFilter] = useState('none');
  const [cartBrandFilter, setCartBrandFilter] = useState('none');
  const [quantities, setQuantities] = useState({});
  const [totalCosts, setTotalCosts] = useState({});
  const [cart, setCart] = useState([]);
  const [buyItems, setBuyItems] = useState([]);
  
  useEffect(() => {
    const purchaseItem = JSON.parse(localStorage.getItem('buy')) || [];
    setBuyItems(purchaseItem);
  },[]);

  useEffect(() => {
  const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
  setCart(savedCart);

  const initialQuantities = {};
  savedCart.forEach(item => {
    initialQuantities[item.name] = item.quantity.toString();
  });
  setQuantities(initialQuantities);
}, []);

const puchasedProduct = (product, quantity) => {
  const qty = parseInt(quantity, 10) || 1;
  const existingReceipt = JSON.parse(localStorage.getItem('buy')) || [];

  const purchaseProduct = {
    id: product.id || `${product.name}-${product.brand}`,
    name: product.name,
    brand: product.brand,
    price: product.price,
    image: product.image,
    sport: product.sport,
    quantity: qty,
    totalCost: qty * product.price
  };

  const existingIndex = existingReceipt.findIndex(item =>
    item.name === purchaseProduct.name && item.brand === purchaseProduct.brand
  );

  if (existingIndex >= 0) {
    const existingItem = existingReceipt[existingIndex];
    existingItem.quantity += qty;
    existingItem.totalCost = existingItem.quantity * existingItem.price;
  } else {
    existingReceipt.push(purchaseProduct);
  }

  const receiptJSON = JSON.stringify(existingReceipt);
  if (receiptJSON.length > 5120 * 1024) {
    alert('Receipt too large to store. Please remove some items.');
    return;
  }

  localStorage.setItem('buy', receiptJSON);
  setBuyItems(existingReceipt);

  const updatedCart = cart.filter(item =>
    !(item.name === product.name && item.brand === product.brand)
  );
  setCart(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart));

  const {[product.name]: _, ...newQuantities} = quantities;
  const {[product.name]: __, ...newTotalCosts} = totalCosts;
  setQuantities(newQuantities);
  setTotalCosts(newTotalCosts);

  alert('Added to receipt!');
};


  
  useEffect(() => {
    const renderCartProducts = JSON.parse(localStorage.getItem('cart')) || [];
      setCart(renderCartProducts);
  },[]);

  useEffect(() => {
  const updatedCosts = {};
  cart.forEach(product => {
    const rawQty = quantities[product.name];
    let qty = parseInt(rawQty, 10);

    if (isNaN(qty) || qty < 1) {
      qty = 1;
    }

    updatedCosts[product.name] = qty * product.price;
  });
  setTotalCosts(updatedCosts);
}, [quantities, cart]);



  const removeCartProduct = (index) => {
    const cartProduct = [...cart];
    cartProduct.splice(index, 1);

    setCart(cartProduct);
    localStorage.setItem('cart', JSON.stringify(cartProduct));
  }

  const bySports = [...new Set(cart.map(p => p.sport))];
  const byBrands = [...new Set(cart.map(p => p.brand))];

  const filteredCartProducts = cart.filter(product => {
    const matchSport = cartSportFilter === 'none' || product.sport === cartSportFilter;
    const matchBrand = cartBrandFilter === 'none' || product.brand === cartBrandFilter;
    return matchSport && matchBrand;
  });

  const handleQuantityChange = (e, product) => {
    const value = e.target.value;

    if (value === '' || /^\d+$/.test(value)) {
      setQuantities(prev => ({ ...prev, [product.name]: value }));
    }
  };

  return (
    <div>
      <Header logo={logo2} name={<h1 className="cart-header-title">Your Cart</h1>} classname={'cart-header'}/>

      <div className="cart-filter-bar">
        <NavLink to={'/'}>
          <img src={backArr} alt="Back" height={30} className='back-cart' />
        </NavLink>

        <div className='filters'>
          <label htmlFor="sportFilter" className="cart-filter-label">
            By Sport:
            <select
              id="sportFilter"
              className="cart-select-input"
              value={cartSportFilter}
              onChange={(e) => setCartSportFilter(e.target.value)}
            >
              <option value="none">All</option>
              {bySports.map((sport, index) => (
                <option value={sport} key={index}>{sport}</option>
              ))}
            </select>
          </label>

          <label htmlFor="brandFilter" className="cart-filter-label">
            By Brand:
            <select
              id="brandFilter"
              className="cart-select-input"
              value={cartBrandFilter}
              onChange={(e) => setCartBrandFilter(e.target.value)}
            >
              <option value="none">All</option>
              {byBrands.map((brand, index) => (
                <option value={brand} key={index}>{brand}</option>
              ))}
            </select>
          </label>

          <NavLink to="/reciept">
            <button className="cart-add-button">Go to receipt</button>
          </NavLink>
        </div>
      </div>

      <section className="cart-products-container">
        {filteredCartProducts.length > 0 ? (
          filteredCartProducts.map((product, index) => (
          <div className="cart-product-card" key={index}>
            <div className="cart-product-image">
              <img src={product.image} alt={product.name} height={230} />
            </div>
            <div className='cart-info'>
              <button className='remove-cart-prod' onClick={() => removeCartProduct(index)}>
                <img src={cancel} alt="Remove" height={25} />
              </button>
              <h1 className="cart-product-name">{product.name}</h1>
              <h1 className="cart-product-brand">{product.brand}</h1>
              <h3 className="cart-product-price">${product.price}</h3>

              <div className="costQty-cart">
                <label htmlFor={`qty-${index}`}>
                  Quantity:
                 <input
                  type="text"
                  id={`qty-${index}`}
                  className='qty-cart'
                  placeholder="Enter quantity"
                  value={quantities[product.name] || ''}
                  onChange={(e) => handleQuantityChange(e, product)}
                />
                </label>
                <label>
                  Cost:
                  <h2 id="cost">
                    {totalCosts[product.name] !== undefined
                      ? `$${Number(totalCosts[product.name]).toFixed(2)}`
                      : (typeof product.price === 'number'
                          ? `$${product.price.toFixed(2)}`
                          : '$0.00')}
                  </h2>
                </label>
              </div>

              <div className="cart-action-buttons">
                <button className="cart-btn-buy" onClick={() => puchasedProduct(product, quantities[product.name])}>Buy</button>
              </div>
            </div>
          </div>
        ))
        ): (
          <div className="empty-cart-msg">
            <img src={emptyCart} alt="" height={300} />
            <h1 className='empty-msg'>No products in cart</h1>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;
