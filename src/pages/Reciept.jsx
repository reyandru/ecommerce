import React, { useEffect, useState } from 'react'
import '../css/receipt.css'
import { NavLink } from 'react-router-dom'
import { backArr, empty, cancel, logo3, emptyReciept } from '../assets/assets'

function Reciept() {
  const [time, setTime] = useState(new Date());
  const [buyItems, setBuyItems] = useState([]);

  useEffect(() => {
    const purchaseItem = JSON.parse(localStorage.getItem('buy')) || [];
    setBuyItems(purchaseItem);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const formattedDate = time.toDateString();

  const cancelItem = (product, quantity) => {
    const qty = parseInt(quantity, 10) || 1;

    const existingCart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingIndex = existingCart.findIndex(
      item => item.name === product.name && item.brand === product.brand
    );

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += qty;
      existingCart[existingIndex].totalCost =
        existingCart[existingIndex].quantity * existingCart[existingIndex].price;
    } else {
      existingCart.push({
        ...product,
        sport: product.sports,
        quantity: qty,
        totalCost: qty * product.price,
      });
    }

    const cartJSON = JSON.stringify(existingCart);
    if (cartJSON.length > 5120 * 1024) {
      alert('Cart too large to store. Please remove some items.');
      return;
    }

    localStorage.setItem('cart', cartJSON);

    const updateReciept = buyItems.filter(
      item => !(item.name === product.name && item.brand === product.brand)
    );

    setBuyItems(updateReciept);
    localStorage.setItem('buy', JSON.stringify(updateReciept));
  };

  const checkout = () => {
    localStorage.removeItem('buy');
    setBuyItems([]);
    alert('Successfully checkout!');
  };

  const totalCost = buyItems.reduce((acc, item) => acc + (item.totalCost || 0), 0);

  return (
    <div className='reciept-body'>
      <NavLink to={'/cart'}>
        <img src={backArr} alt="" height={30} className='back-reciept' />
      </NavLink>

      <div className='receipt-container'>
        <img src={logo3} alt="" height={60} />
        <h1 className='reciept-title'>Reciept</h1>

        <div className='reciept-date'>
          <p className="date">Date:{formattedDate}</p>
          <p className="time">Time:{formattedTime}</p>
        </div>

        <div className='reciept-customer'>
          <p className='user-name'><b>Name: </b>Lebron James</p>
          <p className='payment'><b>Payment method: </b> Cash</p>
        </div>
      <hr/>
        <div className='reciept-cost'>
          <table className="receipt-table">
            <thead className="receipt-table-head">
              <tr className="receipt-table-row">
                <th className="receipt-table-header">No.</th>
                <th className="receipt-table-header">Product name</th>
                <th className="receipt-table-header">Quantity</th>
                <th className="receipt-table-header">Cost</th>
                <th className="receipt-table-header">cancel</th>
              </tr>
            </thead>
            <tbody className="receipt-table-body">
              {buyItems.length > 0 ? (
                buyItems.map((buy, i) => (
                  <tr className="receipt-table-row" key={i}>
                    <td className="receipt-table-cell">{i + 1}</td>
                    <td className="receipt-table-cell-name">{buy.name}</td>
                    <td className="receipt-table-cell">{buy.quantity}</td>
                    <td className="receipt-table-cell">${buy.totalCost}</td>
                    <td className="receipt-table-cell-cancel">
                      <img
                        src={cancel}
                        alt=""
                        height={30}
                        onClick={() => cancelItem(buy, buy.quantity)}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <div className='empty-reciept-msg'>
                  <img src={emptyReciept} alt="" height={100} />
                  <h1 className='empty-reciept'>No products have been purchased yet..</h1>
                </div>
              )}
            </tbody>
          </table>

        </div>
          <hr/>
          <div className='total-reciept'>
            <h3 className='total-cost-reciept'>Total cost:</h3>
            <h3 className='cost-total'>${totalCost.toFixed(2)}</h3>
          </div>
        <button className='checkout' onClick={checkout}>Checkout</button>
      </div>
    </div>
  );
}

export default Reciept;
