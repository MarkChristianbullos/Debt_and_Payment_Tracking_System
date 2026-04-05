import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getDebtors = () => axios.get(`${API_URL}/debtors`);
export const createDebtor = (data) => axios.post(`${API_URL}/debtors`, data);
export const updateDebtor = (id, data) => axios.put(`${API_URL}/debtors/${id}`, data);
export const deleteDebtor = (id) => axios.delete(`${API_URL}/debtors/${id}`);

export const getDebts = () => axios.get(`${API_URL}/debts`);
export const createDebt = (data) => axios.post(`${API_URL}/debts`, data);
export const updateDebt = (id, data) => axios.put(`${API_URL}/debts/${id}`, data);
export const deleteDebt = (id) => axios.delete(`${API_URL}/debts/${id}`);

export const getPayments = () => axios.get(`${API_URL}/payments`);
export const recordPayment = (data) => axios.post(`${API_URL}/payments`, data);

// Reminder API
export const getReminders = () => axios.get(`${API_URL}/reminders`);
