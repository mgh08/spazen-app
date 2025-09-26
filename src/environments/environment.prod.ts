export const environment = {
  production: true,
  apiUrl: 'https://api.spazen.co/api',
  mockMode: false,
  appName: 'SpaZen',
  version: '1.0.0',
  locale: 'es-CO',
  timezone: 'America/Bogota',
  currency: 'COP',
  features: {
    pushNotifications: true,
    offlineMode: true,
    analytics: true
  },
  capacitor: {
    useNativePlugins: true
  }
};