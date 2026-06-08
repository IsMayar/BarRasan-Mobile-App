export type NormalizedError = {
  message: string;
  status?: number;
  details?: unknown;
};

export const normalizeError = (error: unknown): NormalizedError => {
  if (typeof error === 'string') return { message: error };
  if (error instanceof Error) return { message: error.message };
  if (typeof error === 'object' && error !== null) {
    const err = error as { message?: string; status?: number };
    return { message: err.message ?? 'Unknown error', status: err.status };
  }
  return { message: 'Unknown error' };
};
