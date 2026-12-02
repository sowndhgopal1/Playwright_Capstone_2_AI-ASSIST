export interface Environment {
  baseURL: string;
  apiBaseURL: string;
}

export const env: Environment = {
  baseURL: process.env.BASE_URL ?? 'https://www.demoblaze.com',
  apiBaseURL: process.env.API_BASE_URL ?? 'https://api.demoblaze.com',
};
