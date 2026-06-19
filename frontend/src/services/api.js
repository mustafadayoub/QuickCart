const API_BASE = '/api';

const getAuthHeaders = () => {
  const userInfo = localStorage.getItem('userInfo');
  const token = userInfo ? JSON.parse(userInfo).token : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

export const authAPI = {
  register: (userData) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    }).then(handleResponse),

  login: (credentials) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }).then(handleResponse),

  getProfile: () =>
    fetch(`${API_BASE}/auth/profile`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),
};

export const productAPI = {
  getAll: () => fetch(`${API_BASE}/products`).then(handleResponse),

  getById: (id) => fetch(`${API_BASE}/products/${id}`).then(handleResponse),

  create: (product) =>
    fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(product),
    }).then(handleResponse),

  update: (id, product) =>
    fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(product),
    }).then(handleResponse),

  delete: (id) =>
    fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then(handleResponse),
};

export const orderAPI = {
  create: (orderData) =>
    fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(orderData),
    }).then(handleResponse),

  getMyOrders: () =>
    fetch(`${API_BASE}/orders/myorders`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  getById: (id) =>
    fetch(`${API_BASE}/orders/${id}`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  getAll: () =>
    fetch(`${API_BASE}/orders`, {
      headers: getAuthHeaders(),
    }).then(handleResponse),

  updateStatus: (id, status) =>
    fetch(`${API_BASE}/orders/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    }).then(handleResponse),

  delete: (id) =>
    fetch(`${API_BASE}/orders/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then(handleResponse),
};
