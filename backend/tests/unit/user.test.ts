import User from '../../src/models/User';
import '../setup';

describe('User Model', () => {
  describe('User Creation', () => {
    it('should create a user with valid data', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const user = await User.create(userData);

      expect(user.email).toBe(userData.email);
      expect(user.name).toBe(userData.name);
      expect(user.password).not.toBe(userData.password); // Should be hashed
    });

    it('should hash password before saving', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const user = await User.create(userData);

      expect(user.password).toBeDefined();
      expect(user.password).not.toBe(userData.password);
      expect(user.password.length).toBeGreaterThan(userData.password.length);
    });

    it('should validate email format', async () => {
      const userData = {
        email: 'invalid-email',
        password: 'password123',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should require email', async () => {
      const userData = {
        password: 'password123',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should require password', async () => {
      const userData = {
        email: 'test@example.com',
        name: 'Test User',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });

    it('should require name', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
      };

      await expect(User.create(userData)).rejects.toThrow();
    });
  });

  describe('Password Comparison', () => {
    it('should compare passwords correctly', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      };

      const user = await User.create(userData);

      // Need to get user with password field
      const userWithPassword = await User.findById(user._id).select('+password');

      const isMatch = await userWithPassword!.comparePassword('password123');
      expect(isMatch).toBe(true);

      const isNotMatch = await userWithPassword!.comparePassword('wrongpassword');
      expect(isNotMatch).toBe(false);
    });
  });
});
