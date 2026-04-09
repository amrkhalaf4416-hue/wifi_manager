import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
const en = {
  "login": "Login",
  "username": "Username",
  "password": "Password",
  "routerIp": "Router IP",
  "loginButton": "Connect to Router",
  "devices": "Connected Devices",
  "settings": "Settings",
  "stats": "Network Stats",
  "uptime": "Uptime",
  "firmware": "Firmware",
  "ssid": "SSID",
  "block": "Block",
  "unblock": "Unblock",
  "rename": "Rename",
  "limitSpeed": "Speed Limit",
  "download": "Download",
  "upload": "Upload",
  "kbps": "Kbps",
  "save": "Save",
  "cancel": "Cancel",
  "theme": "Theme",
  "language": "Language",
  "dark": "Dark",
  "light": "Light",
  "arabic": "Arabic",
  "english": "English",
  "sessionExpired": "Session expired - please login again",
  "noWifi": "Please connect to WiFi first",
  "loading": "Loading...",
  "lastUpdate": "Last update: {{time}}s ago",
  "invalidCredentials": "Invalid username or password",
  "connectionError": "Could not connect to router"
};

const ar = {
  "login": "تسجيل الدخول",
  "username": "اسم المستخدم",
  "password": "كلمة المرور",
  "routerIp": "عنوان IP للراوتر",
  "loginButton": "الاتصال بالراوتر",
  "devices": "الأجهزة المتصلة",
  "settings": "الإعدادات",
  "stats": "إحصائيات الشبكة",
  "uptime": "وقت التشغيل",
  "firmware": "إصدار البرنامج",
  "ssid": "اسم الشبكة",
  "block": "حظر",
  "unblock": "إلغاء الحظر",
  "rename": "تغيير الاسم",
  "limitSpeed": "تحديد السرعة",
  "download": "تحميل",
  "upload": "رفع",
  "kbps": "كيلوبت/ثانية",
  "save": "حفظ",
  "cancel": "إلغاء",
  "theme": "المظهر",
  "language": "اللغة",
  "dark": "داكن",
  "light": "فاتح",
  "arabic": "العربية",
  "english": "الإنجليزية",
  "sessionExpired": "انتهت الجلسة - يرجى تسجيل الدخول مجدداً",
  "noWifi": "يرجى الاتصال بشبكة WiFi أولاً",
  "loading": "جاري التحميل...",
  "lastUpdate": "آخر تحديث: منذ {{time}} ثانية",
  "invalidCredentials": "اسم المستخدم أو كلمة المرور غير صحيحة",
  "connectionError": "تعذر الاتصال بالراوتر"
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
