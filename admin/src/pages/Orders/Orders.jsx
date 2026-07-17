import React, { useEffect, useState } from 'react'
import './Orders.css'
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets, url } from '../../assets/assets';
import { CloseIcon } from '../../components/AdminIcons';
import {
  buildDailyAnalytics,
  formatCurrency,
  getStatusClassName,
  normalizeOrderStatus,
  statusOptions,
} from '../../utils/admin';

const Order = () => {

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchAllOrders = async () => {
    const response = await axios.get(`${url}/api/order/list`)
    if (response.data.success) {
      setOrders(response.data.data.reverse());
    }
    else {
      toast.error("Error")
    }
  }

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(`${url}/api/order/status`, {
      orderId,
      status: event.target.value
    })
    if (response.data.success) {
      await fetchAllOrders();
    }
  }


  useEffect(() => {
    fetchAllOrders();
  }, [])

  const analytics = buildDailyAnalytics(orders);
  const maxOrders = Math.max(...analytics.map((item) => item.orders), 1);

  return (
    <div className='orders-page'>
      <div className="page-heading">
        <div>
          <h1>Orders</h1>
          <p>Monitor fulfillment, payment, and customer shipping details.</p>
        </div>
      </div>

      <section className="orders-analytics">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Orders Volume</h3>
            <span>Last 7 days</span>
          </div>
          <div className="mini-chart">
            {analytics.map((item) => (
              <div key={item.key} className="mini-chart__item">
                <div
                  className="mini-chart__bar blue"
                  style={{ height: `${(item.orders / maxOrders) * 100}%` }}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="order-list">
        {orders.map((order) => {
          const normalizedStatus = normalizeOrderStatus(order.status);

          return (
            <article key={order._id} className='order-item' onClick={() => setSelectedOrder(order)}>
              <div className="order-item__main">
                <img src={assets.parcel_icon} alt="Parcel" />
                <div>
                  <div className="order-item__header">
                    <p className='order-item-product'>
                      {order.items.map((item, index) => (
                        index === order.items.length - 1
                          ? `${item.name} x ${item.quantity}`
                          : `${item.name} x ${item.quantity}, `
                      ))}
                    </p>
                    <div className="order-badges">
                      <span className={`status-pill ${getStatusClassName(normalizedStatus)}`}>{normalizedStatus}</span>
                      <span className={`payment-pill ${order.payment ? 'paid' : 'unpaid'}`}>
                        {order.payment ? 'Paid' : 'Pending Payment'}
                      </span>
                    </div>
                  </div>

                  <p className='order-item-name'>{order.address.firstName} {order.address.lastName}</p>
                  <div className='order-item-address'>
                    <p>{order.address.street}, {order.address.city}</p>
                    <p>{order.address.state}, {order.address.country}, {order.address.zipcode}</p>
                  </div>
                  <p className='order-item-phone'>{order.address.phone}</p>
                </div>
              </div>

              <div className="order-item__meta">
                <p><strong>Items</strong> {order.items.length}</p>
                <p><strong>Total</strong> {formatCurrency(order.amount)}</p>
                <p><strong>Date</strong> {new Date(order.date).toLocaleDateString('en-IN')}</p>
              </div>

              <div className="order-item__actions" onClick={(event) => event.stopPropagation()}>
                <select onChange={(e) => statusHandler(e, order._id)} value={normalizedStatus}>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <button type="button" className="secondary-btn" onClick={() => setSelectedOrder(order)}>
                  View details
                </button>
              </div>
            </article>
          );
        })}

        {orders.length === 0 && <p className="empty-state">No orders available.</p>}
      </div>

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="order-modal" onClick={(event) => event.stopPropagation()}>
            <div className="order-modal__header">
              <div>
                <h3>Order Details</h3>
                <p>{selectedOrder.address.firstName} {selectedOrder.address.lastName}</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelectedOrder(null)}>
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="order-modal__grid">
              <section>
                <h4>Products</h4>
                {selectedOrder.items.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="order-modal__row">
                    <span>{item.name}</span>
                    <strong>{item.quantity} x {formatCurrency(item.price)}</strong>
                  </div>
                ))}
              </section>

              <section>
                <h4>Delivery Address</h4>
                <p>{selectedOrder.address.street}</p>
                <p>{selectedOrder.address.city}, {selectedOrder.address.state}</p>
                <p>{selectedOrder.address.country} - {selectedOrder.address.zipcode}</p>
                <p>{selectedOrder.address.phone}</p>
              </section>

              <section>
                <h4>Payment</h4>
                <div className="order-modal__row">
                  <span>Status</span>
                  <strong>{selectedOrder.payment ? 'Paid' : 'Payment pending'}</strong>
                </div>
                <div className="order-modal__row">
                  <span>Order total</span>
                  <strong>{formatCurrency(selectedOrder.amount)}</strong>
                </div>
                <div className="order-modal__row">
                  <span>Order status</span>
                  <strong>{normalizeOrderStatus(selectedOrder.status)}</strong>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Order
