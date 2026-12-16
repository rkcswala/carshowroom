
import React from 'react';
import {
  FaCar, FaUsers, FaShoppingCart, FaRupeeSign,
  FaEdit, FaTrash, FaEye, FaPlus
} from 'react-icons/fa';
import {
  FiGrid, FiLogOut, FiCalendar,
  FiMessageSquare, FiBarChart2, FiSearch
} from 'react-icons/fi';
import { MdMiscellaneousServices } from "react-icons/md";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from './Redux/userSlice';
import serverapi from './serverapi.js';

const AdminDashboard = () => {

  const dispatch = useDispatch()

  

  const navigate = useNavigate();
  const [bookcar, setbookcar] = useState([]);
  const [editpopup, seteditpopup] = useState(false)
  const [viewpopup, setviewpopup] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [bookservice, setbookservice] = useState([])
  const [serviceviewpopup, setserviceviewpopup] = useState(false)
  const [serviceeditpopup, setserviceeditpopup] = useState(false)
  const [servicebooking, setservicebooking] = useState(null)


  const [message, setmessage] = useState([]);
  const [messageview, setmessageview] = useState(false)
  const [selectmessage, setselectmessage] = useState(null)




  const [addcars, setaddcars] = useState([])
  const [carview, setcarview] = useState(false)
  const [selectedcar, setselectedcar] = useState(null)




  const [totalbooking, settotalbooking] = useState(0)
  const [totalservicing, settotalservicing] = useState(0)
  const [totalcar, settotalcar] = useState(0)
  const [totalmessage, settotalmessage] = useState(0)




  const handleUpdateBooking = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverapi}/carbooking/update/${selectedBooking._id}`,

        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: selectedBooking.name,
            address: selectedBooking.address,
            phone: selectedBooking.phone,
            payment: selectedBooking.payment
          })
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert('Booking Updated Successfully');

        seteditpopup(false);
        // Refresh the car-booking table, not the car inventory.
        await carbooking();
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error('Update Error:', error);
      alert(error.message || 'Unable to update booking');
    }
  };

  const updateservice = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${serverapi}/service/update/${servicebooking._id}`,

        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: servicebooking.name,
            address: servicebooking.address,
            phone: servicebooking.phone,
            date: servicebooking.date
          })
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Service Booking Updated Successfully!");

        setserviceeditpopup(false);

       
        setbookservice((prev) =>
          prev.map((item) =>
            item._id === servicebooking._id
              ? (data.booking || servicebooking)
              : item
          )
        );

      } else {
        alert(data.message || "Update failed");
      }

    } catch (error) {
      console.error('Service update error:', error);
      alert(error.message || 'Unable to update service booking');
    }
  };
  const carbooking = async () => {
    try {
      const response = await fetch(`${serverapi}/carbooking/details`, {
        method: 'GET',
      });
      const data = await response.json();

      const result = Array.isArray(data.bookings) ? data.bookings : [];
      setbookcar(result);
      settotalbooking(result.length)

    } catch (error) {
      console.error('Error fetching car details:', error);
    }
  };


  const deleteBooking = async (id) => {

    try {
      const response = await fetch(`${serverapi}/carbooking/delete/${id}`,

        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Car booking deleted successfully!");
        await carbooking();
      } else {
        alert(data.message || "Unable to delete car booking");
      }

    } catch (error) {
      console.log("Car Delete Error:", error);
    }
  };

  const deleteservice = async (id) => {

    try {
      const response = await fetch(`${serverapi}/service/delete/${id}`,

        { method: "DELETE" }
      );

      const data = await response.json();


      if (response.ok && data.success) {
        alert(data.message);

        setbookservice(prev =>
          prev.filter(item => item._id !== id)
        );
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Frontend delete error:", error);
    }
  };

  const deletemessage = async (id) => {

    const confirmDelete = window.confirm("Are you sure ..");

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${serverapi}/contact/delete/${id}`,

        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Message deleted successfully.");

        setmessage((prev) =>
          prev.filter((item) => item._id !== id)
        );
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Frontend delete error:", error);
      alert("Server connection failed.");
    }
  };

  const deletecar = async (id) => {
    try {
      const response = await fetch(`${serverapi}/showroomcar/deletecar/${id}`,

        {
          method: 'DELETE'
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert('Car Details deleted successfully.');

        setaddcars((prev) =>
          prev.filter((item) => item._id !== id)
        );
      } else {
        alert(data.message);
      }

    } catch (error) {
      alert(error);
    }
  };

  const cardetails = async () => {
    try {
      const response = await fetch(
        `${serverapi}/showroomcar/getcardetails`
      );

      const data = await response.json();

      if (!response.ok || !Array.isArray(data.addcardetails)) {
        console.error("Car API Error:", data.message);
        setaddcars([]);
        settotalcar(0);
        return;
      }

      setaddcars(data.addcardetails);
      settotalcar(data.addcardetails.length);

    } catch (error) {
      console.error("Error fetching car details:", error);
      setaddcars([]);
      settotalcar(0);
    }
  };

  const service = async () => {
    try {
      const response = await fetch(`${serverapi}/service/repairbookingdetails`, {
        method: 'GET'
      })
      const data = await response.json()
      // console.log(data.booking);

      const result = Array.isArray(data.booking) ? data.booking : [];

      setbookservice(result)
      settotalservicing(result.length)

    } catch (error) {
      console.log(error);

    }
  };



  const getmessage = async () => {
    try {
      const response = await fetch(`${serverapi}/contact/allmessage`, {
        method: 'GET'
      })
      const data = await response.json()
      // console.log(data.data);

      const result = Array.isArray(data.data) ? data.data : [];

      setmessage(result)
      settotalmessage(result.length)


    } catch (error) {
      console.log(error);

    }
  };


  useEffect(() => {
    carbooking();
    cardetails();
    service();
    getmessage();
  }, []);











  const logoutbtn = () => {
    dispatch(logout())
    navigate('/')
  }

  const printbtn = () => {
    window.print();
  };

  return (
    <div className="admin-layout">


      <aside className="admin-sidebar">
        <h2 className="admin-logo">
          <span>Carshowroom</span><p> <FaCar /></p>
        </h2>


        <nav className="admin-menu">
          <a className="active" href="#stats-grid"><FiGrid /> Dashboard</a>
          <a href="#cars"><FaCar /> Manage Cars</a>
          <a href="#bookings"><FiCalendar /> Bookings</a>
          <a href="#service"><MdMiscellaneousServices /> Service Book</a>
          <a href="#message"><FiMessageSquare /> Messages</a>
          <a href="#logout" onClick={logoutbtn}><FiLogOut /> Logout</a>

        </nav>

      </aside>


      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Admin!</p>
          </div>

          <div className="admin-profile">
            <div className="admin-search">
              <FiSearch />
              <input type="text" placeholder="Search here..." />
            </div>
          </div>
        </header>


        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue"><FaCar /></div>
            <div>
              <p>Total Cars</p>
              <h2>{totalcar}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple"><FaShoppingCart /></div>
            <div>
              <p>Total Bookings</p>
              <h2>{totalbooking}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple"><MdMiscellaneousServices /></div>
            <div>
              <p>Total Servicing</p>
              <h2>{totalservicing}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple"><FiMessageSquare /></div>
            <div>
              <p>Total Messages</p>
              <h2>{totalmessage}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green"><FaUsers /></div>
            <div>
              <p>Total Customers</p>
              <h2>245</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><FaRupeeSign /></div>
            <div>
              <p>Total Revenue</p>
              <h2>₹45.8L</h2>
            </div>
          </div>
        </section>

        <section className="admin-section" id="cars">
          <div className="section-heading">
            <div>
              <h2>Car Inventory</h2>
              <p>Manage your showroom cars</p>
            </div>
            <div className="btn">
              <button className="add-car-btn" onClick={() => navigate('/Addcar')}>
                <FaPlus /> Add New Car
              </button>

            </div>
          </div>

          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sr No.</th>
                  <th>Car</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {addcars.map((car, index) => (
                  <tr key={car._id || index}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="car-table-info">
                        <img src={car.image} alt={car.name} />
                        <strong>{car.name}</strong>
                      </div>
                    </td>
                    <td>{car.brand}</td>
                    <td>{car.price}</td>
                    <td className="action-buttons">
                      <button aria-label="View" onClick={() => { setcarview(true); setselectedcar(car); }}><FaEye /></button>
                      <button aria-label="Edit" onClick={() => navigate(`/Updatecar/${car._id}`)}><FaEdit /></button>
                      <button aria-label="Delete" onClick={() => deletecar(car._id)}><FaTrash /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>


        {carview && selectedcar && (
          <div className="car-view-overlay">
            <div className="car-view-modal">
              <div className="car-view-header">
                <div>
                  <h2>Car Details</h2>
                  <p>Complete vehicle information</p>
                </div>

                <button
                  className="car-close-btn"
                  onClick={() => setcarview(false)}
                >
                  ×
                </button>
              </div>


              <div className="image">
                <div className="car-view-image">
                  <img
                    src={selectedcar.image}
                    alt={selectedcar.name}
                  />

                  <span className="car-type-badge">
                    {selectedcar.type}
                  </span>
                </div>
                <div className="car-view-title">
                  <div>
                    <h2>{selectedcar.name}</h2>
                    <p>{selectedcar.brand} | {selectedcar.model}</p>
                  </div>

                  <h2 className="car-view-price">
                    ₹{Number(selectedcar.price).toLocaleString('en-IN')}
                  </h2>
                </div>
              </div>





              <h3 className="car-section-heading">
                Vehicle Specifications
              </h3>

              <div className="car-view-grid">

                <div className="car-info-box">
                  <span>📅 Manufacturing Year</span>
                  <strong>{selectedcar.year}</strong>
                </div>

                <div className="car-info-box">
                  <span>⛽ Fuel Type</span>
                  <strong>{selectedcar.fuel}</strong>
                </div>

                <div className="car-info-box">
                  <span>⚙️ Transmission</span>
                  <strong>{selectedcar.transmission}</strong>
                </div>

                <div className="car-info-box">
                  <span>🎨 Color</span>
                  <strong>{selectedcar.color}</strong>
                </div>

                <div className="car-info-box">
                  <span>🛣️ Mileage</span>
                  <strong>{selectedcar.mileage}</strong>
                </div>

                <div className="car-info-box">
                  <span>💺 Seating Capacity</span>
                  <strong>{selectedcar.seats} Seats</strong>
                </div>

                <div className="car-info-box">
                  <span>🚘 Car Type</span>
                  <strong>{selectedcar.type}</strong>
                </div>

                <div className="car-info-box">
                  <span>🏷️ Brand</span>
                  <strong>{selectedcar.brand}</strong>
                </div>

              </div>


              <div className="car-view-description">
                <h3>Description</h3>
                <p>{selectedcar.description || 'No description available.'}</p>
              </div>


              <div className="car-view-features">
                <h3>Car Features</h3>

                <div className="feature-list">
                  {Array.isArray(selectedcar.features) &&
                    selectedcar.features.length > 0 ? (
                    selectedcar.features.map((feature, index) => (
                      <span key={index}>
                        ✓ {feature}
                      </span>
                    ))
                  ) : (
                    <p>No features available.</p>
                  )}
                </div>
              </div>


            </div>
          </div>
        )}


        {editpopup && selectedBooking && (
          <div className="edit-popup">

            <div className="edit-header">
              <h2>Edit Car Booking</h2>

              <button
                type="button"
                onClick={() => seteditpopup(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateBooking}>

              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={selectedBooking.name || ''}
                onChange={(e) =>
                  setSelectedBooking({
                    ...selectedBooking,
                    name: e.target.value
                  })
                }
                required
              />

              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={selectedBooking.address || ''}
                onChange={(e) =>
                  setSelectedBooking({
                    ...selectedBooking,
                    address: e.target.value
                  })
                }
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10 digit phone number"
                pattern="[0-9]{10}"
                value={selectedBooking.phone || ''}
                onChange={(e) =>
                  setSelectedBooking({
                    ...selectedBooking,
                    phone: e.target.value
                  })
                }
                required
              />

              <label>Payment Method</label>
              <select
                name="payment"
                value={selectedBooking.payment || ''}
                onChange={(e) =>
                  setSelectedBooking({
                    ...selectedBooking,
                    payment: e.target.value
                  })
                }
                required
              >
                <option value="">Select Payment Method</option>
                <option value="UPI">UPI</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Cash">Cash</option>
              </select>

              <div className="edit-actions">
                <button type="submit" className="update-btn">
                  Update Booking
                </button>
              </div>

            </form>
          </div>
        )}

        {viewpopup && selectedBooking && (
          <div className="booking-view-card">

            <h3>Booking Details</h3>
            <button onClick={() => setviewpopup(false)}>×</button>

            <div className="booking-detail">
              <strong>Customer Name:</strong>
              <span>{selectedBooking.name}</span>
            </div>

            <div className="booking-detail">
              <strong>Address:</strong>
              <span>{selectedBooking.address}</span>
            </div>

            <div className="booking-detail">
              <strong>Phone:</strong>
              <span>{selectedBooking.phone}</span>
            </div>

            <div className="booking-detail">
              <strong>Booking Date:</strong>
              <span>{selectedBooking.date}</span>


            </div>

            <div className="booking-detail">
              <strong>Payment:</strong>
              <span>{selectedBooking.payment}</span>
            </div>
            <div className="bttn">
              <button className='prntbtn' onClick={printbtn}>🖨️ print</button>
            </div>
          </div>
        )}
        <section className="admin-section" id="bookings">
          <div className="section-heading">
            <div>
              <h2>Recent Bookings</h2>
              <p>Latest customer car bookings</p>
            </div>
            <a href="#all-bookings" className="view-all">View All</a>
          </div>

          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Date</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookcar.map((booking, index) => (
                  <tr key={booking._id || index}>
                    <td>{index + 1}</td>
                    <td>{booking._id}</td>
                    <td>{booking.name}</td>
                    <td>{booking.address}</td>
                    <td>{booking.date}</td>
                    <td>{booking.payment}</td>
                    <td className="action-buttons">
                      <button aria-label="View" onClick={() => { setviewpopup(true); setSelectedBooking(booking); }}><FaEye /></button>
                      <button aria-label="Edit" onClick={() => { seteditpopup(true); setSelectedBooking({ ...booking }); }} ><FaEdit /></button>
                      <button aria-label="Delete" onClick={() => deleteBooking(booking._id)}><FaTrash /></button>
                    </td>
                  </tr>
                ))}

              </tbody>
            </table>

          </div>
        </section>


        <section className="admin-section" id="service">
          <div className="section-heading">
            <div>
              <h2>Recent Service Bookings</h2>
              <p>Latest customer car Servicing</p>
            </div>
            <a href="#all-bookings" className="view-all">View All</a>
          </div>

          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookservice.map((item, index) => (
                  <tr key={item._id || index}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.address}</td>
                    <td>{item.phone}</td>
                    <td>{item.date}</td>

                    <td className="action-buttons">

                      <button onClick={() => {
                        setservicebooking(item);
                        setserviceviewpopup(true);
                      }}>
                        <FaEye />
                      </button>

                      <button
                        onClick={() => {
                          setservicebooking({ ...item });
                          setserviceeditpopup(true);
                        }}
                      >
                        <FaEdit />
                      </button>

                      <button onClick={() => deleteservice(item._id)}>
                        <FaTrash />
                      </button>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </section>

        {serviceviewpopup && servicebooking && (
          <div className="booking-view-card">

            <h3>Booking Details</h3>
            <button onClick={() => setserviceviewpopup(false)}>×</button>

            <div className="booking-detail">
              <strong>Customer Name:</strong>
              <span>{servicebooking.name}</span>
            </div>

            <div className="booking-detail">
              <strong>Address:</strong>
              <span>{servicebooking.address}</span>
            </div>

            <div className="booking-detail">
              <strong>Phone:</strong>
              <span>{servicebooking.phone}</span>
            </div>

            <div className="booking-detail">
              <strong>Booking Date:</strong>
              <span>{servicebooking.date}</span>


            </div>

            <div className="booking-detail">
              <strong>Payment:</strong>
              <span>{servicebooking.payment}</span>
            </div>
            <div className="bttn">
              <button className='prntbtn' onClick={printbtn}>🖨️ print</button>
            </div>
          </div>
        )}


        {serviceeditpopup && servicebooking && (
          <div className="edit-popup">

            <div className="edit-header">
              <h2>Edit Service Booking</h2>

              <button
                type="button"
                onClick={() => setserviceeditpopup(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={updateservice}>

              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={servicebooking.name || ""}
                onChange={(e) =>
                  setservicebooking({
                    ...servicebooking,
                    name: e.target.value
                  })
                }
                required
              />

              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={servicebooking.address || ""}
                onChange={(e) =>
                  setservicebooking({
                    ...servicebooking,
                    address: e.target.value
                  })
                }
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10 digit phone number"
                pattern="[0-9]{10}"
                value={servicebooking.phone || ""}
                onChange={(e) =>
                  setservicebooking({
                    ...servicebooking,
                    phone: e.target.value
                  })
                }
                required
              />

              <label>Booking Date</label>
              <input
                type="date"
                name="date"
                value={
                  servicebooking.date
                    ? new Date(servicebooking.date).toISOString().split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  setservicebooking({
                    ...servicebooking,
                    date: e.target.value
                  })
                }
                required
              />

              <div className="edit-actions">
                <button type="submit" className="update-btn">
                  Update Booking
                </button>


              </div>

            </form>
          </div>
        )}

        <section className="admin-section" id="message">
          <div className="section-heading">
            <div>
              <h2>Customers Messages</h2>
            </div>
            <a href="#all-bookings" className="view-all">View All</a>
          </div>

          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sr.No</th>
                  <th>Customer</th>
                  <th>email</th>
                  <th>subject</th>
                  <th>message</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {message.map((message, index) => (
                  <tr key={message._id || index}>
                    <td>{index + 1}</td>
                    <td>{message.name}</td>
                    <td>{message.email}</td>
                    <td>{message.subject}</td>
                    <td>{message.message}</td>

                    <td className="action-buttons">

                      <button onClick={() => { setmessageview(true); setselectmessage(message); }}>
                        <FaEye />
                      </button>

                      <button onClick={() => deletemessage(message._id)}>
                        <FaTrash />
                      </button>

                    </td>
                  </tr>
                ))}


              </tbody>
            </table>

          </div>
        </section>


        {messageview && selectmessage && (
          <div className="message-popup-overlay">
            <div className="message-view-popup">
              <div className="message-popup-header">
                <div>

                  <div>
                    <h2>Message Details</h2>
                    <p>Customer enquiry information</p>
                  </div>
                </div>

                <button
                  className="message-popup-close"
                  onClick={() => setmessageview(false)}
                >
                  ×
                </button>
              </div>

              <div className="message-popup-body">

                <div className="message-detail-row">
                  <span>{selectmessage.name}</span>
                  <span>{selectmessage.email}</span>
                  <span>{selectmessage.subject}</span>
                </div>

                <div className="message-content-box">
                  <h3>{selectmessage.message}</h3>

                </div>

              </div>

            </div>
          </div>
        )}


      </main>
    </div>
  );
};

export default AdminDashboard;
