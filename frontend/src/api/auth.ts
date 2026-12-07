import { api, clearToken, setToken } from '../lib/api';
import type { AuthResponse, User } from '../types';

export const authApi = {
  async register(email: string, password: string) {
    const { data } = await api.post<AuthResponse>('/auth/register', {
      email,
      password,
    });
    setToken(data.accessToken);
    return data;
  },

  async login(email: string, password: string) {
    const { data } = await api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    setToken(data.accessToken);
    return data;
  },

  async me() {
    const { data } = await api.get<User>('/users/me');
    return data;
  },

  logout() {
    clearToken();
  },
};
