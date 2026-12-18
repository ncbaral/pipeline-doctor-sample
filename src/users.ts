export interface Address {
  line1: string;
  city: string;
  postcode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  address?: Address;
}

export function findUser(users: User[], id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function displayName(user: User): string {
  return user.name.trim() || user.email;
}

export function shippingLabel(user: User): string {
  if (!user.address) {
    return `${displayName(user)}\n(no address on file)`;
  }
  const { line1, city, postcode } = user.address;
  return `${displayName(user)}\n${line1}\n${city} ${postcode.toUpperCase()}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
