

/**
 * Centralized configuration for your app
 * Reads environment variables from Vite
 */

const config = {
  apiUrl: import.meta.env.VITE_API_URL,
  appName: import.meta.env.VITE_APP_NAME,
  appEnv: import.meta.env.VITE_APP_ENV,
  isDev: import.meta.env.VITE_APP_ENV === "development",
  isTest: import.meta.env.VITE_APP_ENV === "test",
  isProd: import.meta.env.VITE_APP_ENV === "production",
};

export default config;
