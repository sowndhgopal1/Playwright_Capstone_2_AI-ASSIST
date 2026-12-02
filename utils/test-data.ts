import users from '../testdata/users.json';
import products from '../testdata/products.json';

export const testUsers = users;
export const testProducts = products;

export function createTestUser() {
  const suffix = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  return {
    username: `${testUsers.usernamePrefix}_${suffix}`,
    password: `DemoBlaze-${suffix}-Pass!`,
  };
}
