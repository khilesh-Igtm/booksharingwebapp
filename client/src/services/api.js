const API_BASE_URL =  import.meta.env.VITE_API_BASE_URL;
class ApiService {
  async request(endpoint, options = {}) {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include',
      ...options,
    };

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Auth methods
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  // Book methods
  async getAllBooks() {
    return this.request('/books');
  }

  async getMyBooks() {
    return this.request('/books/my-books');
  }

  async createBook(bookData) {
    const formData = new FormData();
    Object.keys(bookData).forEach((key) => {
      formData.append(key, bookData[key]);
    });

    return this.request('/books', {
      method: 'POST',
      headers: {}, 
      body: formData,
    });
  }

  async updateBookAvailability(bookId, available) {
    return this.request(`/books/${bookId}/availability`, {
      method: 'PATCH',
      body: JSON.stringify({ available }),
    });
  }

  async deleteBook(bookId) {
    return this.request(`/books/${bookId}`, {
      method: 'DELETE',
    });
  }

  // Request methods
  async createRequest(requestData) {
    return this.request('/requests', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }

  async getReceivedRequests() {
    return this.request('/requests/received');
  }

  async getSentRequests() {
    return this.request('/requests/sent');
  }

  async updateRequestStatus(requestId, status) {
    return this.request(`/requests/${requestId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }
}

export default new ApiService();
