import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useAuthStore } from '@/stores/authStore';

// Mock API
vi.mock('@services/api', () => ({
  default: {
    login: vi.fn(() =>
      Promise.resolve({
        data: {
          user: { id: '1', email: 'test@example.com', name: 'Test User' },
          token: 'fake-token',
        },
      })
    ),
    register: vi.fn(() =>
      Promise.resolve({
        data: {
          user: { id: '1', email: 'test@example.com', name: 'Test User' },
          token: 'fake-token',
        },
      })
    ),
    getProfile: vi.fn(() =>
      Promise.resolve({
        data: { id: '1', email: 'test@example.com', name: 'Test User' },
      })
    ),
  },
}));

describe('authStore', () => {
  beforeEach(() => {
    // Reset store state
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
    });
    localStorage.clear();
  });

  it('should have initial state', () => {
    const { user, token, isAuthenticated, loading } = useAuthStore.getState();

    expect(user).toBeNull();
    expect(token).toBeNull();
    expect(isAuthenticated).toBe(false);
    expect(loading).toBe(false);
  });

  it('should login successfully', async () => {
    const { login } = useAuthStore.getState();

    await login('test@example.com', 'password123');

    const { user, token, isAuthenticated } = useAuthStore.getState();

    expect(user).toEqual({
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
    });
    expect(token).toBe('fake-token');
    expect(isAuthenticated).toBe(true);
    expect(localStorage.getItem('token')).toBe('fake-token');
  });

  it('should register successfully', async () => {
    const { register } = useAuthStore.getState();

    await register('test@example.com', 'password123', 'Test User');

    const { user, token, isAuthenticated } = useAuthStore.getState();

    expect(user).toEqual({
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
    });
    expect(token).toBe('fake-token');
    expect(isAuthenticated).toBe(true);
  });

  it('should logout successfully', () => {
    // Set logged in state
    useAuthStore.setState({
      user: { id: '1', email: 'test@example.com', name: 'Test User' },
      token: 'fake-token',
      isAuthenticated: true,
    });
    localStorage.setItem('token', 'fake-token');

    const { logout } = useAuthStore.getState();
    logout();

    const { user, token, isAuthenticated } = useAuthStore.getState();

    expect(user).toBeNull();
    expect(token).toBeNull();
    expect(isAuthenticated).toBe(false);
    expect(localStorage.getItem('token')).toBeNull();
  });
});
