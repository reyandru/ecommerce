import React, { useEffect, useState } from 'react';
import Header from '../reusable/Header.jsx';
import { logo2, backArr, cancel, close, empty } from '../assets/assets.js';
import '../css/addProd.css';
import { NavLink } from 'react-router-dom';
import Modals from '../reusable/Modals.jsx';

function AddProduct() {
  const [addModal, setAddModal] = useState(false);
  const [inventory, setInventory] = useState([]);

  const [sportVal, setSportVal] = useState('');
  const [brandVal, setBrandVal] = useState('');
  const [nameVal, setNameVal] = useState('');
  const [priceVal, setPriceVal] = useState('');
  const [stockVal, setStockVal] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    const savedInventory = JSON.parse(localStorage.getItem('inventory')) || [];
    setInventory(savedInventory);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a valid image file.');
    }
  };

  const openModal = () => setAddModal(true);
  const closeModal = () => setAddModal(false);

  const clearForm = () => {
    setSportVal('');
    setBrandVal('');
    setNameVal('');
    setPriceVal('');
    setStockVal('');
    setImage(null);
  };

  const isFormValid = () => {
    const price = parseFloat(priceVal);
    const stock = parseInt(stockVal, 10);
    return sportVal && nameVal && brandVal && !isNaN(price) && !isNaN(stock) && image;
  };

  const addStockProduct = () => {
    if (!isFormValid()) {
      alert('Please complete all product fields correctly.');
      return;
    }

    const newProduct = {
      sports: sportVal,
      name: nameVal,
      brand: brandVal,
      price: parseFloat(priceVal),
      stocks: parseInt(stockVal, 10),
      image,
    };

    const updatedInventory = [...inventory, newProduct];
    setInventory(updatedInventory);
    localStorage.setItem('inventory', JSON.stringify(updatedInventory));

    clearForm();
    closeModal();
  };

  const removeProduct = (index) => {
    const updatedInventory = inventory.filter((_, i) => i !== index);
    setInventory(updatedInventory);
    localStorage.setItem('inventory', JSON.stringify(updatedInventory));
  };

  return (
    <div className="add-section">
      <Header logo={logo2} name={<h1 className="stocks-prod">Stocks</h1>} />

      <div className="top-section">
        <NavLink to="/">
          <img src={backArr} alt="Go back" height={40} className="back-button" />
        </NavLink>
        <button className="add-prod" onClick={openModal}>Add</button>
      </div>

      <section className="data-products">
        {inventory.length > 0 ? (
          <table className="addprod-table">
            <thead className="addprod-table-head">
              <tr className="addprod-table-row">
                <th className="addprod-table-header">No</th>
                <th className="addprod-table-header">Sports</th>
                <th className="addprod-table-header">Brand</th>
                <th className="addprod-table-header">Product Name</th>
                <th className="addprod-table-header">Price</th>
                <th className="addprod-table-header">Stocks</th>
                <th className="addprod-table-header">Remove</th>
              </tr>
            </thead>
            <tbody className="addprod-table-body">
              {inventory.map((item, i) => (
                <tr className="addprod-table-row" key={`${item.name}-${i}`}>
                  <td className="addProd-table-cell">{i + 1}</td>
                  <td className="addProd-table-cell">{item.sports}</td>
                  <td className="addProd-table-cell">{item.brand}</td>
                  <td className="addProd-table-cell">{item.name}</td>
                  <td className="addProd-table-cell">${item.price}</td>
                  <td className="addProd-table-cell">{item.stocks}</td>
                  <td className="addProd-table-cell">
                    <button className="remove-prod" onClick={() => removeProduct(i)}>
                      <img src={cancel} alt="Remove" height={40} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-products-storage">
            <img src={empty} alt="No products" height={300} />
            <h1 className="empty-products">No products added yet.</h1>
          </div>
        )}
      </section>

      {addModal && (
        <Modals overlap="overlap-addprod" classname="position">
          <button className="close-add-modal" id="closeModal" onClick={closeModal}>
            <img src={close} alt="Close modal" height="20px" />
          </button>
          <h1 className="produc-title">Product Info</h1>

          <div className="fields">
            <label htmlFor="sports">
              <p>Sports</p>
              <select
                name="sports"
                id="selectSports"
                value={sportVal}
                onChange={(e) => setSportVal(e.target.value)}
              >
                <option value="">Select a sport</option>
                <option value="Basketball">Basketball</option>
                <option value="Volleyball">Volleyball</option>
                <option value="Soccer">Soccer</option>
                <option value="Tennis">Tennis</option>
                <option value="Baseball">Baseball</option>
              </select>
            </label>

            <label htmlFor="name">
              <p>Name</p>
              <input
                type="text"
                id="name"
                value={nameVal}
                onChange={(e) => setNameVal(e.target.value)}
              />
            </label>

            <label htmlFor="brand">
              <p>Brand</p>
              <input
                type="text"
                id="brand"
                value={brandVal}
                onChange={(e) => setBrandVal(e.target.value)}
              />
            </label>

            <div className="priceQty">
              <label htmlFor="price">
                <p>Price</p>
                <input
                  type="number"
                  id="price"
                  min="0"
                  step="0.01"
                  value={priceVal}
                  onChange={(e) => setPriceVal(e.target.value)}
                />
              </label>

              <label htmlFor="qty">
                <p>Stocks</p>
                <input
                  type="number"
                  id="qty"
                  min="0"
                  value={stockVal}
                  onChange={(e) => setStockVal(e.target.value)}
                />
              </label>
            </div>

            <label htmlFor="images">
              <p>Image</p>
              <input
                type="file"
                id="images"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
          </div>

          <button className="add-products" id="addProd" onClick={addStockProduct}>
            Add
          </button>
        </Modals>
      )}
    </div>
  );
}

export default AddProduct;
