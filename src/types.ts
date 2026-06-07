export type DeviceType = 'iphone' | 'ipad' | 'android' | 'windows' | 'macos';

export type BrowserType = 
  | 'chrome' 
  | 'firefox' 
  | 'safari' 
  | 'edge' 
  | 'opera' 
  | 'facebook' 
  | 'facebooklite' 
  | 'instagram' 
  | 'twitter' 
  | 'linkedin' 
  | 'snapchat';

export interface DeviceInfo {
  id: DeviceType;
  label: string;
  icon: string;
  iconColor: string;
}

export interface BrowserInfo {
  id: BrowserType;
  label: string;
  icon: string;
  color: string;
}

export interface GeoIpInfo {
  ip: string;
  country: string;
  country_code?: string;
  region: string;
  city: string;
  org?: string;
  postal?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
}

export interface DeviceModel {
  id: string;
  name: string;
}

export interface DeviceGroup {
  label: string;
  models: DeviceModel[];
}

export interface GeneratorOptions {
  devices: DeviceType[];
  models: Record<DeviceType, string[]>;
  browsers: BrowserType[];
  customOSVersions: {
    android: string;
    ios: string;
    windows: string;
    macos: string;
  };
  language: string;
  customAppVersions: {
    chrome: string;
    facebook: string;
    facebooklite: string;
    instagram: string;
    twitter: string;
    linkedin: string;
    snapchat: string;
  };
  batchSize: number;
}

export interface License {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  photo: string; // Base64 string for persistent profile storage
  hardwareId: string;
  key: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  expiresAt: string;
}

