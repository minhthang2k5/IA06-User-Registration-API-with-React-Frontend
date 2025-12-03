import { apiClient } from './client';

export interface RegisterUserPayload {
  email: string;
  password: string;
}

export interface RegisterUserResponse {
  message: string;
  data: {
    id: string;
    email: string;
    createdAt: string;
  };
}

export async function registerUser(payload: RegisterUserPayload) {
  const { data } = await apiClient.post<RegisterUserResponse>('/user/register', payload);
  return data;
}
