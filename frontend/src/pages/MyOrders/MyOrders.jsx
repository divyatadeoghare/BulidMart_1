

import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import axios from 'axios'
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';

const MyOrders = () => {
  
  const [data, setData] = useState([]);
  const { url, token, currency } = useContext(StoreContext);

  const fetchOrders = async () => {
    const response = await axios.post(
      url + "/api/order/userorders",
      {},
      { headers: { token } }
    );

    const orders = response.data.data || [];

    const sortedOrders =
      orders.length > 0 && (orders[0].createdAt || orders[0].date)
        ? [...orders].sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date))
        : [...orders].reverse();

    setData(sortedOrders);
  };

  const deleteOrder = async (orderId, orderStatus) => {
    if (orderStatus === "Delivered") {
      toast.info("Delivered orders cannot be deleted");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(
        `${url}/api/order/delete/${orderId}`,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Order deleted successfully");
        fetchOrders();
      } else {
        toast.error(response.data.message || "Failed to delete order");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while deleting the order");
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order, index) => {
          const isDelivered = order.status === "Delivered";

          return (
            <div key={index} className='my-orders-order'>
              <img src={assets.parcel_icon} alt="" />

              <p>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity
                  } else {
                    return item.name + " x " + item.quantity + ", "
                  }
                })}
              </p>

              <p>{currency}{order.amount}.00</p>
              <p>Items: {order.items.length}</p>
              <p><span>&#x25cf;</span> <b>{order.status}</b></p>

              <div className="my-orders-actions">
                <button className="track-btn" onClick={fetchOrders}>
                  Track Order
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteOrder(order._id, order.status)}
                  disabled={isDelivered}
                >
                  Delete
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyOrders
