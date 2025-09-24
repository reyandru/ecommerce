import React, { useEffect, useState } from 'react';
import Header from '../reusable/Header';
import { logo2, backArr, emptyStorage, close } from '../assets/assets';
import { NavLink } from 'react-router-dom';
import Modals from '../reusable/Modals';
import '../css/basketb.css';

function Basketball() {
  const [viewProd, setViewProd] = useState(null);
  const [basketBProd, setBasketBProd] = useState([]);
  const [quantity, setQuantity] = useState('1');
  const [selectProd, setSelectProd] = useState("Basketball");
  const [searchBrand, setSearchBrand] = useState('');
  const [selectBrand, setSelectBrand] = useState('none');
  const [totalCost, setTotalCost] = useState(0);
  const [cart, setCart] = useState([]);
  const [byBrands, setByBrands] = useState([]);

  useEffect(() => {
    const inventory = JSON.parse(localStorage.getItem('inventory')) || [];
    setBasketBProd(inventory);

    const brands = Array.from(
  new Set(
    inventory
      .filter(item =>
        item.sport?.toLowerCase() === selectProd.toLowerCase() ||
        item.sports?.toLowerCase() === selectProd.toLowerCase()
      )
      .map(item => item.brand)
      .filter(Boolean)
  )
);

    setByBrands(brands);
  }, []);
 
  useEffect(() => {
    if (viewProd) {
      const qty = parseInt(quantity, 10);
      const validQty = isNaN(qty) || qty < 1 ? 1 : qty;
      setTotalCost(validQty * viewProd.price);
    }
  }, [quantity, viewProd]);

  const filterProducts = basketBProd.filter(product => {
    const matchesSport =
      product.sports?.toLowerCase() === selectProd.toLowerCase() ||
      product.sport?.toLowerCase() === selectProd.toLowerCase();

    const matchBrand = selectBrand === 'none' || product.brand === selectBrand;
    const searchLower = searchBrand.trim().toLowerCase();
    const nameMatch = product.name?.toLowerCase().includes(searchLower);
    const brandMatch = product.brand?.toLowerCase().includes(searchLower);
    const searchMatch = searchBrand.trim() === '' || nameMatch || brandMatch;

    return matchesSport && matchBrand && searchMatch;
  });

  const openModal = (product) => {
    if (viewProd !== null) return;
    setQuantity('1');
    setViewProd(product);
  };

  const closeModal = () => {
    setViewProd(null);
  };

  const addCart = (product, quantity) => {
    const qty = parseInt(quantity, 10) || 1;
    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

    const cartItem = {
      id: product.id || `${product.name}-${product.brand}`,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      sport: product.sport,
      quantity: qty,
      totalCost: qty * product.price,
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
    alert('Added to cart!');
  };

  return (
    <div>
      <Header
        classname={'basketballH'}
        logo={logo2}
        name={<h1 className='header-name'>Basketballs</h1>}
      />

      <div className="ball-filter-bar">
        <NavLink to='/'>
          <img src={backArr} alt='' height={40} className='ball-back-button' />
        </NavLink>

        <input
          type="text"
          placeholder="Search..."
          className="ball-search-input"
          value={searchBrand}
          onChange={(e) => setSearchBrand(e.target.value)}
        />

        <label htmlFor="brandFilter" className="ball-filter-label">
          By brands
          <select
            name="brands"
            id="brandFilter"
            className="ball-select-input"
            value={selectBrand}
            onChange={(e) => setSelectBrand(e.target.value)}
          >
            <option value="none">All</option>
            {byBrands.map((brand, index) => (
              <option value={brand} key={index}>{brand}</option>
            ))}
          </select>
        </label>
      </div>

      <section className="ball-products-section">
        {filterProducts.length > 0 ? (
          filterProducts.map((product) => (
            <div
              className={`ball-product-card ${viewProd ? 'disabled' : ''}`}
              onClick={() => openModal(product)}
              key={product.id || product.name}
            >
              <div className="ball-product-image">
                <img src={product.image} alt={product.name} height={110} />
              </div>
              <h1 className="ball-product-brand">{product.brand}</h1>
              <h3 className="ball-product-price">${product.price}</h3>
              <div className="ball-card-buttons">
                <button onClick={() => addCart(product, 1)}>Add to cart</button>
                <button>Buy</button>
              </div>
            </div>
          ))
        ) : (
          <div className="ball-empty-message">
            <img src={emptyStorage} alt="Empty storage" height={300} />
            <h1 className="ball-empty-text">No products in stock</h1>
          </div>
        )}
      </section>

      {viewProd && (
        <Modals>
          <div className="ball-modal-image">
            <img src={viewProd.image} alt={viewProd.name} height={320} />
          </div>

          <div className="ball-modal-details">
            <button className="ball-modal-close" onClick={closeModal}>
              <img src={close} alt="Close modal" height={20} />
            </button>
            <h1 className="ball-modal-name">{viewProd.name}</h1>
            <h2 className="ball-modal-brand">{viewProd.brand}</h2>
            <h3 className="ball-modal-price">${viewProd.price}</h3>

            <div className="ball-modal-costqty">
              <label htmlFor="qty" className="ball-modal-label">
                Quantity:
                <input
                  type="number"
                  id="qty"
                  min="1"
                  value={quantity}
                  placeholder="Enter quantity"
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

            <div className="ball-modal-buttons">
              <button onClick={() => addCart(viewProd, quantity)}>Add to Cart</button>
              <button>Buy</button>
            </div>
          </div>
        </Modals>
      )}
    </div>
  );
}

export default Basketball;
