import React from 'react';
import '../css/modal.css';

function Modals({ children, classname, overlap}) {
  return (
    <div className={`${overlap} overlap`}>
      <div className={`${classname} modal openModal`} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
 
  );
}

export default Modals;
