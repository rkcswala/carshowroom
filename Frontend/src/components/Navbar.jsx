import React, { useState } from 'react'
import { FiSearch } from "react-icons/fi";
import { Link } from 'react-router-dom';




const Navbar = () => {
  const [menu, setmenu] = useState(false)
  const searchbtn = () => {
    alert('search btn is clicked..')
  }
  return (
    <div className='navbar'>
      <div className="logo">
        <h1>Car <span style={{ color: "rgb(18, 17, 17)" }}>showroom</span></h1>
      </div>
      <div className="search">
        <input
          type="text"
          placeholder="Search..."
          
        />
        <FiSearch className='search-icon' onClick={searchbtn} />
      </div>
      <button onClick={() => setmenu(!menu)}>
        {menu ? '✕' : '☰'}
      </button>

        <div className={`nav-links ${menu ? 'show' : ''}`}>
  <Link to="/" onClick={() => setmenu(false)}>Home</Link>
  <Link to="/about" onClick={() => setmenu(false)}>About</Link>
  <Link to="/service" onClick={() => setmenu(false)}>Service</Link>
  <Link to="/contact" onClick={() => setmenu(false)}>Contact</Link>
</div>


    </div>
  )
}

export default Navbar