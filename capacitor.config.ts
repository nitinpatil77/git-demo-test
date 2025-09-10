import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.26064dd822c3457a84cc6bb3d199a4d3',
  appName: 'Employee Attendance',
  webDir: 'dist',
  server: {
    url: 'https://26064dd8-22c3-457a-84cc-6bb3d199a4d3.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: ['camera', 'photos']
    },
    Geolocation: {
      permissions: ['location']
    }
  }
};

export default config;