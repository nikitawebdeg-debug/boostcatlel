export interface UserCredentials {
  email: string;
  login: string;
  password: string;
  plan: 'basic' | 'standard' | 'pro';
  vpnKey: string;
  devices: number;
  createdAt: string;
}

export const PLANS = {
  basic: {
    id: 'basic',
    name: 'Basic',
    price: 30,
    currency: '₽',
    period: 'мес',
    devices: 1,
    description: 'Идеально для личного использования',
    features: ['1 устройство', 'Все серверы', 'Шифрование AES-256', 'Поддержка 24/7'],
  },
  standard: {
    id: 'standard',
    name: 'Standard',
    price: 60,
    currency: '₽',
    period: 'мес',
    devices: 3,
    description: 'Для вас и вашей семьи',
    features: ['3 устройства', 'Все серверы', 'Шифрование AES-256', 'Поддержка 24/7', 'Killswitch'],
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 199,
    currency: '₽',
    period: 'мес',
    devices: 7,
    description: 'Максимальная защита',
    features: ['7 устройств', 'Все серверы', 'Шифрование AES-256', 'Поддержка 24/7', 'Killswitch', '1 VPN ключ', 'Выделенный IP'],
    popular: true,
  },
} as const;

function generateLogin(email: string): string {
  const base = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  const suffix = Math.random().toString(36).substring(2, 6);
  return `${base}_${suffix}`;
}

function generatePassword(): string {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
  let password = '';
  for (let i = 0; i < 14; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

function generateVpnKey(): string {
  const segments = [];
  for (let i = 0; i < 4; i++) {
    segments.push(
      Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
    );
  }
  return `bc-${segments.join('-')}`;
}

export function createUserCredentials(email: string, plan: UserCredentials['plan'] = 'basic'): UserCredentials {
  return {
    email,
    login: generateLogin(email),
    password: generatePassword(),
    plan,
    vpnKey: generateVpnKey(),
    devices: PLANS[plan].devices,
    createdAt: new Date().toISOString(),
  };
}

const STORAGE_KEY = 'boost_cartel_user';

export function saveUser(user: UserCredentials): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function loadUser(): UserCredentials | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}
