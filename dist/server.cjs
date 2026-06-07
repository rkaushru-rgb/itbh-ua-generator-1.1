var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");
var import_url = require("url");
var import_meta = {};
var __filename = (0, import_url.fileURLToPath)(import_meta.url);
var __dirname = import_path.default.dirname(__filename);
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json({ limit: "25mb" }));
app.use(import_express.default.urlencoded({ limit: "25mb", extended: true }));
var DB_FILE = import_path.default.join(process.cwd(), "used-uas.json");
var LICENSES_FILE = import_path.default.join(process.cwd(), "licenses.json");
var licensesDb = [];
function loadLicenses() {
  try {
    if (import_fs.default.existsSync(LICENSES_FILE)) {
      const data = import_fs.default.readFileSync(LICENSES_FILE, "utf-8");
      licensesDb = JSON.parse(data);
      console.log(`Loaded ${licensesDb.length} stored licenses.`);
    } else {
      licensesDb = [];
    }
  } catch (err) {
    console.error("Error loading licenses.json:", err);
    licensesDb = [];
  }
}
function saveLicenses() {
  try {
    import_fs.default.writeFileSync(LICENSES_FILE, JSON.stringify(licensesDb, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving licenses.json:", err);
  }
}
loadLicenses();
function generateLicenseKeyFormatted(expiresAtIso) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const r5 = Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  const r2 = Array.from({ length: 2 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  const now = /* @__PURE__ */ new Date();
  const formatNum = (num) => String(num).padStart(2, "0");
  const d = formatNum(now.getDate());
  const m = formatNum(now.getMonth() + 1);
  const y = String(now.getFullYear()).substring(2);
  const createdStr = `${d}-${m}-${y}`;
  const expDate = new Date(expiresAtIso);
  const ed = formatNum(expDate.getDate());
  const em = formatNum(expDate.getMonth() + 1);
  const ey = String(expDate.getFullYear()).substring(2);
  const expiredStr = `${ed}-${em}-${ey}`;
  return `ITBH-${r5}-${r2}-${createdStr}-${expiredStr}`;
}
function verifyAdmin(req) {
  const username = req.headers["x-admin-username"] || req.body?.adminUsername;
  const password = req.headers["x-admin-password"] || req.body?.adminPassword;
  return username === "aushrukhanitbh" && password === "KHANN@1519?.AUSHRU";
}
var usedWebUAs = /* @__PURE__ */ new Set();
try {
  if (import_fs.default.existsSync(DB_FILE)) {
    const data = import_fs.default.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) {
      usedWebUAs = new Set(parsed);
      console.log(`Loaded ${usedWebUAs.size} existing stored User Agents.`);
    }
  }
} catch (err) {
  console.error("Error loading used-uas.json:", err);
}
function saveUsedUAs() {
  try {
    const list = Array.from(usedWebUAs);
    import_fs.default.writeFileSync(DB_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving used-uas.json:", err);
  }
}
var IPHONE_MODELS = [
  { id: "iPhone18,1", name: "iPhone 17 Pro" },
  { id: "iPhone18,2", name: "iPhone 17 Pro Max" },
  { id: "iPhone18,3", name: "iPhone 17" },
  { id: "iPhone18,4", name: "iPhone 17 Slim/Air" },
  { id: "iPhone18,5", name: "iPhone 17 Plus" },
  { id: "iPhone17,1", name: "iPhone 16 Pro" },
  { id: "iPhone17,2", name: "iPhone 16 Pro Max" },
  { id: "iPhone17,3", name: "iPhone 16" },
  { id: "iPhone17,4", name: "iPhone 16 Plus" },
  { id: "iPhone16,1", name: "iPhone 15 Pro" },
  { id: "iPhone16,2", name: "iPhone 15 Pro Max" },
  { id: "iPhone15,4", name: "iPhone 15" },
  { id: "iPhone15,5", name: "iPhone 15 Plus" },
  { id: "iPhone15,2", name: "iPhone 14 Pro" },
  { id: "iPhone15,3", name: "iPhone 14 Pro Max" },
  { id: "iPhone14,7", name: "iPhone 14" },
  { id: "iPhone14,8", name: "iPhone 14 Plus" },
  { id: "iPhone14,2", name: "iPhone 13 Pro" },
  { id: "iPhone14,3", name: "iPhone 13 Pro Max" },
  { id: "iPhone14,4", name: "iPhone 13 mini" },
  { id: "iPhone14,5", name: "iPhone 13" },
  { id: "iPhone13,2", name: "iPhone 12" },
  { id: "iPhone13,4", name: "iPhone 12 Pro Max" },
  { id: "iPhone12,1", name: "iPhone 11" },
  { id: "iPhone12,5", name: "iPhone 11 Pro Max" }
];
var IPAD_MODELS = [
  { id: "iPad16,3", name: 'iPad Pro 11" (M4)' },
  { id: "iPad16,5", name: 'iPad Pro 13" (M4)' },
  { id: "iPad14,3", name: 'iPad Pro 11" M2' },
  { id: "iPad14,4", name: 'iPad Pro 11" M2 WiFi+Cell' },
  { id: "iPad14,5", name: 'iPad Pro 12.9" M2' },
  { id: "iPad14,6", name: 'iPad Pro 12.9" M2 WiFi+Cell' },
  { id: "iPad13,18", name: "iPad 10th Gen" },
  { id: "iPad13,19", name: "iPad 10th Gen WiFi+Cell" },
  { id: "iPad13,16", name: "iPad Air 5th Gen" },
  { id: "iPad13,17", name: "iPad Air 5th Gen WiFi+Cell" },
  { id: "iPad13,4", name: 'iPad Pro 11" M1' },
  { id: "iPad13,5", name: 'iPad Pro 11" M1 WiFi+Cell' },
  { id: "iPad13,6", name: 'iPad Pro 12.9" M1' },
  { id: "iPad13,7", name: 'iPad Pro 12.9" M1 WiFi+Cell' },
  { id: "iPad12,1", name: "iPad 9th Gen" },
  { id: "iPad12,2", name: "iPad 9th Gen WiFi+Cell" },
  { id: "iPad14,1", name: "iPad mini 6th Gen" }
];
var ANDROID_MODELS = [
  { id: "SM-S938B", name: "Samsung Galaxy S25 Ultra" },
  { id: "SM-S936B", name: "Samsung Galaxy S25+" },
  { id: "SM-S931B", name: "Samsung Galaxy S25" },
  { id: "SM-S928B", name: "Samsung Galaxy S24 Ultra" },
  { id: "SM-S926B", name: "Samsung Galaxy S24+" },
  { id: "SM-S921B", name: "Samsung Galaxy S24" },
  { id: "SM-S918B", name: "Samsung Galaxy S23 Ultra" },
  { id: "SM-S916B", name: "Samsung Galaxy S23+" },
  { id: "SM-S911B", name: "Samsung Galaxy S23" },
  { id: "SM-A566B", name: "Samsung Galaxy A56 5G" },
  { id: "SM-A556E", name: "Samsung Galaxy A55 5G" },
  { id: "SM-A546E", name: "Samsung Galaxy A54 5G" },
  { id: "SM-A356E", name: "Samsung Galaxy A35 5G" },
  { id: "SM-A346E", name: "Samsung Galaxy A34 5G" },
  { id: "SM-A156E", name: "Samsung Galaxy A15 5G" },
  { id: "Pixel 9 Pro XL", name: "Google Pixel 9 Pro XL" },
  { id: "Pixel 9 Pro", name: "Google Pixel 9 Pro" },
  { id: "Pixel 9 Fold", name: "Google Pixel 9 Fold" },
  { id: "Pixel 9", name: "Google Pixel 9" },
  { id: "Pixel 8 Pro", name: "Google Pixel 8 Pro" },
  { id: "Pixel 8a", name: "Google Pixel 8a" },
  { id: "24116PN5BC", name: "Xiaomi 15 Pro" },
  { id: "24129PN74C", name: "Xiaomi 15" },
  { id: "24030PN60G", name: "Xiaomi 14 Ultra" },
  { id: "2412DPC0AG", name: "Xiaomi 14T Pro" },
  { id: "PKP110", name: "OPPO Find X8 Ultra" },
  { id: "PJC110", name: "OPPO Find X8 Pro" },
  { id: "CPH2697", name: "OPPO Reno13 Pro" },
  { id: "CPH2609", name: "OPPO Reno12 Pro" },
  { id: "V2415A", name: "Vivo X200 Pro" },
  { id: "V2354A", name: "Vivo X100 Ultra" },
  { id: "V2408", name: "Vivo V40 Pro" },
  { id: "V2330", name: "Vivo V30 Pro" },
  { id: "RMX5010", name: "Realme GT 7 Pro" },
  { id: "RMX3851", name: "Realme GT 6T" },
  { id: "PJZ110", name: "OnePlus 13" },
  { id: "CPH2581", name: "OnePlus 12" },
  { id: "A065", name: "Nothing Phone (2)" },
  { id: "A142", name: "Nothing Phone (2a)" }
];
var WINDOWS_MODELS = [
  { id: "Windows NT 10.0; Win64; x64", name: "Windows 10/11 (64-bit)" },
  { id: "Windows NT 10.0; WOW64", name: "Windows 10 (WOW64)" },
  { id: "Windows NT 11.0; Win64; x64", name: "Windows 11 (64-bit)" },
  { id: "Windows NT 6.1; Win64; x64", name: "Windows 7 (64-bit)" },
  { id: "Windows NT 6.3; Win64; x64", name: "Windows 8.1 (64-bit)" }
];
var MACOS_MODELS = [
  { id: "10_15_7", name: "macOS Catalina (10.15.7)" },
  { id: "11_0", name: "macOS Big Sur (11.0)" },
  { id: "12_0", name: "macOS Monterey (12.0)" },
  { id: "13_0", name: "macOS Ventura (13.0)" },
  { id: "14_0", name: "macOS Sonoma (14.0)" },
  { id: "15_0", name: "macOS Sequoia (15.0)" },
  { id: "16_0", name: "macOS Tahoe (16.0 Beta)" }
];
var iOSVersions = [
  { version: "18.6", build: "22G86", api: "18_6" },
  { version: "18.5", build: "22F76", api: "18_5" },
  { version: "18.4", build: "22E253", api: "18_4" },
  { version: "18.3", build: "22D57", api: "18_3" },
  { version: "18.2", build: "22C150", api: "18_2" },
  { version: "18.1", build: "22B83", api: "18_1" },
  { version: "17.6", build: "21G80", api: "17_6" },
  { version: "17.5", build: "21F79", api: "17_5" }
];
var buildNumbers = [
  "BP1A.250901.027",
  "BP1A.250805.011",
  "AP3A.241105.008",
  "AP3A.241005.015.A1",
  "AP2A.240905.003",
  "AP1A.240705.007.A1",
  "UQ1A.240505.004",
  "UP1A.231105.001",
  "TQ3A.230901.001"
];
function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function generateUserAgent(device, browser, specificModel, customOS, customApp, lang) {
  const chromeVer = customApp.chrome || "125.0.6422.112";
  const firefoxVer = customApp.firefox || "130.0";
  const safariVer = customApp.safari || "18.0";
  const edgeVer = customApp.edge || "125.0";
  const operaVer = customApp.opera || "110.0";
  const fbVer = customApp.facebook || "465.0.0.51.98";
  const fblLiteVer = customApp.facebooklite || "415.0.0.12.114";
  const igVer = customApp.instagram || "335.0.0.40.92";
  const twVer = customApp.twitter || "10.42.0";
  const liVer = customApp.linkedin || "4.1.921";
  const scVer = customApp.snapchat || "12.85.0.40";
  const saltHex = Math.floor(Math.random() * 65536).toString(16).padStart(4, "0");
  const localePair = lang || "en_US";
  if (device === "iphone" || device === "ipad") {
    const defaultModels = device === "iphone" ? IPHONE_MODELS : IPAD_MODELS;
    const model = specificModel && specificModel !== "__random__" ? specificModel : getRandomItem(defaultModels).id;
    let versionStr = customOS;
    let buildStr = "22A" + Math.floor(Math.random() * 500 + 100);
    let apiStr = "18_0";
    if (customOS) {
      apiStr = customOS.replace(/\./g, "_");
    } else {
      const selected = getRandomItem(iOSVersions);
      versionStr = selected.version;
      buildStr = selected.build;
      apiStr = selected.api;
    }
    const isIPad = device === "ipad";
    const platformPrefix = isIPad ? `(iPad; CPU OS ${apiStr} like Mac OS X)` : `(iPhone; CPU iPhone OS ${apiStr} like Mac OS X)`;
    const webkit = `AppleWebKit/605.1.15 (KHTML, like Gecko)`;
    const appRandomBuild = Math.floor(Math.random() * 1e8) + 7e8;
    const appRandomRevision = Math.floor(Math.random() * 99999999) + 1e7;
    switch (browser) {
      case "facebook":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Mobile/${buildStr} [FBAN/FBIOS;FBAV/${fbVer};FBBV/${appRandomBuild};FBDV/${model};FBMD/iPhone;FBSN/iOS;FBSV/${versionStr};FBSS/3;FBCR/;FBLC/${localePair};FBOP/5;FBRV/${appRandomRevision};IABMV/1;ENT/${saltHex}]`;
      case "facebooklite":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Mobile/${buildStr} [FBAN/FBIOS;FBAV/${fblLiteVer};FBBV/${appRandomBuild};FBDV/${model};FBMD/iPhone;FBSN/iOS;FBSV/${versionStr};FBSS/3;FBCR/;FBLC/${localePair};FBOP/5;FBRV/${appRandomRevision};ENT/${saltHex}]`;
      case "instagram":
        const screenRes = isIPad ? "2048x2732" : "1179x2556";
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Mobile/${buildStr} Instagram ${igVer} (${model}; iOS ${versionStr}; ${localePair}; ${localePair.replace("_", "-")}; scale=3.00; ${screenRes}; IABMV/1; ${appRandomBuild}; ENT/${saltHex})`;
      case "twitter":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Mobile/${buildStr} Twitter for iPhone/${twVer} (Entropy/${saltHex})`;
      case "linkedin":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Mobile/${buildStr} [LinkedInApp]/${liVer} (Entropy/${saltHex})`;
      case "snapchat":
        return `Mozilla/5.0 ${platformPrefix} AppleWebKit/523.3.29 (KHTML, like Gecko) Version/${versionStr} Mobile/${buildStr} Snapchat/${scVer} (like Safari/523.3, panda, entropy/${saltHex})`;
      case "chrome":
        return `Mozilla/5.0 ${platformPrefix} AppleWebKit/537.51.1 (KHTML, like Gecko) CriOS/${chromeVer} Mobile/${buildStr} Safari/537.51.1 (Entropy/${saltHex})`;
      case "firefox":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} FxiOS/${firefoxVer} Mobile/${buildStr} Safari/604.1 (Entropy/${saltHex})`;
      case "edge":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Version/${safariVer} EdgiOS/${edgeVer} Mobile/${buildStr} Safari/604.1 (Entropy/${saltHex})`;
      case "opera":
        return `Mozilla/5.0 ${platformPrefix} ${webkit} OPiOS/${operaVer} Mobile/${buildStr} Safari/604.1 (Entropy/${saltHex})`;
      case "safari":
      default:
        return `Mozilla/5.0 ${platformPrefix} ${webkit} Version/${safariVer} Mobile/${buildStr} Safari/604.1 (Entropy/${saltHex})`;
    }
  }
  if (device === "android") {
    const model = specificModel && specificModel !== "__random__" ? specificModel : getRandomItem(ANDROID_MODELS).id;
    const av = customOS || String(Math.floor(Math.random() * 5) + 11);
    const sdkInt = parseInt(av) ? parseInt(av) + 20 : 34;
    const build = getRandomItem(buildNumbers);
    const brand = model.startsWith("SM-") ? "samsung" : model.toLowerCase().includes("pixel") ? "Google" : "xiaomi";
    const appRandomBuild = Math.floor(Math.random() * 8e8) + 1e8;
    switch (browser) {
      case "facebook":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/${fbVer};FBBV/${appRandomBuild};FBLC/${localePair};FBOP/1;FBRV/0;ENT/${saltHex}]`;
      case "facebooklite":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${fblLiteVer} Mobile Safari/537.36 [FBAN/EMA;FBLC/${localePair};FBAV/${fblLiteVer};FBCX/modulariab;ENT/${saltHex}]`;
      case "instagram":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36 Instagram ${igVer} Android (${sdkInt}/${av}; 480dpi; 1080x2400; ${brand}; ${model}; ${model.replace(/\s+/g, "")}; qcom; ${localePair}; ${appRandomBuild}; ENT/${saltHex})`;
      case "twitter":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36 TwitterAndroid/${twVer} (Entropy/${saltHex})`;
      case "linkedin":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Mobile Safari/537.36 [LinkedInApp]/${liVer} (Entropy/${saltHex})`;
      case "snapchat":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36 Snapchat/${scVer} (${model}; Android ${av}#${build}; gzip; ENT/${saltHex})`;
      case "firefox":
        return `Mozilla/5.0 (Android ${av}; Mobile; rv:${firefoxVer}) Gecko/${firefoxVer} Firefox/${firefoxVer} (Entropy/${saltHex})`;
      case "edge":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Mobile Safari/537.36 EdgA/${edgeVer} (Entropy/${saltHex})`;
      case "opera":
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Mobile Safari/537.36 OPR/${operaVer} (Entropy/${saltHex})`;
      case "chrome":
      default:
        return `Mozilla/5.0 (Linux; Android ${av}; ${model} Build/${build}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Mobile Safari/537.36 (Entropy/${saltHex})`;
    }
  }
  if (device === "windows") {
    let winArch = "Windows NT 10.0; Win64; x64";
    if (customOS) {
      winArch = customOS.includes("NT") ? customOS : `Windows NT ${customOS}; Win64; x64`;
    } else {
      winArch = getRandomItem(WINDOWS_MODELS).id;
    }
    switch (browser) {
      case "chrome":
        return `Mozilla/5.0 (${winArch}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 (Entropy/${saltHex})`;
      case "firefox":
        return `Mozilla/5.0 (${winArch}; rv:${firefoxVer}) Gecko/20100101 Firefox/${firefoxVer} (Entropy/${saltHex})`;
      case "edge":
        return `Mozilla/5.0 (${winArch}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 Edg/${edgeVer} (Entropy/${saltHex})`;
      case "opera":
        return `Mozilla/5.0 (${winArch}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 OPR/${operaVer} (Entropy/${saltHex})`;
      case "facebook":
        return `Mozilla/5.0 (${winArch}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 FBAN/Messenger;FBAV/${fbVer};FBLC/${localePair};ENT/${saltHex}`;
      default:
        return `Mozilla/5.0 (${winArch}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 (Entropy/${saltHex})`;
    }
  }
  if (device === "macos") {
    let osVer = "10_15_7";
    if (customOS) {
      osVer = customOS.replace(/\./g, "_");
    } else {
      osVer = getRandomItem(MACOS_MODELS).id;
    }
    const displayVer = osVer.replace(/_/g, ".");
    switch (browser) {
      case "safari":
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${safariVer} Safari/605.1.15 (Entropy/${saltHex})`;
      case "chrome":
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 (Entropy/${saltHex})`;
      case "firefox":
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}; rv:${firefoxVer}) Gecko/20100101 Firefox/${firefoxVer} (Entropy/${saltHex})`;
      case "edge":
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 Edg/${edgeVer} (Entropy/${saltHex})`;
      case "opera":
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 OPR/${operaVer} (Entropy/${saltHex})`;
      default:
        return `Mozilla/5.0 (Macintosh; Intel Mac OS X ${osVer}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVer} Safari/537.36 (Entropy/${saltHex})`;
    }
  }
  return `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (Entropy/${saltHex})`;
}
app.get("/api/info", (req, res) => {
  let clientIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "::1";
  if (Array.isArray(clientIp)) {
    clientIp = clientIp[0];
  }
  if (clientIp && clientIp.includes(",")) {
    clientIp = clientIp.split(",")[0].trim();
  }
  res.json({
    clientIp: clientIp === "::1" || clientIp === "127.0.0.1" ? "103.145.116.142" : clientIp,
    // Live BD fallback for development representation if local
    totalUniqueUsed: usedWebUAs.size,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.get("/api/license/status/:hardwareId", (req, res) => {
  const { hardwareId } = req.params;
  const found = licensesDb.find((l) => l.hardwareId === hardwareId);
  if (!found) {
    return res.json({ exists: false });
  }
  return res.json({ exists: true, license: found });
});
app.post("/api/license/request", (req, res) => {
  try {
    const { fullName, email, contactNumber, photo, hardwareId } = req.body;
    if (!fullName || !email || !contactNumber || !photo || !hardwareId) {
      return res.status(400).json({ error: "\u09B8\u0995\u09B2 \u09A4\u09A5\u09CD\u09AF \u098F\u09AC\u0982 \u099B\u09AC\u09BF \u0986\u09AA\u09B2\u09CB\u09A1 \u0995\u09B0\u09BE \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964" });
    }
    const duplicate = licensesDb.find(
      (l) => l.email.toLowerCase() === email.toLowerCase() || l.contactNumber.trim() === contactNumber.trim() || l.hardwareId === hardwareId
    );
    if (duplicate) {
      return res.status(400).json({
        error: "\u098F\u0987 \u0987\u09AE\u09C7\u0987\u09B2, \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997\u09C7\u09B0 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u0985\u09A5\u09AC\u09BE \u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u0986\u0987\u09A1\u09BF \u09A6\u09BF\u09DF\u09C7 \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0995\u09C0 \u0986\u09AC\u09C7\u09A6\u09A8 \u09AC\u09BE \u09B8\u0995\u09CD\u09B0\u09BF\u09DF \u0995\u09C0 \u09A8\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u09C7 \u0997\u09C7\u099B\u09C7\u0964"
      });
    }
    const newRequest = {
      id: "lic_" + Math.random().toString(36).substring(2, 11),
      fullName: fullName.trim(),
      email: email.trim(),
      contactNumber: contactNumber.trim(),
      photo,
      // Base64 string profile representation
      hardwareId,
      key: "",
      // Empty until approved by Aushru Khan
      status: "PENDING",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      expiresAt: ""
    };
    licensesDb.push(newRequest);
    saveLicenses();
    res.json({ success: true, license: newRequest });
  } catch (error) {
    console.error("License Request Error:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});
app.post("/api/license/validate", (req, res) => {
  try {
    const { key, hardwareId } = req.body;
    if (!key || !hardwareId) {
      return res.status(400).json({ error: "License key and Hardware ID is required." });
    }
    const license = licensesDb.find((l) => l.key.trim() === key.trim());
    if (!license) {
      return res.json({ valid: false, error: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09A6\u09C7\u0993\u09DF\u09BE \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0995\u09C0-\u099F\u09BF \u09B8\u09A0\u09BF\u0995 \u09A8\u09DF\u0964" });
    }
    if (license.status === "PENDING") {
      return res.json({ valid: false, error: "\u0986\u09AA\u09A8\u09BE\u09B0 \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0995\u09C0-\u099F\u09BF \u098F\u0996\u09A8\u09CB \u098F\u09A1\u09AE\u09BF\u09A8 \u09AA\u09C7\u09A8\u09CD\u09A1\u09BF\u0982 \u09B0\u09DF\u09C7\u099B\u09C7\u0964" });
    }
    if (license.status === "REJECTED") {
      return res.json({ valid: false, error: "\u09A6\u09C1\u0983\u0996\u09BF\u09A4, \u0986\u09AA\u09A8\u09BE\u09B0 \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0985\u09A8\u09C1\u09B0\u09CB\u09A7\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u0996\u09CD\u09AF\u09BE\u09A8 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
    }
    if (license.hardwareId !== hardwareId) {
      return res.json({
        valid: false,
        error: "\u098F\u0987 \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0995\u09C0-\u099F\u09BF \u0985\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BF \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0/\u09A1\u09BF\u09AD\u09BE\u0987\u09B8\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4\u0964 \u09B6\u09C1\u09A7\u09C1\u09AE\u09BE\u09A4\u09CD\u09B0 \u098F\u0995\u099F\u09BF \u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u098F\u09AC\u0982 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7 \u098F\u099F\u09BF \u099A\u09BE\u09B2\u09BE\u09A8\u09CB \u09AF\u09BE\u09AC\u09C7\u0964"
      });
    }
    if (license.expiresAt && new Date(license.expiresAt).getTime() < Date.now()) {
      return res.json({
        valid: false,
        error: `\u0986\u09AA\u09A8\u09BE\u09B0 \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u0995\u09C0-\u099F\u09BF\u09B0 \u09AE\u09C7\u09DF\u09BE\u09A6 \u09B6\u09C7\u09B7 \u09B9\u09DF\u09C7 \u0997\u09C7\u099B\u09C7 (${new Date(license.expiresAt).toLocaleDateString()})\u0964 \u09A6\u09DF\u09BE \u0995\u09B0\u09C7 \u098F\u09A1\u09AE\u09BF\u09A8 \u0986\u09B6\u09B0\u09C1 \u0996\u09BE\u09A8\u09C7\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0995\u09B0\u09C1\u09A8\u0964`
      });
    }
    res.json({ valid: true, license });
  } catch (err) {
    res.status(500).json({ error: err?.message || "Validation failure" });
  }
});
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "aushrukhanitbh" && password === "KHANN@1519?.AUSHRU") {
    return res.json({ success: true, token: Buffer.from(`${username}:${password}`).toString("base64") });
  }
  return res.status(401).json({ error: "\u09AD\u09C1\u09B2 \u0987\u0989\u099C\u09BE\u09B0\u09A8\u09C7\u09AE \u0985\u09A5\u09AC\u09BE \u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1 \u09A6\u09C7\u0993\u09DF\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
});
app.get("/api/admin/licenses", (req, res) => {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  res.json({ success: true, licenses: licensesDb });
});
app.post("/api/admin/approve", (req, res) => {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  const { id, expiresAt } = req.body;
  const record = licensesDb.find((l) => l.id === id);
  if (!record) {
    return res.status(404).json({ error: "License request not found" });
  }
  let expiryDateIso = expiresAt;
  if (!expiryDateIso) {
    const d = /* @__PURE__ */ new Date();
    d.setFullYear(d.getFullYear() + 1);
    expiryDateIso = d.toISOString();
  }
  record.status = "APPROVED";
  record.expiresAt = expiryDateIso;
  record.key = generateLicenseKeyFormatted(expiryDateIso);
  saveLicenses();
  res.json({ success: true, license: record });
});
app.post("/api/admin/reject", (req, res) => {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  const { id } = req.body;
  const record = licensesDb.find((l) => l.id === id);
  if (!record) {
    return res.status(404).json({ error: "License request not found" });
  }
  record.status = "REJECTED";
  record.key = "";
  saveLicenses();
  res.json({ success: true, license: record });
});
app.post("/api/admin/delete", (req, res) => {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  const { id } = req.body;
  const index = licensesDb.findIndex((l) => l.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Record not found" });
  }
  licensesDb.splice(index, 1);
  saveLicenses();
  res.json({ success: true });
});
app.post("/api/admin/create-manual", (req, res) => {
  if (!verifyAdmin(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const { fullName, email, contactNumber, photo, hardwareId, expiresAt } = req.body;
  if (!fullName || !email || !contactNumber || !hardwareId) {
    return res.status(400).json({ error: "Missing required license info fields" });
  }
  const duplicate = licensesDb.find(
    (l) => l.email.toLowerCase() === email.toLowerCase() || l.contactNumber.trim() === contactNumber.trim() || l.hardwareId === hardwareId
  );
  if (duplicate) {
    return res.status(400).json({
      error: "\u098F\u0987 \u0987\u09AE\u09C7\u09B2, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u0985\u09A5\u09AC\u09BE \u09A1\u09BF\u09AD\u09BE\u0987\u09B8 \u0986\u0987\u09A1\u09BF \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7 \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u09B0\u09C7\u0995\u099F\u09BF \u09B2\u09BE\u0987\u09B8\u09C7\u09A8\u09CD\u09B8 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4 \u0986\u099B\u09C7\u0964"
    });
  }
  let expiryDateIso = expiresAt;
  if (!expiryDateIso) {
    const d = /* @__PURE__ */ new Date();
    d.setFullYear(d.getFullYear() + 1);
    expiryDateIso = d.toISOString();
  }
  const newLicense = {
    id: "lic_" + Math.random().toString(36).substring(2, 11),
    fullName: fullName.trim(),
    email: email.trim(),
    contactNumber: contactNumber.trim(),
    photo: photo || "",
    // allow blank profile or default graphic on manual creation
    hardwareId: hardwareId.trim(),
    key: generateLicenseKeyFormatted(expiryDateIso),
    status: "APPROVED",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    expiresAt: expiryDateIso
  };
  licensesDb.push(newLicense);
  saveLicenses();
  res.json({ success: true, license: newLicense });
});
app.post("/api/generate", (req, res) => {
  try {
    const {
      devices,
      models,
      browsers,
      customOSVersions,
      language,
      customAppVersions,
      batchSize
    } = req.body;
    if (!devices || !devices.length || !browsers || !browsers.length) {
      return res.status(400).json({ error: "Please select at least 1 device and 1 browser/app." });
    }
    const maxUAs = parseInt(batchSize) || 100;
    const items = [];
    const combos = [];
    devices.forEach((d) => {
      const selectedModels = models[d] || [];
      const modelList = selectedModels.length > 0 ? selectedModels : ["__random__"];
      browsers.forEach((b) => {
        modelList.forEach((m) => {
          combos.push({ device: d, browser: b, model: m === "__random__" ? null : m });
        });
      });
    });
    if (combos.length === 0) {
      return res.status(400).json({ error: "Device-Browser grid resolved to zero combinations." });
    }
    let attempts = 0;
    const maxAttempts = maxUAs * 15;
    while (items.length < maxUAs && attempts < maxAttempts) {
      attempts++;
      const currentCombo = combos[attempts % combos.length];
      const generated = generateUserAgent(
        currentCombo.device,
        currentCombo.browser,
        currentCombo.model,
        customOSVersions[currentCombo.device] || "",
        customAppVersions || {},
        language
      );
      if (!usedWebUAs.has(generated)) {
        usedWebUAs.add(generated);
        items.push(generated);
      }
    }
    saveUsedUAs();
    res.json({
      success: true,
      count: items.length,
      userAgents: items,
      totalRegisteredUnique: usedWebUAs.size
    });
  } catch (error) {
    console.error("UAGen error:", error);
    res.status(500).json({ error: error?.message || "Internal generation error" });
  }
});
app.post("/api/reset-cache", (req, res) => {
  usedWebUAs.clear();
  saveUsedUAs();
  res.json({ success: true, count: 0 });
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ITBH Server] Running actively on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
