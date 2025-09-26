export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001/api',
  mockMode: true,
  appName: 'SpaZen',
  version: '1.0.0',
  locale: 'es-CO',
  timezone: 'America/Bogota',
  currency: 'COP',
  features: {
    pushNotifications: true,
    offlineMode: true,
    analytics: false
  },
  capacitor: {
    useNativePlugins: false
  }
};