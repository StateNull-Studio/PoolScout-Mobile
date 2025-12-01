import AsyncStorage from '@react-native-async-storage/async-storage';

export type AuthResponse = {
  token: string;
  user?: {
    id?: string | number;
    email?: string;
    fullName?: string;
  };
};

const USERS_STORAGE_KEY = '@poolscout/users';
const JWT_STORAGE_KEY = '@poolscout/jwt';

type StoredUser = {
  id: string;
  email: string;
  fullName: string;
  password: string;
};

async function getStoredUsers(): Promise<StoredUser[]> {
  const raw = await AsyncStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

async function saveUsers(users: StoredUser[]) {
  await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function createToken(userId: string) {
  return `local-token-${userId}-${Date.now()}`;
}

export async function login(email: string, password: string) {
  const users = await getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find(item => item.email === normalizedEmail);

  if (!user) {
    throw new Error('Email nije registrovan.');
  }

  if (user.password !== password) {
    throw new Error('Pogrešna lozinka.');
  }

  const authResponse: AuthResponse = {
    token: createToken(user.id),
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
    },
  };

  await AsyncStorage.setItem(JWT_STORAGE_KEY, authResponse.token);
  return authResponse;
}

export async function register(
  fullName: string,
  email: string,
  password: string,
) {
  const users = await getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some(user => user.email === normalizedEmail)) {
    throw new Error('Ovaj email je već registrovan.');
  }

  const newUser: StoredUser = {
    id: `${Date.now()}`,
    email: normalizedEmail,
    fullName: fullName.trim(),
    password,
  };

  const nextUsers = [...users, newUser];
  await saveUsers(nextUsers);

  const authResponse: AuthResponse = {
    token: createToken(newUser.id),
    user: {
      id: newUser.id,
      email: newUser.email,
      fullName: newUser.fullName,
    },
  };

  await AsyncStorage.setItem(JWT_STORAGE_KEY, authResponse.token);
  return authResponse;
}

export async function getStoredToken() {
  return AsyncStorage.getItem(JWT_STORAGE_KEY);
}

export async function clearToken() {
  await AsyncStorage.removeItem(JWT_STORAGE_KEY);
}

