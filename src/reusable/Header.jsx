import React, { useState } from 'react';
import { cart, defProf, dropDown, logout } from '../assets/assets';
import { NavLink,useLocation } from 'react-router-dom';
import '../css/header.css';

function Header({ logo, name, classname}) {
  const [isOpen, setIsOpen] = useState(false);

  function openProfile() {
    setIsOpen(prev => !prev);
  }
  const locate = useLocation();
  const isCart = locate.pathname === "/cart";
  return (
    <header className={`header ${classname}`}>
      <NavLink to={'/'}>
      <img src={logo} alt="Logo" className="logo" height={55} />
      </NavLink>

      <div className="nav-section">
        <div className='name'>{name}</div>

        <div className={`${isCart ? 'profile-section' : 'no-cart'} cart-profile-section`}>
          {!isCart && (
            <NavLink to={'/cart'}>
              <img src={cart} alt="Cart" className="cart-icon" height={45} />
            </NavLink>
          )}

          <div className="profile-wrapper" onClick={openProfile}>
            <img src={defProf} alt="profile" className="profile-pic" height={50} />
            <p className="username">Username</p>
            <img src={dropDown} alt="dropdown" className="dropdown-icon" height={10} />

            <div className={`dropdown-menu ${isOpen ? 'open' : ''}`}>
              <div className="dropdown-item">
                <img src={defProf} alt="Profile" className="dropdown-icon-img" height={35} />
                Profile
              </div>

              <div className="dropdown-item">
                <img src={logout} alt="Logout" className="dropdown-icon-img" height={35} />
                Logout
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
