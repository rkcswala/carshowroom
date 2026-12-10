
import React, { useState } from 'react';
import '../src/pages/dumyadmin.css'
import {
  FaCar,
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
  FaTachometerAlt,
  FaCarSide,
  FaClipboardList,
  FaUserCog,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaBell,
  FaSearch
} from 'react-icons/fa';
import {
  FaUser,
  FaLock,
  FaTimes,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';



import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { adminLogin } from './Redux/userSlice.js'
import serverapi from './serverapi.js';

const DumyAdmin = () => {


  const dispatch = useDispatch()
  const navigate = useNavigate();

  
const [login,setlogin] = useState(false)
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);


  const [sidebar, setSidebar] = useState(true);
  const [active, setActive] = useState('Dashboard');

  const menuItems = [
    { name: 'Dashboard', icon: <FaTachometerAlt /> },
    { name: 'Cars', icon: <FaCar /> },
    { name: 'Bookings', icon: <FaCalendarCheck /> },
    { name: 'Customers', icon: <FaUsers /> },
    { name: 'Reports', icon: <FaClipboardList /> },
    { name: 'Settings', icon: <FaCog /> }
  ];

  const [form, setForm] = useState({
    email: '',
    password: ''
  });


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Login API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${serverapi}/admin`,
       
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (data.success) {

        alert('Admin Login Successfully!');
        dispatch(adminLogin(data))
        navigate('/Dashboard');

      } else {
        alert(data.message || 'Invalid Email or Password');
      }

    } catch (error) {
      console.log('Login Error:', error);
      alert('Server Error. Please try again.');

    }
  };



  return (
    <div className="admin-container">

      <aside className={`admin-sidebar ${sidebar ? '' : 'collapsed'}`}>

        <div className="admin-logo">
          <FaCarSide />
          {sidebar && <h2>Car<span>showroom</span></h2>}
        </div>

        <ul className="admin-menu">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={active === item.name ? 'active' : ''}
              onClick={() => setActive(item.name)}
              title={item.name}
            >
              {item.icon}
              {sidebar && <span>{item.name}</span>}
            </li>
          ))}
        </ul>


      </aside>

      <main className="admin-main">

        <header className="admin-navbar">

          <div className="navbar-left">
            <div>
              <h2>{active}</h2>
              <p>Welcome to your showroom dashboard</p>
            </div>
          </div>

          <div className="navbar-right">
            <div className="navbar-avatar">A</div>
          </div>

        </header>
        <div className="main">
          <p>👌Welcome to carshowroom Dashboard🖐️</p>
          <button onClick={() => setlogin(true)}>Login</button>
        </div>

        {login && (
          <div className="login-overlay">

            <div className="login-popup">

              <button
                type="button"
                className="login-close"
                onClick={() => setlogin(false)}
              >
                <FaTimes />
              </button>

              <div className="login-logo">
                <FaUser />
              </div>

              <h2>Welcome Back!</h2>

              <p>Login to your Admin Account</p>

              <form onSubmit={handleSubmit}>

                <label>Email Address</label>

                <div className="login-input">

                  <FaUser />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                <label>Password</label>

                <div className="login-input">

                  <FaLock />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />

                  <span
                    className="password-eye"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>

                </div>

                <button
                  type="submit"
                  className="login-submit"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Login Now'}
                </button>

              </form>

            </div>

          </div>
        )}

      </main>



    </div>
  );
};

export default DumyAdmin;
