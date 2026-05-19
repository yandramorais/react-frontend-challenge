import { describe, it, expect } from 'vitest';
import { loginSchema } from '@/shared/lib/validations';

describe('Validations', () => {
  describe('loginSchema', () => {
    it('should validate correct login credentials', () => {
      const data = { email: 'user@example.com', password: 'password123' };
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should reject invalid email', () => {
      const data = { email: 'invalid-email', password: 'password123' };
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].code).toBe('invalid_string');
      }
    });

    it('should reject password with less than 6 characters', () => {
      const data = { email: 'user@example.com', password: '12345' };
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject empty email', () => {
      const data = { email: '', password: 'password123' };
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });
});
