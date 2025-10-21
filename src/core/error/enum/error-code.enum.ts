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
  NOT_PERMISSIONED: {
    code: 'NOT_PERMISSIONED',
    message: 'You do not have permission to perform this action',
  },
  UNAUTHORIZED: {
    code: 'UNAUTHORIZED',
    message: 'You are not authorized to perform this action',
  },
  INTERNAL_ERROR: {
    code: 'INTERNAL_ERROR',
    message: 'Unexpected internal server error',
  },
} as const;