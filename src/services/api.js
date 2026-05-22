import axios from 'axios';

const BASE_URL = 'https://swapitbackend-1.onrender.com';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Auth / Users ──────────────────────────────────────────────
export const registerUser  = (data)       => api.post('/users/register', data);
export const loginUser     = (data)       => api.post('/users/login', data);
export const logoutUser    = ()           => api.post('/users/logout');
export const getUserProfile= ()           => api.get('/users/getuserprofile');

// ─── Items ─────────────────────────────────────────────────────
export const createItem    = (formData)   => api.post('/item/create-item', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getAllItems    = ()           => api.get('/item/itemlist');
export const getSingleItem = (itemId)     => api.get(`/item/c/${itemId}`);
export const getUserItems  = ()           => api.get('/item/getuseritems');
export const updateItem    = (itemId, d)  => api.put(`/item/updateItem/${itemId}`, d);
export const updateItemImages = (itemId, fd) => api.patch(`/item/updateItemImages/${itemId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteItem    = (itemId)     => api.delete(`/item/deleteItem/${itemId}`);

// ─── Swaps ─────────────────────────────────────────────────────
export const createSwapRequest = (data)   => api.post('/swap/create-Swap-Request', data);
export const acceptSwap  = (swapId)       => api.patch(`/swap/accept-Swap/${swapId}`);
export const rejectSwap  = (swapId)       => api.patch(`/swap/reject-Swap/${swapId}`);
export const getMySwap   = ()             => api.get('/swap/get-My-Swap');
export const cancelSwap  = (swapId)       => api.post(`/swap/cancel-Swap/${swapId}`);

export default api;
