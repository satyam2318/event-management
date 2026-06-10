import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('adminToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchEventDetails = async (eventId) => {
  const res = await axios.get(`${API_URL}/events/${eventId}`);
  return res.data;
};

export const fetchAllEvents = async () => {
  const res = await axios.get(`${API_URL}/events`);
  return res.data;
};

export const fetchGuestCount = async (eventId) => {
  const res = await axios.get(`${API_URL}/events/${eventId}/guest-count`);
  return res.data;
};

export const submitRSVP = async (eventId, data) => {
  const res = await axios.post(`${API_URL}/events/${eventId}/rsvp`, data);
  return res.data;
};

export const adminLogin = async (credentials) => {
  const res = await axios.post(`${API_URL}/admin/login`, credentials);
  return res.data;
};

export const fetchGuestList = async (params = {}) => {
  const res = await axios.get(`${API_URL}/admin/events/${params.eventId}/guests`, {
    params,
    headers: getAuthHeader()
  });
  return res.data;
};

export const exportCSV = async (eventId) => {
  const res = await axios.get(`${API_URL}/admin/events/${eventId}/export`, {
    responseType: 'blob',
    headers: getAuthHeader()
  });
  return res.data;
};
