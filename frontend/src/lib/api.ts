const API_URLS = {
  auth: process.env.NEXT_PUBLIC_USER_SERVICE_URL || 'http://localhost:4001',
  tasks: process.env.NEXT_PUBLIC_TASK_SERVICE_URL || 'http://localhost:4002',
  notifications: process.env.NEXT_PUBLIC_NOTIFICATION_SERVICE_URL || 'http://localhost:4003',
};

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export function setToken(token: string) {
  localStorage.setItem('token', token);
}

export function removeToken() {
  localStorage.removeItem('token');
}

export function getUser() {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

export function setUser(user: Record<string, unknown>) {
  localStorage.setItem('user', JSON.stringify(user));
}

export function removeUser() {
  localStorage.removeItem('user');
}

async function request(baseUrl: string, path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Error en la solicitud');
  }

  return data;
}

// Auth API
export const authApi = {
  register: (name: string, email: string, password: string) =>
    request(API_URLS.auth, '/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request(API_URLS.auth, '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getMe: () => request(API_URLS.auth, '/api/auth/me'),
};

// Tasks API
export const tasksApi = {
  list: () => request(API_URLS.tasks, '/api/tasks'),

  create: (title: string, description?: string) =>
    request(API_URLS.tasks, '/api/tasks', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    }),

  update: (id: string, data: { title?: string; description?: string; status?: string }) =>
    request(API_URLS.tasks, `/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request(API_URLS.tasks, `/api/tasks/${id}`, { method: 'DELETE' }),
};

// Notifications API
export const notificationsApi = {
  list: () => request(API_URLS.notifications, '/api/notifications'),

  markRead: (id: string) =>
    request(API_URLS.notifications, `/api/notifications/${id}/read`, { method: 'PATCH' }),
};
