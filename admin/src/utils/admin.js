export const categories = [
  "Cement",
  "Bricks",
  "Steel",
  "Tiles",
  "Sand",
  "Pipes",
  "Paint",
  "Tools",
  "Electrical",
];

export const statusOptions = ["Pending", "Processing", "Delivered"];

export const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

export const normalizeOrderStatus = (status = "") => {
  const value = status.toLowerCase();

  if (value.includes("deliver")) return "Delivered";
  if (value.includes("process") || value.includes("out for")) return "Processing";
  return "Pending";
};

export const getStatusClassName = (status = "") => normalizeOrderStatus(status).toLowerCase();

export const buildDailyAnalytics = (orders = [], days = 7) => {
  const analytics = [];
  const now = new Date();

  for (let index = days - 1; index >= 0; index -= 1) {
    const date = new Date(now);
    date.setDate(now.getDate() - index);
    const dayKey = date.toISOString().slice(0, 10);
    const dayOrders = orders.filter((order) => new Date(order.date).toISOString().slice(0, 10) === dayKey);

    analytics.push({
      key: dayKey,
      label: date.toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      orders: dayOrders.length,
      revenue: dayOrders.reduce((total, order) => total + (Number(order.amount) || 0), 0),
    });
  }

  return analytics;
};

export const getDashboardStats = (products = [], orders = []) => {
  const revenue = orders.reduce((total, order) => total + (Number(order.amount) || 0), 0);
  const pendingOrders = orders.filter((order) => normalizeOrderStatus(order.status) !== "Delivered").length;

  return {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue: revenue,
    pendingOrders,
  };
};
