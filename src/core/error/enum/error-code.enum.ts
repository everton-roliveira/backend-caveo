export type ErrorCodeType = keyof typeof ErrorCodes;

export const ErrorCodes = {
  USER_NOT_FOUND: {
    code: 'USER_NOT_FOUND',
    message: 'User not found',
  },
  INVALID_INPUT: {
    code: 'INVALID_INPUT',
    message: 'Invalid input data',
  },
  INTERNAL_ERROR: {
    code: 'INTERNAL_ERROR',
    message: 'Unexpected internal server error',
  },
} as const;