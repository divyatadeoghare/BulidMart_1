import React, { useEffect, useMemo, useState } from 'react';
import './Dashboard.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { url } from '../../assets/assets';
import {
  DashboardIcon,
  OrdersIcon,
  PendingIcon,
  RevenueIcon,
} from '../../components/AdminIcons';
import {
  buildDailyAnalytics,
  formatCurrency,
  getDashboardStats,
  normalizeOrderStatus,
} from '../../utils/admin';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [productsResponse, ordersResponse] = await Promise.all([
          axios.get(`${url}/api/product/list`),
          axios.get(`${url}/api/order/list`),
        ]);

        if (productsResponse.data.success) {
          setProducts(productsResponse.data.data);
        }

        if (ordersResponse.data.success) {
          setOrders(ordersResponse.data.data);
        }

        if (!productsResponse.data.success || !ordersResponse.data.success) {
          toast.error('Unable to load dashboard data');
        }
      } catch (error) {
        console.log(error);
        toast.error('Unable to load dashboard data');
      }
    };

    loadDashboard();
  }, []);

  const stats = useMemo(() => getDashboardStats(products, orders), [products, orders]);
  const analytics = useMemo(() => buildDailyAnalytics(orders), [orders]);
  const maxOrders = Math.max(...analytics.map((item) => item.orders), 1);
  const maxRevenue = Math.max(...analytics.map((item) => item.revenue), 1);
  const recentOrders = orders.slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      accent: 'violet',
      icon: <DashboardIcon size={20} />,
    },
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      accent: 'blue',
      icon: <OrdersIcon size={20} />,
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      accent: 'green',
      icon: <RevenueIcon size={20} />,
    },
    {
      label: 'Pending Orders',
      value: stats.pendingOrders,
      accent: 'amber',
      icon: <PendingIcon size={20} />,
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Track your BuildMart performance at a glance.</p>
        </div>
      </div>

      <div className="dashboard-stats">
        {statCards.map((card) => (
          <article key={card.label} className={`stat-card ${card.accent}`}>
            <div className="stat-card__icon">{card.icon}</div>
            <div>
              <p>{card.label}</p>
              <h2>{card.value}</h2>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <div className="panel-heading">
            <h3>Orders Per Day</h3>
            <span>Last 7 days</span>
          </div>
          <div className="mini-chart">
            {analytics.map((item) => (
              <div key={item.key} className="mini-chart__item">
                <div
                  className="mini-chart__bar blue"
                  style={{ height: `${(item.orders / maxOrders) * 100}%` }}
                  title={`${item.orders} orders`}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <h3>Revenue Overview</h3>
            <span>Daily sales trend</span>
          </div>
          <div className="mini-chart">
            {analytics.map((item) => (
              <div key={item.key} className="mini-chart__item">
                <div
                  className="mini-chart__bar green"
                  style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                  title={formatCurrency(item.revenue)}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <h3>Recent Orders</h3>
          <span>Latest customer activity</span>
        </div>

        <div className="dashboard-orders">
          {recentOrders.map((order) => (
            <div key={order._id} className="dashboard-orders__item">
              <div>
                <h4>{order.address.firstName} {order.address.lastName}</h4>
                <p>{order.items.length} items • {formatCurrency(order.amount)}</p>
              </div>
              <span className={`status-pill ${normalizeOrderStatus(order.status).toLowerCase()}`}>
                {normalizeOrderStatus(order.status)}
              </span>
            </div>
          ))}

          {recentOrders.length === 0 && <p className="empty-state">No orders yet.</p>}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
