const BASE_URL = 'https://api.mail.tm';

export interface Domain {
  id: string;
  domain: string;
  isActive: boolean;
}

export interface Account {
  id: string;
  address: string;
  quota: number;
  used: number;
  isDisabled: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  accountId: string;
  msgid: string;
  from: {
    address: string;
    name: string;
  };
  to: {
    address: string;
    name: string;
  }[];
  subject: string;
  intro: string;
  seen: boolean;
  isDeleted: boolean;
  hasAttachments: boolean;
  size: number;
  downloadUrl: string;
  createdAt: string;
  updatedAt: string;
  html?: string[];
  text?: string;
}

export const getAvailableDomains = async (): Promise<Domain[]> => {
  const response = await fetch(`${BASE_URL}/domains`);
  const data = await response.json();
  return data['hydra:member'] || [];
};

export const createAccount = async (address: string, password: string): Promise<Account> => {
  const response = await fetch(`${BASE_URL}/accounts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ address, password }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to create account');
  }
  
  return response.json();
};

export const getToken = async (address: string, password: string): Promise<string> => {
  const response = await fetch(`${BASE_URL}/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ address, password }),
  });
  
  if (!response.ok) {
    throw new Error('Authentication failed');
  }
  
  const data = await response.json();
  return data.token;
};

export const getMessages = async (token: string, page = 1): Promise<Message[]> => {
  const response = await fetch(`${BASE_URL}/messages?page=${page}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch messages');
  }
  
  const data = await response.json();
  return data['hydra:member'] || [];
};

export const getMessage = async (id: string, token: string): Promise<Message> => {
  const response = await fetch(`${BASE_URL}/messages/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch message details');
  }
  
  return response.json();
};

export const deleteMessage = async (id: string, token: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/messages/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete message');
  }
};
