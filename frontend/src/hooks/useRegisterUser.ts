import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { registerUser, type RegisterUserPayload, type RegisterUserResponse } from '../api/user';

type RegisterErrorResponse = {
  message?: string;
  error?: string;
  statusCode?: number;
};

function extractErrorMessage(error: AxiosError<RegisterErrorResponse> | Error): string {
  if ('isAxiosError' in error && error.isAxiosError) {
    const responseMessage = error.response?.data?.message;
    if (Array.isArray(responseMessage)) {
      return responseMessage.join('\n');
    }
    if (responseMessage) {
      return responseMessage;
    }
    return error.response?.data?.error ?? error.message;
  }
  return error.message;
}

export function useRegisterUser() {
  return useMutation<RegisterUserResponse, Error, RegisterUserPayload>({
    mutationFn: async (payload) => {
      try {
        return await registerUser(payload);
      } catch (error) {
        const message = extractErrorMessage(error as AxiosError<RegisterErrorResponse>);
        throw new Error(message);
      }
    }
  });
}
