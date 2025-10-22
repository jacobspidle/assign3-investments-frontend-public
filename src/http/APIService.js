// src/http/APIService.js
import axios from "axios";

const API_URL = "https://jacobspidle.pythonanywhere.com";

export class APIService {
  // -------- AUTH --------
  // Tutorial: login is POST /api/ and returns JWT(s).
  authenticateLogin(credentials) {
    const url = `${API_URL}/api/`;
    return axios.post(url, credentials); // { username, password }
  }

  // Tutorial: register is POST /register/ and expects customusername = username
  registerUser(credentials) {
    const url = `${API_URL}/register/`;
    credentials.customusername = credentials.username;
    return axios.post(url, credentials);
  }

  // Used after login to fetch info about the logged-in user
  getUser() {
    const url = `${API_URL}/api/getUser/`;
    const jwtToken = localStorage.getItem("access");
    return axios.get(url, { headers: { Authorization: `JWT ${jwtToken}` } });
  }

  // -------- CUSTOMERS --------
  getCustomerList() {
    const url = `${API_URL}/api/customers/`;
    const jwtToken = localStorage.getItem("access");
    return axios.get(url, { headers: { Authorization: `JWT ${jwtToken}` } });
  }

  addNewCustomer(customer) {
    const url = `${API_URL}/api/customers/`;
    const jwtToken = localStorage.getItem("access");
    return axios.post(url, customer, { headers: { Authorization: `JWT ${jwtToken}` } });
  }

  updateCustomer(customer) {
    const url = `${API_URL}/api/customers/${customer.pk}/`;
    const jwtToken = localStorage.getItem("access");
    return axios.put(url, customer, { headers: { Authorization: `JWT ${jwtToken}` } });
  }

  deleteCustomer(pk) {
    const url = `${API_URL}/api/customers/${pk}/`;
    const jwtToken = localStorage.getItem("access");
    return axios.delete(url, { headers: { Authorization: `JWT ${jwtToken}` } });
  }

 // -------- INVESTMENTS --------
getInvestmentList() {
  const url = `${API_URL}/api/investments/`;
  const jwt = localStorage.getItem("access");
  return axios.get(url, { headers: { Authorization: `JWT ${jwt}` } });
}
addInvestment(investment) {
  const url = `${API_URL}/api/investments/`;
  const jwt = localStorage.getItem("access");
  return axios.post(url, investment, { headers: { Authorization: `JWT ${jwt}` } });
}
updateInvestment(investment) {
  const url = `${API_URL}/api/investments/${investment.pk}/`;
  const jwt = localStorage.getItem("access");
  return axios.put(url, investment, { headers: { Authorization: `JWT ${jwt}` } });
}
deleteInvestment(pk) {
  const url = `${API_URL}/api/investments/${pk}/`;
  const jwt = localStorage.getItem("access");
  return axios.delete(url, { headers: { Authorization: `JWT ${jwt}` } });
}

// -------- STOCKS --------
getStockList() {
  const url = `${API_URL}/api/stocks/`;
  const jwt = localStorage.getItem("access");
  return axios.get(url, { headers: { Authorization: `JWT ${jwt}` } });
}
addStock(stock) {
  const url = `${API_URL}/api/stocks/`;
  const jwt = localStorage.getItem("access");
  return axios.post(url, stock, { headers: { Authorization: `JWT ${jwt}` } });
}
updateStock(stock) {
  const url = `${API_URL}/api/stocks/${stock.pk}/`;
  const jwt = localStorage.getItem("access");
  return axios.put(url, stock, { headers: { Authorization: `JWT ${jwt}` } });
}
deleteStock(pk) {
  const url = `${API_URL}/api/stocks/${pk}/`;
  const jwt = localStorage.getItem("access");
  return axios.delete(url, { headers: { Authorization: `JWT ${jwt}` } });
}

}
