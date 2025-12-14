export function getApiUrl(key: string): string {
  const envKey = `VITE_${key}`;
  console.log('import.meta.env:', import.meta.env);
  if (!(envKey in import.meta.env)) {
    throw new Error(`Environment variable ${envKey} is missing`);
  }
  return import.meta.env[envKey];
}

export const API_URL = getApiUrl('API_URL');
