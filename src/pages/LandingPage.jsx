import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../reusable/Header';
import { baseball, basketball, logo1, soccers, tennis, volleyball, close, empty, emptyStorage } from '../assets/assets.js';
import '../css/landingPage.css';
import Modals from '../reusable/Modals.jsx';

function LandingPage() {
  const [viewProd, setViewProd] = useState(null);
  const [selectedSport, setSelectedSport] = useState('none');
  const [selectedBrand, setSelectedBrand] = useState('none');
  const [searchItem, setSearchItem] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [totalCost, setTotalCost] = useState(0);
  const [cart, setCart] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [buyItems, setBuyItems] = useState([]);

  useEffect(() => {
    setBuyItems(JSON.parse(localStorage.getItem('buy')) || []);
    setCart(JSON.parse(localStorage.getItem('cart')) || []);
    setInventory(JSON.parse(localStorage.getItem('inventory')) || []);
  }, []);

  useEffect(() => {
    if (viewProd) {
      const qty = parseInt(quantity, 10);
      const validQty = isNaN(qty) || qty < 1 ? 1 : qty;
      setTotalCost(validQty * viewProd.price);
    }
  }, [quantity, viewProd]);

  const generateId = (product) => product.id || `${product.name}-${product.brand}`;

  const puchasedProduct = (product, quantity) => {
    const qty = parseInt(quantity, 10) || 1;
    const existingReceipt = JSON.parse(localStorage.getItem('buy')) || [];

    const purchaseProduct = {
      id: generateId(product),
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      sport: product.sport,
      quantity: qty,
      totalCost: qty * product.price
    };

    const existingIndex = existingReceipt.findIndex(
      item => item.name === purchaseProduct.name && item.brand === purchaseProduct.brand
    );

    if (existingIndex >= 0) {
      existingReceipt[existingIndex].quantity += qty;
      existingReceipt[existingIndex].totalCost =
        existingReceipt[existingIndex].quantity * existingReceipt[existingIndex].price;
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
    alert('Added to receipt!');
  };

  const addCart = (product, quantity) => {
    const qty = parseInt(quantity, 10) || 1;
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

    const cartItem = {
      id: generateId(product),
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      sport: product.sports,
      quantity: qty,
      totalCost: qty * product.price
    };

    const existingIndex = existingCart.findIndex(
      item => item.name === cartItem.name && item.brand === cartItem.brand
    );

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += qty;
      existingCart[existingIndex].totalCost =
        existingCart[existingIndex].quantity * existingCart[existingIndex].price;
    } else {
      existingCart.push(cartItem);
    }

    const cartJSON = JSON.stringify(existingCart);
    if (cartJSON.length > 5120 * 1024) {
      alert('Cart too large to store. Please remove some items.');
      return;
    }

    localStorage.setItem('cart', cartJSON);
    setCart(existingCart);
    setViewProd(null);
    alert('Added to cart!');
  };

  const openModal = (product) => {
    if (viewProd !== null) return;
    setQuantity('1');
    setViewProd(product);
  };

  const closeModal = () => setViewProd(null);

  const sportLinks = [
    { to: '/basketballs', icon: basketball, label: 'Basketball' },
    { to: '/baseballs', icon: baseball, label: 'Baseball' },
    { to: '/volleyballs', icon: volleyball, label: 'Volleyball' },
    { to: '/soccer-balls', icon: soccers, label: 'Soccer' },
    { to: '/tennis-balls', icon: tennis, label: 'Tennis' }
  ];

  const bySports = [...new Set(inventory.map(p => p.sports))];
  const byBrands = [...new Set(inventory.map(p => p.brand))];

  const filterProducts = inventory.filter(product => {
    const matchSports = selectedSport === 'none' || product.sports === selectedSport;
    const matchBrands = selectedBrand === 'none' || product.brand === selectedBrand;
    const searchLower = searchItem.trim().toLowerCase();
    const nameMatch = product.name?.toLowerCase().includes(searchLower);
    const brandMatch = product.brand?.toLowerCase().includes(searchLower);
    const sportMatch = product.sport?.toLowerCase().includes(searchLower);
    const searchMatch = searchItem.trim() === '' || nameMatch || brandMatch || sportMatch;

    return matchBrands && matchSports && searchMatch;
  });

  return (
    <div>
      <Header
        logo={logo1}
        name={
          <div className="nav-icons">
            {sportLinks.map((link, idx) => (
              <NavLink to={link.to} key={idx}>
                <img src={link.icon} alt={link.label} className="nav-icon-img" height={45} />
              </NavLink>
            ))}
          </div>
        }
      />
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
          value={searchItem}
          onChange={(e) => setSearchItem(e.target.value)}
        />
        <label htmlFor="sportFilter" className="filter-label">
          By sports
          <select
            name="sport"
            id="sportFilter"
            className="select-input"
            value={selectedSport}
            onChange={(e) => setSelectedSport(e.target.value)}
          >
            <option value="none">All</option>
            {bySports.map((sports, index) => (
              <option value={sports} key={index}>{sports}</option>
            ))}
          </select>
        </label>
        <label htmlFor="brandFilter" className="filter-label">
          By brands
          <select
            name="brands"
            id="brandFilter"
            className="select-input"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            <option value="none">All</option>
            {byBrands.map((brand, index) => (
              <option value={brand} key={index}>{brand}</option>
            ))}
          </select>
        </label>
        <NavLink to="/add-products">
          <button className="add-button">Add products</button>
        </NavLink>
      </div>

      <section className="products-section">
        {filterProducts.length > 0 ? (
          filterProducts.map((product) => (
            <div
              className={`prod-conts ${viewProd ? 'disabled' : ''}`}
              onClick={() => openModal(product)}
              key={product.id || product.name}
            > 
            
              <div className="prod-image">
                <img src={product.image} alt={product.name} height={110} />
              </div>
              <h1 className="prod-name">{product.brand}</h1>
              <h3 className="prod-price">${product.price}</h3>
              <div className="buttons">
                <button>Add to cart</button>
                <button>Buy</button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-storage-msg">
            <img src={emptyStorage} alt="Empty storage" height={300} />
            <h1 className="empty-storage">No products in stock</h1>
          </div>
        )}
      </section>

      {viewProd && (
        <Modals>
          <div className="prod-modal-image">
            <img src={viewProd.image} alt={viewProd.name} height={320} />
          </div>
          <div className="prod-modal-desc">
            <button className="close-modal" onClick={closeModal}>
              <img src={close} alt="Close modal" height={20} />
            </button>
            <h1 className="prod-modal-name">{viewProd.name}</h1>
            <h2 className="prod-modal-brand">{viewProd.brand}</h2>
            <h3 className="prod-modal-price">${viewProd.price}</h3>
            <div className="costQty">
              <label htmlFor="qty" className="label-qty">
                Quantity:
                <input
                  type="number"
                  placeholder="Enter quantity"
                  id="qty"
                  min="1"
                  value={quantity}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === '') {
                      setQuantity('');
                      return;
                    }
                    if (/^\d+$/.test(value)) {
                      const cleaned = value.replace(/^0+/, '') || '1';
                      setQuantity(cleaned);
                    }
                  }}
                />
              </label>
              <label>
                Cost:
                <h2 id="cost">{quantity === '' ? '--' : `$${totalCost.toFixed(2)}`}</h2>
              </label>
            </div>
            <div className="modal-buttons">
              <button onClick={() => addCart(viewProd, quantity)}>Add to Cart</button>
              <button
                onClick={() => {
                  puchasedProduct(viewProd, quantity);
                  setViewProd(null);
                }}
              >
                Buy
              </button>
            </div>
          </div>
        </Modals>
      )}
    </div>
  );
}

export default LandingPage;
