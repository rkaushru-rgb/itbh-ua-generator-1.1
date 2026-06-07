import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  Layers, 
  Check, 
  Copy, 
  Download, 
  Trash2, 
  Settings, 
  Languages, 
  Cpu, 
  AlertCircle, 
  Shuffle, 
  Sparkles,
  Search,
  Globe,
  Database,
  ChevronDown,
  X,
  Lock,
  Unlock,
  Clock,
  User,
  Mail,
  Phone,
  Upload,
  Image,
  Key,
  ShieldCheck,
  Eye,
  EyeOff,
  LogOut,
  MapPin,
  RotateCw,
  Plus,
  PlusCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DeviceType, BrowserType, GeoIpInfo } from './types';
import TwinklingStars from './components/TwinklingStars';
import WatermarkManager from './components/WatermarkManager';
import GeoIpWidget from './components/GeoIpWidget';

// Devices list configured with brand-specific properties
const DEVICES = [
  { id: 'iphone' as DeviceType, label: 'iPhone', icon: 'fab fa-apple', color: 'hover:border-slate-200' },
  { id: 'ipad' as DeviceType, label: 'iPad', icon: 'fab fa-apple', color: 'hover:border-violet-400' },
  { id: 'android' as DeviceType, label: 'Android', icon: 'fab fa-android', color: 'hover:border-emerald-400' },
  { id: 'windows' as DeviceType, label: 'Windows', icon: 'fab fa-windows', color: 'hover:border-sky-400' },
  { id: 'macos' as DeviceType, label: 'macOS', icon: 'fab fa-apple', color: 'hover:border-slate-300' },
];

// Browsers list configured with official color tags
const BROWSERS = [
  { id: 'chrome' as BrowserType, label: 'Chrome', icon: 'fab fa-chrome', color: '#4285F4' },
  { id: 'firefox' as BrowserType, label: 'Firefox', icon: 'fab fa-firefox-browser', color: '#FF7139' },
  { id: 'safari' as BrowserType, label: 'Safari', icon: 'fab fa-safari', color: '#006CFF' },
  { id: 'edge' as BrowserType, label: 'Edge', icon: 'fab fa-edge', color: '#0078D7' },
  { id: 'opera' as BrowserType, label: 'Opera', icon: 'fab fa-opera', color: '#FF1B2D' },
  { id: 'facebook' as BrowserType, label: 'Facebook App', icon: 'fab fa-facebook-f', color: '#1877F2' },
  { id: 'facebooklite' as BrowserType, label: 'FB Lite', icon: 'fab fa-facebook', color: '#4267B2' },
  { id: 'instagram' as BrowserType, label: 'Instagram', icon: 'fab fa-instagram', color: '#E4405F' },
  { id: 'twitter' as BrowserType, label: 'Twitter / X', icon: 'fab fa-twitter', color: '#1DA1F2' },
  { id: 'linkedin' as BrowserType, label: 'LinkedIn', icon: 'fab fa-linkedin-in', color: '#0A66C2' },
  { id: 'snapchat' as BrowserType, label: 'Snapchat', icon: 'fab fa-snapchat-ghost', color: '#FFFC00' },
];

const IPHONE_MODELS = [
  { id: 'iPhone18,1', name: 'iPhone 17 Pro' },
  { id: 'iPhone18,2', name: 'iPhone 17 Pro Max' },
  { id: 'iPhone18,3', name: 'iPhone 17' },
  { id: 'iPhone18,4', name: 'iPhone 17 Slim/Air' },
  { id: 'iPhone18,5', name: 'iPhone 17 Plus' },
  { id: 'iPhone17,1', name: 'iPhone 16 Pro' },
  { id: 'iPhone17,2', name: 'iPhone 16 Pro Max' },
  { id: 'iPhone17,3', name: 'iPhone 16' },
  { id: 'iPhone17,4', name: 'iPhone 16 Plus' },
  { id: 'iPhone16,1', name: 'iPhone 15 Pro' },
  { id: 'iPhone16,2', name: 'iPhone 15 Pro Max' },
  { id: 'iPhone15,4', name: 'iPhone 15' },
  { id: 'iPhone15,5', name: 'iPhone 15 Plus' },
  { id: 'iPhone15,2', name: 'iPhone 14 Pro' },
  { id: 'iPhone15,3', name: 'iPhone 14 Pro Max' },
  { id: 'iPhone14,7', name: 'iPhone 14' },
  { id: 'iPhone14,8', name: 'iPhone 14 Plus' },
  { id: 'iPhone14,2', name: 'iPhone 13 Pro' },
  { id: 'iPhone14,3', name: 'iPhone 13 Pro Max' },
  { id: 'iPhone14,4', name: 'iPhone 13 mini' },
  { id: 'iPhone14,5', name: 'iPhone 13' },
  { id: 'iPhone13,2', name: 'iPhone 12' },
  { id: 'iPhone13,4', name: 'iPhone 12 Pro Max' },
  { id: 'iPhone12,1', name: 'iPhone 11' },
  { id: 'iPhone12,5', name: 'iPhone 11 Pro Max' }
];

const IPAD_MODELS = [
  { id: 'iPad16,3', name: 'iPad Pro 11" (M4)' },
  { id: 'iPad16,5', name: 'iPad Pro 13" (M4)' },
  { id: 'iPad14,3', name: 'iPad Pro 11" M2' },
  { id: 'iPad14,5', name: 'iPad Pro 12.9" M2' },
  { id: 'iPad13,18', name: 'iPad 10th Gen' },
  { id: 'iPad13,16', name: 'iPad Air 5th Gen' },
  { id: 'iPad13,4', name: 'iPad Pro 11" M1' },
  { id: 'iPad13,6', name: 'iPad Pro 12.9" M1' },
  { id: 'iPad12,1', name: 'iPad 9th Gen' },
  { id: 'iPad14,1', name: 'iPad mini 6th Gen' }
];

const ANDROID_MODELS = [
  { id: 'SM-S938B', name: 'Galaxy S25 Ultra (Samsung)' },
  { id: 'SM-S936B', name: 'Galaxy S25+ (Samsung)' },
  { id: 'SM-S931B', name: 'Galaxy S25 (Samsung)' },
  { id: 'SM-S928B', name: 'Galaxy S24 Ultra (Samsung)' },
  { id: 'SM-S926B', name: 'Galaxy S24+ (Samsung)' },
  { id: 'SM-S921B', name: 'Galaxy S24 (Samsung)' },
  { id: 'SM-S918B', name: 'Galaxy S23 Ultra (Samsung)' },
  { id: 'SM-A566B', name: 'Galaxy A56 5G (Samsung)' },
  { id: 'SM-A556E', name: 'Galaxy A55 5G (Samsung)' },
  { id: 'SM-A546E', name: 'Galaxy A54 5G (Samsung)' },
  { id: 'SM-A356E', name: 'Galaxy A35 5G (Samsung)' },
  { id: 'Pixel 9 Pro XL', name: 'Google Pixel 9 Pro XL' },
  { id: 'Pixel 9 Pro', name: 'Google Pixel 9 Pro' },
  { id: 'Pixel 9', name: 'Google Pixel 9' },
  { id: 'Pixel 8 Pro', name: 'Google Pixel 8 Pro' },
  { id: 'Pixel 8a', name: 'Google Pixel 8a' },
  { id: '24116PN5BC', name: 'Xiaomi 15 Pro' },
  { id: '24129PN74C', name: 'Xiaomi 15' },
  { id: '24030PN60G', name: 'Xiaomi 14 Ultra' },
  { id: 'PKP110', name: 'OPPO Find X8 Ultra' },
  { id: 'CPH2697', name: 'OPPO Reno13 Pro' },
  { id: 'CPH2609', name: 'OPPO Reno12 Pro' },
  { id: 'V2415A', name: 'Vivo X200 Pro' },
  { id: 'V2408', name: 'Vivo V40 Pro' },
  { id: 'V2330', name: 'Vivo V30 Pro' },
  { id: 'RMX5010', name: 'Realme GT 7 Pro' },
  { id: 'RMX3851', name: 'Realme GT 6T' },
  { id: 'PJZ110', name: 'OnePlus 13' },
  { id: 'CPH2581', name: 'OnePlus 12' },
  { id: 'A065', name: 'Nothing Phone (2)' },
  { id: 'A142', name: 'Nothing Phone (2a)' }
];

const WINDOWS_MODELS = [
  { id: 'Windows NT 10.0; Win64; x64', name: 'Windows 10/11 (64-bit)' },
  { id: 'Windows NT 10.0; WOW64', name: 'Windows 10 (WOW64)' },
  { id: 'Windows NT 11.0; Win64; x64', name: 'Windows 11 (64-bit)' },
  { id: 'Windows NT 6.1; Win64; x64', name: 'Windows 7 (64-bit)' },
  { id: 'Windows NT 6.3; Win64; x64', name: 'Windows 8.1 (64-bit)' }
];

const MACOS_MODELS = [
  { id: '10_15_7', name: 'macOS Catalina (10.15.7)' },
  { id: '11_0', name: 'macOS Big Sur (11.0)' },
  { id: '12_0', name: 'macOS Monterey (12.0)' },
  { id: '13_0', name: 'macOS Ventura (13.0)' },
  { id: '14_0', name: 'macOS Sonoma (14.0)' },
  { id: '15_0', name: 'macOS Sequoia (15.0)' },
  { id: '16_0', name: 'macOS Tahoe (16.0 Beta)' }
];

const LANGUAGES = [
  {
    label: "🌏 Asia (49)",
    countries: [
      { code: 'ps_AF', name: 'Afghanistan' },
      { code: 'hy_AM', name: 'Armenia' },
      { code: 'az_AZ', name: 'Azerbaijan' },
      { code: 'ar_BH', name: 'Bahrain' },
      { code: 'bn_BD', name: 'Bangladesh' },
      { code: 'dz_BT', name: 'Bhutan' },
      { code: 'ms_BN', name: 'Brunei' },
      { code: 'km_KH', name: 'Cambodia' },
      { code: 'zh_CN', name: 'China' },
      { code: 'el_CY', name: 'Cyprus' },
      { code: 'ka_GE', name: 'Georgia' },
      { code: 'hi_IN', name: 'India' },
      { code: 'id_ID', name: 'Indonesia' },
      { code: 'fa_IR', name: 'Iran' },
      { code: 'ar_IQ', name: 'Iraq' },
      { code: 'he_IL', name: 'Israel' },
      { code: 'ja_JP', name: 'Japan' },
      { code: 'ar_JO', name: 'Jordan' },
      { code: 'kk_KZ', name: 'Kazakhstan' },
      { code: 'ar_KW', name: 'Kuwait' },
      { code: 'ky_KG', name: 'Kyrgyzstan' },
      { code: 'lo_LA', name: 'Laos' },
      { code: 'ar_LB', name: 'Lebanon' },
      { code: 'ms_MY', name: 'Malaysia' },
      { code: 'dv_MV', name: 'Maldives' },
      { code: 'mn_MN', name: 'Mongolia' },
      { code: 'my_MM', name: 'Myanmar' },
      { code: 'ne_NP', name: 'Nepal' },
      { code: 'ko_KP', name: 'North Korea' },
      { code: 'ar_OM', name: 'Oman' },
      { code: 'ur_PK', name: 'Pakistan' },
      { code: 'ar_PS', name: 'Palestine' },
      { code: 'tl_PH', name: 'Philippines' },
      { code: 'ar_QA', name: 'Qatar' },
      { code: 'ar_SA', name: 'Saudi Arabia' },
      { code: 'en_SG', name: 'Singapore' },
      { code: 'ko_KR', name: 'South Korea' },
      { code: 'si_LK', name: 'Sri Lanka' },
      { code: 'ar_SY', name: 'Syria' },
      { code: 'zh_TW', name: 'Taiwan' },
      { code: 'tg_TJ', name: 'Tajikistan' },
      { code: 'th_TH', name: 'Thailand' },
      { code: 'pt_TL', name: 'Timor-Leste' },
      { code: 'tr_TR', name: 'Turkey' },
      { code: 'tk_TM', name: 'Turkmenistan' },
      { code: 'ar_AE', name: 'United Arab Emirates' },
      { code: 'uz_UZ', name: 'Uzbekistan' },
      { code: 'vi_VN', name: 'Vietnam' },
      { code: 'ar_YE', name: 'Yemen' }
    ]
  },
  {
    label: "🌍 Europe (44)",
    countries: [
      { code: 'sq_AL', name: 'Albania' },
      { code: 'ca_AD', name: 'Andorra' },
      { code: 'de_AT', name: 'Austria' },
      { code: 'be_BY', name: 'Belarus' },
      { code: 'nl_BE', name: 'Belgium' },
      { code: 'bs_BA', name: 'Bosnia and Herzegovina' },
      { code: 'bg_BG', name: 'Bulgaria' },
      { code: 'hr_HR', name: 'Croatia' },
      { code: 'cs_CZ', name: 'Czech Republic' },
      { code: 'da_DK', name: 'Denmark' },
      { code: 'et_EE', name: 'Estonia' },
      { code: 'fi_FI', name: 'Finland' },
      { code: 'fr_FR', name: 'France' },
      { code: 'de_DE', name: 'Germany' },
      { code: 'el_GR', name: 'Greece' },
      { code: 'hu_HU', name: 'Hungary' },
      { code: 'is_IS', name: 'Iceland' },
      { code: 'en_IE', name: 'Ireland' },
      { code: 'it_IT', name: 'Italy' },
      { code: 'sq_XK', name: 'Kosovo' },
      { code: 'lv_LV', name: 'Latvia' },
      { code: 'de_LI', name: 'Liechtenstein' },
      { code: 'lt_LT', name: 'Lithuania' },
      { code: 'lb_LU', name: 'Luxembourg' },
      { code: 'mt_MT', name: 'Malta' },
      { code: 'ro_MD', name: 'Moldova' },
      { code: 'fr_MC', name: 'Monaco' },
      { code: 'sr_ME', name: 'Montenegro' },
      { code: 'nl_NL', name: 'Netherlands' },
      { code: 'mk_MK', name: 'North Macedonia' },
      { code: 'no_NO', name: 'Norway' },
      { code: 'pl_PL', name: 'Poland' },
      { code: 'pt_PT', name: 'Portugal' },
      { code: 'ro_RO', name: 'Romania' },
      { code: 'ru_RU', name: 'Russia' },
      { code: 'it_SM', name: 'San Marino' },
      { code: 'sr_RS', name: 'Serbia' },
      { code: 'sk_SK', name: 'Slovakia' },
      { code: 'sl_SI', name: 'Slovenia' },
      { code: 'es_ES', name: 'Spain' },
      { code: 'sv_SE', name: 'Sweden' },
      { code: 'de_CH', name: 'Switzerland' },
      { code: 'uk_UA', name: 'Ukraine' },
      { code: 'en_GB', name: 'United Kingdom' }
    ]
  },
  {
    label: "🌍 Africa (54)",
    countries: [
      { code: 'ar_DZ', name: 'Algeria' },
      { code: 'pt_AO', name: 'Angola' },
      { code: 'fr_BJ', name: 'Benin' },
      { code: 'en_BW', name: 'Botswana' },
      { code: 'fr_BF', name: 'Burkina Faso' },
      { code: 'fr_BI', name: 'Burundi' },
      { code: 'fr_CM', name: 'Cameroon' },
      { code: 'pt_CV', name: 'Cape Verde' },
      { code: 'fr_CF', name: 'Central African Republic' },
      { code: 'fr_TD', name: 'Chad' },
      { code: 'ar_KM', name: 'Comoros' },
      { code: 'fr_CD', name: 'Democratic Republic of the Congo' },
      { code: 'fr_DJ', name: 'Djibouti' },
      { code: 'ar_EG', name: 'Egypt' },
      { code: 'es_GQ', name: 'Equatorial Guinea' },
      { code: 'ti_ER', name: 'Eritrea' },
      { code: 'en_SZ', name: 'Eswatini' },
      { code: 'am_ET', name: 'Ethiopia' },
      { code: 'fr_GA', name: 'Gabon' },
      { code: 'en_GM', name: 'Gambia' },
      { code: 'en_GH', name: 'Ghana' },
      { code: 'fr_GN', name: 'Guinea' },
      { code: 'pt_GW', name: 'Guinea-Bissau' },
      { code: 'fr_CI', name: 'Ivory Coast' },
      { code: 'sw_KE', name: 'Kenya' },
      { code: 'en_LS', name: 'Lesotho' },
      { code: 'en_LR', name: 'Liberia' },
      { code: 'ar_LY', name: 'Libya' },
      { code: 'mg_MG', name: 'Madagascar' },
      { code: 'en_MW', name: 'Malawi' },
      { code: 'fr_ML', name: 'Mali' },
      { code: 'ar_MR', name: 'Mauritania' },
      { code: 'en_MU', name: 'Mauritius' },
      { code: 'ar_MA', name: 'Morocco' },
      { code: 'pt_MZ', name: 'Mozambique' },
      { code: 'en_NA', name: 'Namibia' },
      { code: 'fr_NE', name: 'Niger' },
      { code: 'en_NG', name: 'Nigeria' },
      { code: 'fr_CG', name: 'Republic of the Congo' },
      { code: 'rw_RW', name: 'Rwanda' },
      { code: 'pt_ST', name: 'Sao Tome and Principe' },
      { code: 'fr_SN', name: 'Senegal' },
      { code: 'fr_SC', name: 'Seychelles' },
      { code: 'en_SL', name: 'Sierra Leone' },
      { code: 'so_SO', name: 'Somalia' },
      { code: 'en_ZA', name: 'South Africa' },
      { code: 'en_SS', name: 'South Sudan' },
      { code: 'ar_SD', name: 'Sudan' },
      { code: 'sw_TZ', name: 'Tanzania' },
      { code: 'fr_TG', name: 'Togo' },
      { code: 'ar_TN', name: 'Tunisia' },
      { code: 'sw_UG', name: 'Uganda' },
      { code: 'en_ZM', name: 'Zambia' },
      { code: 'en_ZW', name: 'Zimbabwe' }
    ]
  },
  {
    label: "🌎 North America (23)",
    countries: [
      { code: 'en_CA', name: 'Canada' },
      { code: 'en_US', name: 'United States' },
      { code: 'es_MX', name: 'Mexico' },
      { code: 'en_AG', name: 'Antigua and Barbuda' },
      { code: 'en_BS', name: 'Bahamas' },
      { code: 'en_BB', name: 'Barbados' },
      { code: 'en_BZ', name: 'Belize' },
      { code: 'es_CR', name: 'Costa Rica' },
      { code: 'es_CU', name: 'Cuba' },
      { code: 'en_DM', name: 'Dominica' },
      { code: 'es_DO', name: 'Dominican Republic' },
      { code: 'es_SV', name: 'El Salvador' },
      { code: 'en_GD', name: 'Grenada' },
      { code: 'es_GT', name: 'Guatemala' },
      { code: 'ht_HT', name: 'Haiti' },
      { code: 'es_HN', name: 'Honduras' },
      { code: 'en_JM', name: 'Jamaica' },
      { code: 'es_NI', name: 'Nicaragua' },
      { code: 'es_PA', name: 'Panama' },
      { code: 'en_KN', name: 'Saint Kitts and Nevis' },
      { code: 'en_LC', name: 'Saint Lucia' },
      { code: 'en_VC', name: 'Saint Vincent and the Grenadines' },
      { code: 'en_TT', name: 'Trinidad and Tobago' }
    ]
  },
  {
    label: "🌎 South America (12)",
    countries: [
      { code: 'es_AR', name: 'Argentina' },
      { code: 'es_BO', name: 'Bolivia' },
      { code: 'pt_BR', name: 'Brazil' },
      { code: 'es_CL', name: 'Chile' },
      { code: 'es_CO', name: 'Colombia' },
      { code: 'es_EC', name: 'Ecuador' },
      { code: 'en_GY', name: 'Guyana' },
      { code: 'es_PY', name: 'Paraguay' },
      { code: 'es_PE', name: 'Peru' },
      { code: 'nl_SR', name: 'Suriname' },
      { code: 'es_UY', name: 'Uruguay' },
      { code: 'es_VE', name: 'Venezuela' }
    ]
  },
  {
    label: "🌏 Oceania (14)",
    countries: [
      { code: 'en_AU', name: 'Australia' },
      { code: 'en_FJ', name: 'Fiji' },
      { code: 'en_KI', name: 'Kiribati' },
      { code: 'en_MH', name: 'Marshall Islands' },
      { code: 'en_FM', name: 'Micronesia' },
      { code: 'en_NR', name: 'Nauru' },
      { code: 'en_NZ', name: 'New Zealand' },
      { code: 'en_PW', name: 'Palau' },
      { code: 'en_PG', name: 'Papua New Guinea' },
      { code: 'en_WS', name: 'Samoa' },
      { code: 'en_SB', name: 'Solomon Islands' },
      { code: 'en_TO', name: 'Tonga' },
      { code: 'en_TV', name: 'Tuvalu' },
      { code: 'bi_VU', name: 'Vanuatu' }
    ]
  }
];

// Flatten all countries for easy searching and quick lookup
const ALL_COUNTRIES = LANGUAGES.flatMap(category => 
  category.countries.map(c => ({
    ...c,
    continent: category.label
  }))
);

export default function App() {
  // ═══════════════════════════════════════════════════════════════
  // LICENSE KEY & ADMIN SYSTEM STATE ENGINE (IT GLOBAL SECURE SECURITY)
  // ═══════════════════════════════════════════════════════════════
  const [hwid, setHwid] = useState<string>('');
  const [licensed, setLicensed] = useState<boolean | null>(null); // null means verify in progress
  const [licenseKeyInput, setLicenseKeyInput] = useState<string>('');
  const [licenseObj, setLicenseObj] = useState<any>(null);
  const [licenseCheckingError, setLicenseCheckingError] = useState<string | null>(null);

  // Live real-time Clock ticker state
  const [liveTime, setLiveTime] = useState<string>('');

  // Request Key submission parameters
  const [requestName, setRequestName] = useState('');
  const [requestEmail, setRequestEmail] = useState('');
  const [requestContact, setRequestContact] = useState('');
  const [requestPhoto, setRequestPhoto] = useState<string>(''); // base64 string
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestStatus, setRequestStatus] = useState<any>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccessMessage, setFormSuccessMessage] = useState<string | null>(null);

  // Layout states for Login Gate and Administrative Overrides
  const [activeTab, setActiveTab] = useState<'verify' | 'request'>('verify');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [adminUsernameInput, setAdminUsernameInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string>('');
  const [adminLicenses, setAdminLicenses] = useState<any[]>([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminSearchText, setAdminSearchText] = useState('');

  // Admin manually minting options
  const [manualName, setManualName] = useState('');
  const [manualEmail, setManualEmail] = useState('');
  const [manualContact, setManualContact] = useState('');
  const [manualHWID, setManualHWID] = useState('');
  const [manualPhoto, setManualPhoto] = useState('');
  const [manualExpiryMonths, setManualExpiryMonths] = useState('12');
  const [manualError, setManualError] = useState<string | null>(null);
  const [manualSuccess, setManualSuccess] = useState<string | null>(null);

  // Image zoom overlay lightbox
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  // 1. Core Hardware ID loader, clock ticker & admin token recovery
  useEffect(() => {
    let localHwid = localStorage.getItem('itbh_hardware_id');
    if (!localHwid) {
      const p1 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const p2 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const p3 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const p4 = Math.random().toString(36).substring(2, 6).toUpperCase();
      localHwid = `HWID-${p1}-${p2}-${p3}-${p4}`;
      localStorage.setItem('itbh_hardware_id', localHwid);
    }
    setHwid(localHwid);

    // Live clock ticks
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setLiveTime(`${hrs}:${mins}:${secs}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const tok = sessionStorage.getItem('itbh_admin_token');
    if (tok) {
      setAdminToken(tok);
      setAdminLoggedIn(true);
    }

    return () => clearInterval(interval);
  }, []);

  // 2. Active license validation and registration state checker on start/renew
  useEffect(() => {
    if (!hwid) return;

    const storedKey = localStorage.getItem('itbh_license_key');

    const checkStateAndValidate = async () => {
      try {
        // Status checks
        const statRes = await fetch(`/api/license/status/${hwid}`);
        if (statRes.ok) {
          const sData = await statRes.json();
          if (sData.exists) {
            setRequestStatus(sData.license);
          }
        }

        // Active key validate
        if (storedKey) {
          const valRes = await fetch('/api/license/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key: storedKey, hardwareId: hwid })
          });
          if (valRes.ok) {
            const vData = await valRes.json();
            if (vData.valid) {
              setLicensed(true);
              setLicenseObj(vData.license);
              setLicenseKeyInput(storedKey);
            } else {
              setLicensed(false);
              setLicenseCheckingError(vData.error);
            }
          } else {
            setLicensed(false);
          }
        } else {
          setLicensed(false);
        }
      } catch (err) {
        console.error("Initiation validation offline fallbacks:", err);
        setLicensed(false);
      }
    };

    checkStateAndValidate();
  }, [hwid]);

  // Core actions
  const handleVerifyLicense = async (keyOverride = licenseKeyInput) => {
    const targetKey = (keyOverride || '').trim().toUpperCase();
    if (!targetKey) {
      setLicenseCheckingError("Please enter a valid license key.");
      return;
    }
    setLicenseCheckingError(null);
    try {
      const res = await fetch('/api/license/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: targetKey, hardwareId: hwid })
      });
      const data = await res.json();
      if (data.valid) {
        localStorage.setItem('itbh_license_key', targetKey);
        setLicensed(true);
        setLicenseObj(data.license);
        setIsAdminMode(false);
      } else {
        setLicensed(false);
        setLicenseCheckingError(data.error || "Registered license key verification failed.");
      }
    } catch (err) {
      setLicenseCheckingError("Server connection failed. Please try again.");
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setFormError("Image size must be less than 8MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 300;
        let w = img.width;
        let h = img.height;
        if (w > h) {
          if (w > maxDim) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          }
        } else {
          if (h > maxDim) {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          setRequestPhoto(compressedBase64);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestName.trim() || !requestEmail.trim() || !requestContact.trim() || !requestPhoto) {
      setFormError("Please fill out all fields and upload your photo.");
      return;
    }
    if (!requestEmail.includes('@') || !requestEmail.includes('.')) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError(null);
    setFormSuccessMessage(null);
    setRequestSubmitting(true);
    try {
      const res = await fetch('/api/license/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: requestName,
          email: requestEmail,
          contactNumber: requestContact,
          photo: requestPhoto,
          hardwareId: hwid
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRequestStatus(data.license);
        setFormSuccessMessage("Your request has been successfully submitted! Admin Aushru Khan will activate your key shortly.");
      } else {
        setFormError(data.error || "Application submission failed.");
      }
    } catch (err) {
      setFormError("Server error. Please try again later.");
    } finally {
      setRequestSubmitting(false);
    }
  };

  // Administration tasks
  const fetchAdminLicenses = async () => {
    setAdminLoading(true);
    try {
      const res = await fetch('/api/admin/licenses', {
        headers: {
          'x-admin-username': 'aushrukhanitbh',
          'x-admin-password': 'KHANN@1519?.AUSHRU'
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminLicenses(data.licenses || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAdminLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUsernameInput, password: adminPasswordInput })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setAdminToken(data.token);
        sessionStorage.setItem('itbh_admin_token', data.token);
        setAdminLoggedIn(true);
        setAdminUsernameInput('');
        setAdminPasswordInput('');
        // Instantly get elements
        setAdminLoading(true);
        const lRes = await fetch('/api/admin/licenses', {
          headers: {
            'x-admin-username': 'aushrukhanitbh',
            'x-admin-password': 'KHANN@1519?.AUSHRU'
          }
        });
        if (lRes.ok) {
          const lData = await lRes.json();
          setAdminLicenses(lData.licenses || []);
        }
      } else {
        setAdminError(data.error || "Invalid credentials provided.");
      }
    } catch (err) {
      setAdminError("Server integration error.");
    } finally {
      setAdminLoading(false);
    }
  };

  const handleApproveRequest = async (id: string, monthsStr = "12") => {
    try {
      const m = parseInt(monthsStr) || 12;
      const d = new Date();
      d.setMonth(d.getMonth() + m);
      const res = await fetch('/api/admin/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-username': 'aushrukhanitbh',
          'x-admin-password': 'KHANN@1519?.AUSHRU'
        },
        body: JSON.stringify({ id, expiresAt: d.toISOString() })
      });
      if (res.ok) {
        await fetchAdminLicenses();
        // If approved license was submitted from this EXACT device, update requestStatus instantly!
        const statRes = await fetch(`/api/license/status/${hwid}`);
        if (statRes.ok) {
          const sData = await statRes.json();
          if (sData.exists) {
            setRequestStatus(sData.license);
          }
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRejectRequest = async (id: string) => {
    try {
      const res = await fetch('/api/admin/reject', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-username': 'aushrukhanitbh',
          'x-admin-password': 'KHANN@1519?.AUSHRU'
        },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        await fetchAdminLicenses();
        const statRes = await fetch(`/api/license/status/${hwid}`);
        if (statRes.ok) {
          const sData = await statRes.json();
          if (sData.exists) setRequestStatus(sData.license);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLicense = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete? This action cannot be undone.")) return;
    try {
      const res = await fetch('/api/admin/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-username': 'aushrukhanitbh',
          'x-admin-password': 'KHANN@1519?.AUSHRU'
        },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        await fetchAdminLicenses();
        const statRes = await fetch(`/api/license/status/${hwid}`);
        if (statRes.ok) {
          const sData = await statRes.json();
          setRequestStatus(sData.exists ? sData.license : null);
        } else {
          setRequestStatus(null);
        }
        
        // Wipe local if deleted
        const activeKey = localStorage.getItem('itbh_license_key');
        const deletingObj = adminLicenses.find(x => x.id === id);
        if (deletingObj && activeKey === deletingObj.key) {
          localStorage.removeItem('itbh_license_key');
          setLicensed(false);
          setLicenseObj(null);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateManualLicense = async (e: React.FormEvent) => {
    e.preventDefault();
    setManualError(null);
    setManualSuccess(null);
    if (!manualName.trim() || !manualEmail.trim() || !manualContact.trim() || !manualHWID.trim()) {
      setManualError("All fields are mandatory.");
      return;
    }
    try {
      const months = parseInt(manualExpiryMonths) || 12;
      const expDate = new Date();
      expDate.setMonth(expDate.getMonth() + months);

      const res = await fetch('/api/admin/create-manual', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-username': 'aushrukhanitbh',
          'x-admin-password': 'KHANN@1519?.AUSHRU'
        },
        body: JSON.stringify({
          fullName: manualName,
          email: manualEmail,
          contactNumber: manualContact,
          hardwareId: manualHWID,
          photo: manualPhoto || "",
          expiresAt: expDate.toISOString()
        })
      });
      const data = await res.json();
      if (res.ok && data.license) {
        setManualSuccess(`License key generated successfully! Key: ${data.license.key}`);
        setManualName('');
        setManualEmail('');
        setManualContact('');
        setManualHWID('');
        setManualPhoto('');
        fetchAdminLicenses();
      } else {
        setManualError(data.error || "Failed to generate manual license.");
      }
    } catch (err) {
      setManualError("Server network error.");
    }
  };

  const handleLogoutAdmin = () => {
    sessionStorage.removeItem('itbh_admin_token');
    setAdminToken('');
    setAdminLoggedIn(false);
    setIsAdminMode(false);
  };


  // Country Search & Dropdown Select state
  const [countrySearch, setCountrySearch] = useState('');
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close country dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Device category toggle states (Start empty with no auto-selection)
  const [selectedDevices, setSelectedDevices] = useState<DeviceType[]>([]);
  
  // Model specific picker selections
  const [selectedModels, setSelectedModels] = useState<Record<DeviceType, string[]>>({
    iphone: [],
    ipad: [],
    android: [],
    windows: [],
    macos: []
  });

  // Browser category toggle states (Start empty with no auto-selection)
  const [selectedBrowsers, setSelectedBrowsers] = useState<BrowserType[]>([]);

  // Custom OS Versions
  const [customOSVersions, setCustomOSVersions] = useState({
    android: '15.0',
    iphone: '18.4',
    ipad: '18.4',
    windows: '10.0',
    macos: '15.1'
  });

  // App custom versions overrides
  const [customAppVersions, setCustomAppVersions] = useState({
    chrome: '125.0.6422.112',
    firefox: '130.0',
    safari: '18.0',
    edge: '125.0',
    opera: '110.0',
    facebook: '465.0.0.51.98',
    facebooklite: '415.0.0.12.114',
    instagram: '335.0.0.40.92',
    twitter: '10.42.0',
    linkedin: '4.1.921',
    snapchat: '12.85.0.40'
  });

  const [language, setLanguage] = useState('bn_BD');
  const [batchSize, setBatchSize] = useState<number>(100);
  
  // Output and statistics
  const [generatedUAs, setGeneratedUAs] = useState<string[]>([]);
  const [totalUniqueCount, setTotalUniqueCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Model search terms
  const [modelSearch, setModelSearch] = useState<Record<DeviceType, string>>({
    iphone: '',
    ipad: '',
    android: '',
    windows: '',
    macos: ''
  });

  // Sync unique counter on initial loading
  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/info');
        if (res.ok) {
          const data = await res.json();
          setTotalUniqueCount(data.totalUniqueUsed || 0);
        }
      } catch (err) {
        console.error("Error connecting to server telemetry:", err);
      }
    }
    loadStats();
  }, [generatedUAs]);

  // Handle device toggling
  const handleToggleDevice = (device: DeviceType) => {
    setSelectedDevices((prev) => {
      if (prev.includes(device)) {
        return prev.filter((d) => d !== device);
      } else {
        return [...prev, device];
      }
    });
  };

  // Handle browser toggling
  const handleToggleBrowser = (browser: BrowserType) => {
    setSelectedBrowsers((prev) => {
      if (prev.includes(browser)) {
        return prev.filter((b) => b !== browser);
      } else {
        return [...prev, browser];
      }
    });
  };

  // Toggle specific model selection
  const handleToggleModel = (device: DeviceType, modelId: string) => {
    setSelectedModels((prev) => {
      const current = prev[device];
      const next = current.includes(modelId)
        ? current.filter((id) => id !== modelId)
        : [...current, modelId];
      return {
        ...prev,
        [device]: next
      };
    });
  };

  // Handle Select All models for a device category
  const handleSelectAllModels = (device: DeviceType, models: Array<{ id: string }>) => {
    setSelectedModels((prev) => ({
      ...prev,
      [device]: models.map((m) => m.id)
    }));
  };

  // Handle Clear All models for a device category
  const handleClearModels = (device: DeviceType) => {
    setSelectedModels((prev) => ({
      ...prev,
      [device]: []
    }));
  };

  // Run the core isolation generator API
  const handleGenerate = async () => {
    setLoading(true);
    setErrorText(null);
    setCopySuccess(false);
    setDownloadSuccess(false);

    try {
      const payload = {
        devices: selectedDevices,
        models: selectedModels,
        browsers: selectedBrowsers,
        customOSVersions,
        language,
        customAppVersions,
        batchSize
      };

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Generation query failed");
      }

      const responseData = await res.json();
      if (responseData.success) {
        setGeneratedUAs(responseData.userAgents);
        setTotalUniqueCount(responseData.totalRegisteredUnique);
      } else {
        throw new Error("Unable to obtain unique user agents from array engine");
      }
    } catch (err: any) {
      console.error(err);
      setErrorText(err?.message || "Verify your server pipeline connection.");
    } finally {
      setLoading(false);
    }
  };

  // Safe clipboard copy
  const handleCopyToClipboard = () => {
    if (generatedUAs.length === 0) return;
    const allText = generatedUAs.join('\n');
    navigator.clipboard.writeText(allText).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }).catch(() => {
      alert("Please copy manually from the output terminal.");
    });
  };

  // Safe download as a raw UTF-8 txt file
  const handleDownloadFile = () => {
    if (generatedUAs.length === 0) return;
    const blob = new Blob([generatedUAs.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `itbh-unique-useragents-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2000);
  };

  // Reset previously cached user agents
  const handleResetServerCache = async () => {
    if (!window.confirm("Are you sure you want to completely wipe the generated User Agent pool? (This will allow older UAs to be generated again)")) return;
    try {
      const res = await fetch('/api/reset-cache', { method: 'POST' });
      if (res.ok) {
        setGeneratedUAs([]);
        setTotalUniqueCount(0);
        alert("Server database has been cleared successfully. Ready for unlimited unique generations!");
      }
    } catch (err) {
      alert("Failed clearing server database cache.");
    }
  };

  // Returns matching models structure for searching
  const getFilteredModels = (device: DeviceType) => {
    let source: Array<{ id: string; name: string }> = [];
    if (device === 'iphone') source = IPHONE_MODELS;
    else if (device === 'ipad') source = IPAD_MODELS;
    else if (device === 'android') source = ANDROID_MODELS;
    else if (device === 'windows') source = WINDOWS_MODELS;
    else if (device === 'macos') source = MACOS_MODELS;

    const searchTerm = modelSearch[device].toLowerCase();
    return source.filter((m) => 
      m.name.toLowerCase().includes(searchTerm) || 
      m.id.toLowerCase().includes(searchTerm)
    );
  };

  // Dynamic combinations grid indicator
  const calculateTotalCombos = () => {
    let devModelsSum = 0;
    selectedDevices.forEach((d) => {
      const picked = selectedModels[d];
      devModelsSum += (picked.length > 0 ? picked.length : 1);
    });
    return devModelsSum * selectedBrowsers.length;
  };

  const currentCombosCount = calculateTotalCombos();

  // ═══════════════════════════════════════════════════════════════
  // LICENSE GATE & ADMIN DESK RENDER INTERCEPTORS (IT GLOBAL SECURE SECURITY)
  // ═══════════════════════════════════════════════════════════════
  
  // A. Zoom image overlay render
  const renderZoomOverlay = () => {
    if (!zoomImg) return null;
    return (
      <div 
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md animate-in fade-in duration-200 cursor-zoom-out select-none"
        onClick={() => setZoomImg(null)}
      >
        <div className="relative max-w-4xl max-h-[90vh]" onClick={e => e.stopPropagation()}>
          <img src={zoomImg} className="max-w-full max-h-[85vh] object-contain rounded-xl border border-violet-900/40 shadow-2xl" alt="Enlarged Profile Pic" referrerPolicy="no-referrer" />
          <button 
            onClick={() => setZoomImg(null)}
            className="absolute -top-3 -right-3 h-10 w-10 flex items-center justify-center rounded-full bg-slate-900 hover:bg-slate-800 border-2 border-slate-700 text-slate-300 hover:text-white cursor-pointer transition shadow-2xl"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  };

  // B. Loading status
  if (licensed === null) {
    return (
      <div className="relative min-h-screen bg-[#02020a] text-slate-100 font-sans flex flex-col items-center justify-center p-6 select-none">
        <TwinklingStars />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center flex flex-col items-center gap-4 py-8 px-10 bg-slate-900/60 border border-violet-950/65 rounded-2xl backdrop-blur-md shadow-2xl max-w-sm w-full"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-violet-600 rounded-full blur-xl opacity-40 animate-pulse" />
            <img 
              src="https://ucarecdn.com/77ed921e-f330-4832-bf2d-3479425f8fb9/-/quality/better/-/format/png/ittech%20brothers%20hub.png" 
              className="h-20 w-20 rounded-full border border-violet-500 relative p-1 bg-black/40 animate-pulse"
              alt="ITBH Logo"
            />
          </div>
          <div className="mt-4 flex items-center gap-2.5 font-sans">
            <RotateCw className="h-4 w-4 text-violet-400 animate-spin" />
            <p className="text-xs font-bold text-slate-200 tracking-wide">Verifying License Status...</p>
          </div>
          <p className="text-[10px] text-slate-500 font-mono italic">IT TECH BROTHERS HUB SECURITY</p>
        </motion.div>
      </div>
    );
  }

  // C. Unverified client Gate
  if (!licensed && !adminLoggedIn) {
    return (
      <div className="relative min-h-screen bg-[#03030d] text-slate-100 py-12 px-4 font-sans antialiased overflow-x-hidden flex items-center justify-center">
        <TwinklingStars />
        <WatermarkManager />
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-xl w-full bg-slate-950/80 border border-slate-900 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-2xl overflow-hidden"
        >
          {/* Top aesthetic color bar */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-600 via-pink-500 to-indigo-600" />
          
          {/* Brand branding panel */}
          <div className="text-center mb-6">
            <div className="inline-block relative group mb-3">
              <div className="absolute inset-0 bg-violet-650 rounded-full blur-lg opacity-40 group-hover:opacity-70 transition duration-500" />
              <img 
                src="https://ucarecdn.com/77ed921e-f330-4832-bf2d-3479425f8fb9/-/quality/better/-/format/png/ittech%20brothers%20hub.png" 
                alt="IT Tech Brothers Hub Logo" 
                className="relative h-16 w-16 mx-auto rounded-full border border-violet-500 bg-black/40 p-1"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-indigo-400 uppercase select-none">
              Security Authentication Gate
            </h1>
            <p className="text-[10px] font-black tracking-widest text-[#a78bfa] uppercase">
              IT TECH BROTHERS HUB
            </p>
          </div>

          {/* Running Clock displays "live time DAKA JABEY SEI TA add koro" */}
          <div className="mb-6 rounded-xl border border-violet-550/20 bg-violet-950/10 px-4 py-2.5 flex items-center justify-between text-xs font-mono select-none">
            <span className="flex items-center gap-1 text-violet-300 font-semibold uppercase">
              <Clock className="h-3.5 w-3.5 text-violet-400 animate-spin" style={{ animationDuration: '6s' }} />
              Live System Time
            </span>
            <span className="text-sky-300 font-black text-sm pr-2 bg-slate-950/60 py-0.5 px-2 rounded border border-slate-900 tracking-wider">
              {liveTime}
            </span>
          </div>

          {/* Alert explaining direct lock is mandatory */}
          <div className="mb-6 rounded-xl border border-slate-850 bg-slate-900/10 p-3.5 flex items-start gap-3">
            <Lock className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
            <div className="text-[11px] leading-relaxed text-slate-300 font-medium text-left">
              To secure access, this generator interface is locked with a License Key. Direct access is denied. You must obtain an active License Key from admin Aushru Khan to proceed.
            </div>
          </div>

          {/* Tabs switch */}
          <div className="flex border-b border-slate-900 gap-px mb-6 bg-slate-950 p-1 rounded-lg border">
            <button
              onClick={() => {
                setActiveTab('verify');
                setLicenseCheckingError(null);
                setFormError(null);
              }}
              className={`flex-1 py-1.5 rounded-md font-bold text-xs font-sans tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'verify'
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
              }`}
            >
              <Key className="h-3 w-3" />
              Verify License Key
            </button>
            <button
              onClick={() => {
                setActiveTab('request');
                setLicenseCheckingError(null);
                setFormError(null);
              }}
              className={`flex-1 py-1.5 rounded-md font-bold text-xs font-sans tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'request'
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
              }`}
            >
              <User className="h-3 w-3" />
              Request License Key
            </button>
          </div>

          {/* Tab 1: Verify license logic */}
          {activeTab === 'verify' && (
            <div className="space-y-6 animate-in fade-in-40 duration-200">
              <div className="space-y-2 text-left">
                <label className="block text-[11px] font-bold text-slate-300 uppercase">
                  Registered License Key Entrance
                </label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    value={licenseKeyInput}
                    onChange={(e) => setLicenseKeyInput(e.target.value)}
                    placeholder="ITBH-XXXXX-XX-DD-MM-YY"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-650 outline-none focus:border-violet-500 transition-all font-mono tracking-wider uppercase"
                  />
                </div>
                <p className="text-[10px] text-slate-500 font-medium leading-normal">
                  The license key must be specifically registered and matched to your unique client device.
                </p>
              </div>

              {licenseCheckingError && (
                <div className="rounded-xl border border-red-950 bg-red-950/15 p-3 text-xs text-red-400 flex items-start gap-2 animate-pulse text-left">
                  <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span className="font-semibold leading-normal">{licenseCheckingError}</span>
                </div>
              )}

              <button
                onClick={() => handleVerifyLicense()}
                className="w-full py-3 px-6 rounded-xl font-black text-xs uppercase tracking-widest text-white transition-all bg-gradient-to-r from-violet-600 via-pink-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 hover:scale-[1.01] shadow-lg cursor-pointer animate-pulse"
              >
                Verify & Activate License Key
              </button>

              {/* Hardware ID visual info box to let them send to admin */}
              <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-3.5 text-left">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider block">SUPPORT & INFO DESK</span>
                <p className="text-[10.5px] text-slate-350 leading-relaxed mt-1">
                  Your unique computer hardware profile ID is displayed below. Copy and send this ID to administrator Aushru Khan to get your custom generated license key.
                </p>
                <div className="flex items-center justify-between mt-3 gap-2 bg-slate-900/60 p-2 rounded border border-slate-850">
                  <code className="text-xs font-mono font-black text-violet-400 select-all truncate">{hwid}</code>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(hwid);
                      alert("Hardware Profile ID copied successfully!");
                    }}
                    className="text-[10px] font-black shrink-0 text-slate-300 hover:text-white px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded cursor-pointer transition-all hover:bg-slate-900"
                  >
                    Copy HWID
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Apply request details */}
          {activeTab === 'request' && (
            <div className="space-y-5 animate-in fade-in-40 duration-200">
              {/* Show request current state if it is submitted */}
              {requestStatus ? (
                <div className="p-4 rounded-xl border border-slate-900 bg-slate-950/70 text-center space-y-4">
                  {requestStatus.status === "PENDING" && (
                    <div className="space-y-4 text-center py-2">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">
                        <Clock className="h-6 w-6 animate-pulse" />
                      </div>
                      <h3 className="text-base font-bold text-slate-100">Your Request is Pending</h3>
                      <p className="text-[11.5px] text-slate-350 leading-relaxed max-w-sm mx-auto">
                        Your request from Device ID (<span className="text-violet-400 font-mono font-black">{hwid}</span>) is actively logged. Administrator Aushru Khan will verify your details and activate your key shortly.
                      </p>
                      <div className="bg-slate-950/60 border border-slate-850 rounded-xl p-3.5 flex gap-4 text-left max-w-sm mx-auto items-center">
                        {requestStatus.photo && (
                          <img 
                            src={requestStatus.photo} 
                            alt={requestStatus.fullName} 
                            onClick={() => setZoomImg(requestStatus.photo)}
                            className="h-14 w-14 object-cover rounded-full border border-slate-750 cursor-zoom-in hover:scale-105 transition-all shadow-md shrink-0 bg-black/30"
                          />
                        )}
                        <div className="text-xs space-y-0.5 truncate flex-1">
                          <p className="font-bold text-slate-200 truncate">Name: {requestStatus.fullName}</p>
                          <p className="text-slate-400 truncate">Mobile: {requestStatus.contactNumber}</p>
                          <p className="text-slate-400 truncate">Email: {requestStatus.email}</p>
                        </div>
                      </div>
                      <p className="text-[9px] text-slate-500 font-mono">Submitted Time: {new Date(requestStatus.createdAt).toLocaleString()}</p>
                    </div>
                  )}

                  {requestStatus.status === "REJECTED" && (
                    <div className="space-y-4 text-center py-2">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 text-red-400">
                        <AlertTriangle className="h-6 w-6 animate-bounce" />
                      </div>
                      <h3 className="text-base font-bold text-red-400">Registration Request Rejected</h3>
                      <p className="text-xs text-slate-350 leading-relaxed max-w-sm mx-auto">
                        Your license application details were rejected by the administrator. Please update and re-submit your registration request with valid information.
                      </p>
                      <button
                        onClick={async () => {
                          if (window.confirm("Are you sure you want to delete this pending/rejected status and submit a new request?")) {
                            await fetch('/api/admin/delete', {
                              method: 'POST',
                              headers: {
                                'Content-Type': 'application/json',
                                'x-admin-username': 'aushrukhanitbh',
                                'x-admin-password': 'KHANN@1519?.AUSHRU'
                              },
                              body: JSON.stringify({ id: requestStatus.id })
                            });
                            setRequestStatus(null);
                          }
                        }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 font-bold rounded-xl cursor-pointer"
                      >
                        Re-register Request
                      </button>
                    </div>
                  )}

                  {requestStatus.status === "APPROVED" && (
                    <div className="space-y-4 text-center py-2 animate-pulse">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <h3 className="text-base font-bold text-emerald-400">Request Approved!</h3>
                      <p className="text-xs text-slate-350 leading-relaxed max-w-sm mx-auto">
                        Your license key has been successfully issued. Copy the license key below and enter it in the "Verify License Key" portal.
                      </p>
                      <div className="bg-slate-950/80 border border-slate-850 rounded-xl p-3.5 max-w-sm mx-auto">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block mb-1">Active Generated License Key</span>
                        <code className="text-sm font-mono font-black text-emerald-400 block break-all select-all">{requestStatus.key}</code>
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(requestStatus.key);
                            alert("License key copied to clipboard!");
                          }}
                          className="text-[10px] font-black text-slate-300 hover:text-white px-2.5 mt-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded cursor-pointer inline-flex items-center gap-1 hover:bg-slate-850"
                        >
                          Copy License Key
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmitRequest} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase text-slate-300">1. Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                      <input
                        type="text"
                        value={requestName}
                        onChange={(e) => setRequestName(e.target.value)}
                        placeholder="Enter your authentic full name"
                        required
                        className="w-full bg-slate-955 border border-slate-850 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase text-slate-300">2. Valid Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                      <input
                        type="email"
                        value={requestEmail}
                        onChange={(e) => setRequestEmail(e.target.value)}
                        placeholder="Enter your active email address (e.g., info@gmail.com)"
                        required
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-violet-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase text-slate-300">3. Contact Mobile Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                      <input
                        type="tel"
                        value={requestContact}
                        onChange={(e) => setRequestContact(e.target.value)}
                        placeholder="Enter your active mobile phone number"
                        required
                        className="w-full bg-slate-955 border border-slate-850 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-violet-500 font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 font-sans">
                    <label className="block text-[10.5px] font-bold uppercase text-slate-300">4. Profile Photo Upload</label>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-8">
                        <label className="flex flex-col items-center justify-center border border-dashed border-slate-800 bg-slate-950/40 rounded-xl p-3 cursor-pointer hover:bg-slate-900/40 hover:border-violet-500/80 transition-all text-center">
                          <Upload className="h-5 w-5 text-violet-400 mb-1" />
                          <span className="text-[10px] text-slate-400 font-bolder">Choose image file (under 8MB)</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            required
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div className="sm:col-span-4 flex justify-center">
                        {requestPhoto ? (
                          <div className="relative group rounded-lg overflow-hidden border border-slate-700 h-16 w-16 bg-slate-950 flex items-center justify-center">
                            <img src={requestPhoto} alt="Preview" className="h-full w-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setRequestPhoto('')}
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-red-400 text-[10px] font-bold transition-opacity cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <div className="h-16 w-16 rounded-lg border border-slate-800 flex items-center justify-center bg-slate-900/30 text-slate-600">
                            <Image className="h-6 w-6 stroke-[1.5]" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-900 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">5. Hardware Profile Identifier (HWID)</span>
                    <p className="text-[11px] font-mono font-bold text-violet-400 mt-0.5 truncate select-none">{hwid}</p>
                  </div>

                  {formError && (
                    <div className="text-xs text-red-400 bg-red-950/10 border border-red-950 p-3 rounded-lg font-bold flex gap-1.5 items-center">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {formSuccessMessage && (
                    <div className="text-xs text-emerald-400 bg-emerald-950/10 border border-emerald-950 p-3 rounded-lg font-bold font-sans">
                      {formSuccessMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={requestSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md disabled:opacity-50 font-sans"
                  >
                    {requestSubmitting ? "Submitting Details..." : "Submit Registration Request"}
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-900 flex justify-between items-center select-none">
            <span className="text-[10px] text-slate-600 font-mono">Developed by Aushru Khan</span>
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className="text-[10.5px] font-bold text-slate-400 hover:text-[#a78bfa] flex items-center gap-1 transition-all cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-violet-400 font-sans" />
              Administrator Gateway
            </button>
          </div>

          {isAdminMode && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 border border-slate-900 bg-slate-950 rounded-xl space-y-3.5 text-left"
            >
              <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2">
                <ShieldCheck className="h-4 w-4 text-violet-400" />
                <span className="text-xs font-bold text-slate-200">Admin Dashboard Authentication</span>
              </div>
              <form onSubmit={handleAdminLogin} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1 font-sans">Username</label>
                    <input
                      type="text"
                      value={adminUsernameInput}
                      onChange={(e) => setAdminUsernameInput(e.target.value)}
                      placeholder="Username"
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1 font-sans">Password</label>
                    <input
                      type="password"
                      value={adminPasswordInput}
                      onChange={(e) => setAdminPasswordInput(e.target.value)}
                      placeholder="Password"
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                {adminError && <p className="text-[10px] font-bold text-red-500 mt-1">{adminError}</p>}

                <div className="flex gap-2 justify-end col-span-2 pt-1 font-sans">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAdminMode(false);
                      setAdminError(null);
                    }}
                    className="px-2.5 py-1 text-[10px] font-bold text-slate-400 border border-slate-800 rounded hover:bg-slate-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={adminLoading}
                    className="px-4 py-1 text-[10px] font-bold text-white bg-violet-600 hover:bg-violet-750 rounded shadow cursor-pointer uppercase tracking-wider"
                  >
                    {adminLoading ? "Authenticating..." : "Admin Login"}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {renderZoomOverlay()}
        </motion.div>
      </div>
    );
  }

  // D. Fully functional Admin Control Workspace (If Admin logged in explicitly)
  if (adminLoggedIn && !licensed) {
    const filteredLicenses = adminLicenses.filter(lic => {
      const q = adminSearchText.toLowerCase().trim();
      if (!q) return true;
      return (
        (lic.fullName || '').toLowerCase().includes(q) ||
        (lic.email || '').toLowerCase().includes(q) ||
        (lic.contactNumber || '').toLowerCase().includes(q) ||
        (lic.hardwareId || '').toLowerCase().includes(q) ||
        (lic.key || '').toLowerCase().includes(q)
      );
    });

    const pendingCount = adminLicenses.filter(l => l.status === 'PENDING').length;
    const approvedCount = adminLicenses.filter(l => l.status === 'APPROVED').length;
    const rejectedCount = adminLicenses.filter(l => l.status === 'REJECTED').length;

    return (
      <div className="relative min-h-screen bg-[#03030d] text-slate-100 pb-16 font-sans antialiased overflow-x-hidden selection:bg-indigo-650 selection:text-white">
        <TwinklingStars />
        <WatermarkManager />
        
        {/* Admin Header */}
        <div className="relative z-10 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-4 mb-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left Brand Identity */}
            <div className="flex items-center gap-3">
              <img 
                src="https://ucarecdn.com/77ed921e-f330-4832-bf2d-3479425f8fb9/-/quality/better/-/format/png/ittech%20brothers%20hub.png" 
                className="h-12 w-12 rounded-full border border-violet-500/80 p-0.5" 
                alt="Logo"
              />
              <div className="text-left font-sans">
                <h1 className="text-sm font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400 tracking-wider">
                  ITBH ADMINISTRATIVE ENGINE
                </h1>
                <p className="text-[10px] text-slate-400 font-mono">Control Desk &bull; Live Key Management Portal</p>
              </div>
            </div>

            {/* Central Clock */}
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-850 py-1 px-3.5 rounded-lg text-xs text-slate-350 select-none">
              <span className="h-2 w-2 rounded-full bg-violet-550 animate-ping inline-block" />
              <span className="font-bold tracking-wide font-sans">System Time:</span>
              <span className="text-sky-300 font-mono font-black">{liveTime}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 font-sans">
              <button
                onClick={() => {
                  setLicensed(true); // Treat admin as verified
                  setLicenseObj({
                    fullName: "Admin Aushru Khan",
                    email: "aushrukhan@itbh.com",
                    contactNumber: "+8801519000000",
                    hardwareId: hwid,
                    key: "ADMINISTRATOR-BYPASS-GATEWAY",
                    status: "APPROVED"
                  });
                }}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-650 hover:bg-indigo-700 text-white font-semibold text-xs uppercase cursor-pointer"
              >
                Go to Workspace
              </button>
              <button
                onClick={() => {
                  setAdminLoggedIn(false);
                  sessionStorage.removeItem('itbh_admin_token');
                }}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-red-400 hover:text-red-300 hover:bg-red-950/20 cursor-pointer"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Manual Key Creation and stats */}
          <div className="lg:col-span-4 flex flex-col gap-6 font-sans">
            
            {/* Quick stats panel */}
            <div className="rounded-2xl border border-slate-900 bg-slate-950/60 p-5 backdrop-blur-md grid grid-cols-3 gap-2.5 text-center">
              <div className="bg-slate-900/60 border border-slate-850 rounded-xl p-2.5">
                <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1">Total</span>
                <span className="text-lg font-black text-white">{adminLicenses.length}</span>
              </div>
              <div className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-2.5 text-yellow-400">
                <span className="text-[10px] text-yellow-500/80 font-bold block uppercase mb-1">Pending</span>
                <span className="text-lg font-black">{pendingCount}</span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-2.5 text-emerald-450">
                <span className="text-[10px] text-emerald-500/80 font-bold block uppercase mb-1">Active</span>
                <span className="text-lg font-black">{approvedCount}</span>
              </div>
            </div>

            {/* Form manually minting license */}
            <div className="rounded-2xl border border-slate-900 bg-slate-950/60 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-900 pb-3">
                <PlusCircle className="h-4 w-4 text-violet-400" />
                <span className="text-xs font-black uppercase text-slate-200">Generate Key Manually</span>
              </div>

              <form onSubmit={handleCreateManualLicense} className="space-y-3.5 text-left">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="e.g. John Doe"
                    required
                    className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    value={manualEmail}
                    onChange={(e) => setManualEmail(e.target.value)}
                    placeholder="email@example.com"
                    required
                    className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Mobile Contact Phone</label>
                  <input
                    type="text"
                    value={manualContact}
                    onChange={(e) => setManualContact(e.target.value)}
                    placeholder="e.g. +12345678"
                    required
                    className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hardware ID (HWID)</label>
                  <input
                    type="text"
                    value={manualHWID}
                    onChange={(e) => setManualHWID(e.target.value)}
                    placeholder="HWID-XXXX-XXXX-XXXX"
                    required
                    className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500 font-mono uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Validity Period</label>
                    <select
                      value={manualExpiryMonths}
                      onChange={(e) => setManualExpiryMonths(e.target.value)}
                      className="w-full bg-slate-905 border border-slate-850 rounded px-2 py-1.5 text-xs text-white cursor-pointer"
                    >
                      <option value="1">1 Month</option>
                      <option value="3">3 Months</option>
                      <option value="6">6 Months</option>
                      <option value="12">1 Year (12 Months)</option>
                      <option value="24">2 Years (24 Months)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Profile Photo (URL)</label>
                    <input
                      type="text"
                      value={manualPhoto}
                      onChange={(e) => setManualPhoto(e.target.value)}
                      placeholder="Optional image URL"
                      className="w-full bg-slate-900 border border-slate-850 rounded px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                {manualError && <p className="text-[11px] font-bold text-red-400">{manualError}</p>}
                {manualSuccess && <p className="text-[11px] font-bold text-emerald-400 bg-emerald-950/20 p-2.5 border border-emerald-900 rounded">{manualSuccess}</p>}

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-violet-650 to-indigo-650 hover:from-violet-700 hover:to-indigo-700 hover:scale-[1.01] rounded text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-md mt-2 transition-all font-sans"
                >
                  Generate Pre-approved License
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Licensing Database Directory */}
          <div className="lg:col-span-8 space-y-6 text-left">
            
            <div className="rounded-2xl border border-slate-900 bg-slate-950/60 p-5 backdrop-blur-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-900 pb-4">
                <div className="text-left font-sans">
                  <h3 className="text-sm font-black uppercase text-slate-100 flex items-center gap-1.5">
                    <Database className="h-4 w-4 text-violet-400" />
                    APPLICANTS & ACTIVE LICENSES DATABASE
                  </h3>
                  <p className="text-[11px] text-slate-400">Validate and maintain client information stored in the secure database</p>
                </div>
                
                {/* Local search engine */}
                <div className="relative min-w-xxs shrink-0 font-sans">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={adminSearchText}
                    onChange={(e) => setAdminSearchText(e.target.value)}
                    placeholder="Search by name, email, mobile, or HWID..."
                    className="w-full bg-slate-900/80 border border-slate-850 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-550 outline-none focus:border-violet-500 font-sans"
                  />
                </div>
              </div>

              {/* Grid or Table listing directory */}
              {filteredLicenses.length === 0 ? (
                <div className="text-center py-12 bg-slate-900/10 border border-dashed border-slate-850 rounded-xl">
                  <p className="text-xs text-slate-500 font-sans">No applicant or license data found matching your query.</p>
                </div>
              ) : (
                <div className="space-y-4 font-sans">
                  {filteredLicenses.map((lic) => (
                    <div 
                      key={lic.id} 
                      className={`rounded-xl border p-4 text-left transition-all relative overflow-hidden bg-slate-950/90 ${
                        lic.status === 'PENDING' 
                          ? 'border-yellow-600/30 shadow-md shadow-yellow-950/5' 
                          : lic.status === 'REJECTED' 
                          ? 'border-red-950/40 bg-slate-950/40' 
                          : 'border-slate-900'
                      }`}
                    >
                      {/* Top status flag representation inside database and site */}
                      <span className={`absolute top-0 right-0 px-3 py-1 text-[9px] font-black uppercase rounded-bl-lg select-none ${
                        lic.status === 'APPROVED' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-l border-b border-emerald-950/20' 
                          : lic.status === 'REJECTED' 
                          ? 'bg-red-500/10 text-red-400' 
                          : 'bg-yellow-500/10 text-yellow-450 border-l border-b border-yellow-950/20 animate-pulse'
                      }`}>
                        {lic.status === 'APPROVED' ? 'APPROVED' : lic.status === 'REJECTED' ? 'REJECTED' : 'PENDING'}
                      </span>

                      <div className="flex flex-col sm:flex-row gap-5 items-start">
                        {/* Profile Photo */}
                        <div className="relative shrink-0 select-none">
                          {lic.photo ? (
                            <img 
                              src={lic.photo} 
                              alt={lic.fullName} 
                              onClick={() => setZoomImg(lic.photo)}
                              className="h-16 w-16 object-cover rounded-xl border border-slate-800 cursor-zoom-in hover:scale-105 transition-all shadow-md bg-black/35"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="h-16 w-16 rounded-xl border border-slate-800 flex items-center justify-center bg-slate-900 text-slate-400">
                              <User className="h-8 w-8 stroke-[1.25]" />
                            </div>
                          )}
                          <div className="absolute inset-x-0 -bottom-2 flex justify-center">
                            <span className="text-[8px] font-mono select-all bg-slate-900 border border-slate-800 px-1 py-0.2 px-1.5 rounded-full text-slate-400 font-extrabold tracking-tighter">
                              {lic.id}
                            </span>
                          </div>
                        </div>

                        {/* Customer Info */}
                        <div className="flex-1 space-y-1.5 min-w-0">
                          <div>
                            <span className="text-xs font-black text-slate-100 flex items-center gap-1">
                              {lic.fullName}
                              {lic.status === 'APPROVED' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 fill-emerald-455/10" />}
                            </span>
                            <div className="flex flex-wrap items-center gap-x-3 text-[10.5px] text-slate-400 font-medium font-sans">
                              <span className="flex items-center gap-0.5 truncate">
                                <Mail className="h-3 w-3 text-slate-500 shrink-0" />
                                {lic.email}
                              </span>
                              <span className="flex items-center gap-0.5 font-mono truncate">
                                <Phone className="h-3 w-3 text-slate-500 shrink-0" />
                                {lic.contactNumber}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2 border-t border-slate-900 text-[10.5px]">
                            <div>
                              <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wider">Device Hardware Profile (HWID)</span>
                              <code className="font-mono text-violet-400 select-all font-black break-all">{lic.hardwareId}</code>
                            </div>
                            <div>
                              <span className="text-slate-500 block text-[9px] uppercase font-bold tracking-wider">Registration Date (Submitted Time)</span>
                              <span className="text-slate-350 font-sans font-bold">{new Date(lic.createdAt).toLocaleString()}</span>
                            </div>
                          </div>

                          {/* Approved Details layout */}
                          {lic.status === 'APPROVED' && (
                            <div className="mt-3 bg-slate-900 p-2.5 rounded-lg border border-slate-850 flex flex-wrap items-center justify-between gap-2.5">
                              <div className="space-y-0.5 min-w-xs flex-1">
                                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest block font-sans">Active License Key</span>
                                <code className="text-xs font-mono font-black text-emerald-400 select-all break-all block">{lic.key}</code>
                              </div>
                              <div className="shrink-0 text-left text-[10px] font-sans">
                                <span className="text-slate-500 block uppercase font-bold tracking-wider text-[8.5px]">Expiration Date</span>
                                <span className="text-sky-305 font-black font-mono block">
                                  {lic.expiresAt ? new Date(lic.expiresAt).toLocaleDateString() : 'Lifetime'}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action blocks row */}
                      <div className="mt-4 pt-3.5 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 select-none text-sans font-semibold">
                        <div className="flex items-center gap-2">
                          {lic.status === 'PENDING' && (
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-slate-450 font-bold font-sans">Validity:</span>
                              <select 
                                id={`months-val-${lic.id}`} 
                                defaultValue="12"
                                className="bg-slate-900 border border-slate-800 text-[10px] font-bold py-1 px-1.5 rounded text-white cursor-pointer"
                              >
                                <option value="1">1 Month</option>
                                <option value="3">3 Months</option>
                                <option value="6">6 Months</option>
                                <option value="12">1 Year (12 Months)</option>
                                <option value="24">2 Years (24 Months)</option>
                              </select>
                              <button
                                onClick={() => {
                                  const selectEl = document.getElementById(`months-val-${lic.id}`) as HTMLSelectElement;
                                  handleApproveRequest(lic.id, selectEl ? selectEl.value : "12");
                                }}
                                className="px-3.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] uppercase rounded transition cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleRejectRequest(lic.id)}
                                className="px-3.5 py-1 bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 font-medium text-[10px] uppercase rounded transition cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          )}

                          {lic.status === 'APPROVED' && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(lic.key);
                                  alert("License key copied to clipboard!");
                                }}
                                className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-[10px] uppercase rounded flex items-center gap-1 transition cursor-pointer"
                              >
                                <Copy className="h-3 w-3" />
                                Copy Key
                              </button>
                            </div>
                          )}
                        </div>

                        <div>
                          <button
                            onClick={() => handleDeleteLicense(lic.id)}
                            className="px-2.5 py-1 rounded text-red-500 hover:text-white bg-red-950/10 hover:bg-red-650 border border-red-950/30 font-black text-[10px] uppercase transition cursor-pointer flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {renderZoomOverlay()}
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#03030d] text-slate-100 pb-16 font-sans antialiased overflow-x-hidden selection:bg-indigo-600 selection:text-white">
      {/* Visual background layers */}
      <TwinklingStars />
      <WatermarkManager />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {licenseObj && (
          <div className="mb-8 rounded-2xl border border-emerald-500/20 bg-emerald-950/5 p-4 sm:p-5 backdrop-blur-md shadow-lg shadow-emerald-950/5 relative overflow-hidden select-none animate-in fade-in slide-in-from-top-4 duration-500">
            {/* Ambient background decoration */}
            <div className="absolute -right-24 -bottom-24 h-48 w-48 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-5 relative z-10">
              {/* Profile details */}
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
                <div className="relative group shrink-0">
                  <div className="absolute inset-0 bg-emerald-500 rounded-full blur-md opacity-30 animate-pulse" />
                  {licenseObj.photo ? (
                    <img 
                      src={licenseObj.photo} 
                      alt={licenseObj.fullName} 
                      onClick={() => setZoomImg(licenseObj.photo)}
                      className="relative h-16 w-16 object-cover rounded-full border-2 border-emerald-500 bg-black/40 cursor-zoom-in hover:scale-105 transition-all shadow"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="relative h-16 w-16 rounded-full border-2 border-emerald-500 flex items-center justify-center bg-slate-900 text-slate-300">
                      <User className="h-8 w-8 stroke-[1.25]" />
                    </div>
                  )}
                  {/* Small verified check */}
                  <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-white" title="License Active">
                    <Check className="h-3 w-3 stroke-[3px]" />
                  </div>
                </div>

                <div className="space-y-1 text-left font-sans">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-1.5">
                    <h3 className="text-base font-black text-slate-100 flex items-center gap-1">
                      {licenseObj.fullName}
                    </h3>
                    <span className="inline-flex items-center gap-0.5 bg-emerald-500/10 text-emerald-400 text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-500/20 tracking-wider">
                      ITBH Verified
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3.5 gap-y-0.5 text-xs text-slate-400 font-medium font-mono">
                    <span className="flex items-center gap-0.5">
                      <Mail className="h-3 w-3 text-slate-500" />
                      {licenseObj.email}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Phone className="h-3 w-3 text-slate-500" />
                      {licenseObj.contactNumber}
                    </span>
                  </div>
                </div>
              </div>

              {/* License Key & Expiry */}
              <div className="bg-slate-950/60 border border-slate-855 rounded-xl p-3 max-w-sm w-full md:w-auto text-left flex flex-wrap gap-x-4 gap-y-1 items-center justify-between font-sans">
                <div className="space-y-0.5 text-left">
                  <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block">Your Activated License Key</span>
                  <code className="text-xs font-mono font-black text-emerald-400 select-all block break-all">{licenseObj.key}</code>
                </div>
                <div className="text-right text-[10.5px]">
                  <span className="text-slate-500 block text-[9.5px] uppercase font-bold tracking-wider">Expiration Date</span>
                  <span className="text-sky-300 font-black font-mono">
                    {licenseObj.expiresAt ? new Date(licenseObj.expiresAt).toLocaleDateString() : 'Lifetime'}
                  </span>
                </div>
              </div>

              {/* Live Ticker Clock with glowing animation */}
              <div className="flex flex-col items-center md:items-end justify-center shrink-0">
                <div className="flex items-center gap-1.5 bg-[#03030d] border border-slate-800 py-1.5 px-4 rounded-xl shadow-inner select-none font-sans">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider text-right">LIVE TIME:</span>
                  <span className="text-emerald-450 font-mono text-sm font-black tracking-widest drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">
                    {liveTime}
                  </span>
                </div>
                
                {/* Switchers */}
                <div className="flex items-center gap-2 mt-2 font-sans">
                  {adminLoggedIn && (
                    <button
                      onClick={() => setLicensed(false)} // Switch back to admin panel
                      className="text-[10px] font-black text-indigo-400 hover:text-indigo-350 px-2.5 py-1 bg-indigo-950/15 border border-indigo-900/30 rounded cursor-pointer transition-all"
                    >
                      Admin Panel
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm("Are you sure you want to deactivate your active license sessional verification?")) {
                        localStorage.removeItem('itbh_license_key');
                        setLicensed(false);
                        setLicenseObj(null);
                      }
                    }}
                    className="text-[10px] font-black text-red-400 hover:text-red-300 px-3 py-1 bg-red-950/10 border border-red-900/20 rounded cursor-pointer transition-all flex items-center gap-1 shrink-0"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Header Branding Panel */}
        <header className="mb-8 text-center relative">
          <div className="inline-flex items-center justify-center gap-4 mb-4">
            <div className="relative pointer-events-auto group">
              <div className="absolute inset-x-0 -top-px -bottom-px bg-gradient-to-r from-violet-500 via-[#7c3aed] to-[#ec4899] rounded-full blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
              <img 
                src="https://ucarecdn.com/77ed921e-f330-4832-bf2d-3479425f8fb9/-/quality/better/-/format/png/ittech%20brothers%20hub.png" 
                alt="IT Tech Brothers Hub Logo" 
                className="relative h-20 w-20 rounded-full border-2 border-violet-500/80 p-1 bg-black/50 shadow-2xl transition duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-indigo-400 rgb-pulse-title drop-shadow-sm select-none">
            USER AGENT GENERATOR
          </h1>
          <p className="text-sm font-semibold tracking-widest text-[#a78bfa] uppercase">
            IT TECH BROTHERS HUB
          </p>
          <p className="mt-2 text-xs text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Developed by <span className="text-indigo-400 font-black">Aushru Khan</span> &bull; Features live geolocation tracking &bull; 100% duplicate-free globally utilizing local server database &bull; Staggered animation triggers &bull; Custom upgraded operating versions.
          </p>
        </header>

        {/* Live Location and Telemetry */}
        <section className="mb-8">
          <GeoIpWidget />
        </section>

        {/* Dynamic Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Step 1 Card: Devices selection and Custom OS Overrides */}
            <div className="rounded-2xl border border-violet-950/60 bg-slate-900/40 p-6 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-950/60 border border-violet-900/40 text-[#a78bfa]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    Step 1 — Device Type & Custom OS Engine
                  </h2>
                  <p className="text-xs text-slate-400">
                    Select multiple device platforms and input custom operating system version parameters for targeted generation.
                  </p>
                </div>
              </div>

              {/* Grid of Devices Toggle Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                {DEVICES.map((dev) => {
                  const isSelected = selectedDevices.includes(dev.id);
                  return (
                    <button
                      key={dev.id}
                      onClick={() => handleToggleDevice(dev.id)}
                      className={`relative overflow-hidden cursor-pointer flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 ${
                        isSelected 
                          ? 'border-violet-500 bg-violet-950/20 shadow-lg shadow-violet-950/30 text-white' 
                          : 'border-slate-800/80 bg-slate-950/30 text-slate-400 hover:bg-slate-900/30'
                      } ${dev.color}`}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-[10px] text-white">
                          <Check className="h-2.5 w-2.5 stroke-[3px]" />
                        </div>
                      )}
                      
                      {/* Font-awesome rendering mimicking previous aesthetics */}
                      <span className="p-1">
                        <i className={`${dev.icon} text-2xl mb-1`} />
                      </span>
                      
                      <span className="text-xs font-bold leading-none mt-1">{dev.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Operating System Inputs Block */}
              <div className="border-t border-slate-800/50 pt-5 mt-5">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-350 flex items-center gap-1.5 mb-3">
                  <Settings className="h-3.5 w-3.5 text-violet-400" />
                  Custom Upgrade OS Version Inputs
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedDevices.includes('android') && (
                    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <label className="block text-[10px] font-bold uppercase text-emerald-400 mb-1">Android Version</label>
                      <input 
                        type="text" 
                        value={customOSVersions.android}
                        onChange={(e) => setCustomOSVersions({ ...customOSVersions, android: e.target.value })}
                        className="w-full bg-slate-900 rounded border border-slate-750 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                        placeholder="e.g., 15.0 or 16"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">Specify custom Android OS value</p>
                    </div>
                  )}

                  {selectedDevices.includes('iphone') && (
                    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <label className="block text-[10px] font-bold uppercase text-purple-400 mb-1">iOS Version</label>
                      <input 
                        type="text" 
                        value={customOSVersions.iphone}
                        onChange={(e) => setCustomOSVersions({ ...customOSVersions, iphone: e.target.value })}
                        className="w-full bg-slate-900 rounded border border-slate-750 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                        placeholder="e.g., 18.4.1"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">iOS version parameter for iPhone</p>
                    </div>
                  )}

                  {selectedDevices.includes('ipad') && (
                    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <label className="block text-[10px] font-bold uppercase text-indigo-400 mb-1">iPadOS Version</label>
                      <input 
                        type="text" 
                        value={customOSVersions.ipad}
                        onChange={(e) => setCustomOSVersions({ ...customOSVersions, ipad: e.target.value })}
                        className="w-full bg-slate-900 rounded border border-slate-750 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                        placeholder="e.g., 18.6"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">iPadOS version configuration</p>
                    </div>
                  )}

                  {selectedDevices.includes('windows') && (
                    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <label className="block text-[10px] font-bold uppercase text-sky-400 mb-1">Windows OS</label>
                      <input 
                        type="text" 
                        value={customOSVersions.windows}
                        onChange={(e) => setCustomOSVersions({ ...customOSVersions, windows: e.target.value })}
                        className="w-full bg-slate-900 rounded border border-slate-750 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                        placeholder="e.g., 10.0; Win64; x64"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">Windows NT architecture representation</p>
                    </div>
                  )}

                  {selectedDevices.includes('macos') && (
                    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
                      <label className="block text-[10px] font-bold uppercase text-slate-300 mb-1">macOS version</label>
                      <input 
                        type="text" 
                        value={customOSVersions.macos}
                        onChange={(e) => setCustomOSVersions({ ...customOSVersions, macos: e.target.value })}
                        className="w-full bg-slate-900 rounded border border-slate-750 px-2.5 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all placeholder:text-slate-600"
                        placeholder="e.g., 15_0 or 14_2_1"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">macOS system version format</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Sub-Models pickers based on selected devices */}
              {selectedDevices.length > 0 && (
                <div className="border-t border-slate-800/50 pt-5 mt-5">
                  <span className="text-xs uppercase font-bold tracking-wider text-slate-350 flex items-center gap-1.5 mb-3">
                    <Shuffle className="h-3.5 w-3.5 text-[#a78bfa]" />
                    Specific Models Multi-Picker (Optional)
                  </span>

                  <div className="space-y-4">
                    {selectedDevices.map((devId) => {
                      const allList = 
                        devId === 'iphone' ? IPHONE_MODELS :
                        devId === 'ipad' ? IPAD_MODELS :
                        devId === 'android' ? ANDROID_MODELS :
                        devId === 'windows' ? WINDOWS_MODELS : MACOS_MODELS;
                        
                      const filteredList = getFilteredModels(devId);
                      const activeModels = selectedModels[devId];

                      return (
                        <div key={devId} className="bg-slate-950/40 rounded-xl border border-slate-850/60 p-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-bold leading-none text-slate-200 capitalize flex items-center gap-1.5">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-500" />
                              {devId} Models ({activeModels.length > 0 ? `${activeModels.length} selected` : 'Random'})
                            </span>
                            
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => handleSelectAllModels(devId, allList)}
                                className="text-[10px] font-bold text-violet-400 hover:text-violet-300 select-none cursor-pointer"
                              >
                                Select All
                              </button>
                              <span className="text-slate-700 text-xs">|</span>
                              <button 
                                onClick={() => handleClearModels(devId)}
                                className="text-[10px] font-bold text-slate-400 hover:text-slate-350 select-none cursor-pointer"
                              >
                                Clear All (Randomize)
                              </button>
                            </div>
                          </div>

                          {/* Filter Search Input */}
                          <div className="relative mb-3">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-500 pointer-events-none" />
                            <input 
                              type="text"
                              value={modelSearch[devId]}
                              onChange={(e) => setModelSearch({ ...modelSearch, [devId]: e.target.value })}
                              placeholder={`Filter ${devId} models...`}
                              className="w-full bg-slate-900 border border-slate-800/80 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-300 outline-none focus:border-violet-500 transition-all font-sans"
                            />
                          </div>

                          {/* Models Grid list */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-36 overflow-y-auto pr-1">
                            {filteredList.map((m) => {
                              const isChecked = activeModels.includes(m.id);
                              return (
                                <button
                                  key={m.id}
                                  onClick={() => handleToggleModel(devId, m.id)}
                                  className={`text-left p-1.5 rounded text-[11px] font-medium border cursor-pointer truncate transition-all ${
                                    isChecked 
                                      ? 'bg-violet-950/35 text-violet-200 border-violet-800/60 font-semibold' 
                                      : 'bg-slate-900/40 text-slate-400 border-slate-850 hover:bg-slate-900/80 hover:text-slate-300'
                                  }`}
                                  title={`${m.name} (${m.id})`}
                                >
                                  {isChecked ? '✓ ' : ''}{m.name}
                                </button>
                              );
                            })}
                            {filteredList.length === 0 && (
                              <p className="text-[11px] text-slate-600 italic py-2 col-span-full">No active matching configurations</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Step 2 Card: Browsers / Target Client Applications */}
            <div className="rounded-2xl border border-violet-950/60 bg-slate-900/40 p-6 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-950/60 border border-violet-900/40 text-[#a78bfa]">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    Step 2 — Browser & Secure App Selector (Multi-Select)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Select target browsers and applications. The system automatically maintains matching build layouts inside user-agents.
                  </p>
                </div>
              </div>

              {/* Grid of Browsers Toggle Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                {BROWSERS.map((br) => {
                  const isSelected = selectedBrowsers.includes(br.id);
                  return (
                    <button
                      key={br.id}
                      onClick={() => handleToggleBrowser(br.id)}
                      className={`relative overflow-hidden cursor-pointer flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 ${
                        isSelected 
                          ? 'bg-slate-950/50 shadow-md text-white' 
                          : 'border-slate-800/80 bg-slate-950/20 text-slate-500 hover:bg-slate-900/30'
                      }`}
                      style={{
                        borderColor: isSelected ? br.color : '',
                        boxShadow: isSelected ? `0 0 14px -3px ${br.color}45` : ''
                      }}
                    >
                      {isSelected && (
                        <div 
                          className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] text-white"
                          style={{ backgroundColor: br.color }}
                        >
                          <Check className="h-2 w-2 stroke-[4px]" />
                        </div>
                      )}
                      
                      <span className="p-1">
                        <i className={`${br.icon} text-xl mb-1`} style={{ color: isSelected ? br.color : '#64748b' }} />
                      </span>
                      
                      <span className="text-[10px] font-bold leading-none mt-1">{br.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Display combinations check status */}
              {currentCombosCount > 1 && (
                <div className="mt-5 rounded-xl border border-indigo-950/40 bg-indigo-950/15 p-3 flex items-center gap-2">
                  <span className="text-[11px] leading-relaxed text-indigo-300">
                    📂 <strong>{currentCombosCount} Distinct Combinations</strong> &bull; Generated User-Agents will automatically loop through the selected target combinations.
                  </span>
                </div>
              )}
            </div>

            {/* Step 3 Card: Advanced Language, Country and Application Settings */}
            <div className="rounded-2xl border border-violet-950/60 bg-slate-900/40 p-6 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-950/60 border border-violet-900/40 text-[#a78bfa]">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    Step 3 — Locale & App Custom Versions
                  </h2>
                  <p className="text-xs text-slate-400">
                    Input custom locale flags and application build versions. These are dynamically compiled into output headers.
                  </p>
                </div>
              </div>

              {/* Advanced Parameters inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Language / Country */}
                <div 
                  ref={dropdownRef}
                  className="rounded-xl border border-slate-800 bg-slate-950/30 p-3.5 flex flex-col justify-between relative"
                >
                  <div className="relative">
                    <label className="block text-xs font-bold uppercase text-[#a78bfa] mb-1.5 flex items-center gap-1">
                      <Languages className="h-3 w-3 text-violet-400" />
                      Client Locale Flag
                    </label>
                    
                    {/* Custom Search Trigger Button/Field */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsCountryOpen(!isCountryOpen);
                        setCountrySearch('');
                      }}
                      className="w-full bg-slate-900 border border-slate-750 rounded px-2.5 py-1.5 text-xs text-left text-white flex items-center justify-between hover:border-violet-500 transition-colors focus:outline-none"
                    >
                      <span className="truncate">
                        {(() => {
                          const c = ALL_COUNTRIES.find(x => x.code === language) || { code: 'bn_BD', name: 'Bangladesh' };
                          return `${c.name} (${c.code})`;
                        })()}
                      </span>
                      <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Highly polished absolute combobox dropdown */}
                    {isCountryOpen && (
                      <div className="absolute left-0 right-0 mt-1.5 z-50 bg-slate-950 border border-slate-755 rounded-xl shadow-2xl p-2.5 animate-in fade-in-50 slide-in-from-top-1 duration-150">
                        {/* Search Input box */}
                        <div className="relative flex items-center mb-2">
                          <Search className="absolute left-2 h-3.5 w-3.5 text-slate-400" />
                          <input
                            type="text"
                            autoFocus
                            placeholder="Type to search 195 countries..."
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            className="w-full bg-slate-900 text-xs text-white placeholder-slate-500 border border-slate-800 rounded pl-7 pr-7 py-1.5 focus:outline-none focus:border-violet-500 font-sans"
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') setIsCountryOpen(false);
                            }}
                          />
                          {countrySearch && (
                            <button
                              type="button"
                              onClick={() => setCountrySearch('')}
                              className="absolute right-2 p-0.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800/30"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>

                        {/* Flat filtered options list with continent grouping badges */}
                        <div className="max-h-52 overflow-y-auto overflow-x-hidden space-y-0.5 custom-scrollbar">
                          {(() => {
                            const term = countrySearch.trim().toLowerCase();
                            const matches = term === ''
                              ? ALL_COUNTRIES
                              : ALL_COUNTRIES.filter(c => 
                                  c.name.toLowerCase().includes(term) || 
                                  c.code.toLowerCase().includes(term) ||
                                  c.continent.toLowerCase().includes(term)
                                );
                            
                            if (matches.length === 0) {
                              return (
                                <div className="text-center py-4 text-slate-500 text-xs font-medium">
                                  No locale matching "{countrySearch}"
                                </div>
                              );
                            }

                            return matches.map((c) => {
                              const isSelected = c.code === language;
                              return (
                                <button
                                  key={c.code}
                                  type="button"
                                  onClick={() => {
                                    setLanguage(c.code);
                                    setIsCountryOpen(false);
                                    setCountrySearch('');
                                  }}
                                  className={`w-full text-left px-2 py-1.5 rounded text-xs transition-colors flex items-center justify-between ${
                                    isSelected 
                                      ? 'bg-violet-950/40 text-violet-300 font-bold border border-violet-800/40' 
                                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                                  }`}
                                >
                                  <div className="flex flex-col truncate pr-1">
                                    <span className="truncate">{c.name}</span>
                                    <span className="text-[9px] text-slate-400 font-mono">{c.code}</span>
                                  </div>
                                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800/60 text-slate-500 shrink-0 capitalize">
                                    {c.continent.replace(/^[^\s]*\s*/, '')}
                                  </span>
                                </button>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2">Sets FBLC or country headers with custom lookup</p>
                </div>

                {/* Batch Size Selection */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/30 p-3.5 flex flex-col justify-between">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#a78bfa] mb-1.5 flex items-center gap-1">
                      <Cpu className="h-3 w-3 text-violet-400" />
                      Batch Size Limit
                    </label>
                    <select
                      value={batchSize}
                      onChange={(e) => setBatchSize(parseInt(e.target.value))}
                      className="w-full bg-slate-900 text-xs rounded border border-slate-750 px-2.5 py-1.5 text-white outline-none focus:border-violet-500 cursor-pointer font-mono"
                    >
                      <option value={1}>1 UA</option>
                      <option value={10}>10 UAs</option>
                      <option value={50}>50 UAs</option>
                      <option value={100}>100 UAs</option>
                      <option value={500}>500 UAs</option>
                      <option value={1000}>1,000 UAs</option>
                      <option value={5000}>5,000 UAs</option>
                      <option value={10000}>10,000 UAs</option>
                    </select>
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2">Total non-duplicate UAs generated</p>
                </div>

                {/* Reset Cache / Developer utilities */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/30 p-3.5 flex flex-col justify-between border-dashed">
                  <div>
                    <label className="block text-xs font-bold uppercase text-red-400 mb-1.5 flex items-center gap-1 select-none">
                      <AlertCircle className="h-3.5 w-3.5 text-red-500" />
                      Isolation Master Wipe
                    </label>
                    <button
                      onClick={handleResetServerCache}
                      className="w-full bg-red-950/20 text-red-400 border border-red-900/50 hover:bg-red-900/20 hover:text-red-300 transition-all rounded py-1 text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear Server Cache
                    </button>
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2">Allow wiping isolation parameters to reuse UAs</p>
                </div>

              </div>

              {/* Custom Application Versions Overrides */}
              <div className="border-t border-slate-800/50 pt-5 mt-5">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-350 flex items-center gap-1.5 mb-3">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  Custom Application Core Versions
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Chrome Engine</label>
                    <input 
                      type="text" 
                      value={customAppVersions.chrome}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, chrome: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Firefox Engine</label>
                    <input 
                      type="text" 
                      value={customAppVersions.firefox}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, firefox: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Safari Version</label>
                    <input 
                      type="text" 
                      value={customAppVersions.safari}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, safari: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Edge Engine</label>
                    <input 
                      type="text" 
                      value={customAppVersions.edge}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, edge: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Opera Engine</label>
                    <input 
                      type="text" 
                      value={customAppVersions.opera}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, opera: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Facebook App</label>
                    <input 
                      type="text" 
                      value={customAppVersions.facebook}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, facebook: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">FB Lite</label>
                    <input 
                      type="text" 
                      value={customAppVersions.facebooklite}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, facebooklite: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Instagram</label>
                    <input 
                      type="text" 
                      value={customAppVersions.instagram}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, instagram: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">X (Twitter)</label>
                    <input 
                      type="text" 
                      value={customAppVersions.twitter}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, twitter: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">LinkedIn</label>
                    <input 
                      type="text" 
                      value={customAppVersions.linkedin}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, linkedin: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1 font-semibold uppercase">Snapchat</label>
                    <input 
                      type="text" 
                      value={customAppVersions.snapchat}
                      onChange={(e) => setCustomAppVersions({ ...customAppVersions, snapchat: e.target.value })}
                      className="w-full bg-slate-900 rounded border border-slate-750 px-2 py-1 text-xs font-mono text-white outline-none focus:border-violet-500 transition-all"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Core Results & Status Analytics Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Action Trigger Card */}
            <div className="rounded-2xl border border-violet-950/60 bg-gradient-to-b from-slate-900/60 to-slate-950/40 p-6 backdrop-blur-md shadow-xl text-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-violet-500 to-indigo-500" />
              
              <h3 className="text-sm font-bold text-[#a78bfa] tracking-widest uppercase mb-1">
                EXECUTION DESK
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-medium">
                Duplicates are intercepted. The server guarantees extreme authentic values.
              </p>

              {/* Big Glow Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full cursor-pointer overflow-hidden py-4 px-6 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-350 disabled:opacity-50 relative group bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 hover:scale-[1.02] shadow-lg shadow-violet-950/50"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 via-pink-500 to-indigo-550 opacity-0 group-hover:opacity-20 transition duration-500 rounded-xl" />
                <span className="relative text-white filter drop-shadow flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Checking uniqueness...
                    </>
                  ) : (
                    'GENERATE UNIQUE BATCH'
                  )}
                </span>
              </button>

              {/* Combinations helper text */}
              <p className="text-[10px] text-slate-500 mt-4 leading-normal font-mono">
                Requested Batch: {batchSize} User Agents &bull; Autoloops combination target sets.
              </p>
            </div>

            {/* Total Generated unique Counter Panel */}
            <div className="rounded-2xl border border-violet-950/60 bg-slate-900/30 p-5 backdrop-blur-md shadow-lg flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-950/60 border border-violet-800/40 text-[#a78bfa]">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#a78bfa]">Server Locked Unique Pool</p>
                <span className="text-2xl font-black text-slate-50 tracking-tight font-mono">
                  {totalUniqueCount.toLocaleString()}
                </span>
                <p className="text-[9px] text-slate-500 mt-0.5 font-medium">UAs marked used. Will never regenerate again.</p>
              </div>
            </div>

            {/* Generation Output Terminal */}
            <div className="rounded-2xl border border-violet-950/60 bg-slate-950/85 p-6 backdrop-blur-md shadow-2xl relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-450 tracking-wider">Output Terminal</span>
                </div>
                {generatedUAs.length > 0 && (
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded font-bold border border-indigo-900/40">
                    {generatedUAs.length} Unique
                  </span>
                )}
              </div>

              {/* Terminal View Container */}
              {errorText && (
                <div className="rounded-xl border border-red-950/50 bg-red-950/10 p-4 shrink-0 text-xs text-red-400 flex flex-col gap-1 text-left font-mono">
                  <strong className="text-red-300">⚙️ Connection Error:</strong>
                  {errorText}
                </div>
              )}

              {generatedUAs.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <textarea
                    readOnly
                    value={generatedUAs.join('\n')}
                    className="w-full h-80 bg-black/60 border border-slate-850 rounded-xl p-3 text-xs font-mono text-slate-300 overflow-y-auto leading-relaxed resize-none outline-none focus:border-violet-900"
                    onClick={(e) => (e.target as HTMLTextAreaElement).select()}
                  />

                  {/* Actions Bar */}
                  <div className="grid grid-cols-2 gap-3 mt-1">
                    <button
                      onClick={handleCopyToClipboard}
                      className="cursor-pointer py-2.5 px-4 rounded-xl text-xs font-bold font-sans bg-slate-800 hover:bg-slate-750 text-slate-100 flex items-center justify-center gap-1.5 transition-all outline-none border border-slate-700/60"
                    >
                      <Copy className="h-4 w-4" />
                      {copySuccess ? "Copied!" : "Copy All"}
                    </button>

                    <button
                      onClick={handleDownloadFile}
                      className="cursor-pointer py-2.5 px-4 rounded-xl text-xs font-bold font-sans bg-slate-800 hover:bg-slate-750 text-slate-100 flex items-center justify-center gap-1.5 transition-all outline-none border border-slate-700/60"
                    >
                      <Download className="h-4 w-4" />
                      {downloadSuccess ? "Downloaded!" : "Download"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-80 flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl bg-black/20">
                  <Shuffle className="h-8 w-8 text-slate-600 mb-2.5 animate-bounce" />
                  <p className="text-xs text-slate-400 font-medium">Terminal Empty</p>
                  <p className="text-[10px] text-slate-550 max-w-xs mt-1">
                    Select your device profiles and browsers, customize operating versions, then click generate.
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* Fontawesome script loader specifically mapping previous design choices */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"/>
    </div>
  );
}
