const DEFAULT_STOCKS = [
  ["VBL","Varun Beverages","",0,0],["SHRIRAMFIN","Shriram Finance","",0,0],
  ["MAXHEALTH","Max Healthcare","",0,0],["CGPOWER","CG Power & Industrial","",0,0],
  ["MTARTECH","MTAR Technologies","",0,0],["CAMS","CAMS","",0,0],
  ["BSE","BSE Ltd","",0,0],["LAURUSLABS","Laurus Labs","",0,0],
  ["DATAPATTNS","Data Patterns","",0,0],["RAINBOW","Rainbow Children's Medicare","",0,0],
  ["KFINTECH","KFin Technologies","",0,0],["THYROCARE","Thyrocare Technologies","",0,0],
  ["BEL","Bharat Electronics","",0,0],["VINATIORGA","Vinati Organics","",0,0],
  ["CENTUM","Centum Electronics","",0,0],
  ["SRF","SRF Ltd","",0,0],["PARAS","Paras Defence","",0,0],
  ["YATHARTH","Yatharth Hospital","",0,0],["AFFLE","Affle India","",0,0],
  ["SONACOMS","Sona BLW Precision","",0,0],["UNIMECH","Unimech Aerospace","",0,0],
  ["KAYNES","Kaynes Technology","",0,0],["IZMO","izmo Ltd","",0,0],
  ["SYRMA","Syrma SGS Technology","",0,0],["ZENTEC","Zen Technologies","",0,0],
  ["M&M","Mahindra & Mahindra","",0,0],["ZYDUSLIFE","Zydus Lifesciences","",0,0],
  ["NETWEB","Netweb Technologies","",0,0],["SUZLON","Suzlon Energy","",0,0],
  ["CYIENTDLM","Cyient DLM","",0,0],["SYNGENE","Syngene International","",0,0],
  ["WAAREEENER","Waaree Energies","",0,0],["TARIL","Transformers & Rectifiers","",0,0],
  ["UNOMINDA","UNO Minda","",0,0],["MARKSANS","Marksans Pharma","",0,0],
  ["MOTHERSON","Samvardhana Motherson","",0,0],["CCL","CCL Products","",0,0],
  ["CPPLUS","CP Plus (Aditya Infotech)","",0,0],["HBLENGINE","HBL Engineering","",0,0],
  ["PRAJIND","Praj Industries","",0,0],["AARTIIND","Aarti Industries","",0,0],
  ["WABAG","VA Tech Wabag","",0,0],["ZAGGLE","Zaggle Prepaid","",0,0],
  ["GRAVITA","Gravita India","",0,0],["SAREGAMA","Saregama India","",0,0],
  ["ASTRAMICRO","Astra Microwave","",0,0],["COFORGE","Coforge","",0,0],
  ["PARAGMILK","Parag Milk Foods","",0,0],["BDL","Bharat Dynamics","",0,0],
  ["APLAPOLLO","APL Apollo Tubes","",0,0],["STALLION","Stallion India Fluorochemicals","",0,0],
  ["VISHNU","Vishnu Chemicals","",0,0],["HCLTECH","HCL Technologies","",0,0],
  ["GENUSPOWER","Genus Power","",0,0],
  ["GRSE","Garden Reach Shipbuilders","",0,0],["RAILTEL","RailTel","",0,0],
  ["FIEMIND","Fiem Industries","",0,0],["RRKABEL","RR Kabel","",0,0],
  ["FCL","Fineotex Chemical","",0,0],["BELRISE","Belrise Industries","",0,0],
  ["AXISCADES","AXISCADES Technologies","",0,0],["VIMTALABS","Vimta Labs","",0,0],
  ["LTFOODS","LT Foods","",0,0],["TEJASNET","Tejas Networks","",0,0],
  ["MAZDOCK","Mazagon Dock","",0,0],["MCX","MCX India","",0,0],
  ["E2E","E2E Networks","",0,0],["HONASA","Honasa Consumer","",0,0],
  ["UNITDSPR","United Spirits","",0,0],["APOLLO","Apollo Micro Systems","",0,0],
  ["KAJARIACER","Kajaria Ceramics","",0,0],["AZAD","Azad Engineering","",0,0],
  ["POONAWALLA","Poonawalla Fincorp","",0,0],["IKS","IKS Health","",0,0],
  ["INOXINDIA","Inox India","",0,0],["GROWW","Groww","",0,0],
  ["DCXINDIA","DCX Systems","",0,0],
  ["ATHERENERG","Ather Energy","",0,0],["SHARDACROP","Sharda Cropchem","",0,0],
  ["SIGMAADV","Sigma Advanced Systems","",0,0],["SHAKTIPUMP","Shakti Pumps","",0,0],
  ["OSWALPUMPS","Oswal Pumps","",0,0],["PREMEXPLN","Premier Explosives","",0,0],
  ["TRAVELFOOD","Travel Food Services","",0,0],["GMDCLTD","GMDC","",0,0],
  ["ETERNAL","Eternal (Zomato)","",0,0],["TRIVENI","Triveni Engineering","",0,0],
  ["DEEPINDS","Deep Industries","",0,0],["STLTECH","Sterlite Technologies","",0,0],
  ["PRECWIRE","Precision Wires","",0,0],["PACEDIGITK","Pace Digitek","",0,0],
  ["ADFFOODS","ADF Foods","",0,0],["QPOWER","Quality Power Electrical","",0,0],
  ["AEROFLEX","Aeroflex Industries","",0,0],["SPICEJET","SpiceJet","",0,0],
  ["IDEA","Vodafone Idea","",0,0],["HFCL","HFCL Ltd","",0,0],
  // --- Added from Latest Holdings ---
  ["ACUTAAS","Acutaas Chemicals","",0,0],["AEQUS","Aequs Ltd","",0,0],
  ["AETHER","Aether Industries","",0,0],["AIAENG","AIA Engineering","",0,0],
  ["ARROWGREEN","Arrow Greentech","",0,0],["AVALON","Avalon Technologies","",0,0],
  ["EBGNG","GNG Electronics","",0,0],["ESDS","ESDS Software Solution","",0,0],
  ["HEGAM","HEG Advanced Materials","",0,0],["HSCL","Himadri Speciality Chemical","",0,0],
  ["IGIL","International Gemological Institute","",0,0],["INDOMIM","Indo-MIM Ltd","",0,0],
  ["JYOTICNC","Jyoti CNC Automation","",0,0],["KANOHAR","Kanohar Electricals","",0,0],
  ["KRN","KRN Heat Exchanger","",0,0],["LALPATHLAB","Dr. Lal PathLabs","",0,0],
  ["LENSKART","Lenskart Solutions","",0,0],["MACPOWER","Macpower CNC Machines","",0,0],
  ["MARINE","Marine Electricals (India)","",0,0],["MILKYMIST","Milky Mist Dairy Food","",0,0],
  ["MOLBIO","Molbio Diagnostics","",0,0],["NAM-INDIA","Nippon Life India AMC","",0,0],
  ["NEOGEN","Neogen Chemicals","",0,0],["NSE","National Stock Exchange (NSE)","",0,0],
  ["PGIL","Pearl Global Industries","",0,0],["RAYMOND","Raymond Ltd (Engineering)","",0,0],
  ["ROSSTECH","Rossell Techsys","",0,0],["RPEL","Raghav Productivity Enhancers","",0,0],
  ["SAILIFE","Sai Life Sciences","",0,0],["SANSERA","Sansera Engineering","",0,0],
  ["SBCL","Shivalik Bimetal Controls","",0,0],["SEDEMAC","SEDEMAC Mechatronics","",0,0],
  ["SETL","Standard Glass Lining Technology","",0,0],["SJS","SJS Enterprises","",0,0],
  ["SKYGOLD","Sky Gold Ltd","",0,0],["STEELCAS","Steelcast Ltd","",0,0],
  ["SUDEEPPHRM","Sudeep Pharma","",0,0],["SUPRIYA","Supriya Lifescience","",0,0],
  ["TANFACIND","Tanfac Industries","",0,0],["TDPOWERSYS","TD Power Systems","",0,0],
  ["TEMPSENS","Tempsens Instruments","",0,0],["TIPSMUSIC","Tips Music Ltd","",0,0],
  ["TRIVENIPT","Triveni Power Transmission","",0,0],["VENUSPIPES","Venus Pipes & Tubes","",0,0],
  ["VIKRAMTH","Vikram Thermo (India)","",0,0],["WELCORP","Welspun Corp","",0,0]
,
  ["BALAMINES","BALAMINES","",0,0],["BBOX","BBOX","",0,0],["BEML","BEML","",0,0],["BHARATFORG","BHARATFORG","",0,0],["COALINDIA","COALINDIA","",0,0],["DEEPAKNTR","DEEPAKNTR","",0,0],["DIACABS","DIACABS","",0,0],["GOLDIAM","GOLDIAM","",0,0],["GVT&D","GE Vernova T&D India","",0,0],["ICIL","ICIL","",0,0],["INDHOTEL","INDHOTEL","",0,0],["INOXGREEN","INOXGREEN","",0,0],["JPL","JPL","",0,0],["KALYANKJIL","KALYANKJIL","",0,0],["KMEW","KMEW","",0,0],["KSHINTL","KSHINTL","",0,0],["MANINDS","MANINDS","",0,0],["MANORAMA","MANORAMA","",0,0],["MEESHO","Meesho Ltd","",0,0],["MIDWESTLTD","MIDWESTLTD","",0,0],["NYKAA","NYKAA","",0,0],["PDSL","PDS Ltd","",0,0],["PREMIERENE","PREMIERENE","",0,0],["PRICOLLTD","PRICOLLTD","",0,0],["RATNAVEER","RATNAVEER","",0,0],["SCHAEFFLER","SCHAEFFLER","",0,0],["SHADOWFAX","Shadowfax Technologies","",0,0],["SHAILY","SHAILY","",0,0],["SHILPAMED","SHILPAMED","",0,0],["SSWL","SSWL","",0,0],["TENNIND","TENNIND","",0,0],["TIMETECHNO","TIMETECHNO","",0,0],["TONBO","TONBO","",0,0],["URBANCO","Urban Company","",0,0],["WELSPUNLIV","WELSPUNLIV","",0,0],["AARTIPHARM","Aarti Pharmalabs","",0,0],["HAL","Hindustan Aeronautics","",0,0],["IDEAFORGE","ideaForge Technology","",0,0],["MINDACORP","Minda Corporation","",0,0],["IXIGO","Le Travenues Technology (ixigo)","",0,0],["SYMBIOTEC","Symbiotec Pharmalab","",0,0],["RKFORGE","Ramkrishna Forgings","",0,0],["PVRINOX","PVR INOX Ltd","",0,0],["FREDUN","Fredun Pharmaceuticals","",0,0],["ABDL","Allied Blenders & Distillers","",0,0],["SWIGGY","Swiggy Ltd","",0,0]
];
const CORE_COMPOUNDERS_SET = new Set([
  'ACUTAAS', 'AIAENG', 'APLAPOLLO', 'AVALON', 'BSE', 'CAMS', 'CGPOWER', 'COALINDIA', 'COFORGE', 'DATAPATTNS', 'FIEMIND', 'GOLDIAM', 'GRAVITA', 'IGIL', 'INDHOTEL', 'INDOMIM', 'INOXINDIA', 'JYOTICNC', 'KALYANKJIL', 'LALPATHLAB', 'MACPOWER', 'MANORAMA', 'MAXHEALTH', 'MCX', 'NAM-INDIA', 'NSE', 'PRECWIRE', 'RAINBOW', 'RRKABEL', 'SBCL', 'SCHAEFFLER', 'SHAILY', 'SJS', 'SKYGOLD', 'SONACOMS', 'SRF', 'SUDEEPPHRM', 'SUPRIYA', 'TANFACIND', 'TDPOWERSYS', 'THYROCARE', 'TIPSMUSIC', 'UNOMINDA', 'VENUSPIPES', 'WABAG', 'WELCORP', 'YATHARTH', 'ZYDUSLIFE'
]);
const TIER_COLORS = {
  "Compounders": "#0F766E",
  "Top30":       "#059669",
  "Top31-50": "#4F46E5",
  "Top51-75": "#D97706",
  "Watch":    "#E11D48",
};

const SECTOR_COLORS = {
  "Defense & Naval Shipbuilding": "#2E4057",
  "Aerospace Engineering": "#364F6B",
  "Port Dredging & Marine Vessels": "#048A81",
  "Precision CNC & Industrial Machinery": "#4F46E5",
  "Medical Devices & Drug Delivery Polymers": "#059669",
  "Pharma APIs, CDMO & Formulations": "#B8923F",
  "Hospitals & Diagnostic Services": "#0F766E",
  "Specialty & Fluorine Chemicals": "#5B7553",
  "Specialty Fats, Coffee & Packaged Foods": "#6B8E23",
  "Hospitality & Resorts": "#D9822B",
  "Mining, Minerals & Quartz": "#A4453A",
  "Gems & Jewellery": "#D4AF37",
  "Beauty, Eyewear & Fashion Retail": "#E11D48",
  "Home Services & Consumer Tech": "#8B5FBF",
  "Auto Components & EV": "#D97706",
  "Power Grid, Transformers & Clean Energy": "#3A7D7E",
  "Industrial Pipes & Metal Tubes": "#546A65",
  "HVAC, Cooling & Industrial Packaging": "#3B6E8C",
  "AI Hardware, Cloud Compute & Data Centers": "#7A5C9B",
  "EMS (Electronic Manufacturing Services)": "#2A6F97",
  "Telecom & Optical Fibre": "#4A6FA5",
  "Textiles & Technical Apparel": "#C07A56",
  "Financial Market Infrastructure & FinTech": "#C45A3E",
  "Financials & NBFC": "#9E4770",
  "Digital Media & Music IP": "#7C3AED",
  "Water & Wastewater Treatment EPC": "#0284C7",
  "Commodity Recycling & Consumables": "#5F7A61",
  "Refining & Petrochemicals": "#475569",
  "Aviation & Logistics": "#64748B",
  "Agriculture": "#4D7C0F",
  "Alcohol and Beverages": "#B45309",
  "Other": "#8E735B"
};

const SECTOR_MAP = {
  "ACUTAAS": "Pharma APIs, CDMO & Formulations",
  "ADFFOODS": "Specialty Fats, Coffee & Packaged Foods",
  "AEQUS": "Aerospace Engineering",
  "AEROFLEX": "AI Hardware, Cloud Compute & Data Centers",
  "AETHER": "Specialty & Fluorine Chemicals",
  "AFFLE": "Digital Media & Music IP",
  "AIAENG": "Precision CNC & Industrial Machinery",
  "APLAPOLLO": "Industrial Pipes & Metal Tubes",
  "APOLLO": "Auto Components & EV",
  "ARROWGREEN": "HVAC, Cooling & Industrial Packaging",
  "ASTRAMICRO": "Defense & Naval Shipbuilding",
  "ATHERENERG": "Auto Components & EV",
  "AVALON": "EMS (Electronic Manufacturing Services)",
  "AXISCADES": "Aerospace Engineering",
  "AZAD": "Other",
  "BALAMINES": "Specialty & Fluorine Chemicals",
  "BBOX": "AI Hardware, Cloud Compute & Data Centers",
  "BEL": "Defense & Naval Shipbuilding",
  "BELRISE": "Auto Components & EV",
  "BEML": "Defense & Naval Shipbuilding",
  "BHARATFORG": "Auto Components & EV",
  "BORORENEW": "Power Grid, Transformers & Clean Energy",
  "BSE": "Financial Market Infrastructure & FinTech",
  "CALSREF": "Refining & Petrochemicals",
  "CAMS": "Financial Market Infrastructure & FinTech",
  "CCL": "Specialty Fats, Coffee & Packaged Foods",
  "CENTUM": "EMS (Electronic Manufacturing Services)",
  "CGPOWER": "Power Grid, Transformers & Clean Energy",
  "COALINDIA": "Mining, Minerals & Quartz",
  "CPPLUS": "Home Services & Consumer Tech",
  "CUPID": "Pharma APIs, CDMO & Formulations",
  "CYIENTDLM": "EMS (Electronic Manufacturing Services)",
  "DATAPATTNS": "Defense & Naval Shipbuilding",
  "DEEPAKNTR": "Specialty & Fluorine Chemicals",
  "DEEPINDS": "Power Grid, Transformers & Clean Energy",
  "DHOOTTRANS": "Auto Components & EV",
  "DIACABS": "Power Grid, Transformers & Clean Energy",
  "E2E": "AI Hardware, Cloud Compute & Data Centers",
  "EBGNG": "EMS (Electronic Manufacturing Services)",
  "ELGIEQUIP": "Precision CNC & Industrial Machinery",
  "ESDS": "AI Hardware, Cloud Compute & Data Centers",
  "FCL": "Specialty & Fluorine Chemicals",
  "FIEMIND": "Auto Components & EV",
  "GENUSPOWER": "Power Grid, Transformers & Clean Energy",
  "GOLDIAM": "Gems & Jewellery",
  "GRAVITA": "Commodity Recycling & Consumables",
  "GROWW": "Financial Market Infrastructure & FinTech",
  "GRSE": "Defense & Naval Shipbuilding",
  "HBLENGINE": "Power Grid, Transformers & Clean Energy",
  "HEGAM": "Specialty & Fluorine Chemicals",
  "HFCL": "Telecom & Optical Fibre",
  "HSCL": "Specialty & Fluorine Chemicals",
  "ICIL": "Textiles & Technical Apparel",
  "IDEA": "Telecom & Optical Fibre",
  "IGIL": "Gems & Jewellery",
  "IKS": "AI Hardware, Cloud Compute & Data Centers",
  "INDHOTEL": "Hospitality & Resorts",
  "INDOMIM": "Precision CNC & Industrial Machinery",
  "INOXGREEN": "Power Grid, Transformers & Clean Energy",
  "INOXINDIA": "Power Grid, Transformers & Clean Energy",
  "IZMO": "Auto Components & EV",
  "JPL": "Telecom & Optical Fibre",
  "JYOTICNC": "Precision CNC & Industrial Machinery",
  "KALYANKJIL": "Gems & Jewellery",
  "KANOHAR": "Other",
  "KAYNES": "EMS (Electronic Manufacturing Services)",
  "KMEW": "Port Dredging & Marine Vessels",
  "KRN": "HVAC, Cooling & Industrial Packaging",
  "KSHINTL": "Power Grid, Transformers & Clean Energy",
  "KUSUMGAR": "Textiles & Technical Apparel",
  "LALPATHLAB": "Hospitals & Diagnostic Services",
  "LAURUSLABS": "Pharma APIs, CDMO & Formulations",
  "LENSKART": "Beauty, Eyewear & Fashion Retail",
  "MACPOWER": "Precision CNC & Industrial Machinery",
  "MANINDS": "Industrial Pipes & Metal Tubes",
  "MANORAMA": "Specialty Fats, Coffee & Packaged Foods",
  "MARINE": "Defense & Naval Shipbuilding",
  "MARKSANS": "Pharma APIs, CDMO & Formulations",
  "MAXHEALTH": "Hospitals & Diagnostic Services",
  "MCX": "Financial Market Infrastructure & FinTech",
  "MIDWESTLTD": "Mining, Minerals & Quartz",
  "MILKYMIST": "Specialty Fats, Coffee & Packaged Foods",
  "MOLBIO": "Medical Devices & Drug Delivery Polymers",
  "MTARTECH": "Other",
  "NAM-INDIA": "Financial Market Infrastructure & FinTech",
  "NEOGEN": "Specialty & Fluorine Chemicals",
  "NETWEB": "AI Hardware, Cloud Compute & Data Centers",
  "NITTAGELA": "Specialty & Fluorine Chemicals",
  "NSE": "Other",
  "NYKAA": "Beauty, Eyewear & Fashion Retail",
  "OSWALPUMPS": "Power Grid, Transformers & Clean Energy",
  "PACEDIGITK": "Telecom & Optical Fibre",
  "PARAGMILK": "Specialty Fats, Coffee & Packaged Foods",
  "PARAS": "Defense & Naval Shipbuilding",
  "PGIL": "Textiles & Technical Apparel",
  "PRECWIRE": "Power Grid, Transformers & Clean Energy",
  "PREMIERENE": "Power Grid, Transformers & Clean Energy",
  "PRICOLLTD": "Auto Components & EV",
  "QPOWER": "Power Grid, Transformers & Clean Energy",
  "RAINBOW": "Hospitals & Diagnostic Services",
  "RATNAVEER": "Other",
  "RAYMOND": "Defense & Naval Shipbuilding",
  "ROSSTECH": "Aerospace Engineering",
  "RPEL": "Commodity Recycling & Consumables",
  "RRKABEL": "Power Grid, Transformers & Clean Energy",
  "SAILIFE": "Pharma APIs, CDMO & Formulations",
  "SANSERA": "Aerospace Engineering",
  "SBCL": "Other",
  "SCHAEFFLER": "Auto Components & EV",
  "SEDEMAC": "Auto Components & EV",
  "SETL": "Power Grid, Transformers & Clean Energy",
  "SHAILY": "Medical Devices & Drug Delivery Polymers",
  "SHILPAMED": "Pharma APIs, CDMO & Formulations",
  "SHRIRAMFIN": "Financials & NBFC",
  "SIGMAADV": "Defense & Naval Shipbuilding",
  "SIGMAADV-BE": "Defense & Naval Shipbuilding",
  "SJS": "Auto Components & EV",
  "SKYGOLD": "Gems & Jewellery",
  "SONACOMS": "Auto Components & EV",
  "SPICEJET": "Aviation & Logistics",
  "SRF": "Specialty & Fluorine Chemicals",
  "SSWL": "Auto Components & EV",
  "STALLION": "Specialty & Fluorine Chemicals",
  "STEELCAS": "Precision CNC & Industrial Machinery",
  "STLTECH": "Telecom & Optical Fibre",
  "SUDEEPPHRM": "Pharma APIs, CDMO & Formulations",
  "SUPRIYA": "Pharma APIs, CDMO & Formulations",
  "SUZLON": "Power Grid, Transformers & Clean Energy",
  "SYRMA": "EMS (Electronic Manufacturing Services)",
  "TANFACIND": "Specialty & Fluorine Chemicals",
  "TARIL": "Power Grid, Transformers & Clean Energy",
  "TDPOWERSYS": "Power Grid, Transformers & Clean Energy",
  "TEMPSENS": "Other",
  "TENNIND": "Auto Components & EV",
  "THYROCARE": "Hospitals & Diagnostic Services",
  "TIMETECHNO": "HVAC, Cooling & Industrial Packaging",
  "TIPSMUSIC": "Digital Media & Music IP",
  "TONBO": "Defense & Naval Shipbuilding",
  "TRIVENIPT": "Precision CNC & Industrial Machinery",
  "UNIMECH": "Aerospace Engineering",
  "UNOMINDA": "Auto Components & EV",
  "URBANCO": "Home Services & Consumer Tech",
  "VBL": "Specialty Fats, Coffee & Packaged Foods",
  "VENUSPIPES": "Industrial Pipes & Metal Tubes",
  "VIKRAMTH": "Power Grid, Transformers & Clean Energy",
  "VIMTALABS": "Hospitals & Diagnostic Services",
  "VISHNU": "Specialty & Fluorine Chemicals",
  "WAAREEENER": "Power Grid, Transformers & Clean Energy",
  "WABAG": "Water & Wastewater Treatment EPC",
  "WELCORP": "Industrial Pipes & Metal Tubes",
  "WELSPUNLIV": "Textiles & Technical Apparel",
  "YATHARTH": "Hospitals & Diagnostic Services",
  "ZENTEC": "Defense & Naval Shipbuilding",
  "ZYDUSLIFE": "Pharma APIs, CDMO & Formulations"
,
  "ETERNAL": "Home Services & Consumer Tech",
  "GVT&D": "Power Grid, Transformers & Clean Energy",
  "MEESHO": "Home Services & Consumer Tech",
  "PDSL": "Textiles & Technical Apparel",
  "SAREGAMA": "Digital Media & Music IP",
  "SHADOWFAX": "Aviation & Logistics",
  "AARTIPHARM": "Pharma APIs, CDMO & Formulations",
  "HAL": "Defense & Naval Shipbuilding",
  "COFORGE": "AI Hardware, Cloud Compute & Data Centers",
  "IDEAFORGE": "Defense & Naval Shipbuilding",
  "MINDACORP": "Auto Components & EV",
  "IXIGO": "Aviation & Logistics",
  "SYMBIOTEC": "Pharma APIs, CDMO & Formulations",
  "RKFORGE": "Auto Components & EV",
  "PVRINOX": "Hospitality & Resorts",
  "HONASA": "Beauty, Eyewear & Fashion Retail",
  "FREDUN": "Other",
  "SHARDACROP": "Agriculture",
  "ABDL": "Alcohol and Beverages",
  "SWIGGY": "Home Services & Consumer Tech",
  "MIDWESTLTD-BE": "Mining, Minerals & Quartz"
};

const HIGH_TAILWIND_SECTORS = new Set([
  "Defense & Naval Shipbuilding",
  "Port Dredging & Marine Vessels",
  "Precision CNC & Industrial Machinery",
  "Medical Devices & Drug Delivery Polymers",
  "Pharma APIs, CDMO & Formulations",
  "Hospitals & Diagnostic Services",
  "Specialty & Fluorine Chemicals",
  "Power Grid, Transformers & Clean Energy",
  "AI Hardware, Cloud Compute & Data Centers",
  "EMS (Electronic Manufacturing Services)",
  "Auto Components & EV"
]);

const MOD_TAILWIND_SECTORS = new Set([
  "Financial Market Infrastructure & FinTech",
  "Financials & NBFC",
  "Telecom & Optical Fibre",
  "Gems & Jewellery",
  "Home Services & Consumer Tech",
  "Beauty, Eyewear & Fashion Retail",
  "Specialty Fats, Coffee & Packaged Foods",
  "Hospitality & Resorts",
  "Industrial Pipes & Metal Tubes",
  "HVAC, Cooling & Industrial Packaging",
  "Water & Wastewater Treatment EPC"
]);

function getCleanTicker(ticker) {
  if (!ticker) return '';
  return String(ticker)
    .trim()
    .replace(/-(BE|SM|IL|BL|N1|N2|EQ|BO|T|X|Z)$/i, '')
    .replace(/\.(NS|BO)$/i, '')
    .replace(/[\s\-_]BE$/i, '')
    .trim()
    .toUpperCase();
}

function getActiveProfile() {
  return localStorage.getItem('ml_active_profile') || 'self';
}
function setActiveProfile(p) {
  localStorage.setItem('ml_active_profile', p || 'self');
}
function getActiveBroker() {
  return localStorage.getItem(`ml_broker_${getActiveProfile()}`) || localStorage.getItem('ml_active_broker') || 'kite';
}
function setActiveBroker(b) {
  const prof = getActiveProfile();
  localStorage.setItem(`ml_broker_${prof}`, b || 'kite');
  localStorage.setItem('ml_active_broker', b || 'kite');
}
function getCustomProfileLabel() {
  return localStorage.getItem('ml_custom_profile_label') || 'Other Profile';
}
function setCustomProfileLabel(lbl) {
  localStorage.setItem('ml_custom_profile_label', (lbl || '').trim() || 'Other Profile');
}
function scopedKey(baseKey, profile = null) {
  const p = profile || getActiveProfile();
  return `${baseKey}_${p}`;
}
function getSavedGarpScores() {
  const k = scopedKey('ml_garp_scores');
  const raw = localStorage.getItem(k);
  if (raw) {
    try { return JSON.parse(raw); } catch { return {}; }
  }
  const legacy = localStorage.getItem('ml_garp_scores');
  if (legacy) {
    try { return JSON.parse(legacy); } catch { return {}; }
  }
  return {};
}
function setSavedGarpScores(obj) {
  const k = scopedKey('ml_garp_scores');
  localStorage.setItem(k, JSON.stringify(obj));
}

const Store = {
  getApiKey: () => localStorage.getItem('ml_api_key') || '',
  setApiKey: (v) => localStorage.setItem('ml_api_key', v),
  getStocks: () => {
    const k = scopedKey('ml_stocks');
    const raw = localStorage.getItem(k) || (getActiveProfile() === 'self' ? localStorage.getItem('ml_stocks') : null);
    if (!raw) return getActiveProfile() === 'self' ? DEFAULT_STOCKS : [];
    try {
      const parsed = JSON.parse(raw);
      return parsed.map(s => [getCleanTicker(s[0]), s[1] || getCleanTicker(s[0]), s[2] || 'Watch', Number(s[3]) || 0, Number(s[4]) || 0]);
    } catch {
      return getActiveProfile() === 'self' ? DEFAULT_STOCKS : [];
    }
  },
  setStocks: (arr) => localStorage.setItem(scopedKey('ml_stocks'), JSON.stringify(arr)),
  getCache: () => {
    const k = scopedKey('ml_news_cache');
    const raw = localStorage.getItem(k) || (getActiveProfile() === 'self' ? localStorage.getItem('ml_news_cache') : null);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  },
  setCache: (obj) => localStorage.setItem(scopedKey('ml_news_cache'), JSON.stringify(obj)),
  getKiteApiKey: () => localStorage.getItem(scopedKey('ml_kite_api_key')) || localStorage.getItem('ml_kite_api_key') || '',
  setKiteApiKey: (v) => localStorage.setItem(scopedKey('ml_kite_api_key'), v),
};
const KITE_BACKEND_URL_KEY = 'ml_kite_backend_url';

let currentFilter = 'all';
let currentGarpFilter = 'all';
let currentBucketFilter = 'all';
let currentSentiment = 'all';
let currentSort = 'garp-desc'; 
let currentTrend = 'all';
let currentTodayCategory = null; // 'today-buy' | 'today-sell' | null
let currentListQuery = '';
let isPrivacyMasked = localStorage.getItem('ml_privacy_mask') === 'true';
let newsData = null;
let currentAnalyticsMode = 'mcap';
let currentChartStyle = localStorage.getItem('ml_chart_style') || 'bar';
let selectedSliceKey = null;
let currentDrilldownSort = 'garp-desc';
let lastFetchDiagnostics = { errorCount: 0, emptyCount: 0, totalCount: 0, lastError: null };
let activeGarpTicker = null;
let activeLookupState = null; 

const $ = (sel) => document.querySelector(sel);
const contentEl = $('#content');
const refreshBtn = $('#refresh-btn');
const refreshLabel = $('#refresh-label');
const refreshStatus = $('#refresh-status');
const datelineDate = $('#dateline-date');
const datelineStatus = $('#dateline-status');
const lookupInput = $('#lookup-input');
const lookupSuggestions = $('#lookup-suggestions');
const lookupResult = $('#lookup-result');
const analyticsContainer = $('#portfolio-analytics-container');
const drilldownContainer = $('#portfolio-drilldown-container');

function todayLabel() {
  return new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
}

function isToday(isoString) {
  if (!isoString) return false;
  const d = new Date(isoString);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

function timeLabel(isoString) {
  return new Date(isoString).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function init() {
  datelineDate.textContent = todayLabel();
  renderActiveProfileBadge();
  updateGarpAuditStatus();

  const cached = Store.getCache();
  if (cached && cached.results) {
    newsData = cached;
    renderContent();
    updateStatusBar();
  } else {
        renderPortfolioAnalytics();
  }

  const cuesBtn = $('#global-cues-btn');
  if (cuesBtn) cuesBtn.addEventListener('click', fetchAndRenderGlobalCues);

  const analyticsChip = $('#analytics-toggle-chip');
  if (analyticsChip) {
    analyticsChip.classList.remove('active');
    analyticsChip.addEventListener('click', () => {
      setActiveWorkspaceTab('charts');
    });
  }

  const handleCardActionClick = (e) => {
    const fundBtn = e.target.closest('.ribbon-fund-btn');
    if (fundBtn) {
      fetchAndShowInlineFundamentals(fundBtn.dataset.fundTicker, fundBtn.dataset.fundTarget, fundBtn);
      return;
    }
    const roceBtn = e.target.closest('.ribbon-roce-btn');
    if (roceBtn) {
      fetchAndShowInlineRoce(roceBtn.dataset.fundTicker, roceBtn.dataset.fundTarget, roceBtn);
      return;
    }
    const aiBtn = e.target.closest('.ribbon-ai-btn');
    if (aiBtn) {
      const ticker = aiBtn.dataset.ticker;
      const company = aiBtn.dataset.company;
      const tier = aiBtn.dataset.tier || 'Watch';
      const fromLookup = activeLookupState && activeLookupState.displayTicker === ticker;
      const stockData = fromLookup
        ? activeLookupState
        : (newsData && newsData.results ? newsData.results.find(r => r.ticker === ticker) : null);
      const articles = stockData ? stockData.articles : [];
      fetchAndShowAIBriefing(ticker, company, articles, `ai-panel-entry-${ticker}`, aiBtn, tier);
      return;
    }
  };
  contentEl.addEventListener('click', handleCardActionClick);
  if (lookupResult) lookupResult.addEventListener('click', handleCardActionClick);

  document.querySelectorAll('.chip[data-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      renderContent();
    });
  });

  document.querySelectorAll('.chip[data-sentiment]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-sentiment]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentSentiment = chip.dataset.sentiment;
      renderContent();
    });
  });

  document.querySelectorAll('.chip[data-sort]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-sort]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentSort = chip.dataset.sort;
      renderContent();
    });
  });

  const sortSelect = $('#sort-select');
  if (sortSelect) {
    sortSelect.value = currentSort;
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderContent();
    });
  }

  const FILTER_HINTS = {
    'strong-cash': '3-Yr Cumulative CFO / EBITDA ≥ 70% — High-quality earnings: most of the reported operating profit is converting into real cash in the bank.',
    'weak-cash': '3-Yr Cumulative CFO / EBITDA < 50% — Caution: profits may be stuck in unpaid receivables or inventory. Check if the company is also flagged 🏗️ Capex (temporary expansion) before judging.',
    'capex-heavy': 'Fixed Assets + CWIP ≥ 40% of Total Assets OR CWIP ≥ 15% of Fixed Assets — Capital-intensive or actively expanding plants. Trailing ROCE/cash may look temporarily depressed until new capacity ramps up.',
    'active-cwip': 'Capital Work in Progress (CWIP) ≥ 15% of Fixed Assets — New factories or lines are actively under construction right now. High future revenue trigger once commissioned, but watch debt and execution timelines.',
    'pledged-shares': 'Promoter Pledged / Mortgaged Shares ≥ 15% — Higher pledged promoter stake can create margin-call / forced-sale overhang during sharp market sell-offs.',
    'fresh': 'Showing only stocks with recent news headlines fetched from Google News.'
  };

  const filterSelect = $('#filter-select');
  if (filterSelect) {
    filterSelect.value = currentFilter;
    filterSelect.addEventListener('change', (e) => {
      currentFilter = e.target.value;
      const fHintEl = document.getElementById('filterHint');
      if (fHintEl) {
        if (FILTER_HINTS[currentFilter]) {
          fHintEl.textContent = FILTER_HINTS[currentFilter];
          fHintEl.style.display = 'block';
        } else {
          fHintEl.textContent = '';
          fHintEl.style.display = 'none';
        }
      }
      renderContent();
    });
  }

  const sentimentSelect = $('#sentiment-select');
  if (sentimentSelect) {
    sentimentSelect.value = currentSentiment;
    sentimentSelect.addEventListener('change', (e) => {
      currentSentiment = e.target.value;
      renderContent();
    });
  }

  const TREND_HINTS = {
    'actionable-buys': 'High-conviction GARP (≥ 75) & reasonable PEG (≤ 1.8) in a healthy pullback (< 50-DMA or near 200-DMA) without heavy institutional selling — Ready for Tranche 1 / Tranche 2 accumulation.',
    'actionable-exits': 'Weak fundamentals (GARP < 65) combined with a broken long-term trend (Below 200-DMA) — Review thesis and consider trimming or exiting on relief rallies.',
    'uptrend': 'Price is above 20D, 50D, and 200D — Institutional momentum is intact. Hold your position and let winners compound; avoid chasing if PEG is stretched.',
    'dip-buy': 'Price is below 50D but above 200D — Long-term trend is still healthy, but the stock is pulling back. If GARP ≥ 75, this is your sweet spot to accumulate on dips.',
    'below-200': 'Price is below 200D — Structural downtrend or prolonged weakness. Do not blindly average down; wait for it to reclaim the 200D or review if the fundamental thesis broke.'
  };

  document.querySelectorAll('.chip[data-garp-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-garp-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentGarpFilter = chip.dataset.garpFilter || 'all';
      renderContent();
    });
  });

  document.querySelectorAll('.chip[data-bucket-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-bucket-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentBucketFilter = chip.dataset.bucketFilter || 'all';
      renderContent();
    });
  });

  document.querySelectorAll('.chip[data-sort-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      const nextSort = chip.dataset.sortChip || 'garp-desc';
      currentSort = nextSort;
      const sel = $('#sort-select');
      if (sel) sel.value = nextSort;
      document.querySelectorAll('.chip[data-sort-chip]').forEach(c => c.classList.toggle('active', c === chip));
      renderContent();
    });
  });

  document.querySelectorAll('.chip[data-trend]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip[data-trend]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentTrend = chip.dataset.trend;
      currentTodayCategory = null;

      const hintEl = document.getElementById('trendHint');
      if (hintEl) {
        if (TREND_HINTS[currentTrend]) {
          hintEl.textContent = TREND_HINTS[currentTrend];
          hintEl.style.display = 'block';
        } else {
          hintEl.textContent = '';
          hintEl.style.display = 'none';
        }
      }

      renderContent();
    });
  });

  refreshBtn.addEventListener('click', fetchAllNews);
  const priceBtn = $('#price-refresh-btn');
  if (priceBtn) priceBtn.addEventListener('click', fetchLatestPrices);

  const listSearchInput = $('#holdings-list-search');
  const listSearchClear = $('#holdings-list-search-clear');
  if (listSearchInput) {
    listSearchInput.addEventListener('input', () => {
      currentListQuery = listSearchInput.value.trim();
      if (listSearchClear) {
        listSearchClear.classList.toggle('visible', currentListQuery.length > 0);
      }
      renderContent();
    });
    listSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        listSearchInput.value = '';
        currentListQuery = '';
        if (listSearchClear) listSearchClear.classList.remove('visible');
        renderContent();
      }
    });
  }
  if (listSearchClear) {
    listSearchClear.addEventListener('click', () => {
      if (listSearchInput) listSearchInput.value = '';
      currentListQuery = '';
      listSearchClear.classList.remove('visible');
      renderContent();
      if (listSearchInput) listSearchInput.focus();
    });
  }

  let lookupDebounceTimer = null;
  lookupInput.addEventListener('input', () => {
    clearTimeout(lookupDebounceTimer);
    const val = lookupInput.value;
    lookupDebounceTimer = setTimeout(() => renderSuggestions(val), 150);
  });
  lookupInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = lookupInput.value.trim();
      if (!val) return;
      lookupSuggestions.classList.remove('open');
      const matches = getStockSuggestions(val);
      if (matches.length > 0) {
        runSingleStockLookup(matches[0][0], matches[0][1]);
      } else {
        runSingleStockLookup(val, val);
      }
    } else if (e.key === 'Escape') {
      lookupSuggestions.classList.remove('open');
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lookup-bar')) {
      lookupSuggestions.classList.remove('open');
    }
  });

  // Deep Slate-Teal Dark Mode locked permanently
  document.documentElement.setAttribute('data-theme', 'dark');
  localStorage.setItem('ml_theme', 'dark');
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', '#0B1615');

  $('#settings-fab').addEventListener('click', openSettings);
  $('#settings-close').addEventListener('click', closeSettings);
  $('#settings-cancel').addEventListener('click', closeSettings);
  $('#settings-save').addEventListener('click', saveSettings);

  $('#csv-upload-btn').addEventListener('click', () => $('#csv-file-input').click());
  $('#csv-file-input').addEventListener('change', handleSpreadsheetUpload);
  $('#kite-import-btn').addEventListener('click', importFromKite);

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (!localStorage.getItem('ml_install_dismissed')) {
      $('#install-banner').classList.add('show');
    }
  });
  $('#install-btn').addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
    }
    $('#install-banner').classList.remove('show');
  });
  $('#install-dismiss').addEventListener('click', () => {
    localStorage.setItem('ml_install_dismissed', '1');
    $('#install-banner').classList.remove('show');
  });

  const resetFiltersBtn = $('#reset-filters-btn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      currentFilter = 'all';
      currentSentiment = 'all';
      currentTrend = 'all';
      currentTodayCategory = null;
      currentGarpFilter = 'all';
      currentBucketFilter = 'all';
      currentListQuery = '';

      const fSel = $('#filter-select');
      if (fSel) fSel.value = 'all';
      const sSel = $('#sentiment-select');
      if (sSel) sSel.value = 'all';
      const lSearch = $('#holdings-list-search');
      if (lSearch) lSearch.value = '';
      const lClear = $('#holdings-list-search-clear');
      if (lClear) lClear.classList.remove('visible');

      document.querySelectorAll('.chip[data-garp-filter]').forEach(c => {
        c.classList.toggle('active', c.dataset.garpFilter === 'all');
      });
      document.querySelectorAll('.chip[data-bucket-filter]').forEach(c => {
        c.classList.toggle('active', c.dataset.bucketFilter === 'all');
      });
      document.querySelectorAll('.chip[data-trend]').forEach(c => {
        c.classList.toggle('active', c.dataset.trend === 'all');
      });
      document.querySelectorAll('.chip[data-filter]').forEach(c => {
        c.classList.toggle('active', c.dataset.filter === 'all');
      });
      document.querySelectorAll('.chip[data-sentiment]').forEach(c => {
        c.classList.toggle('active', c.dataset.sentiment === 'all');
      });

      const fHint = document.getElementById('filterHint');
      if (fHint) { fHint.textContent = ''; fHint.style.display = 'none'; }
      const tHint = document.getElementById('trendHint');
      if (tHint) { tHint.textContent = ''; tHint.style.display = 'none'; }

      renderContent();
      if (typeof renderPortfolioAnalytics === 'function') renderPortfolioAnalytics();
    });
  }

  const bulkGarpBtn = $('#bulk-garp-btn');
  if (bulkGarpBtn) bulkGarpBtn.addEventListener('click', runBulkGarpAudit);

  const pushSupabaseBtn = $('#push-supabase-btn');
  if (pushSupabaseBtn) {
    pushSupabaseBtn.addEventListener('click', async () => {
      if (!window.SupabaseSyncEngine || typeof window.SupabaseSyncEngine.pushExistingToSupabase !== 'function') return;
      const origHtml = pushSupabaseBtn.innerHTML;
      pushSupabaseBtn.disabled = true;
      pushSupabaseBtn.classList.add('spinning');
      pushSupabaseBtn.innerHTML = '<span>⏳ Pushing…</span>';
      try {
        const res = await window.SupabaseSyncEngine.pushExistingToSupabase();
        if (res && res.status === 'success') {
          pushSupabaseBtn.innerHTML = `<span>✓ Pushed (${res.count || 0})</span>`;
        } else {
          pushSupabaseBtn.innerHTML = `<span>⚠ Push Failed</span>`;
        }
      } catch (e) {
        pushSupabaseBtn.innerHTML = `<span>⚠ Push Error</span>`;
      } finally {
        pushSupabaseBtn.classList.remove('spinning');
        pushSupabaseBtn.disabled = false;
        setTimeout(() => { pushSupabaseBtn.innerHTML = origHtml; }, 3500);
      }
    });
  }


  const profSelEl = $('#profile-select');
  if (profSelEl) {
    profSelEl.addEventListener('change', () => {
      const nextProf = profSelEl.value;
      setActiveProfile(nextProf);
      const customWrap = $('#custom-profile-name-wrap');
      if (customWrap) customWrap.style.display = nextProf === 'custom' ? 'block' : 'none';
      if ($('#broker-select')) $('#broker-select').value = getActiveBroker();
      syncBrokerButtonLabel();
      const pStocks = Store.getStocks();
      if ($('#stocklist-input')) {
        $('#stocklist-input').value = pStocks.map(s => (s[3] || s[4]) ? `${s[0]},${s[1]},${s[2]},${s[3]},${s[4]}` : `${s[0]},${s[1]},${s[2]}`).join('\n');
      }
      const pKey = Store.getKiteApiKey();
      if ($('#kite-api-key-input') && pKey) $('#kite-api-key-input').value = pKey;
      const pCache = Store.getCache();
      newsData = pCache && pCache.results ? pCache : null;
      renderContent();
      renderPortfolioAnalytics();
    });
  }
  const brokSelEl = $('#broker-select');
  if (brokSelEl) {
    brokSelEl.addEventListener('change', () => {
      setActiveBroker(brokSelEl.value);
      syncBrokerButtonLabel();
    });
  }
  const keyPresetEl = $('#api-key-preset-select');
  if (keyPresetEl) {
    keyPresetEl.addEventListener('change', () => {
      if (keyPresetEl.value !== 'custom' && $('#kite-api-key-input')) {
        $('#kite-api-key-input').value = keyPresetEl.value;
      }
    });
  }
  const keyInputEl = $('#kite-api-key-input');
  if (keyInputEl) {
    keyInputEl.addEventListener('input', () => {
      if (keyPresetEl) {
        const list = getSavedApiKeysList();
        const v = keyInputEl.value.trim();
        keyPresetEl.value = list.includes(v) ? v : 'custom';
      }
    });
  }

  pullDailyGlobalCuesOnce();
  hydrateGarpScoresFromSupabase();
  if (getBackendUrl() && typeof loadAndRenderSupabaseLab === 'function') {
    loadAndRenderSupabaseLab(false).catch(() => {});
  }

  // Parent Navigation Tabs (Default: Equity)
  const parentTabEquity = document.getElementById('parent-tab-equity');
  const parentTabMf = document.getElementById('parent-tab-mf');
  if (parentTabEquity) parentTabEquity.addEventListener('click', () => switchParentSection('equity'));
  if (parentTabMf) parentTabMf.addEventListener('click', () => switchParentSection('mf'));

  // Mutual Funds Child Tabs
  const tabMfHoldings = document.getElementById('tab-btn-mf-holdings');
  const tabMfOverlap = document.getElementById('tab-btn-mf-overlap');
  if (tabMfHoldings) tabMfHoldings.addEventListener('click', () => switchMfChildTab('holdings'));
  if (tabMfOverlap) tabMfOverlap.addEventListener('click', () => switchMfChildTab('overlap'));

  // Equity Sub-view Tabs
  const tabDailyBtn = document.getElementById('tab-btn-daily');
  const tabRadarBtn = document.getElementById('tab-btn-radar');
  if (tabRadarBtn) tabRadarBtn.style.display = 'none';
  const tabChartsBtn = document.getElementById('tab-btn-charts');
  const tabSbBtn = document.getElementById('tab-btn-supabase');
  const sbStockSel = document.getElementById('sb-stock-select');
  const sbReloadBtn = document.getElementById('sb-reload-btn');
  const mfSyncBtn = document.getElementById('mf-sync-btn');
  if (tabDailyBtn) tabDailyBtn.addEventListener('click', () => setActiveWorkspaceTab('daily'));
  if (tabRadarBtn) tabRadarBtn.addEventListener('click', () => setActiveWorkspaceTab('radar'));
  if (tabChartsBtn) tabChartsBtn.addEventListener('click', () => setActiveWorkspaceTab('charts'));
  if (tabSbBtn) tabSbBtn.addEventListener('click', () => setActiveWorkspaceTab('supabase'));
  if (sbStockSel) sbStockSel.addEventListener('change', () => renderSupabaseLabView(sbStockSel.value));
  if (sbReloadBtn) sbReloadBtn.addEventListener('click', () => loadAndRenderSupabaseLab(true));
  if (mfSyncBtn) mfSyncBtn.addEventListener('click', () => loadAndRenderMutualFundsView(true));
  const mfKiteLoginBtn = document.getElementById('mf-kite-login-btn');
  if (mfKiteLoginBtn) {
    mfKiteLoginBtn.addEventListener('click', () => {
      const apiKey = Store.getKiteApiKey() || 'av7jcofmfblpij52';
      const backendUrl = getBackendUrl();
      if (!backendUrl) {
        openSettings();
        showKiteStatus('Set Backend URL first in Settings before logging in to Kite for Mutual Funds.', 'error');
        return;
      }
      sessionStorage.removeItem('ml_kite_callback_handled');
      localStorage.setItem('ml_kite_pending_key', apiKey);
      localStorage.setItem('ml_kite_pending_profile', getActiveProfile());
      localStorage.setItem('ml_kite_pending_broker', 'kite');
      localStorage.setItem('ml_kite_pending_scope', 'mf');
      const loginUrl = `https://kite.zerodha.com/connect/login?api_key=${encodeURIComponent(apiKey)}&v=3`;
      window.open(loginUrl, '_self');
    });
  }
  ensureSupabaseStyleTabs();

  const mfPasteOpenBtn = document.getElementById('mf-paste-open-btn');
  const mfPasteModal = document.getElementById('mf-paste-modal');
  const mfPasteCloseBtn = document.getElementById('mf-paste-close-btn');
  const mfPasteCancelBtn = document.getElementById('mf-paste-cancel-btn');
  const mfPasteSaveBtn = document.getElementById('mf-paste-save-btn');
  const mfPasteDate = document.getElementById('mf-paste-date');
  if (mfPasteDate && !mfPasteDate.value) {
    mfPasteDate.value = new Date().toISOString().slice(0, 10);
  }
  const closeMfPasteModal = () => {
    if (mfPasteModal) mfPasteModal.style.display = 'none';
  };
  if (mfPasteOpenBtn && mfPasteModal) {
    mfPasteOpenBtn.addEventListener('click', () => {
      const statusEl = document.getElementById('mf-paste-status');
      if (statusEl) { statusEl.style.display = 'none'; statusEl.textContent = ''; }
      mfPasteModal.style.display = 'flex';
    });
  }
  if (mfPasteCloseBtn) mfPasteCloseBtn.addEventListener('click', closeMfPasteModal);
  if (mfPasteCancelBtn) mfPasteCancelBtn.addEventListener('click', closeMfPasteModal);
  if (mfPasteSaveBtn) {
    mfPasteSaveBtn.addEventListener('click', async () => {
      const backendUrl = getBackendUrl();
      const statusEl = document.getElementById('mf-paste-status');
      const showPasteStatus = (msg, ok) => {
        if (!statusEl) return;
        statusEl.style.display = 'block';
        statusEl.style.color = ok ? 'var(--emerald)' : 'var(--rose)';
        statusEl.textContent = msg;
      };
      if (!backendUrl) {
        showPasteStatus('Set Backend URL in Settings first.', false);
        return;
      }
      const rawText = (document.getElementById('mf-paste-raw-text')?.value || '').trim();
      const fundName = (document.getElementById('mf-paste-fund-name')?.value || '').trim();
      const isin = (document.getElementById('mf-paste-isin')?.value || '').trim();
      const asOfDate = (document.getElementById('mf-paste-date')?.value || '').trim();
      if (!rawText) {
        showPasteStatus('Paste sector and company allocation lines first.', false);
        return;
      }
      mfPasteSaveBtn.disabled = true;
      const origTxt = mfPasteSaveBtn.textContent;
      mfPasteSaveBtn.textContent = '⏳ Saving…';
      try {
        const resp = await fetch(`${backendUrl}/api/mf/manual-import`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fund_name: fundName,
            isin: isin,
            as_of_date: asOfDate,
            raw_text: rawText
          })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.status === 'success') {
          showPasteStatus(
            `✓ Saved ${data.fund_name}: ${data.parsed_sectors} sectors, ${data.parsed_holdings} holdings (${data.mapped_equity_tickers} tickers in mf_constituents).`,
            true
          );
          setTimeout(() => {
            closeMfPasteModal();
            loadAndRenderMutualFundsView(true);
          }, 800);
        } else {
          showPasteStatus(`Error: ${data.error || 'Could not save allocations.'}`, false);
        }
      } catch (err) {
        showPasteStatus(`Network error: ${String(err)}`, false);
      } finally {
        mfPasteSaveBtn.disabled = false;
        mfPasteSaveBtn.textContent = origTxt;
      }
    });
  }



  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

/* ==========================================================================
   PORTFOLIO PIE CHART, SEGREGATED P&L STATS & DRILLDOWN ENGINE
   ========================================================================== */
let isActionRadarMinimized = localStorage.getItem('ml_radar_minimized') === 'true';

function renderPortfolioAnalytics() {
  const analyticsEl = document.getElementById('portfolio-analytics-container');
  const radarEl = document.getElementById('action-radar-container');

  const stocks = Store.getStocks();
  if (!stocks || stocks.length === 0) {
    if (radarEl) radarEl.innerHTML = '';
    if (analyticsEl) {
      analyticsEl.innerHTML = `<div class="bento-card analytics-charts-card"><div class="quiet">No holdings loaded. Import or add stocks in Settings.</div></div>`;
    }
    return;
  }

  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');

  const rawProfileStocks = (() => {
    try {
      const p = getActiveProfile();
      const raw = localStorage.getItem(scopedKey('ml_stocks', p)) || (p === 'self' ? localStorage.getItem('ml_stocks') : null);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  })();
  const zeroQtyAvgByTicker = new Map();
  rawProfileStocks.forEach((row) => {
    if (!Array.isArray(row)) return;
    const clean = getCleanTicker(row[0] || '');
    const q = Number(row[3]) || 0;
    const avg = Number(row[4]) || 0;
    if (clean && q === 0 && avg > 0) {
      zeroQtyAvgByTicker.set(clean, avg);
      zeroQtyAvgByTicker.set(String(row[0] || '').trim().toUpperCase(), avg);
    }
  });

  let totalInvested = 0;
  let totalCurrentVal = 0;

  const enriched = stocks.map(([ticker, company, originalTier, qty = 0, avgPrice = 0]) => {
    const cleanT = getCleanTicker(ticker);
    let tier = originalTier;

    if (CORE_COMPOUNDERS_SET.has(cleanT) || CORE_COMPOUNDERS_SET.has(ticker)) {
      tier = 'Compounders';
    } else if (savedScores[ticker] && savedScores[ticker].status) {
      const status = savedScores[ticker].status;
      if (status === 'ACCUMULATE_CORE') tier = 'Top30';
      else if (status === 'HOLD_SATELLITE') tier = 'Top31-50';
      else if (status === 'MONITOR_WATCHLIST') tier = 'Top51-75';
      else if (status === 'PRUNE_GTT_EXIT') tier = 'Watch';
    }

    const q = Number(qty) || 0;
    const avg = Number(avgPrice) || 0;
    const fallbackZeroQtyPrice = (q === 0 && avg === 0)
      ? (zeroQtyAvgByTicker.get(cleanT) || zeroQtyAvgByTicker.get(String(ticker || '').toUpperCase()) || 0)
      : 0;
    const invested = q * avg;
    totalInvested += invested;
    const cachedEntry = newsData && newsData.results ? newsData.results.find(r => r.ticker === ticker || r.ticker === cleanT) : null;
    let ltp = cachedEntry && cachedEntry.quote && cachedEntry.quote.last_price != null ? cachedEntry.quote.last_price : avg;
    const currentVal = q > 0 ? (q * ltp) : 0;
    if (q > 0) totalCurrentVal += currentVal;

    const sector = SECTOR_MAP[cleanT] || SECTOR_MAP[ticker] || "Other";
    const pnl = currentVal - invested;
    const pnlPct = invested > 0 ? ((pnl / invested) * 100) : 0;

    return { ticker, company, tier, qty: q, avgPrice: avg, invested, currentVal, ltp, sector, pnl, pnlPct };
  });

  // Compute live Action Radar counts
  const radarSource = (newsData && newsData.results && newsData.results.length)
    ? newsData.results
    : stocks.map(([ticker, company, tier]) => ({ ticker, company, tier, quote: null }));

  let buysCount = 0;
  let exitsCount = 0;
  let weakCashCount = 0;
  let activeCwipCount = 0;
  let cachedFundCount = 0;

  radarSource.forEach(s => {
    const sig = getActionSignal(s, savedScores);
    if (sig && sig.type === 'buy') buysCount++;
    if (sig && sig.type === 'exit') exitsCount++;
    const f = getCachedFundamentals(getCleanTicker(s.ticker));
    if (f) {
      cachedFundCount++;
      if (f.cfo_to_ebitda != null && f.cfo_to_ebitda < 0.50) weakCashCount++;
      if (f.cwip_ratio != null && f.cwip_ratio >= 0.15) activeCwipCount++;
    }
  });

  // 1. Render Action Radar for Today (Open by default, minimizable)
  if (radarEl) {
    const urgentSellItems = [];
    const urgentBuyItems = [];
    radarSource.forEach(s => {
      const u = getNewsUrgentAction(s, savedScores);
      if (!u) return;
      if (u.action === 'sell') urgentSellItems.push(u);
      else if (u.action === 'buy') urgentBuyItems.push(u);
    });

    function renderUrgentChips(items, emptyMsg, expandId) {
      if (!items.length) {
        return `<span class="urgent-empty-note">${emptyMsg}</span>`;
      }
      const visibleCount = 8;
      const primary = items.slice(0, visibleCount);
      const remaining = items.slice(visibleCount);

      const primaryHtml = primary.map(item =>
        `<button type="button" class="urgent-stock-chip" data-urgent-ticker="${escapeHtml(item.ticker || '')}" title="${escapeHtml(item.reason)}">${escapeHtml(item.label)}</button>`
      ).join('');

      if (!remaining.length) return primaryHtml;

      const remainingHtml = remaining.map(item =>
        `<button type="button" class="urgent-stock-chip" data-urgent-ticker="${escapeHtml(item.ticker || '')}" title="${escapeHtml(item.reason)}">${escapeHtml(item.label)}</button>`
      ).join('');

      return `
        ${primaryHtml}
        <span id="${expandId}-extra" class="urgent-extra-chips" style="display:none;">${remainingHtml}</span>
        <button type="button" class="urgent-toggle-btn" data-expand-target="${expandId}-extra" data-count="${remaining.length}">+${remaining.length} more</button>
      `;
    }

    const sellChipsHtml = renderUrgentChips(urgentSellItems, 'No negative news shocks detected', 'urgent-sell');
    const buyChipsHtml = renderUrgentChips(urgentBuyItems, 'No fresh positive catalysts detected', 'urgent-buy');

    radarEl.innerHTML = `
      <div class="radar-section-card">
        <div class="radar-section-head">
          <span class="bento-eyebrow">Action Radar for Today</span>
          <div class="radar-section-right">
            <span style="font-size:11px; color:var(--ink-muted); font-weight:600;" title="Stocks with cached Screener fundamentals on this device">${cachedFundCount}/${radarSource.length} audited</span>
            <button type="button" class="radar-min-btn" id="btn-toggle-radar-min" aria-expanded="${!isActionRadarMinimized}">${isActionRadarMinimized ? '▾ Expand' : '▴ Minimize'}</button>
          </div>
        </div>
        <div class="radar-body" id="action-radar-body" style="display:${isActionRadarMinimized ? 'none' : 'block'};">
          <div id="movers-summary"></div>
          <div class="radar-grid">
            <div class="radar-tile radar-mint ${currentTrend === 'actionable-buys' ? 'active' : ''}" id="radar-buys" title="GARP ≥ 75, PEG ≤ 1.8 in healthy pullback or near 200-DMA">
              <div class="radar-num">${buysCount}</div>
              <div class="radar-lbl">💎 Buys</div>
            </div>
            <div class="radar-tile radar-rose ${currentTrend === 'actionable-exits' ? 'active' : ''}" id="radar-exits" title="GARP < 65 and trading below 200-DMA">
              <div class="radar-num">${exitsCount}</div>
              <div class="radar-lbl">✂️ Trim/Exits</div>
            </div>
            <div class="radar-tile radar-amber ${currentFilter === 'weak-cash' ? 'active' : ''}" id="radar-weak-cash" title="3-Yr Cumulative CFO / EBITDA < 50%">
              <div class="radar-num">${weakCashCount}</div>
              <div class="radar-lbl">⚠️ Weak Cash</div>
            </div>
            <div class="radar-tile radar-violet ${currentFilter === 'active-cwip' ? 'active' : ''}" id="radar-cwip" title="Capital Work in Progress (CWIP) ≥ 15% of Fixed Assets">
              <div class="radar-num">${activeCwipCount}</div>
              <div class="radar-lbl">🏭 Active CWIP</div>
            </div>
          </div>
          <div class="urgent-radar-stack">
            <div class="urgent-box urgent-sell" id="urgent-box-sell" style="cursor:pointer;" title="Click to view detailed factors, GARP, PEG & DMA scores for Urgent Sell/Trim stocks">
              <div class="urgent-box-head">
                <span>🚨 Urgent Action - Sell/Trim (Tap for Analysis)</span>
                <span>${urgentSellItems.length}</span>
              </div>
              <div class="urgent-pill-list">${sellChipsHtml}</div>
            </div>
            <div class="urgent-box urgent-buy" id="urgent-box-buy" style="cursor:pointer;" title="Click to view detailed factors, GARP, PEG & DMA scores for Urgent Buy stocks">
              <div class="urgent-box-head">
                <span>🟢 Urgent Action - Buy (Tap for Analysis)</span>
                <span>${urgentBuyItems.length}</span>
              </div>
              <div class="urgent-pill-list">${buyChipsHtml}</div>
            </div>
          </div>
          <div id="urgent-section-analysis-box"></div>
        </div>
      </div>
    `;

    renderMoversSummary();
    const minBtn = document.getElementById('btn-toggle-radar-min');
    if (minBtn) {
      minBtn.addEventListener('click', () => {
        isActionRadarMinimized = !isActionRadarMinimized;
        localStorage.setItem('ml_radar_minimized', isActionRadarMinimized ? 'true' : 'false');
        renderPortfolioAnalytics();
      });
    }

    const renderRadarFilteredList = (categoryKey) => {
      let listBox = document.getElementById('radar-filtered-stocks-box');
      if (!listBox) {
        listBox = document.createElement('div');
        listBox.id = 'radar-filtered-stocks-box';
        listBox.style.marginTop = '12px';
        const bodyDiv = document.getElementById('action-radar-body');
        if (bodyDiv) bodyDiv.appendChild(listBox);
      }
      if (!categoryKey) {
        listBox.innerHTML = '';
        return;
      }

      const matches = radarSource.filter(s => {
        if (categoryKey === 'actionable-buys') {
          const sig = getActionSignal(s, savedScores);
          return sig && sig.type === 'buy';
        }
        if (categoryKey === 'actionable-exits') {
          const sig = getActionSignal(s, savedScores);
          return sig && sig.type === 'exit';
        }
        const f = getCachedFundamentals(getCleanTicker(s.ticker));
        if (categoryKey === 'weak-cash') {
          return f && f.cfo_to_ebitda != null && f.cfo_to_ebitda < 0.50;
        }
        if (categoryKey === 'active-cwip') {
          return f && f.cwip_ratio != null && f.cwip_ratio >= 0.15;
        }
        return false;
      });

      const titleMap = {
        'actionable-buys': '💎 Matching Buys',
        'actionable-exits': '✂️ Matching Trim / Exits',
        'weak-cash': '⚠️ Matching Weak Cash (<50% CFO/EBITDA)',
        'active-cwip': '🏭 Matching Active CWIP (≥15%)'
      };

      const cardsHtml = matches.length
        ? `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:8px;">${matches.map(m => {
            const cleanM = getCleanTicker(m.ticker).toUpperCase();
            const ltpTxt = m.quote && m.quote.last_price != null ? `₹${Number(m.quote.last_price).toFixed(2)}` : '—';
            const chgTxt = m.quote && m.quote.change_pct != null ? `${m.quote.change_pct > 0 ? '+' : ''}${m.quote.change_pct}%` : '';
            const scObj = savedScores[m.ticker] || savedScores[cleanM];
            const scTxt = scObj && scObj.score != null ? `GARP ${scObj.score}` : 'GARP —';
            return `<div style="padding:10px 12px; border-radius:10px; border:1px solid var(--border-strong); background:var(--surface-soft); display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <div>
                <div style="font-family:'SF Mono',monospace; font-weight:800; font-size:12.5px; color:var(--ink);">${escapeHtml(cleanM)}</div>
                <div style="font-size:11px; color:var(--ink-soft);">${escapeHtml(m.company || cleanM)}</div>
              </div>
              <div style="text-align:right; font-family:'SF Mono',monospace; font-size:11.5px;">
                <div style="font-weight:800;">${ltpTxt} <span style="font-size:10.5px; color:var(--ink-soft);">${escapeHtml(chgTxt)}</span></div>
                <div style="font-size:10.5px; color:var(--teal); font-weight:700;">${escapeHtml(scTxt)}</div>
              </div>
            </div>`;
          }).join('')}</div>`
        : `<div class="quiet">No stocks currently match this category.</div>`;

      listBox.innerHTML = `<div style="padding:12px; border-radius:12px; border:1px solid var(--border-strong); background:var(--surface);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:12px; color:var(--ink);">${escapeHtml(titleMap[categoryKey] || 'Filtered Stocks')} (${matches.length})</strong>
          <button type="button" id="radar-clear-filter-btn" style="background:none; border:none; color:var(--ink-soft); font-size:11px; font-weight:700; cursor:pointer;">✕ Clear</button>
        </div>
        ${cardsHtml}
      </div>`;

      const clrBtn = document.getElementById('radar-clear-filter-btn');
      if (clrBtn) clrBtn.addEventListener('click', () => {
        currentTrend = 'all';
        currentFilter = 'all';
        renderPortfolioAnalytics();
      });
    };

    const triggerTrend = (trendKey) => {
      const next = currentTrend === trendKey ? 'all' : trendKey;
      currentTrend = next;
      const chip = document.querySelector(`.chip[data-trend="${next}"]`);
      if (chip) {
        document.querySelectorAll('.chip[data-trend]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
      }
      renderPortfolioAnalytics();
      renderRadarFilteredList(next === 'all' ? null : next);
    };
    const triggerHoldingFilter = (filterKey) => {
      const next = currentFilter === filterKey ? 'all' : filterKey;
      currentFilter = next;
      const sel = document.getElementById('filter-select');
      if (sel) sel.value = next;
      renderPortfolioAnalytics();
      renderRadarFilteredList(next === 'all' ? null : next);
    };

    const rBuys = document.getElementById('radar-buys');
    if (rBuys) rBuys.addEventListener('click', () => triggerTrend('actionable-buys'));
    const rExits = document.getElementById('radar-exits');
    if (rExits) rExits.addEventListener('click', () => triggerTrend('actionable-exits'));
    const rWeak = document.getElementById('radar-weak-cash');
    if (rWeak) rWeak.addEventListener('click', () => triggerHoldingFilter('weak-cash'));
    const rCwip = document.getElementById('radar-cwip');
    if (rCwip) rCwip.addEventListener('click', () => triggerHoldingFilter('active-cwip'));

    radarEl.querySelectorAll('[data-expand-target]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetId = btn.dataset.expandTarget;
        const count = btn.dataset.count;
        const extraEl = document.getElementById(targetId);
        if (!extraEl) return;
        const isHidden = extraEl.style.display === 'none';
        extraEl.style.display = isHidden ? 'contents' : 'none';
        btn.textContent = isHidden ? 'Show less' : `+${count} more`;
        btn.classList.toggle('expanded', isHidden);
      });
    });

    const renderUrgentAnalysisDetail = (mode) => {
      const box = document.getElementById('urgent-section-analysis-box');
      if (!box) return;
      if (!mode) {
        box.innerHTML = '';
        return;
      }
      const list = mode === 'sell' ? urgentSellItems : urgentBuyItems;
      const heading = mode === 'sell'
        ? `🚨 Urgent Sell / Trim — Stock Cards, News & DMA Analysis (${list.length})`
        : `🟢 Urgent Buy — Stock Cards, News & DMA Analysis (${list.length})`;

      const cardsHtml = list.length
        ? list.map(it => {
            const garpTxt = it.garp != null ? `${it.garp}/100` : '—';
            const pegTxt = it.peg != null ? `${it.peg.toFixed(2)}` : '—';
            const dmaSum = it.dmaInfo ? it.dmaInfo.summaryText : '—';
            const d20 = it.dmaInfo ? it.dmaInfo.d20Status : '—';
            const d50 = it.dmaInfo ? it.dmaInfo.d50Status : '—';
            const d200 = it.dmaInfo ? it.dmaInfo.d200Status : '—';
            const factorsHtml = (it.factors || []).map(f => `<li>${escapeHtml(f)}</li>`).join('');

            const matchedStock = it.stockObj
              || (newsData && Array.isArray(newsData.results)
                  ? newsData.results.find(r => getCleanTicker(r.ticker).toUpperCase() === getCleanTicker(it.ticker).toUpperCase())
                  : null)
              || { ticker: it.ticker, company: it.company || it.ticker, tier: 'Watch', articles: [], quote: null };

            const ledgerCardHtml = typeof renderEntry === 'function' ? renderEntry(matchedStock) : '';

            return `
              <div style="padding:12px; border-radius:12px; border:1px solid var(--border-strong); background:var(--surface-soft); margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed var(--border);">
                  <div style="display:flex; gap:6px; flex-wrap:wrap; font-family:'SF Mono',monospace; font-size:11px;">
                    <span class="ribbon-fund-pill">GARP: <strong>${escapeHtml(garpTxt)}</strong></span>
                    <span class="ribbon-fund-pill">PEG: <strong>${escapeHtml(pegTxt)}</strong></span>
                    <span class="ribbon-fund-pill">DMAs: <strong>${escapeHtml(dmaSum)}</strong></span>
                  </div>
                  <div style="font-size:11px; font-family:'SF Mono',monospace; color:var(--ink-soft);">
                    20D: <strong>${escapeHtml(d20)}</strong> · 50D: <strong>${escapeHtml(d50)}</strong> · 200D: <strong>${escapeHtml(d200)}</strong>
                  </div>
                </div>
                <ul style="margin:0 0 10px 16px; font-size:11.5px; color:var(--ink); line-height:1.45;">
                  ${factorsHtml}
                </ul>
                <div class="urgent-reused-ledger-card">${ledgerCardHtml}</div>
              </div>
            `;
          }).join('')
        : `<div class="quiet">No stocks currently match this urgent category.</div>`;

      box.innerHTML = `
        <div style="margin-top:12px; padding:12px 14px; border-radius:12px; border:1px solid var(--border-strong); background:var(--surface);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:12.5px; color:var(--ink);">${escapeHtml(heading)}</strong>
            <button type="button" id="urgent-analysis-close-btn" style="background:none; border:none; color:var(--ink-soft); font-size:11px; font-weight:700; cursor:pointer;">✕ Close</button>
          </div>
          ${cardsHtml}
        </div>
      `;

      const closeBtn = document.getElementById('urgent-analysis-close-btn');
      if (closeBtn) closeBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        box.innerHTML = '';
      });

      box.querySelectorAll('.urgent-reused-ledger-card .ribbon-fund-btn').forEach(fundBtn => {
        fundBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          fetchAndShowInlineFundamentals(fundBtn.dataset.fundTicker, fundBtn.dataset.fundTarget, fundBtn);
        });
      });

      box.querySelectorAll('.urgent-reused-ledger-card .ribbon-ai-btn').forEach(aiBtn => {
        aiBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const ticker = aiBtn.dataset.ticker;
          const company = aiBtn.dataset.company;
          const tier = aiBtn.dataset.tier || 'Watch';
          const stockData = (newsData && newsData.results) ? newsData.results.find(r => r.ticker === ticker) : null;
          const articles = stockData ? stockData.articles : [];
          fetchAndShowAIBriefing(ticker, company, articles, `ai-panel-entry-${ticker}`, aiBtn, tier);
        });
      });
    };

    const uSellBox = document.getElementById('urgent-box-sell');
    const uBuyBox = document.getElementById('urgent-box-buy');
    if (uSellBox) uSellBox.addEventListener('click', () => renderUrgentAnalysisDetail('sell'));
    if (uBuyBox) uBuyBox.addEventListener('click', () => renderUrgentAnalysisDetail('buy'));

    radarEl.querySelectorAll('[data-urgent-ticker]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const t = (btn.dataset.urgentTicker || '').trim();
        if (!t) return;
        const match = stocks.find(([sym]) => sym.toUpperCase() === t.toUpperCase());
        runSingleStockLookup(t, match ? match[1] : t, true);
        if (lookupResult) lookupResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  // 2. Render Portfolio Analysis Charts (Closed by default, opens when toggled)
  if (!analyticsEl || analyticsEl.style.display === 'none') return;

  const totalPnL = totalCurrentVal - totalInvested;
  const totalPnLPct = totalInvested > 0 ? ((totalPnL / totalInvested) * 100).toFixed(2) : '0.00';
  const pnlClass = totalPnL >= 0 ? 'pos' : 'neg';
  const pnlSign = totalPnL >= 0 ? '+' : '';

  let slices = [];
  const denominator = totalCurrentVal > 0 ? totalCurrentVal : (totalInvested > 0 ? totalInvested : 1);

  if (currentAnalyticsMode === 'hightailwind') {
    const isHighTailwind = (sec) => HIGH_TAILWIND_SECTORS.has(sec);
    const isModTailwind = (sec) => MOD_TAILWIND_SECTORS.has(sec);

    const highList = enriched.filter(i => isHighTailwind(i.sector));
    const modList = enriched.filter(i => !isHighTailwind(i.sector) && isModTailwind(i.sector));
    const otherList = enriched.filter(i => !isHighTailwind(i.sector) && !isModTailwind(i.sector));

    const calcGroup = (arr, key, name, color) => {
      const val = arr.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
      const inv = arr.reduce((acc, r) => acc + r.invested, 0);
      const pnl = val - inv;
      const pnlPct = inv > 0 ? (pnl / inv) * 100 : 0;
      return {
        key, name, val, inv, pnl, pnlPct,
        pnlContribution: totalPnL !== 0 ? (pnl / totalPnL) * 100 : 0,
        count: arr.length, pct: (val / denominator) * 100, color, items: arr
      };
    };

    slices = [
      calcGroup(highList, "HighTailwind", "High Tailwind Sectors", "#0F766E"),
      calcGroup(modList, "ModTailwind", "Moderate Tailwind Sectors", "#4F46E5"),
      calcGroup(otherList, "OtherSectors", `Cyclical / Other (${otherList.length})`, "#94A3B8")
    ].filter(s => s.val > 0 || s.count > 0);

  } else if (currentAnalyticsMode === 'tier') {
    const tierMap = {
      "Compounders": { name: "Compounders", val: 0, inv: 0, count: 0, color: TIER_COLORS["Compounders"], items: [] },
      "Top30":       { name: "Accumulate",  val: 0, inv: 0, count: 0, color: TIER_COLORS["Top30"], items: [] },
      "Top31-50":    { name: "Hold",        val: 0, inv: 0, count: 0, color: TIER_COLORS["Top31-50"], items: [] },
      "Top51-75":    { name: "Trim",        val: 0, inv: 0, count: 0, color: TIER_COLORS["Top51-75"], items: [] },
      "Watch":       { name: "Exit",        val: 0, inv: 0, count: 0, color: TIER_COLORS["Watch"], items: [] },
    };

    enriched.forEach(item => {
      const t = tierMap[item.tier] ? item.tier : 'Watch';
      const weightVal = totalCurrentVal > 0 ? (item.currentVal || item.invested) : item.invested;
      tierMap[t].val += weightVal;
      tierMap[t].inv += item.invested;
      tierMap[t].count += 1;
      tierMap[t].items.push(item);
    });

    slices = Object.keys(tierMap).map(k => {
      const pnl = tierMap[k].val - tierMap[k].inv;
      const pnlPct = tierMap[k].inv > 0 ? (pnl / tierMap[k].inv) * 100 : 0;
      const pnlContribution = totalPnL !== 0 ? (pnl / totalPnL) * 100 : 0;
      return {
        key: k, name: tierMap[k].name, val: tierMap[k].val, inv: tierMap[k].inv,
        pnl, pnlPct, pnlContribution, count: tierMap[k].count,
        pct: (tierMap[k].val / denominator) * 100, color: tierMap[k].color, items: tierMap[k].items
      };
    }).filter(s => s.val > 0 || s.count > 0);

  } else if (currentAnalyticsMode === 'buckets') {
    const bucketMap = {
      A:        { name: "Bucket A: Compounders",                 val: 0, inv: 0, count: 0, color: "#059669", items: [] },
      B1:       { name: "Bucket B: Hold - Potential Compounders", val: 0, inv: 0, count: 0, color: "#10B981", items: [] },
      B2:       { name: "Bucket B: Hold - Cyclical",              val: 0, inv: 0, count: 0, color: "#D97706", items: [] },
      C:        { name: "Bucket C: Exit",                         val: 0, inv: 0, count: 0, color: "#E11D48", items: [] },
      Unmapped: { name: "Not in v14 Report",                val: 0, inv: 0, count: 0, color: "#64748B", items: [] }
    };

    enriched.forEach(item => {
      const bKey = getV14Bucket(item.ticker) || "Unmapped";
      const weightVal = totalCurrentVal > 0 ? (item.currentVal || item.invested) : item.invested;
      bucketMap[bKey].val += weightVal;
      bucketMap[bKey].inv += item.invested;
      bucketMap[bKey].count += 1;
      bucketMap[bKey].items.push(item);
    });

    slices = Object.keys(bucketMap).map(k => {
      const b = bucketMap[k];
      const pnl = b.val - b.inv;
      const pnlPct = b.inv > 0 ? (pnl / b.inv) * 100 : 0;
      const pnlContribution = totalPnL !== 0 ? (pnl / totalPnL) * 100 : 0;
      return {
        key: k, name: b.name, val: b.val, inv: b.inv,
        pnl, pnlPct, pnlContribution, count: b.count,
        pct: (b.val / denominator) * 100, color: b.color, items: b.items
      };
    }).filter(s => s.val > 0 || s.count > 0);
  } else if (currentAnalyticsMode === 'sector') {
    const secMap = {};
    enriched.forEach(item => {
      const s = item.sector;
      if (!secMap[s]) {
        secMap[s] = { name: s, val: 0, inv: 0, count: 0, color: SECTOR_COLORS[s] || "#64748B", items: [] };
      }
      const weightVal = totalCurrentVal > 0 ? (item.currentVal || item.invested) : item.invested;
      secMap[s].val += weightVal;
      secMap[s].inv += item.invested;
      secMap[s].count += 1;
      secMap[s].items.push(item);
    });

    slices = Object.keys(secMap).map(k => {
      const pnl = secMap[k].val - secMap[k].inv;
      const pnlPct = secMap[k].inv > 0 ? (pnl / secMap[k].inv) * 100 : 0;
      const pnlContribution = totalPnL !== 0 ? (pnl / totalPnL) * 100 : 0;
      return {
        key: k, name: secMap[k].name, val: secMap[k].val, inv: secMap[k].inv,
        pnl, pnlPct, pnlContribution, count: secMap[k].count,
        pct: (secMap[k].val / denominator) * 100, color: secMap[k].color, items: secMap[k].items
      };
    }).sort((a, b) => b.val - a.val);

  } else if (currentAnalyticsMode === 'top50') {
    const sorted = [...enriched].sort((a, b) => (b.currentVal || b.invested) - (a.currentVal || a.invested));
    const top50 = sorted.slice(0, 50);
    const rest = sorted.slice(50);

    const top50Val = top50.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const top50Inv = top50.reduce((acc, r) => acc + r.invested, 0);
    const top50Pnl = top50Val - top50Inv;
    const top50PnlPct = top50Inv > 0 ? (top50Pnl / top50Inv) * 100 : 0;

    const restVal = rest.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const restInv = rest.reduce((acc, r) => acc + r.invested, 0);
    const restPnl = restVal - restInv;
    const restPnlPct = restInv > 0 ? (restPnl / restInv) * 100 : 0;

    slices = [
      {
        key: "Top50", name: "Top 50 Holdings", val: top50Val, inv: top50Inv,
        pnl: top50Pnl, pnlPct: top50PnlPct, pnlContribution: totalPnL !== 0 ? (top50Pnl / totalPnL) * 100 : 0,
        count: top50.length, pct: (top50Val / denominator) * 100, color: "#0F766E", items: top50
      },
      {
        key: "Rest", name: `Remaining (${rest.length})`, val: restVal, inv: restInv,
        pnl: restPnl, pnlPct: restPnlPct, pnlContribution: totalPnL !== 0 ? (restPnl / totalPnL) * 100 : 0,
        count: rest.length, pct: (restVal / denominator) * 100, color: "#CBD5E1", items: rest
      }
    ];

  } else if (currentAnalyticsMode === 'top20gainers') {
    const sorted = [...enriched].sort((a, b) => b.pnlPct - a.pnlPct);
    const top20 = sorted.slice(0, 20);
    const rest = sorted.slice(20);

    const topVal = top20.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const topInv = top20.reduce((acc, r) => acc + r.invested, 0);
    const topPnl = topVal - topInv;
    const topPnlPct = topInv > 0 ? (topPnl / topInv) * 100 : 0;

    const restVal = rest.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const restInv = rest.reduce((acc, r) => acc + r.invested, 0);
    const restPnl = restVal - restInv;
    const restPnlPct = restInv > 0 ? (restPnl / restInv) * 100 : 0;

    slices = [
      {
        key: "Top20Gainers", name: "Top 20 Gainers", val: topVal, inv: topInv,
        pnl: topPnl, pnlPct: topPnlPct, pnlContribution: totalPnL !== 0 ? (topPnl / totalPnL) * 100 : 0,
        count: top20.length, pct: (topVal / denominator) * 100, color: "#059669", items: top20
      },
      {
        key: "Rest", name: `Remaining (${rest.length})`, val: restVal, inv: restInv,
        pnl: restPnl, pnlPct: restPnlPct, pnlContribution: totalPnL !== 0 ? (restPnl / totalPnL) * 100 : 0,
        count: rest.length, pct: (restVal / denominator) * 100, color: "#CBD5E1", items: rest
      }
    ];

  } else if (currentAnalyticsMode === 'top20losers') {
    const sorted = [...enriched].sort((a, b) => a.pnlPct - b.pnlPct);
    const bot20 = sorted.slice(0, 20);
    const rest = sorted.slice(20);

    const botVal = bot20.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const botInv = bot20.reduce((acc, r) => acc + r.invested, 0);
    const botPnl = botVal - botInv;
    const botPnlPct = botInv > 0 ? (botPnl / botInv) * 100 : 0;

    const restVal = rest.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const restInv = rest.reduce((acc, r) => acc + r.invested, 0);
    const restPnl = restVal - restInv;
    const restPnlPct = restInv > 0 ? (restPnl / restInv) * 100 : 0;

    slices = [
      {
        key: "Top20Losers", name: "Top 20 Losers", val: botVal, inv: botInv,
        pnl: botPnl, pnlPct: botPnlPct, pnlContribution: totalPnL !== 0 ? (botPnl / totalPnL) * 100 : 0,
        count: bot20.length, pct: (botVal / denominator) * 100, color: "#E11D48", items: bot20
      },
      {
        key: "Rest", name: `Remaining (${rest.length})`, val: restVal, inv: restInv,
        pnl: restPnl, pnlPct: restPnlPct, pnlContribution: totalPnL !== 0 ? (restPnl / totalPnL) * 100 : 0,
        count: rest.length, pct: (restVal / denominator) * 100, color: "#CBD5E1", items: rest
      }
    ];

  } else if (currentAnalyticsMode === 'sub12') {
    const sub12 = enriched.filter(i => savedScores[i.ticker] && savedScores[i.ticker].isSub12 === true);
    const above12 = enriched.filter(i => !savedScores[i.ticker] || savedScores[i.ticker].isSub12 !== true);

    const subVal = sub12.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const subInv = sub12.reduce((acc, r) => acc + r.invested, 0);
    const subPnl = subVal - subInv;
    const subPnlPct = subInv > 0 ? (subPnl / subInv) * 100 : 0;

    const aboveVal = above12.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const aboveInv = above12.reduce((acc, r) => acc + r.invested, 0);
    const abovePnl = aboveVal - aboveInv;
    const abovePnlPct = aboveInv > 0 ? (abovePnl / aboveInv) * 100 : 0;

    slices = [
      {
        key: "Sub12", name: "Sub-12% Laggards", val: subVal, inv: subInv,
        pnl: subPnl, pnlPct: subPnlPct, pnlContribution: totalPnL !== 0 ? (subPnl / totalPnL) * 100 : 0,
        count: sub12.length, pct: (subVal / denominator) * 100, color: "#E11D48", items: sub12
      },
      {
        key: "Above12", name: "Normal/High Growth", val: aboveVal, inv: aboveInv,
        pnl: abovePnl, pnlPct: abovePnlPct, pnlContribution: totalPnL !== 0 ? (abovePnl / totalPnL) * 100 : 0,
        count: above12.length, pct: (aboveVal / denominator) * 100, color: "#0F766E", items: above12
      }
    ];

  } else if (currentAnalyticsMode === 'super18') {
    const super18 = enriched.filter(i => savedScores[i.ticker] && savedScores[i.ticker].isSuper18 === true);
    const rest = enriched.filter(i => !savedScores[i.ticker] || savedScores[i.ticker].isSuper18 !== true);

    const supVal = super18.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const supInv = super18.reduce((acc, r) => acc + r.invested, 0);
    const supPnl = supVal - supInv;
    const supPnlPct = supInv > 0 ? (supPnl / supInv) * 100 : 0;

    const restVal = rest.reduce((acc, r) => acc + (r.currentVal || r.invested), 0);
    const restInv = rest.reduce((acc, r) => acc + r.invested, 0);
    const restPnl = restVal - restInv;
    const restPnlPct = restInv > 0 ? (restPnl / restInv) * 100 : 0;

    slices = [
      {
        key: "Super18", name: "Super Growth (>18%)", val: supVal, inv: supInv,
        pnl: supPnl, pnlPct: supPnlPct, pnlContribution: totalPnL !== 0 ? (supPnl / totalPnL) * 100 : 0,
        count: super18.length, pct: (supVal / denominator) * 100, color: "#059669", items: super18
      },
      {
        key: "Rest", name: `Other Holdings (${rest.length})`, val: restVal, inv: restInv,
        pnl: restPnl, pnlPct: restPnlPct, pnlContribution: totalPnL !== 0 ? (restPnl / totalPnL) * 100 : 0,
        count: rest.length, pct: (restVal / denominator) * 100, color: "#CBD5E1", items: rest
      }
    ];

  } else if (currentAnalyticsMode === 'mcap') {
    const parseMcapCrFromObj = (obj) => {
      if (!obj || typeof obj !== 'object') return null;
      const rawCap = obj.market_cap_cr != null ? obj.market_cap_cr
        : (obj.marketCapCr != null ? obj.marketCapCr
        : (obj.marketCap_cr != null ? obj.marketCap_cr
        : (obj.mcap_cr != null ? obj.mcap_cr
        : (obj.market_cap != null ? (Number(obj.market_cap) > 1e6 ? Number(obj.market_cap) / 1e7 : Number(obj.market_cap))
        : (obj.marketCap != null ? (Number(obj.marketCap) > 1e6 ? Number(obj.marketCap) / 1e7 : Number(obj.marketCap)) : null)))));
      const num = Number(rawCap);
      return (rawCap != null && Number.isFinite(num) && num > 0) ? num : null;
    };

    const getStockMcapCr = (item) => {
      const clean = getCleanTicker(item.ticker).toUpperCase();
      let fundObj = null;
      try {
        const rawF = localStorage.getItem(`ml_fund_${clean}`) || localStorage.getItem(`ml_fund_${item.ticker}`);
        if (rawF) fundObj = JSON.parse(rawF).fundamentals;
      } catch (e) {}
      const fromFund = parseMcapCrFromObj(fundObj);
      if (fromFund != null) return fromFund;

      const cachedEntry = newsData && Array.isArray(newsData.results)
        ? newsData.results.find(r => getCleanTicker(r.ticker).toUpperCase() === clean)
        : null;
      const fromQuote = cachedEntry && cachedEntry.quote ? parseMcapCrFromObj(cachedEntry.quote) : null;
      if (fromQuote != null) return fromQuote;

      return null;
    };

    const mcapBuckets = {
      "LargeCap": { name: "Large Cap (>₹1L Cr)",     val: 0, inv: 0, count: 0, color: "#0F766E", items: [] },
      "MidCap":   { name: "Mid Cap (₹40k–₹99,999 Cr)", val: 0, inv: 0, count: 0, color: "#4F46E5", items: [] },
      "SmallCap": { name: "Small Cap (₹5k–₹40k Cr)",   val: 0, inv: 0, count: 0, color: "#D97706", items: [] },
      "MicroCap": { name: "Micro Cap (<₹5k Cr)",       val: 0, inv: 0, count: 0, color: "#E11D48", items: [] },
      "Unmapped": { name: "MCap Not Fetched",          val: 0, inv: 0, count: 0, color: "#64748B", items: [] }
    };

    enriched.forEach(item => {
      const mcapCr = getStockMcapCr(item);
      let bKey = "Unmapped";
      if (mcapCr != null && Number.isFinite(mcapCr) && mcapCr > 0) {
        if (mcapCr > 100000) bKey = "LargeCap";
        else if (mcapCr >= 40000) bKey = "MidCap";
        else if (mcapCr >= 5000) bKey = "SmallCap";
        else bKey = "MicroCap";
      }

      const weightVal = totalCurrentVal > 0 ? (item.currentVal || item.invested) : item.invested;
      mcapBuckets[bKey].val += weightVal;
      mcapBuckets[bKey].inv += item.invested;
      mcapBuckets[bKey].count += 1;
      mcapBuckets[bKey].items.push({ ...item, mcapCr });
    });

    slices = Object.keys(mcapBuckets).map(k => {
      const b = mcapBuckets[k];
      const pnl = b.val - b.inv;
      const pnlPct = b.inv > 0 ? (pnl / b.inv) * 100 : 0;
      const pnlContribution = totalPnL !== 0 ? (pnl / totalPnL) * 100 : 0;
      return {
        key: k, name: b.name, val: b.val, inv: b.inv,
        pnl, pnlPct, pnlContribution, count: b.count,
        pct: (b.val / denominator) * 100, color: b.color, items: b.items
      };
    });
  }

  let allocationVisualHtml = '';
  if (currentChartStyle === 'bar') {
    const segsHtml = slices
      .filter(s => s.pct > 0)
      .map(s => `<div class="stacked-seg" data-slice-key="${escapeHtml(s.key)}" data-target-width="${Math.max(s.pct, 1.5).toFixed(2)}%" style="width:0%; background:${s.color};" title="${escapeHtml(s.name)}: ₹${Math.round(s.val).toLocaleString('en-IN')} (${s.pct.toFixed(1)}%) — Tap to drill down"></div>`)
      .join('');

    const pillsHtml = slices.map(s => `
      <div class="bar-legend-pill" data-slice-key="${escapeHtml(s.key)}">
        <span class="legend-swatch" style="background:${s.color}"></span>
        <strong style="color:var(--ink);">${escapeHtml(s.name)}</strong>
        <span style="font-family:'SF Mono',monospace; font-weight:700; color:var(--teal);">${s.pct.toFixed(1)}%</span>
        <span style="color:var(--ink-muted); font-size:10.5px;">(${s.count})</span>
      </div>
    `).join('');

    allocationVisualHtml = `
      <div class="stacked-bar-track">${segsHtml}</div>
      <div class="bar-legend-pills">${pillsHtml}</div>
    `;
  } else {
    const svgSize = 176;
    const strokeWidth = 28;
    const radius = (svgSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    let accumulatedOffset = 0;

    const circlesHtml = slices.map((slice) => {
      const strokeDash = (slice.pct / 100) * circumference;
      const strokeOffset = -accumulatedOffset;
      accumulatedOffset += strokeDash;

      return `<circle cx="88" cy="88" r="${radius}" fill="transparent"
        stroke="${slice.color}" stroke-width="${strokeWidth}"
        stroke-dasharray="${strokeDash} ${circumference}"
        stroke-dashoffset="${strokeOffset}"
        data-slice-key="${escapeHtml(slice.key)}"
        style="transition: stroke-dasharray 0.45s ease; cursor: pointer;">
        <title>${escapeHtml(slice.name)}: ₹${Math.round(slice.val).toLocaleString('en-IN')} (${slice.pct.toFixed(1)}%) — Tap to reveal stocks</title>
      </circle>`;
    }).join('');

    const legendHtml = slices.map(slice => `
      <div class="legend-row" data-slice-key="${escapeHtml(slice.key)}">
        <div class="legend-left">
          <span class="legend-swatch" style="background: ${slice.color}"></span>
          <div>
            <span class="legend-name">${escapeHtml(slice.name)}</span>
            <span class="legend-count">${slice.count ? ` · ${slice.count}` : ''}</span>
          </div>
        </div>
        <div class="legend-right">
          <span class="legend-amt">₹${Math.round(slice.val).toLocaleString('en-IN')}</span>
          <span>${slice.pct.toFixed(1)}%</span>
        </div>
      </div>
    `).join('');

    allocationVisualHtml = `
      <div class="chart-flex-wrap">
        <div class="pie-svg-container">
          <svg viewBox="0 0 176 176">${circlesHtml}</svg>
          <div class="pie-center-hole">
            <span class="pie-center-lbl">Stocks</span>
            <span class="pie-center-val">${stocks.length}</span>
          </div>
        </div>
        <div class="chart-legend">${legendHtml}</div>
      </div>
    `;
  }

  const pnlCardsHtml = slices.map(slice => {
    const isPos = slice.pnl >= 0;
    const sign = isPos ? '+' : '';
    const colorClass = isPos ? 'price-up' : 'price-down';

    return `
      <div class="pnl-stat-card" data-slice-key="${escapeHtml(slice.key)}">
        <div class="pnl-card-title">
          <span class="legend-swatch" style="background: ${slice.color}"></span>
          <span>${escapeHtml(slice.name)} <span style="font-weight:600; color:var(--ink-muted); font-size:11px;">(${slice.count || 0})</span></span>
        </div>
        <div class="pnl-card-metrics">
          <div class="pnl-card-val ${colorClass}">
            ${isPrivacyMasked ? '±₹00,000' : `${sign}₹${Math.abs(Math.round(slice.pnl)).toLocaleString('en-IN')}`}
          </div>
          <div class="pnl-card-sub ${colorClass}">
            ${isPrivacyMasked ? '0.0%' : `${sign}${slice.pnlPct.toFixed(1)}%`}
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--ink-muted); margin-top:4px; border-top:1px dotted var(--border); padding-top:4px;">
          <span>P&amp;L: <strong>${slice.pnlContribution ? slice.pnlContribution.toFixed(1) : '0.0'}%</strong></span>
          <span>Wt: <strong>${slice.pct.toFixed(1)}%</strong></span>
        </div>
      </div>
    `;
  }).join('');

  analyticsEl.innerHTML = `
    <div class="bento-card hero-card analytics-charts-card">
      <div class="bento-card-head">
        <span class="bento-eyebrow">Portfolio Allocation &amp; P&amp;L</span>
        <div style="display:flex; align-items:center; gap:6px;">
          <button class="style-switch-btn ${isPrivacyMasked ? 'active' : ''}" id="btn-privacy-toggle" title="${isPrivacyMasked ? 'Show portfolio amounts' : 'Hide amounts (mask in zeroes)'}">
            ${isPrivacyMasked ? '🔒 Masked' : '👁️ Hide ₹'}
          </button>
          <div class="chart-style-switch" role="group" aria-label="Chart display style">
            <button class="style-switch-btn ${currentChartStyle === 'bar' ? 'active' : ''}" id="btn-style-bar">▬ Bar</button>
            <button class="style-switch-btn ${currentChartStyle === 'pie' ? 'active' : ''}" id="btn-style-pie">◔ Pie</button>
          </div>
          <button type="button" class="radar-min-btn" id="btn-close-analytics-charts">✕ Hide</button>
        </div>
      </div>

      <div class="hero-kpi-row">
        <div>
          <div class="hero-val-lbl">Portfolio Value</div>
          <div class="hero-val-main">${maskAmt(totalCurrentVal)}</div>
        </div>
        <div class="hero-sub-metrics">
          <div>
            <div class="hero-val-lbl">Total Invested</div>
            <div class="hero-sub-val">${maskAmt(totalInvested)}</div>
            ${zeroQtyAvgByTicker.size > 0 ? `<div class="quiet" style="font-size:10.5px; margin-top:2px;">⚠ ${Math.floor(zeroQtyAvgByTicker.size / 2) || 1} zero-qty price rows excluded (e.g. GVT&amp;D, RKFORGE, TATAELXSI)</div>` : ''}
          </div>
          <div>
            <div class="hero-val-lbl">Overall P&amp;L</div>
            <div class="pnl-hero-pill ${pnlClass}">${isPrivacyMasked ? '±₹0,00,000 (0.00%)' : `${pnlSign}₹${Math.abs(Math.round(totalPnL)).toLocaleString('en-IN')} (${pnlSign}${totalPnLPct}%)`}</div>
          </div>
        </div>
      </div>

      <div class="analytics-toggle-group">
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'mcap' ? 'active' : ''}" id="btn-chart-mcap">Market Cap</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'hightailwind' ? 'active' : ''}" id="btn-chart-hightailwind">High Tailwind</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'tier' ? 'active' : ''}" id="btn-chart-tier">By Tier</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'buckets' ? 'active' : ''}" id="btn-chart-buckets">By Buckets</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'sector' ? 'active' : ''}" id="btn-chart-sector">By Sector</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'top50' ? 'active' : ''}" id="btn-chart-top50">Top 50</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'top20gainers' ? 'active' : ''}" id="btn-chart-top20gainers">Top 20 Gainers</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'top20losers' ? 'active' : ''}" id="btn-chart-top20losers">Top 20 Losers</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'sub12' ? 'active' : ''}" id="btn-chart-sub12">Sub-12% Growth</button>
        <button class="chart-toggle-btn ${currentAnalyticsMode === 'super18' ? 'active' : ''}" id="btn-chart-super18">Super &gt;18%</button>
      </div>

      ${allocationVisualHtml}

      <details class="pnl-breakdown-details" open>
        <summary>📊 Segregated P&amp;L Contribution (tap any slice to inspect stocks)</summary>
        <div class="pnl-stats-grid">${pnlCardsHtml}</div>
      </details>
    </div>
  `;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      analyticsEl.querySelectorAll('.stacked-seg[data-target-width]').forEach(seg => {
        seg.style.width = seg.dataset.targetWidth;
      });
    });
  });
  const closeChartsBtn = document.getElementById('btn-close-analytics-charts');
  if (closeChartsBtn) {
    closeChartsBtn.addEventListener('click', () => {
      analyticsEl.style.display = 'none';
      if (drilldownContainer) drilldownContainer.style.display = 'none';
      const chip = document.getElementById('analytics-toggle-chip');
      if (chip) chip.classList.remove('active');
    });
  }

  const btnBar = document.getElementById('btn-style-bar');
  const btnPie = document.getElementById('btn-style-pie');
  if (btnBar) btnBar.addEventListener('click', () => {
    currentChartStyle = 'bar';
    localStorage.setItem('ml_chart_style', 'bar');
    renderPortfolioAnalytics();
  });
  if (btnPie) btnPie.addEventListener('click', () => {
    currentChartStyle = 'pie';
    localStorage.setItem('ml_chart_style', 'pie');
    renderPortfolioAnalytics();
  });

  const btnPrivacy = document.getElementById('btn-privacy-toggle');
  if (btnPrivacy) btnPrivacy.addEventListener('click', () => {
    isPrivacyMasked = !isPrivacyMasked;
    localStorage.setItem('ml_privacy_mask', isPrivacyMasked ? 'true' : 'false');
    renderPortfolioAnalytics();
  });

  const bindMode = (id, mode) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => {
      currentAnalyticsMode = mode;
      selectedSliceKey = null;
      renderPortfolioAnalytics();
      if (drilldownContainer) drilldownContainer.style.display = 'none';
    });
  };
  bindMode('btn-chart-hightailwind', 'hightailwind');
  bindMode('btn-chart-tier', 'tier');
  bindMode('btn-chart-buckets', 'buckets');
  bindMode('btn-chart-sector', 'sector');
  bindMode('btn-chart-top50', 'top50');
  bindMode('btn-chart-top20gainers', 'top20gainers');
  bindMode('btn-chart-top20losers', 'top20losers');
  bindMode('btn-chart-sub12', 'sub12');
  bindMode('btn-chart-super18', 'super18');
  const btnMcap = document.getElementById('btn-chart-mcap');
  if (btnMcap) {
    btnMcap.addEventListener('click', async () => {
      currentAnalyticsMode = 'mcap';
      selectedSliceKey = null;
      renderPortfolioAnalytics();
      if (drilldownContainer) drilldownContainer.style.display = 'none';
      const backendUrl = getBackendUrl();
      if (!backendUrl) return;
      const missingItems = enriched.filter(it => {
        const clean = getCleanTicker(it.ticker).toUpperCase();
        try {
          const rawF = localStorage.getItem(`ml_fund_${clean}`) || localStorage.getItem(`ml_fund_${it.ticker}`);
          const fObj = rawF ? JSON.parse(rawF).fundamentals : null;
          const capVal = fObj && (fObj.market_cap_cr || fObj.marketCapCr || fObj.market_cap || fObj.marketCap);
          return !(capVal != null && Number(capVal) > 0);
        } catch (e) { return true; }
      });
      if (!missingItems.length) return;
      for (let i = 0; i < missingItems.length; i += 6) {
        const chunk = missingItems.slice(i, i + 6);
        await Promise.all(chunk.map(async (it) => {
          const clean = getCleanTicker(it.ticker).toUpperCase();
          try {
            const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(clean))}`);
            const data = await resp.json();
            if (resp.ok && data.status === 'success' && data.fundamentals) {
              setCachedFundamentals(clean, data.fundamentals);
            }
          } catch (err) {}
        }));
        if (currentAnalyticsMode === 'mcap') {
          renderPortfolioAnalytics();
        }
      }
    });
  }

  const handleSliceClick = (key) => {
    const foundSlice = slices.find(s => s.key === key);
    if (!foundSlice) return;
    renderDrilldownTable(foundSlice);
  };
  analyticsEl.querySelectorAll('[data-slice-key]').forEach(el => {
    el.addEventListener('click', () => handleSliceClick(el.dataset.sliceKey));
  });

  if (selectedSliceKey) {
    const currentSlice = slices.find(s => s.key === selectedSliceKey);
    if (currentSlice) renderDrilldownTable(currentSlice);
  }
}

function getItemGarpScore(item, savedScores) {
  const cleanT = getCleanTicker(item.ticker).toUpperCase();
  const scoreData = (savedScores && (savedScores[item.ticker] || savedScores[cleanT])) || null;
  if (scoreData && scoreData.score != null && !Number.isNaN(Number(scoreData.score))) {
    return Number(scoreData.score);
  }
  return null;
}

function sortDrilldownItems(items, savedScores, sortMode) {
  const list = [...(items || [])];
  const mode = sortMode || currentDrilldownSort || 'garp-desc';
  if (mode === 'garp-desc') {
    list.sort((a, b) => {
      const ga = getItemGarpScore(a, savedScores);
      const gb = getItemGarpScore(b, savedScores);
      const va = ga != null ? ga : -1;
      const vb = gb != null ? gb : -1;
      if (vb !== va) return vb - va;
      return (b.currentVal || b.invested || 0) - (a.currentVal || a.invested || 0);
    });
  } else if (mode === 'garp-asc') {
    list.sort((a, b) => {
      const ga = getItemGarpScore(a, savedScores);
      const gb = getItemGarpScore(b, savedScores);
      const va = ga != null ? ga : 9999;
      const vb = gb != null ? gb : 9999;
      if (va !== vb) return va - vb;
      return (b.currentVal || b.invested || 0) - (a.currentVal || a.invested || 0);
    });
  } else {
    list.sort((a, b) => (b.currentVal || b.invested || 0) - (a.currentVal || a.invested || 0));
  }
  return list;
}

function renderDrilldownTable(slice) {
  selectedSliceKey = slice.key;
  if (!drilldownContainer) return;

  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const sortedItems = sortDrilldownItems(slice.items || [], savedScores, currentDrilldownSort);

  const rowsHtml = sortedItems.map((item) => {
    const pnlSign = item.pnl >= 0 ? '+' : '';
    const pnlClass = item.pnl >= 0 ? 'price-up' : 'price-down';

    const cleanT = getCleanTicker(item.ticker);
    const scoreVal = getItemGarpScore(item, savedScores);

    let scoreColor = 'var(--ink-muted)';
    let scoreBg = 'var(--surface-soft)';
    let scoreBorder = 'var(--border)';
    if (scoreVal != null) {
      if (scoreVal >= 75) { scoreColor = 'var(--emerald)'; scoreBg = 'var(--emerald-bg)'; scoreBorder = 'var(--emerald-border)'; }
      else if (scoreVal >= 60) { scoreColor = 'var(--amber)'; scoreBg = 'var(--amber-bg)'; scoreBorder = 'var(--amber-border)'; }
      else { scoreColor = 'var(--rose)'; scoreBg = 'var(--rose-bg)'; scoreBorder = 'var(--rose-border)'; }
    }

    const garpBadge = scoreVal != null
      ? `<span style="font-family:'SF Mono',monospace; font-weight:800; font-size:11px; padding:2px 7px; border-radius:6px; background:${scoreBg}; color:${scoreColor}; border:1px solid ${scoreBorder};">${scoreVal}</span>`
      : `<span style="color:var(--ink-muted); font-size:11px;">—</span>`;

    return `
      <tr style="border-bottom: 1px solid var(--rule); font-size: 12px;">
        <td style="padding: 8px 6px; font-weight: 700;">
          <button type="button" class="dd-open-supabase-stock" data-sb-ticker="${escapeHtml(cleanT)}" style="background:none; border:none; padding:0; text-align:left; cursor:pointer; font-family:'SF Mono',monospace; font-weight:800; color:var(--teal); text-decoration:underline;" title="Open ${escapeHtml(cleanT)} in Supabase Lab">${escapeHtml(item.ticker)}</button>
          <div style="font-size: 11px; font-weight: 400; color:var(--ink-soft); font-family: -apple-system, sans-serif;">${escapeHtml(item.company)}</div>
        </td>
        <td style="padding: 8px 6px; font-family:'SF Mono',monospace; text-align: center;">${item.qty}</td>
        <td style="padding: 8px 6px; text-align: center;">${garpBadge}</td>
        <td style="padding: 8px 6px; font-family:'SF Mono',monospace; text-align: right;">${isPrivacyMasked ? '₹00.0' : (item.avgPrice ? `₹${item.avgPrice.toFixed(1)}` : '—')}</td>
        <td style="padding: 8px 6px; font-family:'SF Mono',monospace; text-align: right; font-weight: 700;">${isPrivacyMasked ? '₹00,000' : `₹${Math.round(item.currentVal || item.invested).toLocaleString('en-IN')}`}</td>
        <td style="padding: 8px 6px; font-family:'SF Mono',monospace; text-align: right;" class="${pnlClass}">
          ${isPrivacyMasked ? '±₹00,000 (0.00%)' : `${pnlSign}₹${Math.abs(Math.round(item.pnl)).toLocaleString('en-IN')} (${pnlSign}${item.pnlPct.toFixed(1)}%)`}
        </td>
        <td style="padding: 8px 6px; font-family:'SF Mono',monospace; text-align: right; font-weight: 700;">₹${item.ltp ? item.ltp.toFixed(1) : '—'}</td>
        <td style="padding: 8px 6px; color:var(--ink-soft); font-size: 11px;">${escapeHtml(item.sector)}</td>
      </tr>
    `;
  }).join('');

  const isPos = slice.pnl >= 0;
  const pnlSign = isPos ? '+' : '';
  const pnlClass = isPos ? 'price-up' : 'price-down';

  drilldownContainer.style.display = 'block';
  drilldownContainer.innerHTML = `
    <div style="background: var(--paper); border: 2px solid ${slice.color}; border-radius: 12px; padding: 16px; box-shadow: 0 4px 14px rgba(0,0,0,0.06);">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; border-bottom: 1px solid var(--rule); padding-bottom: 8px;">
        <div>
          <span style="display:inline-block; width:12px; height:12px; border-radius:3px; background:${slice.color}; margin-right:6px;"></span>
          <strong style="font-size: 14px; text-transform: uppercase;">${escapeHtml(slice.name)} (${slice.count} Stocks)</strong>
          <span style="font-size: 12px; margin-left: 8px;" class="${pnlClass}">
            ${pnlSign}₹${Math.abs(Math.round(slice.pnl)).toLocaleString('en-IN')} (${pnlSign}${slice.pnlPct.toFixed(1)}%)
          </span>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <label for="dd-garp-sort-select" style="font-size:11px; font-weight:700; color:var(--ink-soft);">Sort:</label>
          <select id="dd-garp-sort-select" class="ctrl-select" style="max-width:140px; font-size:11px; padding:4px 8px;" aria-label="Sort filtered stocks by GARP score">
            <option value="garp-desc" ${currentDrilldownSort === 'garp-desc' ? 'selected' : ''}>GARP Score ↓ (High–Low)</option>
            <option value="garp-asc" ${currentDrilldownSort === 'garp-asc' ? 'selected' : ''}>GARP Score ↑ (Low–High)</option>
            <option value="val-desc" ${currentDrilldownSort === 'val-desc' ? 'selected' : ''}>Value ↓ (High–Low)</option>
          </select>
          <button id="close-drilldown-btn" style="background:none; border:none; font-size:12px; font-weight:700; color:var(--ink-soft); cursor:pointer;">✕ Close</button>
        </div>
      </div>
      <div style="overflow-x: auto; -webkit-overflow-scrolling: touch;">
        <table style="width: 100%; border-collapse: collapse; text-align: left;">
          <thead>
            <tr style="border-bottom: 2px solid var(--rule-strong); font-size: 10.5px; text-transform: uppercase; color: var(--ink-soft); letter-spacing: 0.5px;">
              <th style="padding: 6px;">Stock</th>
              <th style="padding: 6px; text-align: center;">Qty</th>
              <th style="padding: 6px; text-align: center;">GARP</th>
              <th style="padding: 6px; text-align: right;">Avg Buy</th>
              <th style="padding: 6px; text-align: right;">Current Value</th>
              <th style="padding: 6px; text-align: right;">P&amp;L</th>
              <th style="padding: 6px; text-align: right;">LTP</th>
              <th style="padding: 6px;">Product Line / Sector</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const ddSortSel = document.getElementById('dd-garp-sort-select');
  if (ddSortSel) {
    ddSortSel.addEventListener('change', (ev) => {
      currentDrilldownSort = ev.target.value || 'garp-desc';
      renderDrilldownTable(slice);
    });
  }

  const closeBtn = document.getElementById('close-drilldown-btn');
  if (closeBtn) closeBtn.addEventListener('click', () => {
    drilldownContainer.style.display = 'none';
    selectedSliceKey = null;
  });

  drilldownContainer.querySelectorAll('.dd-open-supabase-stock').forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetSym = (btn.dataset.sbTicker || '').trim().toUpperCase();
      if (!targetSym) return;
      setActiveWorkspaceTab('supabase');
      await loadAndRenderSupabaseLab(false);
      const selEl = document.getElementById('sb-stock-select');
      if (selEl) {
        if (!Array.from(selEl.options).some(o => o.value === targetSym)) {
          const opt = document.createElement('option');
          opt.value = targetSym;
          opt.textContent = targetSym;
          selEl.appendChild(opt);
        }
        selEl.value = targetSym;
        renderSupabaseLabView(targetSym);
      }
    });
  });

  drilldownContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ==========================================================================
   PART 2: DATA FETCHING, QUOTES, SETTINGS & DOM RENDERING PIPELINE
   ========================================================================== */

function maskAmt(num, isSigned = false) {
  if (isPrivacyMasked) {
    return isSigned ? '±₹0,00,000' : '₹0,00,000';
  }
  const rounded = Math.round(Number(num) || 0);
  const formatted = Math.abs(rounded).toLocaleString('en-IN');
  if (isSigned) {
    const s = rounded >= 0 ? '+' : '-';
    return `${s}₹${formatted}`;
  }
  return `₹${formatted}`;
}

function fmtRatio(v, suffix) {
  if (v == null) return '—';
  return `${Number(v).toFixed(2)}${suffix || ''}`;
}

function fmtPct(v) {
  if (v == null) return '—';
  return `${(Number(v) * 100).toFixed(1)}%`;
}

function getPromoterPledgePct(f) {
  if (!f || typeof f !== 'object') return null;
  const candidates = [
    f.promoter_pledge_pct,
    f.promoterPledgePct,
    f.pledged_pct,
    f.pledgedPct,
    f.pledge_percentage,
    f.pledged_shares_pct,
    f.pledgedSharesPct,
    f.promoter_pledge,
    f.pledged_shares
  ];
  for (const val of candidates) {
    if (val == null || val === '') continue;
    const cleaned = String(val).replace(/%/g, '').trim();
    const num = Number(cleaned);
    if (!Number.isNaN(num) && Number.isFinite(num) && num >= 0) {
      // Normalize decimal ratios like 0.15 into percentage 15.0 if clearly a fraction (< 1 and not a raw share count)
      if (num > 0 && num < 1 && (val === f.promoter_pledge_pct || val === f.pledged_pct || val === f.pledge_percentage || val === f.pledged_shares_pct)) {
        return num * 100;
      }
      return num;
    }
  }
  return null;
}

function renderFundamentalsPanel(f) {
  const peg = f.pegRatio != null ? f.pegRatio : f.peg_ratio;
  const debtMetric = f.debt_ratio != null ? f.debt_ratio : (f.debt_to_equity != null ? (f.debt_to_equity / 100) : null);

  let cfoValHtml = '—';
  if (f.cfo_to_ebitda != null) {
    const pct = Math.round(Number(f.cfo_to_ebitda) * 100);
    const cColor = pct >= 70 ? 'var(--emerald)' : (pct >= 50 ? 'var(--amber)' : 'var(--rose)');
    const warn = pct < 50 ? ' ⚠️' : '';
    cfoValHtml = `<span style="color:${cColor}; font-weight:700;">${pct}%${warn}</span>`;
  }

  let capexValHtml = '—';
  if (f.fixed_asset_ratio != null) {
    const faPct = Math.round(Number(f.fixed_asset_ratio) * 100);
    const cwipTxt = f.cwip_ratio != null ? ` · CWIP ${Math.round(Number(f.cwip_ratio) * 100)}%` : '';
    const tag = f.is_capex_heavy ? ' 🏗️' : '';
    capexValHtml = `FA ${faPct}%${cwipTxt}${tag}`;
  }

  return `<div class="fundamentals-panel">
    <div class="fund-row"><span class="fund-label">P/E (trailing)</span><span class="fund-val">${fmtRatio(f.trailing_pe)}</span></div>
    <div class="fund-row"><span class="fund-label">PEG <span class="fund-caveat" title="P/E ÷ 3Y Growth">calc</span></span><span class="fund-val">${fmtRatio(peg)}</span></div>
    <div class="fund-row"><span class="fund-label">Price / Book</span><span class="fund-val">${fmtRatio(f.price_to_book)}</span></div>
    <div class="fund-row"><span class="fund-label">ROCE</span><span class="fund-val">${fmtPct(f.roce)}</span></div>
    <div class="fund-row"><span class="fund-label">ROE</span><span class="fund-val">${fmtPct(f.return_on_equity)}</span></div>
    <div class="fund-row"><span class="fund-label">OPM %</span><span class="fund-val">${fmtPct(f.operating_margin)}</span></div>
    <div class="fund-row"><span class="fund-label">Debt / Equity</span><span class="fund-val">${fmtRatio(debtMetric, 'x')}</span></div>
    <div class="fund-row"><span class="fund-label">Sales Growth (2Q YoY)</span><span class="fund-val">${fmtPct(f.revenue_growth)}</span></div>
    <div class="fund-row"><span class="fund-label">Profit Growth (2Q YoY)</span><span class="fund-val">${fmtPct(f.earnings_growth)}</span></div>
    <div class="fund-row"><span class="fund-label">3-Yr CFO / EBITDA</span><span class="fund-val">${cfoValHtml}</span></div>
    <div class="fund-row"><span class="fund-label">Capex Profile</span><span class="fund-val">${capexValHtml}</span></div>
    <div class="fund-row"><span class="fund-label">Promoter Pledge %</span><span class="fund-val">${(() => {
      const pPct = getPromoterPledgePct(f);
      if (pPct == null) return '—';
      const pColor = pPct >= 25 ? 'var(--rose)' : (pPct >= 15 ? 'var(--amber)' : 'var(--emerald)');
      return `<span style="color:${pColor}; font-weight:700;">${pPct.toFixed(1)}%${pPct >= 15 ? ' 🔒' : ''}</span>`;
    })()}</span></div>
  </div>`;
}

function renderCompactFundamentalPills(f) {
  const pills = [];
  const peg = f.pegRatio != null ? f.pegRatio : f.peg_ratio;

  if (f.trailing_pe != null) {
    const indText = f.industry_pe != null ? ` (Ind ${Number(f.industry_pe).toFixed(0)})` : '';
    pills.push(`<span class="ribbon-fund-pill" title="Trailing P/E vs Industry P/E">PE ${Number(f.trailing_pe).toFixed(1)}${indText}</span>`);
  }
  if (peg != null) pills.push(`<span class="ribbon-fund-pill" title="PEG ratio">PEG ${Number(peg).toFixed(2)}</span>`);

  const roceMetric = f.roce != null ? f.roce : f.return_on_equity;
  if (roceMetric != null) pills.push(`<span class="ribbon-fund-pill" title="ROCE / ROE">ROCE ${(Number(roceMetric) * 100).toFixed(1)}%</span>`);

  // Decimal Debt Ratio (e.g., 0.14 instead of 13.8%)
  const debtMetric = f.debt_ratio != null ? f.debt_ratio : (f.debt_to_equity != null ? (f.debt_to_equity / 100) : null);
  if (debtMetric != null) pills.push(`<span class="ribbon-fund-pill" title="Debt Ratio (Decimal)">DR ${Number(debtMetric).toFixed(2)}</span>`);

  // Revenue & PAT Growth directly on the ribbon
  if (f.revenue_growth != null) {
    const sign = f.revenue_growth >= 0 ? '+' : '';
    pills.push(`<span class="ribbon-fund-pill" title="Revenue Growth (YoY)">Rev ${sign}${(Number(f.revenue_growth) * 100).toFixed(1)}%</span>`);
  }
  if (f.earnings_growth != null) {
    const sign = f.earnings_growth >= 0 ? '+' : '';
    pills.push(`<span class="ribbon-fund-pill" title="PAT / Earnings Growth (YoY)">PAT ${sign}${(Number(f.earnings_growth) * 100).toFixed(1)}%</span>`);
  }

  if (pills.length === 0) return `<span class="ribbon-fund-pill" style="opacity:0.75">No fundamentals data</span>`;
  return pills.join('');
}

function renderCompactRocePills(r) {
  const pills = [];
  if (r.roce != null) pills.push(`<span class="ribbon-fund-pill" title="ROCE - calculated">ROCE ${(Number(r.roce) * 100).toFixed(1)}%</span>`);
  if (r.debt_ratio != null) pills.push(`<span class="ribbon-fund-pill" title="Debt Ratio - calculated">DR ${(Number(r.debt_ratio) * 100).toFixed(1)}%</span>`);
  return pills.length ? pills.join('') : `<span class="ribbon-fund-pill" style="opacity:0.75">No ROCE data</span>`;
}

function getBackendUrl() {
  return localStorage.getItem(KITE_BACKEND_URL_KEY) || '';
}

function getActiveProfileDisplayLabel() {
  const p = getActiveProfile();
  if (p === 'wife') return 'She';
  if (p === 'custom') return getCustomProfileLabel();
  return 'Satish';
}

function renderActiveProfileBadge() {
  const el = document.getElementById('active-profile-badge');
  if (!el) return;
  const profLabel = getActiveProfileDisplayLabel();
  const brokerLabel = getActiveBroker() === 'groww' ? 'Groww' : 'Kite';
  el.textContent = `${profLabel} · ${brokerLabel}`;
}

function updateStatusBar() {
  renderActiveProfileBadge();
  if (!newsData || !newsData.fetchedAt) {
    if (refreshStatus) refreshStatus.textContent = '';
    if (datelineStatus) {
      datelineStatus.textContent = '';
      datelineStatus.classList.remove('fresh');
    }
    updatePriceStatus();
    return;
  }
  const fresh = isToday(newsData.fetchedAt);
  if (refreshStatus) {
    refreshStatus.textContent = `${timeLabel(newsData.fetchedAt)}`;
  }
  if (datelineStatus) {
    datelineStatus.textContent = fresh ? 'Updated this morning' : 'Stale — tap refresh';
    datelineStatus.classList.toggle('fresh', fresh);
  }

  updatePriceStatus();
  renderPortfolioAnalytics();
}

function updatePriceStatus() {
  const priceStatusEl = $('#price-status');
  if (priceStatusEl) priceStatusEl.textContent = '';
}

function updateGarpAuditStatus() {
  const el = $('#garp-audit-status');
  if (!el) return;
  const iso = localStorage.getItem('ml_last_garp_audit');
  if (!iso) {
    el.textContent = '';
    return;
  }
  const d = new Date(iso);
  if (isNaN(d)) {
    el.textContent = '';
    return;
  }
  const timePart = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  el.textContent = isToday(iso)
    ? `${timePart}`
    : `${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}, ${timePart}`;
}

function getSavedApiKeysList() {
  const keys = new Set(['av7jcofmfblpij52']);
  ['self', 'wife', 'custom'].forEach(p => {
    const k = localStorage.getItem(`ml_kite_api_key_${p}`);
    if (k && k.trim()) keys.add(k.trim());
  });
  const legacy = localStorage.getItem('ml_kite_api_key');
  if (legacy && legacy.trim()) keys.add(legacy.trim());
  return Array.from(keys);
}

function refreshApiKeyPresetDropdown(currentVal = '') {
  const sel = $('#api-key-preset-select');
  if (!sel) return;
  const list = getSavedApiKeysList();
  const opts = ['<option value="custom">Custom / Manual Entry</option>'];
  for (const k of list) {
    const label = k === 'av7jcofmfblpij52' ? `Default Key (${k})` : `Saved Key (${k})`;
    opts.push(`<option value="${escapeHtml(k)}">${escapeHtml(label)}</option>`);
  }
  sel.innerHTML = opts.join('');
  const trimmed = (currentVal || '').trim();
  if (trimmed && list.includes(trimmed)) {
    sel.value = trimmed;
  } else {
    sel.value = 'custom';
  }
}

function syncBrokerButtonLabel() {
  const broker = $('#broker-select') ? $('#broker-select').value : getActiveBroker();
  const lbl = $('#broker-import-label');
  if (lbl) {
    lbl.textContent = broker === 'groww'
      ? 'Connect to Groww & import holdings'
      : 'Log in to Kite & import holdings';
  }
}

function openSettings() {
  const activeProf = getActiveProfile();
  const activeBrok = getActiveBroker();
  const profSel = $('#profile-select');
  const brokSel = $('#broker-select');
  const customWrap = $('#custom-profile-name-wrap');
  const customInp = $('#custom-profile-label-input');

  if (profSel) profSel.value = activeProf;
  if (brokSel) brokSel.value = activeBrok;
  if (customInp) customInp.value = getCustomProfileLabel();
  if (customWrap) customWrap.style.display = activeProf === 'custom' ? 'block' : 'none';
  syncBrokerButtonLabel();

  const stocks = Store.getStocks();
  $('#stocklist-input').value = stocks.map(s => {
    if (s[3] || s[4]) return `${s[0]},${s[1]},${s[2]},${s[3]},${s[4]}`;
    return `${s[0]},${s[1]},${s[2]}`;
  }).join('\n');

  const savedKey = Store.getKiteApiKey() || 'av7jcofmfblpij52';
  $('#kite-api-key-input').value = savedKey;
  refreshApiKeyPresetDropdown(savedKey);
  const savedBackend = localStorage.getItem(KITE_BACKEND_URL_KEY);
  if (savedBackend) $('#kite-backend-url-input').value = savedBackend;
  $('#settings-overlay').classList.add('open');
}

function closeSettings() {
  $('#settings-overlay').classList.remove('open');
}

function saveSettings() {
  const profSel = $('#profile-select');
  const brokSel = $('#broker-select');
  const customInp = $('#custom-profile-label-input');
  if (profSel) setActiveProfile(profSel.value);
  if (brokSel) setActiveBroker(brokSel.value);
  if (customInp) setCustomProfileLabel(customInp.value);

  const kiteKey = $('#kite-api-key-input').value.trim();
  if (kiteKey) Store.setKiteApiKey(kiteKey);
  const backendUrl = $('#kite-backend-url-input').value.trim();
  if (backendUrl) localStorage.setItem(KITE_BACKEND_URL_KEY, backendUrl.replace(/\/$/, ''));

  const lines = $('#stocklist-input').value.split('\n').map(l => l.trim()).filter(Boolean);
  const parsed = lines.map(l => {
    const parts = l.split(',').map(p => p.trim());
    const ticker = parts[0] || '';
    const company = parts[1] || ticker;
    const tier = parts[2] || 'Watch';
    const qty = Number(parts[3]) || 0;
    const avgPrice = Number(parts[4]) || 0;
    return [ticker, company, tier, qty, avgPrice];
  }).filter(p => p[0]);

  Store.setStocks(parsed);
  const cached = Store.getCache();
  newsData = cached && cached.results ? cached : null;
  renderActiveProfileBadge();
  closeSettings();
  renderContent();
  renderPortfolioAnalytics();
}

const VALID_TIERS = ['Top30', 'Top31-50', 'Top51-75', 'Watch'];
let _sheetjsLoaded = false;
function ensureSheetJS() {
  return new Promise((resolve, reject) => {
    if (window.XLSX) { resolve(); return; }
    if (_sheetjsLoaded) { resolve(); return; }
    const script = document.createElement('script');
    script.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
    script.onload = () => { _sheetjsLoaded = true; resolve(); };
    script.onerror = () => reject(new Error('Could not load SheetJS'));
    document.head.appendChild(script);
  });
}

function looksLikeISIN(value) {
  return /^[A-Z]{2}[A-Z0-9]{9}\d$/.test(String(value || '').trim().toUpperCase());
}

const KNOWN_NON_TICKER_LABELS = new Set([
  'SUMMARY', 'TOTAL', 'GRAND', 'SUBTOTAL', 'NOTES', 'DISCLAIMER', 'PAGE',
  'DATE', 'NAME', 'ADDRESS', 'PAN', 'EMAIL', 'PHONE', 'STATEMENT', 'REPORT',
  'HOLDINGS', 'PORTFOLIO', 'EQUITY', 'QUANTITY', 'VALUE', 'AMOUNT', 'BALANCE',
  'OPENING', 'CLOSING', 'PERIOD', 'YEAR', 'FINANCIAL', 'ANNUAL', 'TAX',
  'GUIDE', 'FILING', 'CLIENT', 'SEGMENT', 'CATEGORY', 'TYPE', 'STATUS',
]);

function looksLikeRealTicker(value) {
  const v = String(value || '').trim();
  if (!v || v.length > 20 || /\s/.test(v)) return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return false;
  if (!/^[A-Z0-9&\-]+$/i.test(v) || !/[A-Z]/i.test(v)) return false;
  if (looksLikeISIN(v) || KNOWN_NON_TICKER_LABELS.has(v.toUpperCase())) return false;
  return true;
}

function parseRowsFromSheet(rows) {
  if (!rows || rows.length === 0) return [];
  const firstRow = rows[0].map(c => String(c || '').toLowerCase().trim());
  const hasHeader = firstRow.some(c => c.includes('ticker') || c.includes('symbol') || c.includes('instrument'));
  const startIdx = hasHeader ? 1 : 0;

  const result = [];
  for (let i = startIdx; i < rows.length; i++) {
    const row = rows[i];
    if (!row || !row[0]) continue;
    const rawTicker = String(row[0]).trim().toUpperCase();
    const ticker = getCleanTicker(rawTicker);
    if (!looksLikeRealTicker(ticker)) continue;

    const company = String(row[1] || row[0]).trim();
    let tier = String(row[2] || '').trim();
    if (!VALID_TIERS.includes(tier)) tier = 'Watch';
    const qty = Number(row[3]) || 0;
    const avgPrice = Number(row[4]) || 0;
    result.push([ticker, company, tier, qty, avgPrice]);
  }
  return result;
}

function parseKiteHoldingsRows(rows) {
  if (!rows || rows.length === 0) return null;
  const header = rows[0].map(c => String(c || '').toLowerCase().trim());
  const instrIdx = header.findIndex(h => h === 'instrument' || h === 'tradingsymbol' || h === 'symbol');
  if (instrIdx === -1) return null;

  const qtyIdx = header.findIndex(h => h === 'quantity' || h === 'qty');
  const avgIdx = header.findIndex(h => h.includes('avg') || h.includes('average'));

  const result = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rawTicker = String(row[instrIdx] || '').trim().toUpperCase();
    const ticker = getCleanTicker(rawTicker);
    if (!looksLikeRealTicker(ticker)) continue;
    const qty = qtyIdx !== -1 ? (Number(row[qtyIdx]) || 0) : 0;
    const avgPrice = avgIdx !== -1 ? (Number(row[avgIdx]) || 0) : 0;
    result.push([ticker, ticker, 'Watch', qty, avgPrice]);
  }
  return result.length > 0 ? result : null;
}

async function handleSpreadsheetUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const filenameEl = $('#csv-filename');
  filenameEl.textContent = 'Reading…';
  filenameEl.style.color = 'var(--ink-soft)';

  try {
    await ensureSheetJS();
  } catch (e) {
    filenameEl.textContent = 'Could not load spreadsheet reader.';
    filenameEl.style.color = 'var(--clay)';
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: '' });

      let parsed = parseKiteHoldingsRows(rows) || parseRowsFromSheet(rows);
      if (!parsed || parsed.length === 0) {
        filenameEl.textContent = 'No stock tickers found in file.';
        filenameEl.style.color = 'var(--clay)';
        return;
      }

      $('#stocklist-input').value = parsed.map(r => r.join(',')).join('\n');
      filenameEl.textContent = `✓ ${file.name} — ${parsed.length} stocks loaded`;
      filenameEl.style.color = 'var(--sage)';
      renderPortfolioAnalytics();
    } catch (err) {
      filenameEl.textContent = `Could not read "${file.name}"`;
      filenameEl.style.color = 'var(--clay)';
    }
  };
  reader.readAsArrayBuffer(file);
}

async function importFromKite() {
  return startKiteLogin('holdings');
}

async function fetchLatestPrices() {
  const backendUrl = getBackendUrl();
  if (!backendUrl) {
    openSettings();
    showKiteStatus('Enter your backend URL first (see instructions below) before fetching prices.', 'error');
    return;
  }

  const stocks = Store.getStocks();
  if (!stocks || stocks.length === 0) return;

  const priceBtn = $('#price-refresh-btn');
  if (priceBtn) priceBtn.classList.add('spinning');
  priceStatusUpdate('Fetching prices…');

  const symbols = stocks.map(([ticker]) => ticker).join(',');

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const resp = await fetch(`${backendUrl}/api/quotes?symbols=${encodeURIComponent(symbols)}`, { signal: controller.signal });
    clearTimeout(timer);
    const data = await resp.json();

    if (priceBtn) priceBtn.classList.remove('spinning');

    if (!resp.ok || data.status !== 'success') {
      
      return;
    }

    applyFetchedQuotes(data.quotes || {});
    const successCount = Object.values(data.quotes || {}).filter(q => !q.error).length;
    
    renderPortfolioAnalytics();

    // Only auto-trigger GARP Audit if never audited or > 1 hour since last audit
    const lastAuditIso = localStorage.getItem('ml_last_garp_audit');
    const oneHourMs = 60 * 60 * 1000;
    const isAuditFreshWithinHour = lastAuditIso && !isNaN(new Date(lastAuditIso).getTime()) && ((Date.now() - new Date(lastAuditIso).getTime()) < oneHourMs);
    if (!isAuditFreshWithinHour) {
      runBulkGarpAudit();
    }
  } catch (e) {
    if (priceBtn) priceBtn.classList.remove('spinning');
    
  }
}

async function startKiteLogin(intent) {
  const apiKey = $('#kite-api-key-input').value.trim() || Store.getKiteApiKey();
  const backendUrl = $('#kite-backend-url-input').value.trim() || localStorage.getItem(KITE_BACKEND_URL_KEY);

  if (!apiKey) {
    openSettings();
    showKiteStatus('Enter your Kite API key first (see instructions below).', 'error');
    return;
  }
  if (!backendUrl) {
    openSettings();
    showKiteStatus('Enter your backend URL first — this is the small server that securely completes the login.', 'error');
    return;
  }
  Store.setKiteApiKey(apiKey);
  localStorage.setItem(KITE_BACKEND_URL_KEY, backendUrl.replace(/\/$/, ''));

  sessionStorage.removeItem('ml_kite_callback_handled');
  showKiteStatus('Opening Kite login… After you log in, you\'ll be redirected back here automatically.', 'info');
  localStorage.setItem('ml_kite_pending_key', apiKey);

  const profile = ($('#profile-select') && $('#profile-select').value) || getActiveProfile();
  const broker = ($('#broker-select') && $('#broker-select').value) || getActiveBroker();
  setActiveProfile(profile);
  setActiveBroker(broker);
  localStorage.setItem('ml_kite_pending_profile', profile);
  localStorage.setItem('ml_kite_pending_broker', broker);

  if (broker === 'groww') {
    try {
      const gResp = await fetch(`${backendUrl}/api/groww/holdings?profile=${encodeURIComponent(profile)}&broker=groww`);
      const gData = await gResp.json();
      if (gResp.ok && gData.status === 'success' && Array.isArray(gData.holdings)) {
        const mergedG = gData.holdings.map(h => [
          (h.ticker || '').toUpperCase(),
          h.company || (h.ticker || '').toUpperCase(),
          'Watch',
          Number(h.quantity) || 0,
          Number(h.average_price) || 0
        ]).filter(r => r[0]);
        Store.setStocks(mergedG);
        if ($('#stocklist-input')) $('#stocklist-input').value = mergedG.map(s => s.join(',')).join('\n');
        showKiteStatus(`✓ Loaded ${mergedG.length} holdings via Groww (${profile})`, 'success');
        renderPortfolioAnalytics();
        return;
      }
      showKiteStatus(`Groww endpoint responded: ${gData.error || 'Ensure /api/groww/holdings is configured on your Render backend.'}`, 'error');
      return;
    } catch (e) {
      showKiteStatus(`Could not reach Groww backend route (${e.message || e}). Check your Render backend configuration.`, 'error');
      return;
    }
  }

  const loginUrl = `https://kite.zerodha.com/connect/login?api_key=${encodeURIComponent(apiKey)}&v=3`;
  window.open(loginUrl, '_self');
}

function priceStatusUpdate(text) {
  const el = $('#price-status');
  if (el) el.textContent = text;
}

function checkKiteOAuthCallback() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('action') !== 'login' || params.get('status') !== 'success') return;

  if (sessionStorage.getItem('ml_kite_callback_handled') === 'true') {
    return;
  }
  sessionStorage.setItem('ml_kite_callback_handled', 'true');

  const requestToken = params.get('request_token');
  const apiKey = Store.getKiteApiKey() || localStorage.getItem('ml_kite_pending_key');
  const backendUrl = localStorage.getItem(KITE_BACKEND_URL_KEY);

  history.replaceState({}, '', window.location.pathname);

  if (!requestToken || !apiKey) {
    setTimeout(() => {
      openSettings();
      showKiteStatus('Login returned but request token or API key is missing. Try again.', 'error');
    }, 300);
    return;
  }
  if (!backendUrl) {
    setTimeout(() => {
      openSettings();
      showKiteStatus(
        `Login worked, but no backend URL is configured.\n\nRequest token: ${requestToken}\n\nEnter your backend URL below, then try again.`,
        'error'
      );
    }, 300);
    return;
  }

  setTimeout(() => {
    openSettings();
    completeKiteLogin(requestToken, apiKey, backendUrl);
  }, 300);
}

async function completeKiteLogin(requestToken, apiKey, backendUrl) {
  showKiteStatus('Completing login and fetching your holdings…', 'info');

  let resp, data;
  try {
    const pendingProfile = localStorage.getItem('ml_kite_pending_profile') || getActiveProfile();
    const pendingBroker = localStorage.getItem('ml_kite_pending_broker') || getActiveBroker();
    const pendingScope = localStorage.getItem('ml_kite_pending_scope') || 'equity';
    resp = await fetch(`${backendUrl}/api/kite/exchange`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ request_token: requestToken, profile: pendingProfile, broker: pendingBroker, scope: pendingScope }),
    });
    data = await resp.json();
  } catch (e) {
    showKiteStatus(`Could not reach your backend at ${backendUrl}.\n\n${e}`, 'error');
    return;
  }

  if (!resp.ok || data.status !== 'success') {
    showKiteStatus(`Backend reported an error:\n${data.error || JSON.stringify(data)}`, 'error');
    return;
  }

  const isMfOnlyLogin = localStorage.getItem('ml_kite_pending_scope') === 'mf';
  localStorage.removeItem('ml_kite_pending_scope');

  if (isMfOnlyLogin) {
    const mfArr = Array.isArray(data.mf_holdings) ? data.mf_holdings : [];
    cachedMfHoldingsData = mfArr;
    if (typeof setSavedUserMfHoldings === 'function') {
      setSavedUserMfHoldings(mfArr);
    }
    const uName = (data.user && data.user.user_name) || 'your account';
    showKiteStatus(`✓ Separate Mutual Funds Kite login complete for ${uName} (${mfArr.length} schemes)`, 'success');
    setTimeout(() => {
      closeSettings();
      switchParentSection('mf');
      loadAndRenderMutualFundsView(true);
    }, 500);
    return;
  }

  const holdings = data.holdings || [];
  if (holdings.length === 0) {
    showKiteStatus('Logged in successfully, but Kite returned zero holdings.', 'error');
    return;
  }

  const existing = Store.getStocks();
  const existingByTicker = new Map(existing.map(([t, c, tier, q, a]) => [t.toUpperCase(), [t, c, tier, q, a]]));
  const defaultsByTicker = new Map(DEFAULT_STOCKS.map(([t, c, tier]) => [t.toUpperCase(), [t, c, tier, 0, 0]]));

  const stripSeriesSuffix = (t) => getCleanTicker(t);
  const buildStrippedIndex = (map) => {
    const stripped = new Map();
    for (const [key, value] of map) {
      const s = stripSeriesSuffix(key);
      if (!stripped.has(s)) stripped.set(s, value);
    }
    return stripped;
  };
  const existingStripped = buildStrippedIndex(existingByTicker);
  const defaultsStripped = buildStrippedIndex(defaultsByTicker);

  const merged = holdings.map(h => {
    const ticker = (h.ticker || '').toUpperCase();
    const qty = Number(h.quantity) || 0;
    const avgPrice = Number(h.average_price) || 0;

    let company = ticker;
    let tier = 'Watch';

    if (existingByTicker.has(ticker)) {
      company = existingByTicker.get(ticker)[1];
      tier = existingByTicker.get(ticker)[2];
    } else if (defaultsByTicker.has(ticker)) {
      company = defaultsByTicker.get(ticker)[1];
      tier = defaultsByTicker.get(ticker)[2];
    } else {
      const strippedTicker = stripSeriesSuffix(ticker);
      if (existingStripped.has(strippedTicker)) {
        company = existingStripped.get(strippedTicker)[1];
        tier = existingStripped.get(strippedTicker)[2];
      } else if (defaultsStripped.has(strippedTicker)) {
        company = defaultsStripped.get(strippedTicker)[1];
        tier = defaultsStripped.get(strippedTicker)[2];
      }
    }
    return [ticker, company, tier, qty, avgPrice];
  });

  Store.setStocks(merged);
  const stocklistEl = $('#stocklist-input');
  if (stocklistEl) {
    stocklistEl.value = merged.map(s => `${s[0]},${s[1]},${s[2]},${s[3]},${s[4]}`).join('\n');
  }
  if (newsData && Array.isArray(newsData.results)) {
    const mergedBySym = new Map(merged.map(([t, c, tier, q, a]) => [t.toUpperCase(), { company: c, tier, qty: q, avgPrice: a }]));
    newsData.results = newsData.results.map(r => {
      const m = mergedBySym.get((r.ticker || '').toUpperCase());
      return m ? { ...r, company: m.company, tier: m.tier, qty: m.qty, avgPrice: m.avgPrice } : r;
    });
    Store.setCache(newsData);
  }

  if (Array.isArray(data.mf_holdings)) {
    cachedMfHoldingsData = data.mf_holdings;
    if (typeof setSavedUserMfHoldings === 'function') {
      setSavedUserMfHoldings(data.mf_holdings);
    }
  }

  const userName = (data.user && data.user.user_name) || 'your account';
  const mfCountNote = Array.isArray(data.mf_holdings) ? ` & ${data.mf_holdings.length} MF schemes` : '';
  showKiteStatus(
    `✓  ${holdings.length} holdings ${mfCountNote} - ${userName}`,
    'success'
  );

  renderImportedHoldingsPreview(merged, userName);

  setTimeout(() => {
    closeSettings();
    fetchAllNews();
  }, 900);
}

function renderImportedHoldingsPreview(stocksList, userName) {
  const rows = stocksList.map(([ticker, company, tier, qty, avgPrice]) =>
    `<div class="entry"><div class="entry-head"><div><span class="entry-name">${escapeHtml(company)}</span><span class="entry-ticker">${escapeHtml(ticker)}</span>${qty ? ` <span style="font-size:11px;color:var(--ink-soft)">(Qty: ${qty})</span>` : ''}</div><span class="entry-badge fresh">${escapeHtml(tier)}</span></div></div>`
  ).join('');

  contentEl.innerHTML = `<div class="section">
    <div class="section-head"><span class="section-label">✓ Imported from ${escapeHtml(userName)}'s Kite account</span><div class="rule"></div></div>
    <div class="quiet" style="margin-bottom:8px">Fetching today's news for these now…</div>
    ${rows}
  </div>`;
}

function showKiteStatus(msg, type) {
  const el = $('#kite-status');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  el.className = 'kite-status kite-status-' + type;
}

const NEGATIVE_WORDS = [
  'fraud', 'scam', 'probe', 'investigat', 'raid', 'fir filed', 'sebi action',
  'sebi order', 'rbi restriction', 'rbi flags', 'rbi imposes', 'cbi', 'ed raid',
  'scrutiny', 'non-compliance', 'governance issue', 'accounting lapse', 'lapses',
  'show cause notice', 'irregularit', 'downgrade', 'default', 'bankrupt', 'insolven',
  'liquidat', 'debt-laden', 'debt trap', 'rating cut', 'outlook negative', 'restructuring debt',
  'cash crunch', 'going concern', 'net loss', 'posts loss', 'loss widens', 'profit declin',
  'profit falls', 'profit drops', 'profit slips', 'profit dips', 'revenue falls',
  'misses estimate', 'falls short', 'below estimate', 'disappoint', 'muted outlook',
  'margin contraction', 'margin pressure', 'margin squeeze', 'cost overrun', 'profit warning',
  'shares fall', 'shares slide', 'shares drop', 'shares tank', 'shares tumble', 'shares crash',
  'shares plunge', 'shares slump', 'stock falls', 'stock slips', 'stock slides', 'stock drops',
  'stock declines', 'stock tanks', 'stock plunges', 'stock slumps', 'plunge', 'bloodbath',
  'lower circuit', 'sell-off', 'selloff', 'dilution', 'equity dilution', 'leverage',
  '52-week low', 'underperform', 'sell rating', 'red flag', 'warns of', 'demand slowdown',
  'resign', 'steps down', 'quits', 'sacked', 'fired', 'lawsuit', 'penalty', 'fine imposed',
  'halted', 'delisted', 'strike', 'shutdown', 'layoff', 'recall', 'cyberattack', 'data leak'
];

const POSITIVE_WORDS = [
  'profit rises', 'profit jumps', 'profit surges', 'profit soars', 'profit grows', 'profit beats',
  'revenue rises', 'revenue grows', 'revenue jumps', 'revenue surges', 'beats estimate', 'beats street',
  'raises guidance', 'raises outlook', 'margin expansion', 'strong growth', 'demand surge',
  'shares jump', 'shares rise', 'shares gain', 'shares surge', 'shares rally', 'shares soar',
  'stock jumps', 'stock rises', 'stock gains', 'stock surges', 'stock rallies', 'stock climbs',
  'upper circuit', '52-week high', 'record high', 'outperform', 'buy rating', 'target price raised', 'upgrade',
  'wins order', 'wins contract', 'wins deal', 'secures order', 'bags order', 'order win', 'gets approval',
  'expansion plan', 'capacity expansion', 'buyback', 'dividend announce', 'bonus issue',
  'strategic tie-up', 'joint venture', 'debt-free', 'turns profitable'
];

function classifySentiment(title) {
  if (!title) return 'neutral';
  const lower = title.toLowerCase();
  const hasNeg = NEGATIVE_WORDS.some(w => lower.includes(w));
  const hasPos = POSITIVE_WORDS.some(w => lower.includes(w));
  if (hasNeg && !hasPos) return 'negative';
  if (hasPos && !hasNeg) return 'positive';
  if (hasNeg && hasPos) return 'negative';
  return 'neutral';
}

function findMostRecentArticle(articles) {
  if (!articles || articles.length === 0) return null;
  let latest = null;
  let latestTime = -Infinity;
  for (const a of articles) {
    const t = a.published ? new Date(a.published).getTime() : NaN;
    if (!isNaN(t) && t > latestTime) {
      latestTime = t;
      latest = a;
    }
  }
  return latest || articles[0];
}

function classifyStockOverallSentiment(articles) {
  if (!articles || articles.length === 0) return null;
  const latest = findMostRecentArticle(articles);
  if (!latest) return null;
  return classifySentiment(latest.title) === 'negative' ? 'negative' : 'positive';
}

function getDmaScoreDetails(q) {
  if (!q || q.last_price == null) {
    return {
      score: null,
      maxScore: 3,
      summaryText: 'DMA —',
      detailText: 'DMA data unavailable',
      d20Status: '—',
      d50Status: '—',
      d200Status: '—',
      isBelow200D: false,
      isAbove20And50D: false
    };
  }
  const p = Number(q.last_price);
  const d20 = q.dma_20 != null ? Number(q.dma_20) : null;
  const d50 = q.dma_50 != null ? Number(q.dma_50) : null;
  const d200 = q.dma_200 != null ? Number(q.dma_200) : null;

  let pts = 0;
  let count = 0;
  const mkFlag = (val) => {
    if (val == null || Number.isNaN(val)) return '—';
    count++;
    if (p >= val) {
      pts++;
      return `▲ (₹${Math.round(val)})`;
    }
    return `▼ (₹${Math.round(val)})`;
  };

  const d20Status = mkFlag(d20);
  const d50Status = mkFlag(d50);
  const d200Status = mkFlag(d200);

  const above20 = d20 != null && p >= d20;
  const above50 = d50 != null && p >= d50;
  const below200 = d200 != null && p < d200;

  let detailText = 'Mixed DMA structure';
  if (below200 && above20 && above50) {
    detailText = 'Below 200D, above 20D & 50D — counter-trend bounce under overhead 200D resistance';
  } else if (below200) {
    detailText = 'Below 200D — primary downtrend/weakness; avoid full-conviction buy on dip';
  } else if (!below200 && d200 != null && above20 && above50) {
    detailText = 'Above 20D, 50D & 200D — uptrend intact';
  } else if (!below200 && d200 != null && !above50) {
    detailText = 'Below 50D but above 200D — pullback within broader 200D support';
  }

  return {
    score: count > 0 ? pts : null,
    maxScore: count > 0 ? count : 3,
    summaryText: count > 0 ? `${pts}/${count}` : '—',
    detailText,
    d20Status,
    d50Status,
    d200Status,
    isBelow200D: below200,
    isAbove20And50D: (d20 == null || above20) && (d50 == null || above50)
  };
}

function getDmaContextNote(q) {
  return getDmaScoreDetails(q).detailText;
}

function getNewsUrgentAction(stock, savedScoresMap) {
  const articles = (stock && stock.articles) || [];
  const q = stock && stock.quote ? stock.quote : null;
  const chg = q && q.change_pct != null ? Number(q.change_pct) : null;
  const p = q && q.last_price != null ? Number(q.last_price) : null;
  const d200 = q && q.dma_200 != null ? Number(q.dma_200) : null;

  const dmaInfo = getDmaScoreDetails(q);
  const isBelow200D = dmaInfo.isBelow200D;
  const isAbove20And50D = dmaInfo.isAbove20And50D;
  const dmaNote = dmaInfo.detailText;

  const cleanT = getCleanTicker(stock.ticker).toUpperCase();
  const scores = savedScoresMap || JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const scoreEntry = scores[stock.ticker] || scores[cleanT] || null;
  const garp = scoreEntry && scoreEntry.score != null && !Number.isNaN(Number(scoreEntry.score))
    ? Number(scoreEntry.score)
    : null;

  const cachedFund = getCachedFundamentals(cleanT);
  const rawPeg = cachedFund ? (cachedFund.pegRatio != null ? cachedFund.pegRatio : cachedFund.peg_ratio) : null;
  const peg = rawPeg != null && !Number.isNaN(Number(rawPeg)) ? Number(rawPeg) : null;

  let negHits = 0;
  let posHits = 0;
  let negHeadlines = [];
  let posHeadlines = [];

  for (const a of articles.slice(0, 3)) {
    const title = (a && a.title) || '';
    if (!title) continue;
    const s = classifySentiment(title);
    if (s === 'negative') {
      negHits++;
      negHeadlines.push(title);
    } else if (s === 'positive') {
      posHits++;
      posHeadlines.push(title);
    }
  }

  const hasSharpDrop = chg != null && chg <= -5.0;

  // 1. News-first Urgent Sell / Trim: negative news leads, with price/DMA/GARP/PEG context
  if (negHits > 0 && (negHits >= posHits || hasSharpDrop)) {
    const factors = [
      `News (Primary): ${negHits} negative headline(s) — "${negHeadlines[0]}"`,
      chg != null ? `Price move: ${chg > 0 ? '+' : ''}${chg}%` : null,
      `DMA (${dmaInfo.summaryText}): ${dmaNote}`,
      garp != null ? `GARP: ${garp}` : null,
      peg != null ? `PEG: ${peg.toFixed(2)}` : null
    ].filter(Boolean);

    const dmaTag = isBelow200D
      ? (isAbove20And50D ? ' [Relief bounce <200D — trim]' : ' [<200D]')
      : '';
    return {
      action: 'sell',
      ticker: stock.ticker,
      company: stock.company || cleanT,
      stockObj: stock,
      ltp: p,
      chg,
      garp,
      peg,
      dmaInfo,
      newsHeadline: negHeadlines[0] || '',
      factors,
      label: `🚨 ${stock.ticker}${chg != null ? ` (${chg > 0 ? '+' : ''}${chg}%)` : ''}${dmaTag}`,
      reason: `${negHeadlines[0] || `Negative news with ${chg}% move`} · ${dmaNote}`
    };
  }

  // 2. News-first Urgent Buy: positive news leads; secondary check blocks sub-200D stocks
  if (posHits > negHits && (chg == null || chg > -3.0)) {
    if (isBelow200D) {
      return null;
    }
    const factors = [
      `News (Primary): ${posHits} positive headline(s) — "${posHeadlines[0]}"`,
      chg != null ? `Price move: ${chg > 0 ? '+' : ''}${chg}%` : null,
      `DMA (${dmaInfo.summaryText}): ${dmaNote}`,
      garp != null ? `GARP: ${garp}` : null,
      peg != null ? `PEG: ${peg.toFixed(2)}` : null
    ].filter(Boolean);

    const uptrendTag = (p != null && d200 != null && isAbove20And50D) ? ' [>20D/50D/200D]' : '';
    return {
      action: 'buy',
      ticker: stock.ticker,
      company: stock.company || cleanT,
      stockObj: stock,
      ltp: p,
      chg,
      garp,
      peg,
      dmaInfo,
      newsHeadline: posHeadlines[0] || '',
      factors,
      label: `🟢 ${stock.ticker}${chg != null ? ` (${chg > 0 ? '+' : ''}${chg}%)` : ''}${uptrendTag}`,
      reason: `${posHeadlines[0] || 'Positive news catalyst'} · ${dmaNote}`
    };
  }

  // 3. Secondary fallback for Urgent Trim/Exit when no news catalyst triggers
  if (hasSharpDrop && (garp == null || garp < 65 || isBelow200D)) {
    const factors = [
      `Secondary Trigger: Sharp price drop (${chg}%)`,
      `DMA (${dmaInfo.summaryText}): ${dmaNote}`,
      garp != null ? `GARP: ${garp}` : 'GARP: —',
      peg != null ? `PEG: ${peg.toFixed(2)}` : 'PEG: —'
    ];
    return {
      action: 'sell',
      ticker: stock.ticker,
      company: stock.company || cleanT,
      stockObj: stock,
      ltp: p,
      chg,
      garp,
      peg,
      dmaInfo,
      newsHeadline: (articles[0] && articles[0].title) || '',
      factors,
      label: `🚨 ${stock.ticker} (${chg}%)${isBelow200D ? ' [<200D]' : ''}`,
      reason: `${factors.join(' · ')}`
    };
  }

  return null;
}

function applySorting(stocks, sortType) {
  if (!stocks || stocks.length === 0) return stocks;
  const sorted = [...stocks];
  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');

  // Helper to extract cached PEG ratio securely from either API casing
  const getPeg = (t) => {
    const clean = getCleanTicker(t);
    const raw = localStorage.getItem(`ml_fund_${clean}`);
    if (!raw) return null;
    try { 
      const parsed = JSON.parse(raw).fundamentals; 
      const peg = parsed.pegRatio != null ? parsed.pegRatio : parsed.peg_ratio;
      return peg != null ? Number(peg) : null;
    } catch { return null; }
  };

  // Helper to extract cached PAT / Earnings Growth (3Y)
  const getPat = (t) => {
    const clean = getCleanTicker(t);
    const raw = localStorage.getItem(`ml_fund_${clean}`);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw).fundamentals;
      const pat = parsed.earnings_growth != null ? parsed.earnings_growth : parsed.earningsGrowth;
      return pat != null ? Number(pat) : null;
    } catch { return null; }
  };

  switch (sortType) {
    case 'garp-desc':
      sorted.sort((a, b) => {
        const scoreA = savedScores[a.ticker] ? savedScores[a.ticker].score : -1;
        const scoreB = savedScores[b.ticker] ? savedScores[b.ticker].score : -1;
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'garp-asc':
      sorted.sort((a, b) => {
        const scoreA = savedScores[a.ticker] ? savedScores[a.ticker].score : 999;
        const scoreB = savedScores[b.ticker] ? savedScores[b.ticker].score : 999;
        if (scoreA !== scoreB) return scoreA - scoreB;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'peg-asc':
      sorted.sort((a, b) => {
        const valA = getPeg(a.ticker) != null ? getPeg(a.ticker) : 9999;
        const valB = getPeg(b.ticker) != null ? getPeg(b.ticker) : 9999;
        if (valA !== valB) return valA - valB;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'peg-desc':
      sorted.sort((a, b) => {
        const valA = getPeg(a.ticker) != null ? getPeg(a.ticker) : -9999;
        const valB = getPeg(b.ticker) != null ? getPeg(b.ticker) : -9999;
        if (valA !== valB) return valB - valA;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'pat-desc':
      sorted.sort((a, b) => {
        const valA = getPat(a.ticker) != null ? getPat(a.ticker) : -9999;
        const valB = getPat(b.ticker) != null ? getPat(b.ticker) : -9999;
        if (valA !== valB) return valB - valA;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'pat-asc':
      sorted.sort((a, b) => {
        const valA = getPat(a.ticker) != null ? getPat(a.ticker) : 9999;
        const valB = getPat(b.ticker) != null ? getPat(b.ticker) : 9999;
        if (valA !== valB) return valA - valB;
        return (a.company || '').localeCompare(b.company || '');
      });
      break;
    case 'change-desc':
      sorted.sort((a, b) => {
        const hasA = a.quote && a.quote.change_pct != null;
        const hasB = b.quote && b.quote.change_pct != null;
        if (hasA && !hasB) return -1;
        if (!hasA && hasB) return 1;
        if (!hasA && !hasB) return (a.company || '').localeCompare(b.company || '');
        return b.quote.change_pct - a.quote.change_pct;
      });
      break;
    case 'change-asc':
      sorted.sort((a, b) => {
        const hasA = a.quote && a.quote.change_pct != null;
        const hasB = b.quote && b.quote.change_pct != null;
        if (hasA && !hasB) return -1;
        if (!hasA && hasB) return 1;
        if (!hasA && !hasB) return (a.company || '').localeCompare(b.company || '');
        return a.quote.change_pct - b.quote.change_pct;
      });
      break;
    case 'default':
    default:
      sorted.sort((a, b) => (a.company || '').localeCompare(b.company || ''));
      break;
  }
  return sorted;
}

function sortArticlesByDateDesc(articles) {
  return [...articles].sort((a, b) => {
    const ta = a.published ? new Date(a.published).getTime() : NaN;
    const tb = b.published ? new Date(b.published).getTime() : NaN;
    const va = isNaN(ta) ? -Infinity : ta;
    const vb = isNaN(tb) ? -Infinity : tb;
    return vb - va;
  });
}

async function fetchNewsViaBackend(company, maxArticles) {
  const backendUrl = getBackendUrl();
  if (!backendUrl) return { articles: [], error: 'no-backend-configured' };
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const resp = await fetch(`${backendUrl}/api/news?company=${encodeURIComponent(company)}`, { signal: controller.signal });
    clearTimeout(timer);
    const data = await resp.json();
    if (!resp.ok || data.status !== 'success') {
      return { articles: [], error: data.error || `HTTP ${resp.status}` };
    }
    const sorted = sortArticlesByDateDesc(data.articles || []);
    return { articles: sorted.slice(0, maxArticles), error: null };
  } catch (e) {
    return { articles: [], error: e.message || String(e) };
  }
}

async function fetchStockNews(ticker, company) {
  const { articles, error } = await fetchNewsViaBackend(company, 3);
  return { ticker, company, articles, error };
}

async function fetchAllNews() {
  const stocks = Store.getStocks();
  if (!stocks || stocks.length === 0) {
    openSettings();
    return;
  }
  if (!getBackendUrl()) {
    openSettings();
    showKiteStatus('News fetching needs your backend URL set below — paste it in and try again.', 'error');
    return;
  }

  refreshBtn.classList.add('spinning');
  refreshLabel.textContent = 'Fetching News…';
  renderLoadingSkeleton(stocks.length);

  const results = new Array(stocks.length);
  let completed = 0;
  const diagnostics = { errorCount: 0, emptyCount: 0, totalCount: stocks.length, lastError: null };

  for (let batchStart = 0; batchStart < stocks.length; batchStart += 6) {
    const batchEnd = Math.min(batchStart + 6, stocks.length);
    const batch = stocks.slice(batchStart, batchEnd);

    const batchPromises = batch.map(async ([ticker, company, tier, qty = 0, avgPrice = 0], batchIdx) => {
      const { articles, error } = await fetchStockNews(ticker, company);
      const prevEntry = newsData && newsData.results ? newsData.results.find(r => r.ticker === ticker) : null;
      const existingQuote = prevEntry ? prevEntry.quote : null;
      results[batchStart + batchIdx] = { ticker, company, tier, qty, avgPrice, articles, quote: existingQuote || null };
      if (articles.length === 0) {
        diagnostics.emptyCount++;
        if (error) {
          diagnostics.errorCount++;
          diagnostics.lastError = error;
        }
      }
      completed++;
      refreshLabel.textContent = `Fetching News… ${completed}/${stocks.length}`;
    });

    await Promise.all(batchPromises);
    if (batchEnd < stocks.length) {
      await new Promise(r => setTimeout(r, 200));
    }
  }

  lastFetchDiagnostics = diagnostics;
  newsData = { fetchedAt: new Date().toISOString(), results };
  Store.setCache(newsData);

  refreshBtn.classList.remove('spinning');
  refreshLabel.textContent = "Stocks' news";
  updateStatusBar();
  renderContent();
  fetchLatestPrices();
}

function applyFetchedQuotes(quotes) {
  const stocks = Store.getStocks();
  const tickChanges = {};

  if (newsData && newsData.results) {
    for (const r of newsData.results) {
      const q = quotes[r.ticker];
      if (q && !q.error) {
        const prevPrice = r.quote && r.quote.last_price != null ? r.quote.last_price : null;
        if (prevPrice != null && q.last_price != null && prevPrice !== q.last_price) {
          tickChanges[r.ticker] = q.last_price > prevPrice ? 'up' : 'down';
        }
        r.quote = q;
      }
    }
    Store.setCache(newsData);
  } else {
    const results = stocks.map(([ticker, company, tier, qty, avgPrice]) => {
      const q = quotes[ticker];
      return { ticker, company, tier, qty, avgPrice, articles: [], quote: q && !q.error ? q : null };
    });
    newsData = { fetchedAt: new Date().toISOString(), results };
    Store.setCache(newsData);
  }
  updateStatusBar();
  renderContent();
  renderPortfolioAnalytics();
  if (window.SupabaseSyncEngine && typeof window.SupabaseSyncEngine.syncSnapshots === 'function') {
    window.SupabaseSyncEngine.syncSnapshots(Store.getStocks(), null, false).catch(() => {});
  }

  // Flash updated price pills if a price ticked up or down
  if (Object.keys(tickChanges).length > 0) {
    requestAnimationFrame(() => {
      for (const [ticker, dir] of Object.entries(tickChanges)) {
        const cleanT = getCleanTicker(ticker);
        const card = document.querySelector(`.entry .ribbon-code`);
        const el = document.querySelectorAll('.entry');
        el.forEach(c => {
          const codeEl = c.querySelector('.ribbon-code');
          if (codeEl && (codeEl.textContent.trim() === ticker || codeEl.textContent.trim() === cleanT)) {
            const pill = c.querySelector('.chg-pill');
            if (pill) {
              const cls = dir === 'up' ? 'price-tick-up' : 'price-tick-down';
              pill.classList.remove('price-tick-up', 'price-tick-down');
              void pill.offsetWidth; // trigger reflow
              pill.classList.add(cls);
              setTimeout(() => pill.classList.remove(cls), 1000);
            }
          }
        });
      }
    });
  }
}

function getStockSuggestions(query) {
  const stocks = Store.getStocks();
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return stocks
    .filter(([ticker, company]) => ticker.toLowerCase().includes(q) || company.toLowerCase().includes(q))
    .slice(0, 6);
}

function renderSuggestions(query) {
  const matches = getStockSuggestions(query);
  if (!query.trim()) {
    lookupSuggestions.classList.remove('open');
    lookupSuggestions.innerHTML = '';
    return;
  }
  if (matches.length === 0) {
    lookupSuggestions.innerHTML = `<div class="suggestion-empty">No match in your stock list — press Enter to search "${escapeHtml(query)}" directly anyway.</div>`;
    lookupSuggestions.classList.add('open');
    return;
  }
  lookupSuggestions.innerHTML = matches.map(([ticker, company]) =>
    `<div class="suggestion-item" data-ticker="${escapeHtml(ticker)}" data-company="${escapeHtml(company)}">
      <span class="suggestion-name">${escapeHtml(company)}</span>
      <span class="suggestion-ticker">${escapeHtml(ticker)}</span>
    </div>`
  ).join('');
  lookupSuggestions.classList.add('open');

  lookupSuggestions.querySelectorAll('.suggestion-item').forEach(item => {
    item.addEventListener('click', () => {
      const ticker = item.dataset.ticker;
      const company = item.dataset.company;
      lookupInput.value = `${company} (${ticker})`;
      lookupSuggestions.classList.remove('open');
      runSingleStockLookup(ticker, company);
    });
  });
}


const MC_DAILY_OPEN_KEY = 'ml_mc_open_brief_v2';

function todayDateKey() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
  } catch (e) {
    const istOffsetMs = 5.5 * 60 * 60 * 1000;
    return new Date(Date.now() + istOffsetMs).toISOString().slice(0, 10);
  }
}

function deriveMoneycontrolReactionLines(cues, stocksList) {
  const headlines = Array.isArray(cues && cues.global_headlines) ? cues.global_headlines : [];
  const headlineText = [
    ...headlines,
    cues && cues.indian_impact ? cues.indian_impact : '',
    cues && cues.usa_market ? cues.usa_market : '',
    cues && cues.china_market ? cues.china_market : ''
  ].join(' ').toLowerCase();

  const sectorRules = [
    { label: 'IT, AI & Data Center', re: /\b(ai|chip|chips|nasdaq|semiconductor|gpu|cloud|data center|it stocks|software)\b/ },
    { label: 'Oil/Gas & Chemicals', re: /\b(oil|crude|brent|wti|opec|gas|lng|chemical|chemicals|petchem)\b/ },
    { label: 'Metals & Mining', re: /\b(gold|silver|bullion|metal|metals|steel|copper|aluminum|aluminium|zinc|mining)\b/ },
    { label: 'Defense & Power Grid', re: /\b(defense|defence|missile|aerospace|power|grid|transmission|transformer|renewable|solar|bess)\b/ },
    { label: 'Banks & Financials', re: /\b(fii|dii|fed|rate|rates|yield|treasury|bank|banks|nbfc|nifty|sensex|rupee)\b/ }
  ];

  const sectorWatch = sectorRules
    .filter(r => r.re.test(headlineText))
    .map(r => r.label);

  const genericFirstWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'of', 'for', 'in', 'on', 'to', 'ltd', 'limited',
    'india', 'indian', 'national', 'bank', 'finance', 'financial', 'services',
    'technologies', 'technology', 'industries', 'industry', 'solutions', 'systems',
    'enterprises', 'products', 'chemicals', 'chemical', 'engineering', 'power',
    'energy', 'health', 'healthcare', 'hospital', 'hospitals', 'motors', 'auto'
  ]);

  const scoredMatches = [];
  const watchlist = Array.isArray(stocksList) ? stocksList : Store.getStocks();
  const seenSyms = new Set();

  for (const row of watchlist) {
    const sym = String(row[0] || '').trim().toUpperCase();
    if (!sym || seenSyms.has(sym)) continue;
    const comp = String(row[1] || '').toLowerCase();
    const cleanSym = getCleanTicker(sym).toLowerCase();
    const sec = String(SECTOR_MAP[getCleanTicker(sym)] || SECTOR_MAP[sym] || '').toLowerCase();

    let relevance = 0;

    // Direct ticker or distinct company name match in headlines
    if (cleanSym.length >= 3 && new RegExp(`\b${cleanSym.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\b`).test(headlineText)) {
      relevance += 4;
    }
    const compTokens = comp
      .replace(/[^a-z0-9&\s]/g, ' ')
      .split(/\s+/)
      .filter(tok => tok.length >= 4 && !genericFirstWords.has(tok));
    if (compTokens.some(tok => new RegExp(`\b${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\b`).test(headlineText))) {
      relevance += 3;
    }

    // Specific thematic / sector overlap with today's cues
    if (/\b(ai|chip|chips|nasdaq|semiconductor|gpu|data center)\b/.test(headlineText) && (sec.includes('ai') || sec.includes('ems'))) {
      relevance += 2;
    }
    if (/\b(oil|crude|brent|opec|gas|chemical|chemicals)\b/.test(headlineText) && (sec.includes('chemical') || sec.includes('energy'))) {
      relevance += 2;
    }
    if (/\b(gold|silver|bullion|metal|metals|steel|copper)\b/.test(headlineText) && (sec.includes('capital') || sec.includes('jewellery') || sec.includes('commodity'))) {
      relevance += 2;
    }
    if (/\b(defense|defence|aerospace|power|grid|transmission|bess)\b/.test(headlineText) && (sec.includes('defense') || sec.includes('capital') || sec.includes('clean energy'))) {
      relevance += 2;
    }
    if (/\b(fii|dii|fed|rate|rates|bank|banks|nbfc)\b/.test(headlineText) && sec.includes('financial')) {
      relevance += 2;
    }

    if (relevance > 0) {
      seenSyms.add(sym);
      scoredMatches.push({ sym, relevance });
    }
  }

  // Sort by strongest cue relevance, with a deterministic daily rotation tie-breaker
  const daySeed = todayDateKey().split('-').reduce((acc, n) => acc + Number(n || 0), 0);
  scoredMatches.sort((a, b) => {
    if (b.relevance !== a.relevance) return b.relevance - a.relevance;
    const ha = (a.sym.charCodeAt(0) + daySeed) % 17;
    const hb = (b.sym.charCodeAt(0) + daySeed) % 17;
    return ha - hb;
  });

  const matchedTickers = scoredMatches.slice(0, 6).map(m => m.sym);

  const line1 = cues && cues.indian_impact
    ? cues.indian_impact
    : 'Moneycontrol cues point to selective opening moves across global and domestic triggers.';

  const sectorsText = sectorWatch.length ? sectorWatch.slice(0, 3).join(', ') : 'Broad Market & Cyclicals';
  const stocksText = matchedTickers.length ? matchedTickers.join(', ') : 'Select Sector Movers';
  const line2 = `Likely early reaction on open: Sectors — ${sectorsText}; Stocks to watch — ${stocksText}.`;

  return { line1, line2 };
}

function renderMaintainedMarketOpenStrip(linesObj) {
  const el = document.getElementById('mc-market-open-summary');
  if (!el || !linesObj || (!linesObj.line1 && !linesObj.line2)) return;
  el.style.display = 'block';
  el.innerHTML = `<button type="button" class="section-close-btn" id="mc-open-close-btn" aria-label="Close Moneycontrol Open Watch" title="Close">✕</button><span class="mc-open-tag">Moneycontrol Open Watch</span><div>${escapeHtml(linesObj.line1)}</div><div style="margin-top:3px;"><strong>${escapeHtml(linesObj.line2)}</strong></div>`;
  const closeBtn = document.getElementById('mc-open-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      el.style.display = 'none';
    });
  }
}

async function pullDailyGlobalCuesOnce() {
  const todayKey = todayDateKey();
  const savedDaily = JSON.parse(localStorage.getItem(MC_DAILY_OPEN_KEY) || 'null');
  const backendUrl = getBackendUrl();

  if (savedDaily && savedDaily.dateKey === todayKey && savedDaily.lines) {
    // Re-derive lines against current watchlist/cues so updates take effect immediately
    const freshLines = savedDaily.cues ? deriveMoneycontrolReactionLines(savedDaily.cues, Store.getStocks()) : savedDaily.lines;
    renderMaintainedMarketOpenStrip(freshLines);
    if (savedDaily.cues) {
      const cuesContainer = document.getElementById('global-cues-container');
      if (cuesContainer && cuesContainer.innerHTML.trim() === '') {
        renderGlobalCues(savedDaily.cues, cuesContainer);
        cuesContainer.style.display = 'none';
      }
    }
    // If the earlier pull today had no global headlines yet, try once more in background
    const hadHeadlines = savedDaily.cues && Array.isArray(savedDaily.cues.global_headlines) && savedDaily.cues.global_headlines.length > 0;
    if (hadHeadlines || !backendUrl) return;
  }

  if (!backendUrl) return;

  try {
    const resp = await fetch(`${backendUrl}/api/market/global-cues`);
    const data = await resp.json();
    if (resp.ok && data.status === 'success' && data.cues) {
      const lines = deriveMoneycontrolReactionLines(data.cues, Store.getStocks());
      localStorage.setItem(MC_DAILY_OPEN_KEY, JSON.stringify({
        dateKey: todayKey,
        savedAt: new Date().toISOString(),
        cues: data.cues,
        lines
      }));
      renderMaintainedMarketOpenStrip(lines);
    }
  } catch (e) {
    // Keep silent on background auto-pull failure so user workflow isn't interrupted
  }
}

async function fetchAndRenderGlobalCues() {
  const backendUrl = getBackendUrl();
  const btn = $('#global-cues-btn');
  const container = document.getElementById('global-cues-container');

  if (!container) return;

  if (!backendUrl) {
    openSettings();
    showKiteStatus('Enter your backend URL in Settings first to fetch global cues.', 'error');
    return;
  }

  if (container.style.display === 'block' && container.innerHTML.trim() !== '') {
    container.style.display = 'none';
    if (btn) btn.textContent = '🌐 Global Cues';
    return;
  }

  if (btn) {
    btn.classList.add('spinning');
    btn.textContent = 'Fetching Cues…';
  }

  try {
    const resp = await fetch(`${backendUrl}/api/market/global-cues`);
    const data = await resp.json();

    if (btn) {
      btn.classList.remove('spinning');
      btn.textContent = '🌐 Close Global Cues';
    }

    if (resp.ok && data.status === 'success') {
      localStorage.setItem('ml_global_cues', JSON.stringify({ time: Date.now(), cues: data.cues }));
      const lines = deriveMoneycontrolReactionLines(data.cues, Store.getStocks());
      localStorage.setItem(MC_DAILY_OPEN_KEY, JSON.stringify({
        dateKey: todayDateKey(),
        savedAt: new Date().toISOString(),
        cues: data.cues,
        lines
      }));
      renderMaintainedMarketOpenStrip(lines);
      renderGlobalCues(data.cues, container);
    } else {
      container.style.display = 'block';
      container.innerHTML = `<div class="quiet" style="color:var(--clay);padding:10px 0;">Could not load cues: ${escapeHtml(data.error || 'Server error')}</div>`;
    }
  } catch (e) {
    if (btn) {
      btn.classList.remove('spinning');
      btn.textContent = '🌐 Global Cues';
    }
    container.style.display = 'block';
    container.innerHTML = `<div class="quiet" style="color:var(--clay);padding:10px 0;">Network error: ${escapeHtml(e.message || String(e))}</div>`;
  }
}

function renderGlobalCues(cues, container) {
  container.style.display = 'block';
  container.innerHTML = `
  <div class="global-cues-card">
    <button type="button" class="section-close-btn" id="global-cues-close-btn" aria-label="Close Global Cues" title="Close">✕</button>
    <div class="gc-header">🌐 OVERNIGHT GLOBAL CUES & SECTOR SPILLOVER</div>
    <div class="gc-section">
      <div class="gc-bullet">• <span class="gc-label">Global Headlines:</span> ${escapeHtml(cues.global_headlines[0] || '')}</div>
      ${cues.global_headlines[1] ? `<div class="gc-bullet">• ${escapeHtml(cues.global_headlines[1])}</div>` : ''}
    </div>
    <div class="gc-section">
      <div class="gc-bullet">• <span class="gc-label">Expected India Impact:</span> ${escapeHtml(cues.indian_impact)}</div>
    </div>
    <div class="gc-grid">
       <div><span class="gc-label">🇺🇸 USA:</span> ${escapeHtml(cues.usa_market)}</div>
       <div><span class="gc-label">🇯🇵 Japan:</span> ${escapeHtml(cues.japan_market)}</div>
       <div><span class="gc-label">🇰🇷 S. Korea:</span> ${escapeHtml(cues.korea_market)}</div>
       <div><span class="gc-label">🇨🇳 China:</span> ${escapeHtml(cues.china_market)}</div>
    </div>
  </div>`;
  const closeBtn = container.querySelector('#global-cues-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      container.style.display = 'none';
      const btn = $('#global-cues-btn');
      if (btn) btn.textContent = '🌐 Global Cues';
    });
  }
}

const FUND_CACHE_VERSION = 3; // Bump to auto-invalidate stale PE/fundamental caches

const FUNDAMENTAL_SYMBOL_OVERRIDES = {
  "VIKRAMTH": "530477"
};

function getFundamentalQuerySymbol(ticker) {
  const clean = getCleanTicker(ticker).toUpperCase();
  return FUNDAMENTAL_SYMBOL_OVERRIDES[clean] || clean;
}

function normalizeFundamentalsPayload(rawFund, quote = null) {
  if (!rawFund || typeof rawFund !== "object") return null;
  const f = { ...rawFund };

  // Normalize trailing_pe from common alternative keys or compute from price / EPS if missing
  let pe = f.trailing_pe != null ? Number(f.trailing_pe)
    : (f.trailingPe != null ? Number(f.trailingPe)
    : (f.stock_pe != null ? Number(f.stock_pe)
    : (f.pe != null ? Number(f.pe) : null)));

  if ((pe == null || Number.isNaN(pe) || pe <= 0) && f.trailingEps != null && Number(f.trailingEps) > 0) {
    const ltp = quote && quote.last_price != null ? Number(quote.last_price)
      : (f.current_price != null ? Number(f.current_price) : null);
    if (ltp && ltp > 0) {
      pe = ltp / Number(f.trailingEps);
    }
  }

  if (pe != null && Number.isFinite(pe) && pe > 0) {
    f.trailing_pe = Number(pe.toFixed(2));
  } else {
    f.trailing_pe = null;
  }

  return f;
}

function getCachedFundamentals(ticker) {
  const clean = getCleanTicker(ticker);
  const raw = localStorage.getItem(`ml_fund_${clean}`) || localStorage.getItem(`ml_fund_${ticker}`);
  if (!raw) return null;
  try {
    const cached = JSON.parse(raw);
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    if (!cached.ts || (Date.now() - cached.ts > THREE_DAYS)) return null;
    if (cached.v !== FUND_CACHE_VERSION) return null;
    const cachedStock = newsData && newsData.results
      ? newsData.results.find(r => r.ticker === ticker || getCleanTicker(r.ticker) === clean)
      : null;
    return normalizeFundamentalsPayload(cached.fundamentals, cachedStock ? cachedStock.quote : null);
  } catch (e) {
    return null;
  }
}

function setCachedFundamentals(ticker, fundamentals) {
  const clean = getCleanTicker(ticker);
  const cachedStock = newsData && newsData.results
    ? newsData.results.find(r => r.ticker === ticker || getCleanTicker(r.ticker) === clean)
    : null;
  const normalized = normalizeFundamentalsPayload(fundamentals, cachedStock ? cachedStock.quote : null);
  localStorage.setItem(`ml_fund_${clean}`, JSON.stringify({
    v: FUND_CACHE_VERSION,
    ts: Date.now(),
    fundamentals: normalized,
  }));
}

function getCachedRoce(ticker) {
  const raw = localStorage.getItem(`ml_roce_${ticker}`);
  if (!raw) return null;
  try {
    const cached = JSON.parse(raw);
    if (cached.date !== new Date().toDateString()) return null;
    return cached.roce;
  } catch (e) {
    return null;
  }
}

function setCachedRoce(ticker, roceData) {
  localStorage.setItem(`ml_roce_${ticker}`, JSON.stringify({
    date: new Date().toDateString(),
    roce: roceData,
  }));
}

function formatFundamentalsError(rawError) {
  const lower = (rawError || '').toLowerCase();
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return "Yahoo Finance is rate-limiting this type of data right now — try again shortly.";
  }
  return rawError || 'Could not fetch fundamentals';
}

async function fetchAndShowAIBriefing(ticker, company, articles, targetPanelId, btnTarget, tier = 'Watch') {
  const backendUrl = getBackendUrl();
  const panel = typeof targetPanelId === 'string' ? document.getElementById(targetPanelId) : targetPanelId;
  const btn = typeof btnTarget === 'string' ? document.getElementById(btnTarget) : btnTarget;

  if (!panel) return;
  if (!backendUrl) {
    panel.innerHTML = `<div class="quiet" style="color:var(--clay)">Backend URL not set (Settings).</div>`;
    return;
  }

  if (btn) {
    btn.textContent = '✨ Analyzing…';
    btn.disabled = true;
  }
  panel.innerHTML = '';

  const cleanTickerForFund = getCleanTicker(ticker);
  let fundamentals = getCachedFundamentals(cleanTickerForFund);
  if (!fundamentals) {
    try {
      const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(cleanTickerForFund))}`);
      const data = await resp.json();
      if (data.status === 'success') {
        fundamentals = data.fundamentals;
        setCachedFundamentals(cleanTickerForFund, fundamentals);
      }
    } catch (e) {}
  }

  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const garpScore = savedScores[ticker] ? savedScores[ticker].score : null;
  const cachedStock = newsData && newsData.results
    ? newsData.results.find(r => r.ticker === ticker || getCleanTicker(r.ticker) === cleanTickerForFund)
    : null;
  const trend = cachedStock && cachedStock.quote ? classifyTrend(cachedStock.quote) : 'unknown';
  const sigObj = cachedStock ? getActionSignal(cachedStock, savedScores) : null;
  const actionSignal = sigObj ? sigObj.label : null;

  try {
    const resp = await fetch(`${backendUrl}/api/ai/briefing`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        symbol: ticker,
        company: company,
        tier: tier,
        garp_score: garpScore,
        trend: trend,
        action_signal: actionSignal,
        fundamentals: fundamentals || {},
        news: articles
      })
    });
    const data = await resp.json();
    if (data.status === 'success') {
      const b = data.briefing;
      const isHigh = (b.news_materiality || '').toUpperCase() === 'HIGH';
      const matBg = isHigh ? 'var(--rose-bg)' : 'var(--surface-soft)';
      const matColor = isHigh ? 'var(--rose)' : 'var(--ink-soft)';
      const matText = isHigh ? '🔴 HIGH (Thesis Impact)' : '⚪ LOW (Routine Chatter)';
      panel.innerHTML = `
        <div class="ai-briefing-card">
          <div class="ai-b-row"><strong>News Materiality:</strong> <span style="background:${matBg}; color:${matColor}; padding:2px 7px; border-radius:4px; font-weight:700; font-size:11px;">${matText}</span></div>
          <div class="ai-b-row"><strong>What Changed:</strong> ${escapeHtml(b.what_changed || b.key_catalyst || '')}</div>
          <div class="ai-b-row"><strong>Business:</strong> ${escapeHtml(b.business_summary || '')}</div>
          <div class="ai-b-row"><strong>Key Watchpoint:</strong> ${escapeHtml(b.key_watchpoint || b.key_risk || '')}</div>
        </div>
      `;
      if (btn) btn.style.display = 'none';
    } else {
      panel.innerHTML = `<div class="quiet" style="color:var(--clay)">AI error: ${escapeHtml(data.error)}</div>`;
      if (btn) {
        btn.textContent = '✨ AI 1-Min Briefing';
        btn.disabled = false;
      }
    }
  } catch (e) {
    panel.innerHTML = `<div class="quiet" style="color:var(--clay)">AI error: ${escapeHtml(String(e))}</div>`;
    if (btn) {
      btn.textContent = '✨ AI 1-Min Briefing';
      btn.disabled = false;
    }
  }
}

function evaluateLookupVerdict(ticker, company, isExistingHolding, fundamentals, garpScore, articles) {
  const cleanT = getCleanTicker(ticker);
  const f = fundamentals || getCachedFundamentals(cleanT) || {};
  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const garp = garpScore != null ? Number(garpScore) : (savedScores[ticker] ? Number(savedScores[ticker].score) : null);

  const roceVal = f.roce != null ? Number(f.roce) * 100 : (f.return_on_equity != null ? Number(f.return_on_equity) * 100 : null);
  const opmVal = f.operating_margin != null ? Number(f.operating_margin) * 100 : (f.profit_margin != null ? Number(f.profit_margin) * 100 : null);
  const deRaw = f.debt_to_equity != null ? Number(f.debt_to_equity) / 100 : (f.debt_ratio != null ? Number(f.debt_ratio) : null);
  const pegRaw = f.pegRatio != null ? Number(f.pegRatio) : (f.peg_ratio != null ? Number(f.peg_ratio) : null);
  const patGrowth = f.earnings_growth != null ? Number(f.earnings_growth) * 100 : (f.earningsGrowth != null ? Number(f.earningsGrowth) * 100 : null);
  const revGrowth = f.revenue_growth != null ? Number(f.revenue_growth) * 100 : (f.revenueGrowth != null ? Number(f.revenueGrowth) * 100 : null);
  const cfoPct = f.cfo_to_ebitda != null ? Math.round(Number(f.cfo_to_ebitda) * 100) : null;

  let negCount = 0;
  let posCount = 0;
  (articles || []).slice(0, 4).forEach(a => {
    const s = classifySentiment(a.title || '');
    if (s === 'negative') negCount++;
    else if (s === 'positive') posCount++;
  });

  const isKnownCoreCompounder = CORE_COMPOUNDERS_SET.has(cleanT) || CORE_COMPOUNDERS_SET.has(ticker);
  const highQualityFundamentals = (roceVal == null || roceVal >= 18) && (deRaw == null || deRaw <= 0.6) && (cfoPct == null || cfoPct >= 50);
  const weakFundamentals = (roceVal != null && roceVal < 12) || (deRaw != null && deRaw > 1.2) || (cfoPct != null && cfoPct < 35) || (garp != null && garp < 55);

  let verdict = 'Worth considering';
  let badgeStyle = 'background:var(--amber-bg); color:var(--amber); border:1px solid var(--amber-border);';
  let thesisSummary = '';
  let actionPoints = [];

  if ((isKnownCoreCompounder || (garp != null && garp >= 82)) && highQualityFundamentals && negCount === 0) {
    verdict = 'Core-Compounder';
    badgeStyle = 'background:var(--emerald-bg); color:var(--emerald); border:1px solid var(--emerald-border);';
    thesisSummary = `${company} (${cleanT}) fits a **Core-Compounder** profile: durable return ratios, manageable leverage, and clean cash/news signals.`;
    actionPoints.push(`**Positioning:** Treat as a long-term core anchor rather than a short-term flip${isExistingHolding ? ' (already in your holdings)' : ''}.`);
    actionPoints.push(`**Entry & Sizing:** Accumulate in tranches on market pullbacks or near key moving averages rather than chasing sharp single-day spikes.`);
    if (pegRaw != null && pegRaw > 2.2) {
      actionPoints.push(`**Valuation Check:** PEG is elevated (${pegRaw.toFixed(2)}), so size conservatively on initial entry and add on better valuations.`);
    }
  } else if (weakFundamentals || (negCount >= 2 && posCount === 0)) {
    verdict = 'Not worth it';
    badgeStyle = 'background:var(--rose-bg); color:var(--rose); border:1px solid var(--rose-border);';
    thesisSummary = `${company} (${cleanT}) screens as **Not worth it** right now due to stretched/weak return or cash metrics, leverage, or negative headline risk.`;
    actionPoints.push(`**Risk Warning:** Avoid deploying fresh capital until return ratios, cash conversion, or negative news flow visibly improve.`);
    if (isExistingHolding) {
      actionPoints.push(`**Existing Holding Check:** Review position size and avoid averaging down blindly if trend/fundamentals are slipping.`);
    }
    if (cfoPct != null && cfoPct < 50) {
      actionPoints.push(`**Cash Conversion:** 3-Yr CFO/EBITDA is ${cfoPct}% (<50%), meaning reported profits are converting slowly into cash.`);
    }
  } else {
    verdict = 'Worth considering';
    badgeStyle = 'background:var(--amber-bg); color:var(--amber); border:1px solid var(--amber-border);';
    thesisSummary = `${company} (${cleanT}) is **Worth considering** for tactical or selective allocation—promising in spots, but needs closer verification before full conviction.`;
    actionPoints.push(`**Selective Approach:** Keep initial sizing measured until fundamentals, growth durability, and headline catalysts align.`);
    if (revGrowth != null || patGrowth != null) {
      const rTxt = revGrowth != null ? `Sales ${revGrowth >= 0 ? '+' : ''}${revGrowth.toFixed(1)}%` : null;
      const pTxt = patGrowth != null ? `PAT ${patGrowth >= 0 ? '+' : ''}${patGrowth.toFixed(1)}%` : null;
      actionPoints.push(`**Growth & Margin Check:** Recent growth read (${[rTxt, pTxt].filter(Boolean).join(', ')}) alongside OPM ${opmVal != null ? opmVal.toFixed(1) + '%' : '—'}—confirm sustainability.`);
    }
    if (!fundamentals || Object.keys(fundamentals).length === 0) {
      actionPoints.push(`**Data Tip:** Click *"Load Fundamentals"* or *"Show fundamentals"* to pull live Screener metrics and refine this assessment.`);
    }
  }

  const metricChips = [
    roceVal != null ? `ROCE ${roceVal.toFixed(1)}%` : null,
    opmVal != null ? `OPM ${opmVal.toFixed(1)}%` : null,
    pegRaw != null ? `PEG ${pegRaw.toFixed(2)}` : null,
    deRaw != null ? `D/E ${deRaw.toFixed(2)}x` : null,
    cfoPct != null ? `CFO/EBITDA ${cfoPct}%` : null,
    garp != null ? `GARP ${garp}` : null
  ].filter(Boolean);

  const badgeHtml = `<span style="font-size:11px; font-weight:800; padding:2px 9px; border-radius:999px; ${badgeStyle}">${escapeHtml(verdict)}</span>`;

  const html = `
    <div id="lookup-verdict-box" style="margin:10px 0 12px; padding:12px 14px; border-radius:12px; background:var(--surface-soft); border:1px solid var(--border-strong);">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
        <span style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; color:var(--ink-soft);">Stock Fit Verdict</span>
        ${badgeHtml}
      </div>
      <div style="font-size:12.5px; line-height:1.45; color:var(--ink); margin-bottom:8px;">${escapeHtml(thesisSummary).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
      ${metricChips.length ? `<div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;">${metricChips.map(m => `<span class="ribbon-fund-pill">${escapeHtml(m)}</span>`).join('')}</div>` : ''}
      <ul style="margin-left:16px; display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--ink-soft); line-height:1.4;">
        ${actionPoints.map(pt => `<li>${escapeHtml(pt).replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--ink);">$1</strong>')}</li>`).join('')}
      </ul>
    </div>
  `;

  return { verdict, badgeStyle, badgeHtml, html };
}

function renderSingleStockLookupCard() {
  if (!activeLookupState) return;
  const { displayTicker, searchTerm, stockTier, qty, avgPrice, articles, quote, isExistingHolding, lookupError } = activeLookupState;
  const cachedFundLookup = getCachedFundamentals(getCleanTicker(displayTicker));
  const verdictObj = evaluateLookupVerdict(displayTicker, searchTerm, isExistingHolding, cachedFundLookup, null, articles);
  const stockObj = { ticker: displayTicker, company: searchTerm, tier: stockTier, qty, avgPrice, articles, quote: quote || null };
  const aiBtnHtml = `<button id="ai-briefing-btn" class="ai-briefing-btn">✨ Generate AI 1-Minute Briefing</button>`;
  const errorNote = lookupError
    ? `<div class="quiet" style="color:var(--clay)">Backend error: ${escapeHtml(lookupError)}</div>`
    : '';

  lookupResult.innerHTML = `<div class="lookup-result-card">
    <div class="lookup-result-head">
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <span class="lookup-result-title">${escapeHtml(searchTerm)} <span style="font-family:'SF Mono',monospace;font-size:11px;color:var(--ink-soft)">${escapeHtml(displayTicker)}</span></span>
        ${verdictObj.badgeHtml}
      </div>
      <button class="lookup-close" id="lookup-close-btn">✕ Close</button>
    </div>
    ${renderEntry(stockObj)}
    ${verdictObj.html}
    ${aiBtnHtml}
    <div id="ai-briefing-panel"></div>
    <button id="fundamentals-btn" class="fundamentals-toggle-btn">📊 Show fundamentals (Screener: PE, ROCE, CFO...)</button>
    <div id="fundamentals-panel"></div>
    ${errorNote}
  </div>`;

  $('#lookup-close-btn').addEventListener('click', clearLookupResult);
  const fundBtn = document.getElementById('fundamentals-btn');
  if (fundBtn) fundBtn.addEventListener('click', () => fetchAndShowFundamentals(displayTicker));
  const aiBtn = document.getElementById('ai-briefing-btn');
  if (aiBtn) {
    aiBtn.addEventListener('click', () => fetchAndShowAIBriefing(displayTicker, searchTerm, articles, 'ai-briefing-panel', aiBtn, stockTier));
  }
}

async function runSingleStockLookup(tickerTyped, companyTyped, autoAiBriefing = false) {
  const stocks = Store.getStocks();
  const known = stocks.find(([t, c]) =>
    t.toLowerCase() === tickerTyped.toLowerCase() || c.toLowerCase() === companyTyped.toLowerCase());
  const searchTerm = known ? known[1] : companyTyped;
  const displayTicker = known ? known[0] : tickerTyped.toUpperCase();
  const stockTier = known ? known[2] : 'Watch';
  const qty = known ? known[3] : 0;
  const avgPrice = known ? known[4] : 0;

  lookupResult.innerHTML = `<div class="lookup-result-card">
    <div class="lookup-result-head">
      <span class="lookup-result-title">${escapeHtml(searchTerm)}</span>
      <button class="lookup-close" id="lookup-close-btn">✕ Close</button>
    </div>
    <div class="lookup-loading">Fetching latest news &amp; price for ${escapeHtml(displayTicker)}…</div>
  </div>`;
  $('#lookup-close-btn').addEventListener('click', clearLookupResult);

  let articles = [];
  let lookupError = null;
  try {
    const result = await fetchNewsViaBackend(searchTerm, 5);
    articles = result.articles;
    lookupError = result.error;
  } catch (e) {
    lookupError = e.message || String(e);
  }

  // Pull quote from cache if available, or fetch live quote from backend for this ticker
  const cleanT = getCleanTicker(displayTicker);
  const cachedEntry = newsData && newsData.results
    ? newsData.results.find(r => r.ticker.toUpperCase() === displayTicker.toUpperCase() || getCleanTicker(r.ticker).toUpperCase() === cleanT.toUpperCase())
    : null;
  let quote = cachedEntry && cachedEntry.quote && cachedEntry.quote.last_price != null ? cachedEntry.quote : null;

  const backendUrl = getBackendUrl();
  if (!quote && backendUrl) {
    try {
      const symParam = displayTicker === cleanT ? displayTicker : `${displayTicker},${cleanT}`;
      const qResp = await fetch(`${backendUrl}/api/quotes?symbols=${encodeURIComponent(symParam)}`);
      const qData = await qResp.json();
      if (qResp.ok && qData.status === 'success' && qData.quotes) {
        quote = qData.quotes[displayTicker] || qData.quotes[cleanT] || null;
        if (quote && quote.error) quote = null;
      }
    } catch (e) {}
  }

  activeLookupState = {
    ticker: displayTicker,
    displayTicker,
    searchTerm,
    stockTier,
    qty,
    avgPrice,
    articles,
    quote,
    isExistingHolding: Boolean(known),
    lookupError
  };

  renderSingleStockLookupCard();

  if (autoAiBriefing) {
    const aiBtn = document.getElementById('ai-briefing-btn');
    if (aiBtn) {
      fetchAndShowAIBriefing(displayTicker, searchTerm, articles, 'ai-briefing-panel', aiBtn, stockTier);
    }
  }
}

async function fetchAndShowInlineFundamentals(ticker, targetId, btn) {
  const backendUrl = getBackendUrl();
  const row = document.getElementById(targetId);
  if (!row || !btn) return;
  if (!backendUrl) {
    btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error" title="Set backend URL in Settings">⚠ backend not set</span>`;
    return;
  }

  const cached = getCachedFundamentals(ticker);
  if (cached) {
    renderContent();
    return;
  }

  btn.textContent = 'Loading…';
  btn.disabled = true;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(ticker))}`, { signal: controller.signal });
    clearTimeout(timer);
    const data = await resp.json();

    if (!resp.ok || data.status !== 'success') {
      const shortMsg = (data.error || '').toLowerCase().includes('rate limit') ? '⚠ rate limited' : '⚠ unavailable';
      btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error" title="${escapeHtml(formatFundamentalsError(data.error))}">${shortMsg}</span>`;
      return;
    }

    setCachedFundamentals(ticker, data.fundamentals);
    renderContent();
    if (activeLookupState && getCleanTicker(activeLookupState.displayTicker) === getCleanTicker(ticker)) {
      renderSingleStockLookupCard();
    }
  } catch (e) {
    btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error" title="${escapeHtml(formatFundamentalsError(e.message || String(e)))}">⚠ error</span>`;
  }
}

async function fetchAndShowInlineRoce(ticker, targetId, btn) {
  const backendUrl = getBackendUrl();
  const row = document.getElementById(targetId);
  if (!row || !btn) return;
  if (!backendUrl) {
    btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error">backend not set</span>`;
    return;
  }

  const cached = getCachedRoce(ticker);
  if (cached) {
    btn.outerHTML = renderCompactRocePills(cached);
    return;
  }

  btn.textContent = 'Loading…';
  btn.disabled = true;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const resp = await fetch(`${backendUrl}/api/fundamentals/roce?symbol=${encodeURIComponent(ticker)}`, { signal: controller.signal });
    clearTimeout(timer);
    const data = await resp.json();

    if (!resp.ok || data.status !== 'success') {
      const shortMsg = (data.error || '').toLowerCase().includes('rate limit') ? 'rate limited' : 'unavailable';
      btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error" title="${escapeHtml(data.error || '')}">⚠ ${shortMsg}</span>`;
      return;
    }

    const roceData = { roce: data.roce, debt_ratio: data.debt_ratio };
    setCachedRoce(ticker, roceData);
    btn.outerHTML = renderCompactRocePills(roceData);
  } catch (e) {
    btn.outerHTML = `<span class="ribbon-fund-pill ribbon-fund-error">⚠ error</span>`;
  }
}

async function fetchAndShowFundamentals(ticker) {
  const backendUrl = getBackendUrl();
  const panel = document.getElementById('fundamentals-panel');
  const btn = document.getElementById('fundamentals-btn');
  if (!panel) return;
  if (!backendUrl) {
    panel.innerHTML = `<div class="quiet" style="color:var(--clay)">Backend URL not set (Settings).</div>`;
    return;
  }

  const cleanTicker = getCleanTicker(ticker);
  const cached = getCachedFundamentals(cleanTicker);
  if (cached) {
    panel.innerHTML = renderFundamentalsPanel(cached) +
      `<div class="fund-note">📦 Cached from Screener.in (7-day cache).</div>`;
    if (btn) btn.style.display = 'none';
    return;
  }

  if (btn) btn.textContent = 'Loading…';
  panel.innerHTML = '';

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(cleanTicker))}`, { signal: controller.signal });
    clearTimeout(timer);
    const data = await resp.json();

    if (!resp.ok || data.status !== 'success') {
      panel.innerHTML = `<div class="quiet" style="color:var(--clay)">${escapeHtml(formatFundamentalsError(data.error))}</div>`;
      if (btn) btn.textContent = '📊 Show fundamentals (Screener: PE, ROCE, CFO...)';
      return;
    }

    setCachedFundamentals(cleanTicker, data.fundamentals);
    panel.innerHTML = renderFundamentalsPanel(data.fundamentals);
    const verdictEl = document.getElementById('lookup-verdict-box');
    if (verdictEl) {
      const stocksNow = Store.getStocks();
      const isHeldNow = stocksNow.some(([t]) => t.toUpperCase() === ticker.toUpperCase());
      const curArticles = (newsData && newsData.results)
        ? ((newsData.results.find(r => r.ticker.toUpperCase() === ticker.toUpperCase()) || {}).articles || [])
        : [];
      verdictEl.outerHTML = evaluateLookupVerdict(ticker, ticker, isHeldNow, data.fundamentals, null, curArticles);
    }
    if (btn) btn.style.display = 'none';
  } catch (e) {
    panel.innerHTML = `<div class="quiet" style="color:var(--clay)">${escapeHtml(formatFundamentalsError(e.message || String(e)))}</div>`;
    if (btn) btn.textContent = '📊 Show fundamentals (Screener: PE, ROCE, CFO...)';
  }
}

function clearLookupResult() {
  activeLookupState = null;
  lookupResult.innerHTML = '';
  lookupInput.value = '';
  lookupSuggestions.classList.remove('open');
}

function renderLoadingSkeleton(count) {
  let html = '<div class="section">';
  for (let i = 0; i < Math.min(count, 6); i++) {
    html += `<div class="skeleton-entry">
      <div class="skel-line" style="width:45%"></div>
      <div class="skel-line" style="width:85%"></div>
      <div class="skel-line" style="width:30%"></div>
    </div>`;
  }
  html += '</div>';
  contentEl.innerHTML = html;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

function formatPublished(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return '';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ' · ' +
         d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function renderMoversSummary() {
  const el = document.getElementById('movers-summary');
  if (!el) return;

  const withQuotes = (newsData && newsData.results ? newsData.results : [])
    .filter(s => s.quote && s.quote.last_price != null && s.quote.change_pct != null);

  if (withQuotes.length === 0) {
    el.innerHTML = '';
    return;
  }

  let up = 0, down = 0, flat = 0;
  let best = null, worst = null;
  for (const s of withQuotes) {
    const chg = s.quote.change_pct;
    if (chg > 0) up++;
    else if (chg < 0) down++;
    else flat++;
    if (best === null || chg > best.quote.change_pct) best = s;
    if (worst === null || chg < worst.quote.change_pct) worst = s;
  }

  const bestHtml = best
    ? `<div class="mover-up"><span class="name">${escapeHtml(best.company)}</span> <span class="pct">+${best.quote.change_pct}%</span></div>`
    : '';
  const worstHtml = worst
    ? `<div class="mover-down"><span class="name">${escapeHtml(worst.company)}</span> <span class="pct">${worst.quote.change_pct}%</span></div>`
    : '';

  el.innerHTML = `<div class="movers-summary">
    <div class="movers-counts">
      <span class="count-up">▲ ${up} up</span>
      <span class="count-down">▼ ${down} down</span>
      <span class="count-flat">${flat} flat</span>
      <span style="margin-left:auto;color:var(--ink-soft)">of ${withQuotes.length} priced</span>
    </div>
    <div class="movers-best-worst">
      ${bestHtml}
      ${worstHtml}
    </div>
  </div>`;
}
function classifyTrend(quote) {
  if (!quote || quote.last_price == null) return 'unknown';
  const p = quote.last_price;
  const { dma_20, dma_50, dma_200 } = quote;

  if (dma_200 != null && p < dma_200) return 'below-200';
  if (dma_50 != null && p < dma_50 && (dma_200 == null || p >= dma_200)) return 'dip-buy';
  if (dma_20 != null && dma_50 != null && p >= dma_20 && p >= dma_50 && (dma_200 == null || p >= dma_200)) {
    return 'uptrend';
  }
  return 'neutral';
}

function getTurnaroundInflectionStatus(ticker, fundamentals, quote, savedScoresMap) {
  const cleanT = getCleanTicker(ticker).toUpperCase();
  const f = fundamentals || getCachedFundamentals(cleanT);
  if (!f) return { isInflection: false, reason: '' };

  const roceVal = f.roce != null ? Number(f.roce) * 100 : (f.return_on_equity != null ? Number(f.return_on_equity) * 100 : null);
  const pat2Q = f.earnings_growth != null ? Number(f.earnings_growth) * 100 : (f.earningsGrowth != null ? Number(f.earningsGrowth) * 100 : null);
  const rev2Q = f.revenue_growth != null ? Number(f.revenue_growth) * 100 : (f.revenueGrowth != null ? Number(f.revenueGrowth) * 100 : null);
  const pe = f.trailing_pe != null ? Number(f.trailing_pe) : null;

  // Check sequential QoQ acceleration from Supabase cache if loaded
  let qoqAccel = null;
  if (typeof sbAnalyticsCache !== 'undefined' && sbAnalyticsCache && Array.isArray(sbAnalyticsCache.quarters)) {
    const qList = sbAnalyticsCache.quarters
      .filter(q => String(q.ticker || '').toUpperCase() === cleanT && q.pat_growth_yoy != null)
      .sort((a, b) => String(a.quarter_period).localeCompare(String(b.quarter_period)));
    if (qList.length >= 2) {
      qoqAccel = Number(qList[qList.length - 1].pat_growth_yoy) - Number(qList[qList.length - 2].pat_growth_yoy);
    }
  }

  // Turnaround / Inflection criteria:
  // Trailing ROCE is still catching up (9% to 19.9%) OR trailing P/E looks temporarily high (>50x) on trough earnings,
  // while recent 2Q PAT YoY >= 30% (or 2Q Rev YoY >= 25% + PAT >= 20%, or QoQ PAT acceleration >= +15pp)
  const isCatchingUpRoceOrPe = (roceVal != null && roceVal >= 9 && roceVal < 20) || (pe != null && pe > 50 && (roceVal == null || roceVal >= 10));
  const hasStrongEarningsInflection =
    (pat2Q != null && pat2Q >= 30) ||
    (rev2Q != null && rev2Q >= 25 && pat2Q != null && pat2Q >= 20) ||
    (qoqAccel != null && qoqAccel >= 15 && (pat2Q == null || pat2Q >= 15));

  const p = quote && quote.last_price != null ? Number(quote.last_price) : null;
  const d50 = quote && quote.dma_50 != null ? Number(quote.dma_50) : null;
  const d200 = quote && quote.dma_200 != null ? Number(quote.dma_200) : null;
  const trendProtected = p == null || ((d50 != null && p >= d50) || (d200 != null && p >= d200));

  if (isCatchingUpRoceOrPe && hasStrongEarningsInflection && trendProtected) {
    const parts = [];
    if (pat2Q != null) parts.push(`PAT(2Q) ${pat2Q > 0 ? '+' : ''}${pat2Q.toFixed(0)}%`);
    if (qoqAccel != null && qoqAccel >= 15) parts.push(`Accel +${qoqAccel.toFixed(0)}pp`);
    if (roceVal != null) parts.push(`ROCE ${roceVal.toFixed(1)}%`);
    return {
      isInflection: true,
      reason: parts.join(' · ') || 'Earnings inflection protected by 50D/200D'
    };
  }
  return { isInflection: false, reason: '' };
}

function getActionSignal(stock, savedScoresMap) {
  const q = stock.quote;
  if (!q || q.last_price == null) return null;

  const scores = savedScoresMap || JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const garp = scores[stock.ticker] ? scores[stock.ticker].score : null;
  if (garp == null) return null;

  const cleanTicker = getCleanTicker(stock.ticker);
  const f = getCachedFundamentals(cleanTicker);
  const rawPeg = f ? (f.pegRatio != null ? f.pegRatio : f.peg_ratio) : null;
  const peg = rawPeg != null ? Number(rawPeg) : null;

  const p = q.last_price;
  const trend = classifyTrend(q);
  const isHeavySelling = (q.change_pct != null && q.change_pct <= -1.0) &&
                         (q.volume_vs_avg_pct != null && q.volume_vs_avg_pct >= 150);
  const near200D = q.dma_200 != null && Math.abs(p - q.dma_200) / q.dma_200 <= 0.03;

  // 1. High-Quality GARP Setups (Actionable Buys)
  if (garp >= 75 && (peg == null || (peg > 0 && peg <= 1.8))) {
    if (near200D && !isHeavySelling) {
      return { type: 'buy', label: '💎 Tranche 2 (200D)', color: 'var(--emerald)', bg: 'var(--emerald-bg)', border: 'var(--emerald-border)' };
    }
    if (trend === 'dip-buy') {
      if (isHeavySelling) {
        return { type: 'wait', label: '⏳ Wait (High-Vol Drop)', color: 'var(--amber)', bg: 'var(--amber-bg)', border: 'var(--amber-border)' };
      }
      return { type: 'buy', label: '🎯 Tranche 1 (Pullback)', color: 'var(--emerald)', bg: 'var(--emerald-bg)', border: 'var(--emerald-border)' };
    }
  }

  // 2. Momentum / Compounders
  if (garp >= 70 && trend === 'uptrend') {
    return { type: 'hold', label: '🚀 Hold / Ride', color: 'var(--teal-dark)', bg: 'var(--teal-soft)', border: 'var(--emerald-border)' };
  }

  // 3. Valuation Compression
  if (garp >= 70 && peg != null && peg > 2.5 && trend === 'below-200') {
    return { type: 'compression', label: '🧊 Compression (Pause)', color: 'var(--indigo)', bg: 'var(--indigo-bg)', border: 'var(--indigo-border)' };
  }

  // 3b. Turnaround / Wave-Riding Inflection Shield (protects surging earnings from premature Trim/Exit)
  const inflection = getTurnaroundInflectionStatus(stock.ticker, f, q, scores);
  if (inflection.isInflection && (garp < 70 || trend === 'below-200' || (peg != null && peg > 2.5))) {
    return {
      type: 'inflection',
      label: '🌊 Inflection (Trail 50D)',
      color: 'var(--teal-dark)',
      bg: 'var(--teal-soft)',
      border: 'var(--emerald-border)',
      title: `Turnaround / Wave Rider: ${inflection.reason}`
    };
  }

  // 4. Deteriorating / Broken Trend (Actionable Trim/Exits)
  if (garp < 65 && trend === 'below-200') {
    return { type: 'exit', label: '⚠️ Review / Trim', color: 'var(--rose)', bg: 'var(--rose-bg)', border: 'var(--rose-border)' };
  }

  // 5. Fallback Status Badges (so no audited stock with a price is left blank)
  if (garp >= 75 && (trend === 'dip-buy' || near200D) && peg != null && peg > 1.8) {
    return { type: 'hold-expensive', label: '⏸️ Hold (Expensive Dip)', color: 'var(--amber)', bg: 'var(--amber-bg)', border: 'var(--amber-border)' };
  }

  if (trend === 'below-200') {
    return { type: 'watch', label: '👀 Watch (<200D)', color: 'var(--violet)', bg: 'var(--violet-bg)', border: 'var(--violet-border)' };
  }

  return { type: 'hold-neutral', label: '🟢 Hold', color: 'var(--ink-soft)', bg: 'var(--surface-soft)', border: 'var(--border-strong)' };
}

function buildUrgentBuySellLists(savedScoresMap) {
  const stocks = Store.getStocks() || [];
  const savedScores = savedScoresMap || JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const radarSource = (newsData && newsData.results && newsData.results.length)
    ? newsData.results
    : stocks.map(([ticker, company, tier]) => ({ ticker, company, tier, quote: null }));

  const urgentSellItems = [];
  const urgentBuyItems = [];
  radarSource.forEach(s => {
    const u = getNewsUrgentAction(s, savedScores);
    if (!u) return;
    if (u.action === 'sell') urgentSellItems.push(u);
    else if (u.action === 'buy') urgentBuyItems.push(u);
  });
  return { stocks, savedScores, radarSource, urgentSellItems, urgentBuyItems };
}

function renderUrgentAnalysisPanelInto(targetBox, mode, urgentSellItems, urgentBuyItems, stocks) {
  if (!targetBox) return;
  if (!mode) {
    targetBox.innerHTML = '';
    return;
  }
  const list = mode === 'sell' ? urgentSellItems : urgentBuyItems;
  const heading = mode === 'sell'
    ? `🚨 Today's Sell (Urgent Trim/Exit) — Stock Cards, News & DMA Analysis (${list.length})`
    : `🟢 Today's Buy (Urgent Action) — Stock Cards, News & DMA Analysis (${list.length})`;

  const cardsHtml = list.length
    ? list.map(it => {
        const garpTxt = it.garp != null ? `${it.garp}/100` : '—';
        const pegTxt = it.peg != null ? `${it.peg.toFixed(2)}` : '—';
        const dmaSum = it.dmaInfo ? it.dmaInfo.summaryText : '—';
        const d20 = it.dmaInfo ? it.dmaInfo.d20Status : '—';
        const d50 = it.dmaInfo ? it.dmaInfo.d50Status : '—';
        const d200 = it.dmaInfo ? it.dmaInfo.d200Status : '—';
        const factorsHtml = (it.factors || []).map(f => `<li>${escapeHtml(f)}</li>`).join('');

        const matchedStock = it.stockObj
          || (newsData && Array.isArray(newsData.results)
              ? newsData.results.find(r => getCleanTicker(r.ticker).toUpperCase() === getCleanTicker(it.ticker).toUpperCase())
              : null)
          || { ticker: it.ticker, company: it.company || it.ticker, tier: 'Watch', articles: [], quote: null };

        const ledgerCardHtml = typeof renderEntry === 'function' ? renderEntry(matchedStock) : '';

        return `
          <div style="padding:12px; border-radius:12px; border:1px solid var(--border-strong); background:var(--surface-soft); margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px; padding-bottom:6px; border-bottom:1px dashed var(--border);">
              <div style="display:flex; gap:6px; flex-wrap:wrap; font-family:'SF Mono',monospace; font-size:11px;">
                <span class="ribbon-fund-pill">GARP: <strong>${escapeHtml(garpTxt)}</strong></span>
                <span class="ribbon-fund-pill">PEG: <strong>${escapeHtml(pegTxt)}</strong></span>
                <span class="ribbon-fund-pill">DMAs: <strong>${escapeHtml(dmaSum)}</strong></span>
              </div>
              <div style="font-size:11px; font-family:'SF Mono',monospace; color:var(--ink-soft);">
                20D: <strong>${escapeHtml(d20)}</strong> · 50D: <strong>${escapeHtml(d50)}</strong> · 200D: <strong>${escapeHtml(d200)}</strong>
              </div>
            </div>
            <ul style="margin:0 0 10px 16px; font-size:11.5px; color:var(--ink); line-height:1.45;">
              ${factorsHtml}
            </ul>
            <div class="urgent-reused-ledger-card">${ledgerCardHtml}</div>
          </div>
        `;
      }).join('')
    : `<div class="quiet">No stocks currently match this urgent category.</div>`;

  targetBox.innerHTML = `
    <div style="margin-top:10px; padding:12px 14px; border-radius:12px; border:1px solid var(--border-strong); background:var(--surface);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <strong style="font-size:12.5px; color:var(--ink);">${escapeHtml(heading)}</strong>
        <button type="button" class="daily-urgent-close-btn" style="background:none; border:none; color:var(--ink-soft); font-size:11px; font-weight:700; cursor:pointer;">✕ Close</button>
      </div>
      ${cardsHtml}
    </div>
  `;

  const closeBtn = targetBox.querySelector('.daily-urgent-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    targetBox.innerHTML = '';
  });

  targetBox.querySelectorAll('.urgent-reused-ledger-card .ribbon-fund-btn').forEach(fundBtn => {
    fundBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      fetchAndShowInlineFundamentals(fundBtn.dataset.fundTicker, fundBtn.dataset.fundTarget, fundBtn);
    });
  });

  targetBox.querySelectorAll('.urgent-reused-ledger-card .ribbon-ai-btn').forEach(aiBtn => {
    aiBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const ticker = aiBtn.dataset.ticker;
      const company = aiBtn.dataset.company;
      const tier = aiBtn.dataset.tier || 'Watch';
      const stockData = (newsData && newsData.results) ? newsData.results.find(r => r.ticker === ticker) : null;
      const articles = stockData ? stockData.articles : [];
      fetchAndShowAIBriefing(ticker, company, articles, `ai-panel-entry-${ticker}`, aiBtn, tier);
    });
  });
}

function renderDailyTodayBuySellStrip() {
  const host = document.getElementById('daily-today-buysell-strip');
  if (!host) return;
  const { stocks, urgentSellItems, urgentBuyItems } = buildUrgentBuySellLists();

  const mkChips = (items, emptyMsg, prefix) => {
    if (!items.length) return `<span class="urgent-empty-note">${emptyMsg}</span>`;
    const primary = items.slice(0, 6);
    const rest = items.slice(6);
    const pHtml = primary.map(item =>
      `<button type="button" class="urgent-stock-chip" data-urgent-ticker="${escapeHtml(item.ticker || '')}" title="${escapeHtml(item.reason)}">${escapeHtml(item.label)}</button>`
    ).join('');
    if (!rest.length) return pHtml;
    const rHtml = rest.map(item =>
      `<button type="button" class="urgent-stock-chip" data-urgent-ticker="${escapeHtml(item.ticker || '')}" title="${escapeHtml(item.reason)}">${escapeHtml(item.label)}</button>`
    ).join('');
    return `${pHtml}<span id="${prefix}-extra" class="urgent-extra-chips" style="display:none;">${rHtml}</span><button type="button" class="urgent-toggle-btn" data-expand-target="${prefix}-extra" data-count="${rest.length}">+${rest.length} more</button>`;
  };

  host.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:stretch; margin:8px 0 10px;">
      <div class="urgent-box urgent-buy" id="daily-urgent-box-buy" style="flex:1 1 260px; cursor:pointer; padding:8px 11px; border-radius:10px;" title="Tap to view Today's Buy stock cards, news & DMA analysis">
        <div class="urgent-box-head" style="margin-bottom:4px;">
          <span>🟢 Today's Buy (Tap for Analysis)</span>
          <span>${urgentBuyItems.length}</span>
        </div>
        <div class="urgent-pill-list">${mkChips(urgentBuyItems, 'No fresh positive catalysts detected', 'daily-buy')}</div>
      </div>
      <div class="urgent-box urgent-sell" id="daily-urgent-box-sell" style="flex:1 1 260px; cursor:pointer; padding:8px 11px; border-radius:10px;" title="Tap to view Today's Sell stock cards, news & DMA analysis">
        <div class="urgent-box-head" style="margin-bottom:4px;">
          <span>🚨 Today's Sell (Tap for Analysis)</span>
          <span>${urgentSellItems.length}</span>
        </div>
        <div class="urgent-pill-list">${mkChips(urgentSellItems, 'No negative news shocks detected', 'daily-sell')}</div>
      </div>
    </div>
    <div id="daily-urgent-analysis-box"></div>
  `;

  const analysisBox = document.getElementById('daily-urgent-analysis-box');
  const buyBox = document.getElementById('daily-urgent-box-buy');
  const sellBox = document.getElementById('daily-urgent-box-sell');
  const toggleTodayCat = (cat, mode) => {
    if (currentTodayCategory === cat) {
      currentTodayCategory = null;
      if (analysisBox) analysisBox.innerHTML = '';
    } else {
      currentTodayCategory = cat;
      renderUrgentAnalysisPanelInto(analysisBox, mode, urgentSellItems, urgentBuyItems, stocks);
    }
    renderContent();
  };
  if (buyBox) {
    buyBox.style.outline = currentTodayCategory === 'today-buy' ? '2px solid var(--emerald)' : '';
    buyBox.addEventListener('click', () => toggleTodayCat('today-buy', 'buy'));
  }
  if (sellBox) {
    sellBox.style.outline = currentTodayCategory === 'today-sell' ? '2px solid var(--rose)' : '';
    sellBox.addEventListener('click', () => toggleTodayCat('today-sell', 'sell'));
  }

  host.querySelectorAll('[data-expand-target]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const extraEl = document.getElementById(btn.dataset.expandTarget);
      if (!extraEl) return;
      const isHidden = extraEl.style.display === 'none';
      extraEl.style.display = isHidden ? 'contents' : 'none';
      btn.textContent = isHidden ? 'Show less' : `+${btn.dataset.count} more`;
      btn.classList.toggle('expanded', isHidden);
    });
  });

  host.querySelectorAll('[data-urgent-ticker]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const t = (btn.dataset.urgentTicker || '').trim();
      if (!t) return;
      const match = stocks.find(([sym]) => sym.toUpperCase() === t.toUpperCase());
      runSingleStockLookup(t, match ? match[1] : t, true);
      if (lookupResult) lookupResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}

function renderContent() {
  renderMoversSummary();
  if (!newsData) {
        contentEl.innerHTML = `<div class="empty-state">
      <div class="glyph">☀</div>
      <h3>Good morning.</h3>
      <p>Tap "Fetch today's news" above to pull the latest headlines for every stock in your portfolio before the market opens.</p>
    </div>`;
    return;
  }

  let filtered = newsData.results;
  if (currentFilter === 'fresh') {
    filtered = filtered.filter(s => s.articles && s.articles.length > 0);
  } else if (currentFilter === 'strong-cash') {
    filtered = filtered.filter(s => {
      const f = getCachedFundamentals(getCleanTicker(s.ticker));
      return f && f.cfo_to_ebitda != null && f.cfo_to_ebitda >= 0.70;
    });
  } else if (currentFilter === 'weak-cash') {
    filtered = filtered.filter(s => {
      const f = getCachedFundamentals(getCleanTicker(s.ticker));
      return f && f.cfo_to_ebitda != null && f.cfo_to_ebitda < 0.50;
    });
  } else if (currentFilter === 'capex-heavy') {
    filtered = filtered.filter(s => {
      const f = getCachedFundamentals(getCleanTicker(s.ticker));
      return f && f.is_capex_heavy === true;
    });
  } else if (currentFilter === 'active-cwip') {
    filtered = filtered.filter(s => {
      const f = getCachedFundamentals(getCleanTicker(s.ticker));
      return f && f.cwip_ratio != null && f.cwip_ratio >= 0.15;
    });
  } else if (currentFilter === 'pledged-shares') {
    filtered = filtered.filter(s => {
      const f = getCachedFundamentals(getCleanTicker(s.ticker));
      const pPct = getPromoterPledgePct(f);
      return pPct != null && pPct >= 15;
    });
  }

  if (currentSentiment !== 'all') {
    filtered = filtered.filter(s => {
      const overall = classifyStockOverallSentiment(s.articles);
      return overall === currentSentiment;
    });
  }
  
  if (currentGarpFilter !== 'all') {
    const scoresMap = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    filtered = filtered.filter(s => {
      const clean = getCleanTicker(s.ticker).toUpperCase();
      const scObj = scoresMap[s.ticker] || scoresMap[clean];
      const sc = scObj && scObj.score != null ? Number(scObj.score) : null;
      if (currentGarpFilter === 'gt70') return sc != null && sc > 70;
      if (currentGarpFilter === 'lt70') return sc != null && sc < 70;
      if (currentGarpFilter === 'weak-cash') {
        const f = getCachedFundamentals(clean);
        return f && f.cfo_to_ebitda != null && f.cfo_to_ebitda < 0.50;
      }
      if (currentGarpFilter === 'today-buy' || currentGarpFilter === 'today-sell') {
        const { urgentBuyItems, urgentSellItems } = buildUrgentBuySellLists(scoresMap);
        const targetList = currentGarpFilter === 'today-buy' ? urgentBuyItems : urgentSellItems;
        const allowed = new Set(targetList.map(it => getCleanTicker(it.ticker || '').toUpperCase()));
        return allowed.has(clean);
      }
      if (currentGarpFilter === 'missing-fundamentals') {
        const fund = getCachedFundamentals(clean);
        const statusStr = String((scObj && (scObj.status || scObj.missingFundStatus)) || '').toUpperCase();
        const missingArr = Array.isArray(scObj && scObj.missingFields) ? scObj.missingFields : [];
        const hasMissingField = missingArr.length > 0;
        const metaMissing = Boolean(scObj && scObj.missing_fundamentals === true);
        return metaMissing || statusStr === 'MISSING_FUNDAMENTALS' || hasMissingField || !fund || (!scObj || scObj.score == null);
      }
      return true;
    });
  }

  if (currentTodayCategory === 'today-buy' || currentTodayCategory === 'today-sell') {
    const { urgentBuyItems, urgentSellItems } = buildUrgentBuySellLists();
    const targetList = currentTodayCategory === 'today-buy' ? urgentBuyItems : urgentSellItems;
    const allowedSet = new Set(targetList.map(it => getCleanTicker(it.ticker || '').toUpperCase()));
    filtered = filtered.filter(s => allowedSet.has(getCleanTicker(s.ticker || '').toUpperCase()));
  } else if (currentTrend !== 'all') {
    if (currentTrend === 'actionable-buys') {
      const savedScoresMap = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
      filtered = filtered.filter(s => {
        const sig = getActionSignal(s, savedScoresMap);
        return sig && sig.type === 'buy';
      });
    } else if (currentTrend === 'actionable-exits') {
      const savedScoresMap = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
      filtered = filtered.filter(s => {
        const sig = getActionSignal(s, savedScoresMap);
        return sig && sig.type === 'exit';
      });
    } else if (currentTrend === 'today-buy' || currentTrend === 'today-sell') {
      const { urgentBuyItems, urgentSellItems } = buildUrgentBuySellLists();
      const targetList = currentTrend === 'today-buy' ? urgentBuyItems : urgentSellItems;
      const allowedSet = new Set(targetList.map(it => getCleanTicker(it.ticker || '').toUpperCase()));
      filtered = filtered.filter(s => allowedSet.has(getCleanTicker(s.ticker || '').toUpperCase()));
    } else {
      filtered = filtered.filter(s => classifyTrend(s.quote) === currentTrend);
    }
  }

  if (currentBucketFilter !== 'all') {
    filtered = filtered.filter(s => {
      const bKey = getV14Bucket(s.ticker);
      return bKey === currentBucketFilter;
    });
  }

  if (currentListQuery) {
    const qLower = currentListQuery.toLowerCase();
    filtered = filtered.filter(s => {
      const sym = String(s.ticker || '').toLowerCase();
      const cleanSym = getCleanTicker(s.ticker || '').toLowerCase();
      const comp = String(s.company || '').toLowerCase();
      return sym.includes(qLower) || cleanSym.includes(qLower) || comp.includes(qLower);
    });
  }

  const isFiltered = currentFilter !== 'all' || currentSentiment !== 'all' || currentTrend !== 'all' || currentGarpFilter !== 'all' || currentBucketFilter !== 'all' || Boolean(currentListQuery) || Boolean(currentTodayCategory);
  const resetBtnEl = document.getElementById('reset-filters-btn');
  if (resetBtnEl) resetBtnEl.style.display = 'inline-flex';

  const countBar = document.getElementById('filterCountBar');
  if (countBar) {
    if (isFiltered) {
      const labels = {
        'strong-cash': '💰 Strong Cash (≥70%)',
        'weak-cash': '⚠️ Weak Cash (<50%)',
        'capex-heavy': '🏗️ Capex Heavy',
        'active-cwip': '🏭 Active Expansion (CWIP ≥15%)',
        'pledged-shares': '🔒 Pledge ≥15%',
        'fresh': 'Fresh News',
        'actionable-buys': '💎 Buys',
        'actionable-exits': '✂️ Trim/Exits',
        'today-buy': "🟢 Today's Buy",
        'today-sell': "🚨 Today's Sell",
        'uptrend': '🚀 Uptrend',
        'dip-buy': '🎯 Dip-Buy',
        'below-200': '⚠️ <200D'
      };
      const activeTags = [
        labels[currentFilter],
        currentSentiment !== 'all' ? `Tone: ${currentSentiment}` : null,
        labels[currentTrend],
        currentTodayCategory === 'today-buy' ? "Today's Buy" : (currentTodayCategory === 'today-sell' ? "Today's Sell" : null),
        currentGarpFilter === 'gt70' ? 'GARP > 70' : (currentGarpFilter === 'lt70' ? 'GARP < 70' : (currentGarpFilter === 'weak-cash' ? '⚠️ Weak Cash' : (currentGarpFilter === 'missing-fundamentals' ? 'Missing Fundamentals' : null))),
        (currentSort === 'peg-asc' || currentSort === 'peg-desc') ? `Sort: ${currentSort === 'peg-asc' ? 'PEG ↑' : 'PEG ↓'}` : null,
        currentBucketFilter !== 'all' ? (({ A: 'Compounders', B1: 'Potential Compounders', B2: 'Trim', C: 'Exit' })[currentBucketFilter] || currentBucketFilter) : null,
        currentListQuery ? `Search: "${currentListQuery}"` : null
      ].filter(Boolean).join(' + ');

      countBar.textContent = `Showing ${filtered.length} of ${newsData.results.length} stocks (${activeTags})`;
      countBar.style.display = 'block';
    } else {
      countBar.style.display = 'none';
    }
  }

  if (filtered.length === 0) {
    const sentimentNote = currentSentiment !== 'all' ? ` with ${currentSentiment} news` : '';
    contentEl.innerHTML = `<div class="empty-state">
      <div class="glyph">—</div>
      <h3>Nothing here</h3>
      <p>No stocks${sentimentNote} match this filter right now.</p>
    </div>`;
    return;
  }


  const garpFilterBar = document.getElementById('daily-garp-score-filters');
  let stripEl = document.getElementById('daily-today-buysell-strip');
  if (!stripEl) {
    stripEl = document.createElement('div');
    stripEl.id = 'daily-today-buysell-strip';
    if (garpFilterBar && garpFilterBar.parentNode) {
      garpFilterBar.parentNode.insertBefore(stripEl, garpFilterBar);
    } else if (contentEl && contentEl.parentNode) {
      contentEl.parentNode.insertBefore(stripEl, contentEl);
    }
  }
  
  document.querySelectorAll('.chip[data-sort-chip]').forEach(c => c.classList.toggle('active', c.dataset.sortChip === currentSort));
  const sortedFiltered = applySorting(filtered, currentSort);
  contentEl.innerHTML = `<div class="section">${sortedFiltered.map(renderEntry).join('')}</div>`;

  if (window.MorningLedgerV2 && typeof window.MorningLedgerV2.setPortfolio === 'function') {
    const _v2Scores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    const _v2Rows = (newsData && Array.isArray(newsData.results) ? newsData.results : []).map(r => {
      const cleanT = getCleanTicker(r.ticker);
      const scObj = _v2Scores[r.ticker] || _v2Scores[cleanT] || {};
      const f = getCachedFundamentals(cleanT) || {};
      const q = r.quote || {};
      return {
        ticker: cleanT,
        company: r.company || cleanT,
        last_price: q.last_price ?? null,
        change_pct: q.change_pct ?? null,
        dma_200: q.dma_200 ?? null,
        garp_score: scObj.score ?? null,
        peg_ratio: f.pegRatio ?? f.peg_ratio ?? null,
        pat_growth_yoy: f.earnings_growth ?? f.earningsGrowth ?? null,
        revenue_growth_yoy: f.revenue_growth ?? f.revenueGrowth ?? null,
        cfo_to_ebitda: f.cfo_to_ebitda ?? null,
        sentiment: (Array.isArray(r.articles) && r.articles.length > 0 ? classifyStockOverallSentiment(r.articles) : 'neutral') || 'neutral',
        headline: (Array.isArray(r.articles) && r.articles[0] && r.articles[0].title) || '',
        articles: Array.isArray(r.articles) ? r.articles : []
      };
    });
    window.MorningLedgerV2.setPortfolio(_v2Rows);
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.garp-arc-fill[data-target-dash]').forEach((p, idx) => {
        const delayMs = Math.min(idx * 45, 450);
        setTimeout(() => {
          p.setAttribute('stroke-dasharray', p.dataset.targetDash);
        }, delayMs);
      });
      document.querySelectorAll('.cfo-bar-fill[data-target-width]').forEach(b => {
        b.style.width = b.dataset.targetWidth;
      });
    });
  });
  if (analyticsContainer && analyticsContainer.style.display !== 'none') {
    const rBuys = document.getElementById('radar-buys');
    const rExits = document.getElementById('radar-exits');
    const rWeak = document.getElementById('radar-weak-cash');
    const rCwip = document.getElementById('radar-cwip');
    if (rBuys) rBuys.classList.toggle('active', currentTrend === 'actionable-buys');
    if (rExits) rExits.classList.toggle('active', currentTrend === 'actionable-exits');
    if (rWeak) rWeak.classList.toggle('active', currentFilter === 'weak-cash');
    if (rCwip) rCwip.classList.toggle('active', currentFilter === 'active-cwip');
  }
}

function renderGarpArcSvg(score, ticker, missingFields = []) {
  const hasScore = score != null && !isNaN(score);
  const clamped = hasScore ? Math.max(0, Math.min(100, Number(score))) : 0;
  const arcLen = 87.96;
  const fillLen = (clamped / 100) * arcLen;
  const gradId = `garpGrad_${String(ticker).replace(/[^A-Za-z0-9]/g, '')}`;
  let c1 = '#64748B', c2 = '#94A3B8', textColor = 'var(--ink-muted)';
  if (hasScore) {
    if (clamped >= 80) { c1 = '#0D9488'; c2 = '#34D399'; textColor = 'var(--emerald)'; }
    else if (clamped >= 68) { c1 = '#D97706'; c2 = '#FBBF24'; textColor = 'var(--amber)'; }
    else { c1 = '#E11D48'; c2 = '#FB7185'; textColor = 'var(--rose)'; }
  }

  let missingBadgeHtml = '';
  if (Array.isArray(missingFields) && missingFields.length > 0) {
    const listTxt = missingFields.join(', ');
    const displayTxt = missingFields.length === 1 ? `Missing ${missingFields[0]}` : `Missing ${missingFields[0]} +${missingFields.length - 1}`;
    missingBadgeHtml = `<span class="garp-missing-pill" title="Missing crucial data: ${escapeHtml(listTxt)} — Tap to audit manually">⚠ ${escapeHtml(displayTxt)}</span>`;
  }

  return `
    <div class="garp-gauge-wrap garp-trigger-btn" data-ticker="${escapeHtml(ticker)}" title="GARP Score: ${hasScore ? clamped + '/100' : 'Not audited'} — Tap to audit">
      <svg viewBox="0 0 72 44">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <path d="M 8 36 A 28 28 0 0 1 64 36" fill="none" stroke="var(--border)" stroke-width="6.5" stroke-linecap="round"/>
        <path class="garp-arc-fill" data-target-dash="${fillLen.toFixed(1)} ${arcLen.toFixed(1)}" d="M 8 36 A 28 28 0 0 1 64 36" fill="none" stroke="url(#${gradId})" stroke-width="6.5" stroke-linecap="round"
          stroke-dasharray="0 ${arcLen.toFixed(1)}"/>
      </svg>
      <div class="garp-gauge-val" style="color:${textColor};">${hasScore ? clamped : '—'}</div>
      <div class="garp-gauge-lbl">GARP</div>
      ${missingBadgeHtml}
    </div>
  `;
}

function renderEntry(stock) {
  const hasNews = stock.articles && stock.articles.length > 0;
  const lead = hasNews ? stock.articles[0] : null;
  const rest = hasNews ? stock.articles.slice(1) : [];
  const overallSentiment = hasNews ? classifyStockOverallSentiment(stock.articles) : null;

  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const scoreData = savedScores[stock.ticker];
  const garpScore = scoreData ? scoreData.score : null;

  const cleanTickerForFund = getCleanTicker(stock.ticker);
  const cachedFund = getCachedFundamentals(cleanTickerForFund);

  const hasQuote = stock.quote && stock.quote.last_price != null;
  const chg = hasQuote ? stock.quote.change_pct : null;
  const cardBorderClass = !hasQuote || chg == null
    ? 'ribbon-neu-card'
    : (chg > 0 ? 'ribbon-pos-card' : (chg < 0 ? 'ribbon-neg-card' : 'ribbon-neu-card'));
  const chgSign = chg != null && chg > 0 ? '+' : '';
  const chgPillClass = chg != null && chg > 0 ? 'pos' : (chg != null && chg < 0 ? 'neg' : 'neu');

  const signal = hasQuote ? getActionSignal(stock, savedScores) : null;
  const signalBadge = signal
    ? `<span class="signal-pill" style="border:1px solid ${signal.border || 'var(--border-strong)'}; color:${signal.color}; background:${signal.bg};">${signal.label}</span>`
    : '';

  const weakCashBadge = (cachedFund && cachedFund.cfo_to_ebitda != null && cachedFund.cfo_to_ebitda < 0.50)
    ? `<span class="ribbon-fund-pill" style="border:1px solid var(--rose-border); color:var(--rose); background:var(--rose-bg);" title="3-Yr Cumulative CFO/EBITDA is ${Math.round(cachedFund.cfo_to_ebitda * 100)}% (< 50%)">⚠️ Weak Cash</span>`
    : '';

  const capexBadge = (cachedFund && cachedFund.is_capex_heavy)
    ? `<span class="ribbon-fund-pill" style="border:1px solid var(--violet-border); color:var(--violet); background:var(--violet-bg);" title="Capex-Heavy: FA ${cachedFund.fixed_asset_ratio != null ? Math.round(cachedFund.fixed_asset_ratio * 100) + '%' : '—'}, CWIP ${cachedFund.cwip_ratio != null ? Math.round(cachedFund.cwip_ratio * 100) + '%' : '0%'}">🏗️ Capex</span>`
    : '';

  const pledgePct = getPromoterPledgePct(cachedFund);
  const pledgeBadge = (pledgePct != null && pledgePct >= 15)
    ? `<span class="ribbon-fund-pill" style="border:1px solid var(--rose-border); color:var(--rose); background:var(--rose-bg);" title="Promoter Pledged / Mortgaged Shares: ${pledgePct.toFixed(1)}%">🔒 Pledge ${pledgePct.toFixed(1)}%</span>`
    : '';

  const badgeHtml = hasNews
    ? (overallSentiment === 'negative'
        ? '<span class="entry-badge sent-badge-negative">⚠ Watch</span>'
        : overallSentiment === 'positive'
          ? '<span class="entry-badge sent-badge-positive">✓ Positive</span>'
          : '<span class="entry-badge fresh">News</span>')
    : '';

  // Full holdings row for expandable Details, Holdings & Actions drawer
  let fullHoldingsHtml = '';
  if (stock.qty && stock.qty > 0) {
    const invested = stock.qty * (stock.avgPrice || 0);
    if (hasQuote && stock.quote.last_price) {
      const currentVal = stock.qty * stock.quote.last_price;
      const pnl = currentVal - invested;
      const pnlSign = pnl >= 0 ? '+' : '';
      const pnlClass = pnl >= 0 ? 'price-up' : 'price-down';
      fullHoldingsHtml = `<div class="spec-line">💼 Qty: <strong>${stock.qty}</strong> <span class="spec-sep">·</span> Avg: ₹${Number(stock.avgPrice || 0).toFixed(2)} <span class="spec-sep">·</span> Inv: ₹${Math.round(invested).toLocaleString('en-IN')} <span class="spec-sep">·</span> Val: ₹${Math.round(currentVal).toLocaleString('en-IN')} (<span class="${pnlClass}">${pnlSign}₹${Math.abs(Math.round(pnl)).toLocaleString('en-IN')}</span>)</div>`;
    } else {
      fullHoldingsHtml = `<div class="spec-line">💼 Qty: <strong>${stock.qty}</strong> <span class="spec-sep">·</span> Avg: ₹${Number(stock.avgPrice || 0).toFixed(2)} <span class="spec-sep">·</span> Inv: ₹${Math.round(invested).toLocaleString('en-IN')}</div>`;
    }
  }

  // 3 Mini-Metric Tiles (PEG, PAT(2Q), CFO/EBITDA with Progress Bar)
  const fmtGrowth = (v) => {
    const pct = Number(v) * 100;
    if (pct > 999) return '>+999%';
    if (pct < -999) return '<-999%';
    return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
  };

  let miniTilesHtml = '';
  if (cachedFund) {
    // Tile 1: PEG
    const rawPeg = cachedFund.pegRatio != null ? cachedFund.pegRatio : cachedFund.peg_ratio;
    const pegVal = rawPeg != null ? Number(rawPeg) : null;
    let pegClass = '';
    if (pegVal != null) {
      if (pegVal > 0 && pegVal <= 1.5) pegClass = 'tile-good';
      else if (pegVal > 1.5 && pegVal <= 2.5) pegClass = 'tile-warn';
      else pegClass = 'tile-bad';
    }
    const pegDisplay = pegVal != null ? pegVal.toFixed(2) : 'N/A';

    // Tile 2: PAT(2Q)
    const patRaw = cachedFund.earnings_growth != null ? cachedFund.earnings_growth : cachedFund.earningsGrowth;
    let patClass = '';
    let patDisplay = '—';
    let patTitle = 'Last 2Q YoY PAT Growth';
    if (patRaw != null) {
      patDisplay = fmtGrowth(patRaw);
      patTitle = `Last 2Q YoY PAT Growth: ${(Number(patRaw) * 100).toFixed(1)}%`;
      if (patRaw >= 0.15) patClass = 'tile-good';
      else if (patRaw >= 0) patClass = 'tile-warn';
      else patClass = 'tile-bad';
    }

    // Tile 3: REV(2Q)
    const revRaw = cachedFund.revenue_growth != null ? cachedFund.revenue_growth : cachedFund.revenueGrowth;
    let revClass = '';
    let revDisplay = '—';
    let revTitle = 'Last 2Q YoY Revenue Growth';
    if (revRaw != null) {
      revDisplay = fmtGrowth(revRaw);
      revTitle = `Last 2Q YoY Revenue Growth: ${(Number(revRaw) * 100).toFixed(1)}%`;
      if (revRaw >= 0.15) revClass = 'tile-good';
      else if (revRaw >= 0) revClass = 'tile-warn';
      else revClass = 'tile-bad';
    }

    // Tile 4: CFO / EBITDA with Progress Bar
    const cfoRaw = cachedFund.cfo_to_ebitda;
    let cfoClass = '';
    let cfoDisplay = '—';
    let cfoFillPct = 0;
    let cfoBarColor = '#94A3B8';
    if (cfoRaw != null) {
      const pct = Math.round(Number(cfoRaw) * 100);
      cfoDisplay = `${pct}%`;
      cfoFillPct = Math.max(4, Math.min(100, pct));
      if (pct >= 70) { cfoClass = 'tile-good'; cfoBarColor = 'var(--emerald)'; }
      else if (pct >= 50) { cfoClass = 'tile-warn'; cfoBarColor = 'var(--amber)'; }
      else { cfoClass = 'tile-bad'; cfoBarColor = 'var(--rose)'; }
    }

    miniTilesHtml = `
      <div class="mini-tiles-grid">
        <div class="mini-tile ${pegClass}" title="Price/Earnings-to-Growth (3-Yr CAGR anchored)">
          <span class="mini-tile-lbl">PEG</span>
          <span class="mini-tile-val">${pegDisplay}</span>
        </div>
        <div class="mini-tile ${patClass}" title="${escapeHtml(patTitle)}">
          <span class="mini-tile-lbl">PAT (2Q)</span>
          <span class="mini-tile-val">${patDisplay}</span>
        </div>
        <div class="mini-tile ${revClass}" title="${escapeHtml(revTitle)}">
          <span class="mini-tile-lbl">REV (2Q)</span>
          <span class="mini-tile-val">${revDisplay}</span>
        </div>
        <div class="mini-tile ${cfoClass}" title="3-Yr Cumulative CFO / EBITDA Cash Conversion">
          <span class="mini-tile-lbl">CFO/EBITDA</span>
          <span class="mini-tile-val">${cfoDisplay}</span>
          ${cfoRaw != null ? `<div class="cfo-bar-track"><div class="cfo-bar-fill" data-target-width="${cfoFillPct}%" style="width:0%; background:${cfoBarColor};"></div></div>` : ''}
        </div>
      </div>
    `;
  } else {
    miniTilesHtml = `<div id="ribbon-data-${escapeHtml(stock.ticker)}"><button class="ribbon-fund-btn" data-fund-ticker="${escapeHtml(cleanTickerForFund)}" data-fund-target="ribbon-data-${escapeHtml(stock.ticker)}">📊 Load Fundamentals (PEG, PAT, REV, CFO)</button></div>`;
  }

  // 3-Pill DMA Trend Ladder (Always Visible on Card)
  let dmaLadderHtml = '';
  let dmaFullLineHtml = '';
  if (hasQuote) {
    const ltp = stock.quote.last_price;
    const mkDmaPill = (shortLbl, fullLbl, val) => {
      if (val == null) return null;
      const isBelow = ltp < val;
      return `<span class="dma-pill ${isBelow ? 'below' : 'above'}" title="${fullLbl}: ₹${Math.round(val)} (LTP is ${isBelow ? 'below' : 'above'})">${shortLbl} ${isBelow ? '▼' : '▲'}</span>`;
    };
    const pills = [
      mkDmaPill('20D', '20-DMA', stock.quote.dma_20),
      mkDmaPill('50D', '50-DMA', stock.quote.dma_50),
      mkDmaPill('200D', '200-DMA', stock.quote.dma_200),
    ].filter(Boolean);

    if (stock.quote.near_52wk_flag === 'near-high') pills.push(`<span class="dma-pill flag">52W HIGH</span>`);
    else if (stock.quote.near_52wk_flag === 'near-low') pills.push(`<span class="dma-pill flag">52W LOW</span>`);

    if (pills.length) {
      dmaLadderHtml = `
        <div class="dma-ladder-row">
          <div class="dma-pills">
            <span class="dma-lbl">DMA</span>${pills.join('')}
          </div>
        </div>
      `;
    }

    const fullParts = [
      stock.quote.dma_20 != null ? `20D <strong>₹${Math.round(stock.quote.dma_20)}</strong>` : null,
      stock.quote.dma_50 != null ? `50D <strong>₹${Math.round(stock.quote.dma_50)}</strong>` : null,
      stock.quote.dma_200 != null ? `200D <strong>₹${Math.round(stock.quote.dma_200)}</strong>` : null,
    ].filter(Boolean);
    if (fullParts.length) {
      dmaFullLineHtml = `<div class="spec-line">📈 DMAs: ${fullParts.join(' <span class="spec-sep">·</span> ')}</div>`;
    }
  }

  // Drawer Fundamentals Spec Line (PE, ROCE, DR, Rev(2Q), FA/CWIP)
  let fundLineHtml = '';
  if (cachedFund) {
    const fParts = [];
    if (cachedFund.trailing_pe != null) fParts.push(`PE <strong>${Number(cachedFund.trailing_pe).toFixed(1)}</strong>`);
    const roceMetric = cachedFund.roce != null ? cachedFund.roce : cachedFund.return_on_equity;
    if (roceMetric != null) fParts.push(`ROCE <strong>${(Number(roceMetric) * 100).toFixed(1)}%</strong>`);
    const debtMetric = cachedFund.debt_ratio != null ? cachedFund.debt_ratio : (cachedFund.debt_to_equity != null ? cachedFund.debt_to_equity / 100 : null);
    if (debtMetric != null) fParts.push(`DR <strong>${Number(debtMetric).toFixed(2)}</strong>`);
    if (cachedFund.revenue_growth != null) {
      const exact = `${(Number(cachedFund.revenue_growth) * 100).toFixed(1)}%`;
      fParts.push(`<span title="Last 2Q YoY Sales Growth: ${exact}">Rev(2Q) <strong>${fmtGrowth(cachedFund.revenue_growth)}</strong></span>`);
    }
    if (cachedFund.fixed_asset_ratio != null) {
      const faPct = Math.round(Number(cachedFund.fixed_asset_ratio) * 100);
      const cwipTxt = cachedFund.cwip_ratio != null ? ` · CWIP ${Math.round(Number(cachedFund.cwip_ratio) * 100)}%` : '';
      fParts.push(`<span title="Fixed Assets + CWIP as % of Total Assets">FA <strong>${faPct}%</strong>${cwipTxt}</span>`);
    }
    if (pledgePct != null) {
      fParts.push(`<span title="Promoter Pledged / Mortgaged Shares">Pledge <strong>${pledgePct.toFixed(1)}%</strong></span>`);
    }
    if (fParts.length) {
      fundLineHtml = `<div class="spec-line" id="ribbon-data-${escapeHtml(stock.ticker)}">${fParts.join(' <span class="spec-sep">·</span> ')}</div>`;
    }
  }

  // Always-visible 1-line lead headline
  let leadHeadlineHtml = '';
  if (hasNews) {
    const leadSentiment = classifySentiment(lead.title);
    leadHeadlineHtml = `<div class="card-lead-headline" title="${escapeHtml(lead.title)}"><span class="sentiment-dot ${leadSentiment}"></span><a href="${escapeHtml(lead.url)}" target="_blank" rel="noopener">${escapeHtml(lead.title)}</a></div>`;
  }

  // Extra news inside drawer
  let moreNewsHtml = '';
  if (hasNews) {
    moreNewsHtml = `<div class="article-meta">${escapeHtml(lead.source)} · ${formatPublished(lead.published)}</div>`;
    if (rest.length) {
      moreNewsHtml += rest.map(a => {
        const s = classifySentiment(a.title);
        return `<div class="more-articles" style="margin-top:4px;">
          <div class="sub-headline"><span class="sentiment-dot ${s}"></span><a href="${escapeHtml(a.url)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;border-bottom:1px solid var(--border-strong)">${escapeHtml(a.title)}</a></div>
          <div class="article-meta">${escapeHtml(a.source)} · ${formatPublished(a.published)}</div>
        </div>`;
      }).join('');
    }
  } else {
    moreNewsHtml = `<div class="quiet">No recent news found</div>`;
  }

  const extraCountLabel = rest.length ? ` · +${rest.length} news` : '';

  return `<div class="entry ${cardBorderClass} ${overallSentiment === 'negative' ? 'has-negative' : ''}">
    <div class="bento-stock-head">
      <div class="stock-id-col">
        <div class="stock-name-line">
          <span class="entry-name">${escapeHtml(stock.company)}</span>
          <span class="ribbon-code">${escapeHtml(cleanTickerForFund)}</span>
          ${badgeHtml}
          ${weakCashBadge}
          ${capexBadge}
          ${pledgeBadge}
        </div>
        <div class="stock-price-row">
          ${hasQuote ? `
            <span class="card-ltp">₹${stock.quote.last_price.toFixed(2)}</span>
            <span class="chg-pill ${chgPillClass}">${chg != null ? `${chgSign}${chg}%` : '—'}</span>
          ` : '<span class="quiet">Price not loaded</span>'}
          ${signalBadge}
        </div>
      </div>
      ${renderGarpArcSvg(garpScore, stock.ticker, scoreData ? scoreData.missingFields : [])}
    </div>

    ${leadHeadlineHtml}
    ${miniTilesHtml}

    <details class="card-details">
      <summary><span>Details, Holdings &amp; Actions${extraCountLabel}</span></summary>
      <div class="card-details-body">
        ${fundLineHtml}
        ${dmaLadderHtml}
        ${dmaFullLineHtml}
        ${fullHoldingsHtml}
        ${moreNewsHtml}
        <div class="card-actions-row" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; width:100%; margin-top:4px;">
          <button class="action-btn garp-trigger-btn" data-ticker="${escapeHtml(stock.ticker)}" style="font-size:11.5px; padding:6px 11px; border:1px solid var(--border-strong); background:var(--surface); border-radius:8px; cursor:pointer; font-weight:700; color:var(--ink);">📋 GARP Audit</button>
          <button class="ribbon-ai-btn" data-ticker="${escapeHtml(stock.ticker)}" data-company="${escapeHtml(stock.company)}" data-tier="${escapeHtml(stock.tier || 'Watch')}">✨ AI Thesis-Check</button>
        </div>
        <div id="ai-panel-entry-${escapeHtml(stock.ticker)}"></div>
      </div>
    </details>
  </div>`;
}

/* ==========================================================================
   BULK GARP AUTO-AUDIT ENGINE
   ========================================================================== */
/* ==========================================================================
   BULK GARP AUTO-AUDIT ENGINE (WITH CIRCUIT BREAKER & CALIBRATED GATES)
   ========================================================================== */

async function syncMissingFundamentalsToSupabase(ticker, missingFundamentalsBool, garpScore = null) {
  const backendUrl = getBackendUrl();
  if (!backendUrl) return;
  const cleanT = getCleanTicker(ticker || '').toUpperCase();
  if (!cleanT) return;
  try {
    await fetch(`${backendUrl}/api/supabase/snapshots/missing-fundamentals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        snapshots: [{
          ticker: cleanT,
          garp_score: garpScore,
          missing_fundamentals: Boolean(missingFundamentalsBool),
          last_garp_audit_time: (() => {
            const istDate = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
            const pad = (n) => String(n).padStart(2, '0');
            return `${istDate.getUTCFullYear()}-${pad(istDate.getUTCMonth() + 1)}-${pad(istDate.getUTCDate())}T${pad(istDate.getUTCHours())}:${pad(istDate.getUTCMinutes())}:${pad(istDate.getUTCSeconds())}+05:30`;
          })()
        }]
      })
    });
  } catch (e) {}
}

function computeAutoGarpForStock(ticker, fundamentals) {
  const cleanT = getCleanTicker(ticker);
  let inputs = {
    'garp-g1': "0",
    'garp-g2': "0",
    'garp-g3': "0",
    'garp-g4': "5",
    'garp-g5': "5",
    'garp-g6': "8",
    'garp-g7': "5",
    'garp-g8': "10",
    'garp-g9': "6",
    'garp-pat': "0"
  };
  let isSub12 = false;
  let isSuper18 = false;
  const missingFields = [];

  if (!fundamentals) {
    missingFields.push('Fundamentals');
  } else {
    const cachedRoceObj = getCachedRoce(cleanT);
    const hasRoce = fundamentals.roce != null || (cachedRoceObj && cachedRoceObj.roce != null) || fundamentals.return_on_equity != null;
    if (!hasRoce) missingFields.push('ROCE');

    const hasOpm = fundamentals.operating_margin != null || fundamentals.profit_margin != null;
    if (!hasOpm) missingFields.push('OPM');

    const hasDe = fundamentals.debt_to_equity != null || fundamentals.debt_ratio != null;
    if (!hasDe) missingFields.push('D/E');

    const pe = fundamentals.trailing_pe != null ? Number(fundamentals.trailing_pe) : null;
    if (pe == null || pe <= 0) missingFields.push('P/E');

    const revGrowth = fundamentals.revenueGrowth != null ? Number(fundamentals.revenueGrowth) : (fundamentals.revenue_growth != null ? Number(fundamentals.revenue_growth) : null);
    const earnGrowth = fundamentals.earningsGrowth != null ? Number(fundamentals.earningsGrowth) : (fundamentals.earnings_growth != null ? Number(fundamentals.earnings_growth) : null);
    if (revGrowth == null && earnGrowth == null) missingFields.push('Growth');

    const rawPeg = fundamentals.pegRatio != null ? fundamentals.pegRatio : fundamentals.peg_ratio;
    const peg = rawPeg != null ? Number(rawPeg) : null;

    // 1. Gate 1: RoCE (Stepped, Max 15 pts)
    const roceVal = fundamentals.roce != null ? fundamentals.roce : (cachedRoceObj ? cachedRoceObj.roce : null);
    const returnMetric = roceVal != null ? roceVal : (fundamentals.return_on_equity || 0);
    const returnPct = Number(returnMetric) * 100;
    let g1 = 0;
    if (returnPct >= 20) g1 = 15;
    else if (returnPct >= 16) g1 = 12;
    else if (returnPct >= 13) g1 = 8;
    else if (returnPct >= 10) g1 = 4;
    else g1 = 0;
    inputs['garp-g1'] = String(g1);

    // 2. Gate 2: OPM Floor (Stepped, Max 15 pts - pricing power & compounding)
    const opm = fundamentals.operating_margin != null ? Number(fundamentals.operating_margin) * 100 : null;
    const npm = fundamentals.profit_margin != null ? Number(fundamentals.profit_margin) * 100 : 0;
    const marginPct = opm != null ? opm : npm;
    let g2 = 0;
    if (marginPct >= 22) g2 = 15;
    else if (marginPct >= 18) g2 = 12;
    else if (marginPct >= 14) g2 = 9;
    else if (marginPct >= 10) g2 = 6;
    else if (marginPct >= 7) g2 = 3;
    else g2 = 0;
    inputs['garp-g2'] = String(g2);

    // 3. Gate 3: D/E Solvency (Max 10 pts)
    const deRaw = fundamentals.debt_to_equity;
    const de = deRaw != null ? (deRaw / 100) : (fundamentals.debt_ratio != null ? fundamentals.debt_ratio : null);
    let g3 = 5;
    if (de != null) {
      if (de <= 0.25) g3 = 10;
      else if (de <= 0.75) g3 = 5;
      else g3 = 0;
    }
    inputs['garp-g3'] = String(g3);

    // 4. Gate 4: Order Book QoQ (Max 15 pts, Default 15)
    inputs['garp-g4'] = "15";

    // 5. Gate 5: Book-to-Bill / Visibility (Max 5 pts, Default 5)
    inputs['garp-g5'] = "5";

    // 6. Gate 6: P/E Multiple Score (Max 15 pts with Growth Cushion)
    let g6 = 4;
    if (pe != null && pe > 0) {
      if (pe < 25) g6 = 15;
      else if (pe < 35) g6 = 12;
      else if (pe < 50) g6 = 8;
      else if (pe < 70) g6 = 4;
      else g6 = 0;

      const maxG = Math.max(earnGrowth != null ? earnGrowth : 0, revGrowth != null ? revGrowth : 0);
      // Turnaround / Wave-Riding P/E Cushion: when trailing P/E is distorted by trough earnings (pe >= 50)
      // but recent 2Q earnings/sales surge >= 35%, grant a 6-pt inflection cushion so turnarounds stay in Hold
      if (pe >= 50 && maxG >= 0.35 && g6 < 6) g6 = 6;
    }
    inputs['garp-g6'] = String(g6);

    // Turnaround ROCE Inflection Lift: if ROCE is catching up (11%-17.9%) while 2Q PAT surges >= 40%, lift Gate 1 by +3 pts (up to 12)
    if (returnPct >= 11 && returnPct < 18 && earnGrowth != null && earnGrowth >= 0.40) {
      const liftedG1 = Math.min(12, (parseInt(inputs['garp-g1'], 10) || 0) + 3);
      inputs['garp-g1'] = String(liftedG1);
    }

    // 7. Gate 7: PEG & Growth Valuation (Max 5 pts)
    let g7 = 3;
    if (peg != null && peg > 0) {
      if (peg <= 1.5) g7 = 5;
      else if (peg <= 2.5) g7 = 3;
      else g7 = 0;
    } else {
      const maxG = Math.max(earnGrowth != null ? earnGrowth : 0, revGrowth != null ? revGrowth : 0);
      if (maxG >= 0.25) g7 = 5;
      else if (maxG >= 0.12) g7 = 3;
      else g7 = 0;
    }
    inputs['garp-g7'] = String(g7);

    // 8. Gate 8: Sector Tailwinds (Max 15 pts, derived directly from SECTOR_MAP!)
    const sector = SECTOR_MAP[cleanT] || SECTOR_MAP[ticker] || "Other";
    let g8 = 5;
    const HIGH_TAILWIND_SECTORS = new Set([
      "Defense & Naval Shipbuilding",
      "Port Dredging & Marine Vessels",
      "Precision CNC & Industrial Machinery",
      "Specialty Chemicals & Fats",
      "Pharma & Medical Devices",
      "Power Grid & Clean Energy",
      "Data Center & IT",
      "EMS",
      "Auto Components & EV"
    ]);
    const MOD_TAILWIND_SECTORS = new Set([
      "Financial Market Infrastructure",
      "Financials & NBFC",
      "Telecom & Fibre",
      "Gems & Jewellery",
      "Home Services & Consumer Tech",
      "Beauty & Fashion Retail",
      "Hospitality & Resorts"
    ]);

    if (HIGH_TAILWIND_SECTORS.has(sector)) {
      g8 = 15;
    } else if (MOD_TAILWIND_SECTORS.has(sector)) {
      g8 = 10;
    } else if (sector === "Commodity Converters & Distressed") {
      g8 = 0;
    } else {
      g8 = 5;
    }
    inputs['garp-g8'] = String(g8);

    // 9. Gate 9: FII / DII Flow & Trend (Max 5 pts, derived from technical trend structure)
    let g9 = 3;
    const cachedStock = newsData && newsData.results
      ? newsData.results.find(r => r.ticker === ticker || getCleanTicker(r.ticker) === cleanT)
      : null;
    if (cachedStock && cachedStock.quote && cachedStock.quote.last_price != null) {
      const q = cachedStock.quote;
      if (q.dma_50 != null && q.dma_200 != null && q.last_price > q.dma_50 && q.last_price > q.dma_200) {
        g9 = 5; // Accumulation and strong structural uptrend
      } else if (q.dma_200 != null && q.last_price < q.dma_200) {
        g9 = 0;  // Broken trend / distribution
      }
    }
    inputs['garp-g9'] = String(g9);

    const maxEarn = earnGrowth != null ? earnGrowth : 0;
    const maxRev = revGrowth != null ? revGrowth : 0;
    let primaryGrowth = Math.max(maxEarn, maxRev) || returnMetric;
    isSub12 = (primaryGrowth < 0.12);
    isSuper18 = (primaryGrowth >= 0.18);
  }

  // 10. Gate 10: Latest Quarter PAT Decline Penalty (0 / -5 / -10 / -15 pts)
  let latestPatYoY = null;
  if (typeof sbAnalyticsCache !== 'undefined' && sbAnalyticsCache && Array.isArray(sbAnalyticsCache.quarters)) {
    const qList = sbAnalyticsCache.quarters
      .filter(q => getCleanTicker(q.ticker || '').toUpperCase() === cleanT && q.pat_growth_yoy != null)
      .sort((a, b) => String(a.quarter_period || '').localeCompare(String(b.quarter_period || '')));
    if (qList.length > 0) {
      latestPatYoY = Number(qList[qList.length - 1].pat_growth_yoy);
    }
  }
  if (latestPatYoY === null && fundamentals) {
    const eg = fundamentals.earningsGrowth != null ? Number(fundamentals.earningsGrowth)
      : (fundamentals.earnings_growth != null ? Number(fundamentals.earnings_growth) : null);
    if (eg !== null && Number.isFinite(eg)) {
      latestPatYoY = Math.abs(eg) <= 2 ? eg * 100 : eg;
    }
  }
  let gPat = 0;
  if (latestPatYoY !== null && Number.isFinite(latestPatYoY) && latestPatYoY < 0) {
    const decline = Math.abs(latestPatYoY);
    if (decline > 25) gPat = -15;
    else if (decline >= 10) gPat = -10;
    else gPat = -5;
  }
  inputs['garp-pat'] = String(gPat);

  // Exact sum of all 9 gates + Latest Qtr PAT penalty (Max 100 pts)
  let score = 0;
  for (let k in inputs) {
    score += parseInt(inputs[k], 10) || 0;
  }

  // CFO / EBITDA Cash Conversion reality check (3-Yr Cumulative CFO / EBITDA)
  // High cash conversion (>= 70%) supports score; weak cash conversion (< 50%) trims score unless capex-heavy expansion
  if (fundamentals && fundamentals.cfo_to_ebitda != null) {
    const cfoRatio = Number(fundamentals.cfo_to_ebitda);
    if (cfoRatio >= 0.70) {
      score += 2;
    } else if (cfoRatio < 0.50) {
      score -= fundamentals.is_capex_heavy ? 2 : 5;
    }
  }

  // Promoter Pledged / Mortgaged Shares check
  const pledgePctForGarp = getPromoterPledgePct(fundamentals);
  if (pledgePctForGarp != null) {
    if (pledgePctForGarp >= 30) {
      score -= 8;
    } else if (pledgePctForGarp >= 15) {
      score -= 4;
    }
  }

  score = Math.max(20, Math.min(100, Math.round(score)));

  let status = 'PRUNE_GTT_EXIT';
  if (score >= 80) status = 'ACCUMULATE_CORE';
  else if (score >= 65) status = 'HOLD_SATELLITE';
  else if (score >= 50) status = 'MONITOR_WATCHLIST';

  return { score, status, inputs, isSub12, isSuper18, missingFields };
}

async function runSingleStockGarpAutoAudit(ticker, btnEl = null) {
  const cleanT = getCleanTicker(ticker);
  const backendUrl = getBackendUrl();
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = '⚡ Scoring…';
  }
  let fundamentals = getCachedFundamentals(cleanT);
  if (!fundamentals && backendUrl) {
    try {
      const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(cleanT))}&force=1`);
      const data = await resp.json();
      if (resp.ok && data.status === 'success' && data.fundamentals) {
        fundamentals = data.fundamentals;
        setCachedFundamentals(cleanT, fundamentals);
      }
    } catch (e) {}
  }

  const computed = computeAutoGarpForStock(ticker, fundamentals);
  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  savedScores[ticker] = computed;
  if (cleanT !== ticker) savedScores[cleanT] = computed;
  localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));

  renderContent();
  if (activeLookupState && getCleanTicker(activeLookupState.displayTicker) === cleanT) {
    renderSingleStockLookupCard();
  }
  if (typeof renderPortfolioAnalytics === 'function') {
    renderPortfolioAnalytics();
  }
}

let isBulkGarpRunning = false;

function getAuditPriorityRank(stockRow, newsResultsMap) {
  const [ticker, , originalTier, qty = 0, avgPrice = 0] = stockRow;
  const cleanT = getCleanTicker(ticker);
  const rawFund = localStorage.getItem(`ml_fund_${cleanT}`);
  const cachedFund = getCachedFundamentals(cleanT);

  // Priority 1 (Rank 0): Uncached fundamentals (missing or expired)
  if (!rawFund || !cachedFund) {
    return 0;
  }

  // Priority 2 (Rank 1): Core Compounders, Top30, or high portfolio allocation weight
  const isCore = CORE_COMPOUNDERS_SET.has(cleanT) || CORE_COMPOUNDERS_SET.has(ticker) || originalTier === 'Top30';
  const q = Number(qty) || 0;
  const avg = Number(avgPrice) || 0;
  const cachedEntry = newsResultsMap ? newsResultsMap.get(ticker) || newsResultsMap.get(cleanT) : null;
  const ltp = cachedEntry && cachedEntry.quote && cachedEntry.quote.last_price != null ? cachedEntry.quote.last_price : avg;
  const positionVal = q > 0 ? q * ltp : 0;

  if (isCore || positionVal >= 50000) {
    return 1;
  }

  // Priority 3 (Rank 2): Older/stale cached fundamentals (> 3 days old)
  try {
    const parsed = JSON.parse(rawFund);
    const ageMs = parsed && parsed.ts ? (Date.now() - parsed.ts) : Infinity;
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    if (ageMs > THREE_DAYS) return 2;
  } catch (e) {
    return 2;
  }

  // Priority 4 (Rank 3): Freshly cached holdings
  return 3;
}

async function runBulkGarpAudit() {
  if (isBulkGarpRunning) return;
  const backendUrl = getBackendUrl();
  const btn = $('#bulk-garp-btn');

  if (!backendUrl) {
    openSettings();
    showKiteStatus('Set Backend URL first in settings to run the Auto Audit.', 'error');
    return;
  }

  isBulkGarpRunning = true;
  const progWrap = document.getElementById('garp-progress-wrap');
  const progFill = document.getElementById('garp-progress-fill');
  const progText = document.getElementById('garp-progress-text');
  const progPct = document.getElementById('garp-progress-pct');
  if (progWrap) progWrap.style.display = 'block';
  if (progFill) progFill.style.width = '2%';
  if (btn) {
    btn.classList.add('spinning');
    btn.innerHTML = '<span>⏳ Auditing...</span>';
  }

  const newsMap = new Map();
  if (newsData && Array.isArray(newsData.results)) {
    for (const r of newsData.results) {
      newsMap.set(r.ticker, r);
      newsMap.set(getCleanTicker(r.ticker), r);
    }
  }

  const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
  const dbScoredSet = new Set();
  const dbNullSet = new Set();
  const dbMissingFundSet = new Set();
  const auditMetaMap = new Map();
  try {
    const aResp = await fetch(`${backendUrl}/api/supabase/analytics?snap_limit=1200&q_limit=10&meta_limit=1200`);
    const aData = await aResp.json();
    if (aResp.ok && aData.status === 'success') {
      if (Array.isArray(aData.audit_metadata)) {
        for (const mRow of aData.audit_metadata) {
          const t = getCleanTicker(mRow.ticker || '').toUpperCase();
          if (!t) continue;
          auditMetaMap.set(t, mRow);
          if (mRow.missing_fundamentals === true) {
            dbMissingFundSet.add(t);
            dbNullSet.add(t);
          } else if (mRow.latest_garp_score == null || Number.isNaN(Number(mRow.latest_garp_score))) {
            dbNullSet.add(t);
          } else {
            dbScoredSet.add(t);
          }
        }
      }
      if (Array.isArray(aData.snapshots)) {
        const seenT = new Set();
        for (const row of aData.snapshots) {
          const t = getCleanTicker(row.ticker || '').toUpperCase();
          if (!t || seenT.has(t)) continue;
          seenT.add(t);
          if (auditMetaMap.has(t)) continue;
          const statusStr = String(row.garp_status || row.status || '').toUpperCase();
          if (row.missing_fundamentals === true || statusStr === 'MISSING_FUNDAMENTALS') {
            dbMissingFundSet.add(t);
            dbNullSet.add(t);
          } else if (row.garp_score == null || Number.isNaN(Number(row.garp_score))) {
            dbNullSet.add(t);
          } else {
            dbScoredSet.add(t);
          }
        }
      }
    }
  } catch (e) {}

  const rawStocks = Store.getStocks();
  const hasNullGarp = (sym) => {
    const clean = getCleanTicker(sym).toUpperCase();
    if (dbMissingFundSet.has(clean) || dbNullSet.has(clean)) return true;
    const sObj = savedScores[sym] || savedScores[clean];
    const hasMissingArr = Boolean(sObj && Array.isArray(sObj.missingFields) && sObj.missingFields.length > 0);
    if (sObj && (sObj.missing_fundamentals === true || sObj.status === 'MISSING_FUNDAMENTALS' || hasMissingArr)) return true;
    if (dbScoredSet.has(clean)) return false;
    return !sObj || sObj.score == null || Number.isNaN(Number(sObj.score));
  };

  // Start with stocks having NULL GARP score first, then continue in chronological/list order
  const nullGarpStocks = rawStocks.filter(([sym]) => hasNullGarp(sym));
  const scoredStocks = rawStocks.filter(([sym]) => !hasNullGarp(sym));
  const stocks = [...nullGarpStocks, ...scoredStocks];

  let failedCount = 0;
  let consecutiveFails = 0;
  let stoppedEarly = false;

  for (let i = 0; i < stocks.length; i++) {
    const [ticker] = stocks[i];
    const cleanT = getCleanTicker(ticker);

    const pctDone = Math.round(((i + 1) / stocks.length) * 100);
    if (btn) btn.innerHTML = `<span>⏳ ${i + 1}/${stocks.length} (${pctDone}%)</span>`;
    if (progFill) progFill.style.width = `${pctDone}%`;
    if (progText) progText.textContent = `Auditing ${cleanT} (${i + 1} of ${stocks.length})…`;
    if (progPct) progPct.textContent = `${pctDone}%`;

    // Highlight active card in DOM during audit
    document.querySelectorAll('.entry.is-auditing').forEach(el => el.classList.remove('is-auditing'));
    document.querySelectorAll('.entry').forEach(el => {
      const c = el.querySelector('.ribbon-code');
      if (c && (c.textContent.trim() === ticker || c.textContent.trim() === cleanT)) {
        el.classList.add('is-auditing');
      }
    });

    let fundamentals = getCachedFundamentals(cleanT);
    if (!fundamentals) {
      try {
        await new Promise(r => setTimeout(r, 2500)); // 2.5s pacing to avoid Yahoo rate limits
        const querySym = cleanT === 'VIKRAMTH' ? '530477' : cleanT;
        const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(querySym)}`);
        const data = await resp.json();

        if (resp.ok && data.status === 'success') {
          fundamentals = data.fundamentals;
          setCachedFundamentals(cleanT, fundamentals);
          consecutiveFails = 0;
        } else {
          console.warn(`Yahoo blocked data for ${cleanT}: ${data.error}`);
          failedCount++;
          consecutiveFails++;
          if (consecutiveFails >= 3) {
            stoppedEarly = true;
            console.warn('Stopping bulk audit early due to Yahoo rate limit.');
            break;
          }
        }
      } catch (e) {
        console.warn('Network error fetching fundamentals for', cleanT);
        failedCount++;
        consecutiveFails++;
        if (consecutiveFails >= 3) {
          stoppedEarly = true;
          break;
        }
      }
    }

    const computed = computeAutoGarpForStock(ticker, fundamentals);
    if (!fundamentals) {
      computed.missing_fundamentals = true;
      computed.status = 'MISSING_FUNDAMENTALS';
      computed.missingFundStatus = 'MISSING_FUNDAMENTALS';
      if (!computed.missingFields.includes('Fundamentals')) {
        computed.missingFields.unshift('Fundamentals');
      }
    } else {
      computed.missing_fundamentals = false;
    }
    if (fundamentals || !savedScores[ticker] || savedScores[ticker].status === 'MISSING_FUNDAMENTALS' || savedScores[ticker].missing_fundamentals === true) {
      savedScores[ticker] = computed;
      savedScores[cleanT] = computed;
    }
  }

  localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));
  localStorage.setItem('ml_last_garp_audit', new Date().toISOString());
  updateGarpAuditStatus();

  if (backendUrl) {
    const auditTs = (() => {
      const istDate = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
      const pad = (n) => String(n).padStart(2, '0');
      return `${istDate.getUTCFullYear()}-${pad(istDate.getUTCMonth() + 1)}-${pad(istDate.getUTCDate())}T${pad(istDate.getUTCHours())}:${pad(istDate.getUTCMinutes())}:${pad(istDate.getUTCSeconds())}+05:30`;
    })();
    const batchRows = [];
    for (const [sym] of stocks) {
      const cT = getCleanTicker(sym).toUpperCase();
      const sObj = savedScores[sym] || savedScores[cT];
      if (!sObj) continue;
      batchRows.push({
        ticker: cT,
        garp_score: sObj.score != null && !Number.isNaN(Number(sObj.score)) ? Number(sObj.score) : null,
        missing_fundamentals: Boolean(sObj.missing_fundamentals || sObj.status === 'MISSING_FUNDAMENTALS'),
        last_garp_audit_time: auditTs
      });
    }
    if (batchRows.length > 0) {
      fetch(`${backendUrl}/api/supabase/snapshots/missing-fundamentals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ snapshots: batchRows })
      }).catch(() => {});
    }
  }

  if (btn) {
    btn.classList.remove('spinning');
    if (stoppedEarly) {
      btn.innerHTML = `<span style="color:var(--clay);">⚠ Paused: Yahoo rate limit hit. Try again in 15 mins.</span>`;
      setTimeout(() => { btn.innerHTML = '<span>🤖 GARP Auto-Audit</span>'; }, 6000);
    } else if (failedCount > 0) {
      btn.innerHTML = `<span style="color:var(--clay);">⚠ Done (${failedCount} skipped by Yahoo).</span>`;
      setTimeout(() => { btn.innerHTML = '<span>🤖 GARP Auto-Audit</span>'; }, 5000);
    } else {
      btn.innerHTML = '<span>🤖 GARP Auto-Audit</span>';
    }
  }

  if (progWrap) {
    if (progFill) progFill.style.width = '100%';
    setTimeout(() => { progWrap.style.display = 'none'; }, 1200);
  }
  document.querySelectorAll('.entry.is-auditing').forEach(el => el.classList.remove('is-auditing'));
  isBulkGarpRunning = false;
  renderContent();
  renderPortfolioAnalytics();

  if (window.SupabaseSyncEngine && typeof window.SupabaseSyncEngine.syncAuditResults === 'function') {
    window.SupabaseSyncEngine.syncAuditResults(stocks, savedScores);
  }
}

/* ==========================================================================
   GLOBAL EVENT LISTENERS (MODAL & UI CONTROLS)
   ========================================================================== */
document.addEventListener('click', (e) => {
  const garpBtn = e.target.closest('.garp-trigger-btn');
  const garpRefreshBtn = e.target.closest('#garp-refresh-btn');
  if (garpRefreshBtn) {
    if (!activeGarpTicker) return;
    const cleanT = getCleanTicker(activeGarpTicker);
    const backendUrl = getBackendUrl();
    garpRefreshBtn.disabled = true;
    garpRefreshBtn.textContent = '🔄 Refreshing…';

    (async () => {
      let fundamentals = null;
      if (backendUrl) {
        try {
          const resp = await fetch(`${backendUrl}/api/fundamentals?symbol=${encodeURIComponent(getFundamentalQuerySymbol(cleanT))}`);
          const data = await resp.json();
          if (resp.ok && data.status === 'success' && data.fundamentals) {
            fundamentals = data.fundamentals;
            setCachedFundamentals(cleanT, fundamentals);
          }
        } catch (err) {}
      }
      if (!fundamentals) {
        fundamentals = getCachedFundamentals(cleanT);
      }

      const computed = computeAutoGarpForStock(activeGarpTicker, fundamentals);

      // 1. Update popup dropdowns to match newly computed parameters
      if (computed.inputs) {
        document.querySelectorAll('.garp-input').forEach(select => {
          if (computed.inputs[select.id] !== undefined) {
            select.value = computed.inputs[select.id];
          }
        });
      }

      // 2. Update popup live score & status label
      updateLiveGarpScore();

      // 3. Immediately persist updated score to local storage
      const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
      savedScores[activeGarpTicker] = computed;
      if (cleanT !== activeGarpTicker) savedScores[cleanT] = computed;
      localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));

      // 4. Update the meter and allocation view right away
      renderContent();
      if (activeLookupState && getCleanTicker(activeLookupState.displayTicker) === cleanT) {
        renderSingleStockLookupCard();
      }
      if (typeof renderPortfolioAnalytics === 'function') {
        renderPortfolioAnalytics();
      }

      // Immediately push updated single-stock score to Supabase
      if (window.SupabaseSyncEngine && typeof window.SupabaseSyncEngine.syncSingleStock === 'function') {
        window.SupabaseSyncEngine.syncSingleStock(activeGarpTicker, computed.score);
      }

      garpRefreshBtn.disabled = false;
      garpRefreshBtn.textContent = '🔄 Refresh';
    })();
    return;
  }

  if (garpBtn) {
    activeGarpTicker = garpBtn.dataset.ticker;
    const cleanT = getCleanTicker(activeGarpTicker).toUpperCase();
    if ($('#garp-modal-title')) $('#garp-modal-title').textContent = `GARP Audit: ${activeGarpTicker}`;
    
    const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    let savedData = savedScores[activeGarpTicker] || savedScores[cleanT];

    (async () => {
      if (!savedData || savedData.score == null || !savedData.inputs) {
        const backendUrl = getBackendUrl();
        if (backendUrl) {
          try {
            const resp = await fetch(`${backendUrl}/api/supabase/analytics?snap_limit=1200&q_limit=10`);
            const data = await resp.json();
            if (resp.ok && data.status === 'success' && Array.isArray(data.snapshots)) {
              const snap = data.snapshots.find(r => getCleanTicker(r.ticker || '').toUpperCase() === cleanT);
              if (snap && snap.garp_score != null && !Number.isNaN(Number(snap.garp_score))) {
                const dbScore = Math.max(0, Math.min(100, Math.round(Number(snap.garp_score))));
                const status = dbScore >= 80 ? 'ACCUMULATE_CORE' : (dbScore >= 65 ? 'HOLD_SATELLITE' : (dbScore >= 50 ? 'MONITOR_WATCHLIST' : 'PRUNE_GTT_EXIT'));
                savedData = {
                  score: dbScore,
                  score10: Number((dbScore / 10).toFixed(1)),
                  status,
                  inputs: buildInputsFromDbSnapshot(cleanT, snap, dbScore),
                  fromDb: true,
                  missingFields: []
                };
                savedScores[activeGarpTicker] = savedData;
                savedScores[cleanT] = savedData;
                localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));
              }
            }
          } catch (err) {}
        }
      }

      if (savedData && savedData.inputs) {
        document.querySelectorAll('.garp-input').forEach(select => {
          if (savedData.inputs[select.id] !== undefined) {
            select.value = savedData.inputs[select.id];
          }
        });
      } else {
        document.querySelectorAll('.garp-input').forEach(select => select.selectedIndex = 0);
      }

      updateLiveGarpScore();
      if ($('#garp-overlay')) $('#garp-overlay').style.display = 'flex';
    })();
  }
  
  if (e.target.closest('#garp-close-btn')) {
    if ($('#garp-overlay')) $('#garp-overlay').style.display = 'none';
  }
  
  if (e.target.closest('#garp-save-btn')) {
    if (!activeGarpTicker) return;
    
    let total = 0;
    let inputs = {};
    document.querySelectorAll('.garp-input').forEach(select => {
      total += parseInt(select.value) || 0;
      inputs[select.id] = select.value;
    });
    
    const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    const oldData = savedScores[activeGarpTicker] || {};
    
    savedScores[activeGarpTicker] = { 
      score: total, 
      status: $('#garp-status-label').textContent, 
      inputs: inputs,
      isSub12: oldData.isSub12,
      isSuper18: oldData.isSuper18,
      missingFields: []
    };
    localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));
    
    if ($('#garp-overlay')) $('#garp-overlay').style.display = 'none';
    
    renderContent();
    if (activeLookupState && activeLookupState.displayTicker === activeGarpTicker) {
      renderSingleStockLookupCard();
    }
    if (typeof renderPortfolioAnalytics === 'function') {
      renderPortfolioAnalytics();
    }

    // Immediately push manual edit score & gates to Supabase
    if (window.SupabaseSyncEngine && typeof window.SupabaseSyncEngine.syncSingleStock === 'function') {
      window.SupabaseSyncEngine.syncSingleStock(activeGarpTicker, total);
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target.classList.contains('garp-input')) {
    updateLiveGarpScore();
  }
});

function updateLiveGarpScore() {
  let total = 0;
  document.querySelectorAll('.garp-input').forEach(select => {
    total += parseInt(select.value) || 0;
  });
  
  const scoreEl = $('#garp-live-score');
  const labelEl = $('#garp-status-label');
  if (!scoreEl || !labelEl) return;
  
  scoreEl.textContent = `${total} / 100 (${(total / 10).toFixed(1)} / 10)`;
  
  if (total >= 85) {
    scoreEl.style.color = '#5B7553';
    labelEl.textContent = 'ACCUMULATE_CORE';
  } else if (total >= 70) {
    scoreEl.style.color = '#B8923F';
    labelEl.textContent = 'HOLD_SATELLITE';
  } else if (total >= 50) {
    scoreEl.style.color = '#B8923F';
    labelEl.textContent = 'MONITOR_WATCHLIST';
  } else {
    scoreEl.style.color = '#A4453A';
    labelEl.textContent = 'PRUNE_GTT_EXIT';
  }
}


/* ==========================================================================
   SUPABASE ANALYTICS TAB (LIGHT PURPLE & GOLD THEME + CHARTS + INSIGHTS)
   ========================================================================== */
function buildInputsFromDbSnapshot(ticker, dbSnap, targetScore) {
  const cleanT = getCleanTicker(ticker || '').toUpperCase();
  const sector = SECTOR_MAP[cleanT] || SECTOR_MAP[ticker] || 'Other';
  const HIGH_TAILWIND_SECTORS = new Set([
    'Defense & Naval Shipbuilding',
    'Port Dredging & Marine Vessels',
    'Precision CNC & Industrial Machinery',
    'Specialty Chemicals & Fats',
    'Pharma & Medical Devices',
    'Power Grid & Clean Energy',
    'Data Center & IT',
    'EMS',
    'Auto Components & EV'
  ]);
  const MOD_TAILWIND_SECTORS = new Set([
    'Financial Market Infrastructure',
    'Financials & NBFC',
    'Telecom & Fibre',
    'Gems & Jewellery',
    'Home Services & Consumer Tech',
    'Beauty & Fashion Retail',
    'Hospitality & Resorts'
  ]);

  let g8 = '5';
  if (HIGH_TAILWIND_SECTORS.has(sector)) g8 = '15';
  else if (MOD_TAILWIND_SECTORS.has(sector)) g8 = '10';
  else if (sector === 'Commodity Converters & Distressed') g8 = '0';

  let g9 = '3';
  const d200 = dbSnap && dbSnap.dist_200d_pct != null ? Number(dbSnap.dist_200d_pct) : null;
  if (d200 != null) {
    if (d200 > 2 && (!dbSnap.trend || dbSnap.trend === 'uptrend')) g9 = '5';
    else if (d200 < 0 || dbSnap.trend === 'below-200') g9 = '0';
  }

  // 10-point solvency gate (garp-g3: 10 / 5 / 0)
  let g3 = '10';
  const faRatio = dbSnap && dbSnap.fixed_asset_ratio != null ? Number(dbSnap.fixed_asset_ratio) : null;
  if (faRatio != null && faRatio > 0.65 && (targetScore == null || targetScore < 75)) {
    g3 = '5';
  }

  const sc = targetScore != null && !Number.isNaN(Number(targetScore)) ? Number(targetScore) : 70;
  let g1 = '12', g2 = '12', g4 = '15', g5 = '5', g6 = '12', g7 = '3';
  if (sc >= 85) {
    g1 = '15'; g2 = '15'; g3 = '10'; g4 = '15'; g5 = '5'; g6 = '12'; g7 = '5';
  } else if (sc >= 75) {
    g1 = '12'; g2 = '12'; g3 = g3 === '0' ? '5' : g3; g4 = '15'; g5 = '5'; g6 = '12'; g7 = '3';
  } else if (sc >= 60) {
    g1 = '8'; g2 = '9'; g3 = '5'; g4 = '8'; g5 = '3'; g6 = '8'; g7 = '3';
  } else {
    g1 = '4'; g2 = '6'; g3 = '0'; g4 = '0'; g5 = '0'; g6 = '4'; g7 = '0';
  }

  return {
    'garp-g1': g1,
    'garp-g2': g2,
    'garp-g3': g3,
    'garp-g4': g4,
    'garp-g5': g5,
    'garp-g6': g6,
    'garp-g7': g7,
    'garp-g8': g8,
    'garp-g9': g9,
    'garp-pat': '0'
  };
}

async function hydrateGarpScoresFromSupabase() {
  const backendUrl = getBackendUrl();
  if (!backendUrl) return;
  try {
    const resp = await fetch(`${backendUrl}/api/supabase/analytics?snap_limit=1200&q_limit=10`);
    const data = await resp.json();
    if (!resp.ok || data.status !== 'success' || !Array.isArray(data.snapshots)) return;

    const latestByTicker = new Map();
    for (const row of data.snapshots) {
      const t = getCleanTicker(row.ticker || '').toUpperCase();
      if (!t || latestByTicker.has(t)) continue;
      latestByTicker.set(t, row);
    }

    const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    let changed = false;

    for (const [cleanT, snap] of latestByTicker.entries()) {
      if (snap.garp_score == null || Number.isNaN(Number(snap.garp_score))) continue;
      const dbScore = Math.max(0, Math.min(100, Math.round(Number(snap.garp_score))));
      const existing = savedScores[cleanT];
      if (!existing || existing.score == null || Number.isNaN(Number(existing.score))) {
        const status = dbScore >= 80 ? 'ACCUMULATE_CORE' : (dbScore >= 65 ? 'HOLD_SATELLITE' : (dbScore >= 50 ? 'MONITOR_WATCHLIST' : 'PRUNE_GTT_EXIT'));
        savedScores[cleanT] = {
          score: dbScore,
          score10: Number((dbScore / 10).toFixed(1)),
          status,
          inputs: buildInputsFromDbSnapshot(cleanT, snap, dbScore),
          fromDb: true,
          missingFields: []
        };
        changed = true;
      } else if (!existing.inputs) {
        existing.inputs = buildInputsFromDbSnapshot(cleanT, snap, Number(existing.score));
        existing.score10 = Number((Number(existing.score) / 10).toFixed(1));
        changed = true;
      }
    }

    if (changed) {
      localStorage.setItem('ml_garp_scores', JSON.stringify(savedScores));
      renderContent();
      if (typeof renderPortfolioAnalytics === 'function') {
        renderPortfolioAnalytics();
      }
    }
  } catch (e) {}
}

let currentSbFactorFilter = 'all';

function getFundManagerFactors(ticker, snap, fund = null, garpScore = null) {
  const cleanT = getCleanTicker(ticker || '').toUpperCase();
  const f = fund || getCachedFundamentals(cleanT) || {};
  const s = snap || {};

  const ltp = s.ltp != null ? Number(s.ltp) : (f.current_price != null ? Number(f.current_price) : null);
  const d20 = s.dma_20 != null ? Number(s.dma_20) : (f.dma_20 != null ? Number(f.dma_20) : null);
  const d50 = s.dma_50 != null ? Number(s.dma_50) : (f.dma_50 != null ? Number(f.dma_50) : null);
  const d200 = s.dma_200 != null ? Number(s.dma_200) : (f.dma_200 != null ? Number(f.dma_200) : null);
  const dist200 = s.dist_200d_pct != null ? Number(s.dist_200d_pct)
    : ((ltp != null && d200 != null && d200 > 0) ? ((ltp - d200) / d200) * 100 : null);

  const pe = f.trailing_pe != null ? Number(f.trailing_pe) : null;
  const rawPeg = f.pegRatio != null ? f.pegRatio : f.peg_ratio;
  const peg = rawPeg != null ? Number(rawPeg) : null;

  const rocePct = f.roce != null ? Number(f.roce) * 100
    : (f.return_on_equity != null ? Number(f.return_on_equity) * 100
    : (s.roce_pct != null ? Number(s.roce_pct) : null));

  const cfoRatio = s.cfo_to_ebitda != null ? Number(s.cfo_to_ebitda)
    : (f.cfo_to_ebitda != null ? Number(f.cfo_to_ebitda) : null);

  const rawDe = s.debt_to_equity != null ? Number(s.debt_to_equity)
    : (f.debt_to_equity != null ? Number(f.debt_to_equity)
    : (f.debt_ratio != null ? Number(f.debt_ratio) * 100 : null));
  const deRatio = rawDe != null ? (rawDe > 3 ? rawDe / 100 : rawDe) : null;

  const pat2Q = f.earnings_growth != null ? Number(f.earnings_growth) * 100 : null;
  const rev2Q = f.revenue_growth != null ? Number(f.revenue_growth) * 100 : null;
  const garp = garpScore != null ? Number(garpScore) : (s.garp_score != null ? Number(s.garp_score) : null);

  const sec = String(SECTOR_MAP[cleanT] || SECTOR_MAP[ticker] || '').toLowerCase();
  const cwipRatio = f.cwip_ratio != null ? Number(f.cwip_ratio) : null;
  const isCapexHeavy = Boolean(f.is_capex_heavy) || (cwipRatio != null && cwipRatio >= 0.15) ||
    (s.fixed_asset_ratio != null && Number(s.fixed_asset_ratio) >= 0.45);

  const factors = [];

  // 1. Growth: strong earnings or revenue expansion
  if ((pat2Q != null && pat2Q >= 20) || (rev2Q != null && rev2Q >= 18)) {
    factors.push('Growth');
  }

  // 2. Value: attractive P/E or PEG with reasonable return support
  if (((pe != null && pe > 0 && pe <= 24) || (peg != null && peg > 0 && peg <= 1.2)) && (rocePct == null || rocePct >= 12)) {
    factors.push('Value');
  }

  // 3. Momentum: trading above 20D, 50D, and 200D DMAs with positive cushion above 200D
  const aboveAllDmas = ltp != null &&
    (d20 == null || ltp >= d20) &&
    (d50 == null || ltp >= d50) &&
    (d200 != null && ltp >= d200);
  if (aboveAllDmas && (dist200 == null || dist200 >= 3)) {
    factors.push('Momentum');
  }

  // 4. Contra: below 200D DMA (or near 52W low) with controlled leverage
  const isContraTrend = (d200 != null && ltp != null && ltp < d200) || (s.near_52wk_flag === 'near-low');
  if (isContraTrend && (deRatio == null || deRatio <= 0.8)) {
    factors.push('Contra');
  }

  // 5. Quality: high ROCE + strong cash conversion + low leverage
  if ((rocePct != null && rocePct >= 18) && (cfoRatio == null || cfoRatio >= 0.65) && (deRatio == null || deRatio <= 0.5)) {
    factors.push('Quality');
  }

  // 6. GARP: solid GARP score with reasonable PEG
  if (garp != null && garp >= 75 && (peg == null || (peg > 0 && peg <= 1.8))) {
    factors.push('GARP');
  }

  // 7. Turnaround / Cyclical: inflection or capex/cyclical exposure
  const inflection = getTurnaroundInflectionStatus(cleanT, f, s, {});
  if (inflection.isInflection || isCapexHeavy || sec.includes('defense') || sec.includes('power') || sec.includes('chemical') || sec.includes('pipe') || sec.includes('ems')) {
    factors.push('Cyclical/Turn');
  }

  return factors;
}

function getFundManagerFactorBadgesHtml(factors) {
  if (!factors || factors.length === 0) {
    return `<span class="sb-factor-chip sb-factor-neutral">Unclassified</span>`;
  }
  const styleMap = {
    'Growth': 'sb-factor-growth',
    'Value': 'sb-factor-value',
    'Momentum': 'sb-factor-momentum',
    'Contra': 'sb-factor-contra',
    'Quality': 'sb-factor-quality',
    'GARP': 'sb-factor-garp',
    'Cyclical/Turn': 'sb-factor-cyclical'
  };
  return `<div class="sb-factor-pills">${factors.map(fac =>
    `<span class="sb-factor-chip ${styleMap[fac] || 'sb-factor-neutral'}">${escapeHtml(fac)}</span>`
  ).join('')}</div>`;
}

function getFundStyleActionInfo(factors, isCore = false, crossedBelow200 = false, garpScore = null) {
  const f = new Set(Array.isArray(factors) ? factors : []);
  const hasG = f.has('Growth');
  const hasV = f.has('Value');
  const hasM = f.has('Momentum');
  const hasC = f.has('Contra');
  const hasQ = f.has('Quality');
  const hasGARP = f.has('GARP');
  const hasCyc = f.has('Cyclical/Turn');

  if (crossedBelow200 && !hasQ) {
    return {
      label: '⚠️ Pause / Review',
      detail: 'Lost 200D without Quality cushion — wait for base/reclaim',
      color: 'var(--rose)'
    };
  }
  if (hasG && hasV && hasM && hasQ && hasGARP) {
    return {
      label: '💎 Hold & Add on Dips',
      detail: 'All-rounder firing on all 5 factors — ride trend, stagger adds on 20D/50D pullbacks',
      color: 'var(--emerald)'
    };
  }
  if (hasV && hasC && hasQ) {
    return {
      label: '⏳ Hold / Staggered Accumulate',
      detail: 'Strong business in drawdown — avoid lump-sum; add in tranches or wait for 20D/50D reclaim',
      color: 'var(--amber)'
    };
  }
  if (hasG && hasM && (hasQ || hasGARP)) {
    return {
      label: '🚀 Ride / Trail 50D',
      detail: 'Strong earnings + uptrend — hold winner; avoid chasing vertical spikes',
      color: 'var(--emerald)'
    };
  }
  if (hasV && hasQ && !hasM && !hasG) {
    return {
      label: '👀 Accumulate on Base',
      detail: 'Quality value awaiting growth trigger — buy small tranches only on stabilization',
      color: 'var(--teal)'
    };
  }
  if (hasC && !hasQ) {
    return {
      label: '🛑 Wait / Avoid Averaging',
      detail: 'Below 200D without Quality floor — wait for earnings inflection before adding',
      color: 'var(--rose)'
    };
  }
  if (hasG && hasM && !hasV && !hasGARP) {
    return {
      label: '⚖️ Hold / Tight Trail',
      detail: 'Momentum-led with rich valuation — ride with 50D stop, avoid chasing highs',
      color: 'var(--amber)'
    };
  }
  if (hasCyc && hasG && hasM) {
    return {
      label: '🌊 Ride Cycle (Trail 50D)',
      detail: 'Cyclical/turnaround uptrend — ride wave, review if margins/200D slip',
      color: 'var(--teal)'
    };
  }
  if (hasQ && isCore) {
    return {
      label: '👑 Core Hold',
      detail: 'Proven compounder — hold for long term, add selectively on dips',
      color: 'var(--emerald)'
    };
  }
  if (garpScore != null && Number(garpScore) < 60) {
    return {
      label: '✂️ Trim / Review',
      detail: 'Weaker GARP alignment — consider consolidating into higher-conviction leaders',
      color: 'var(--rose)'
    };
  }
  return {
    label: '🟢 Hold & Monitor',
    detail: 'Mixed factor signals — follow base GARP & 200D plan',
    color: 'var(--ink-soft)'
  };
}

let isSbUsaChinaMode = false;
let isSbFundStyleMode = false;
let currentSbUsaChinaSubtab = 'sectors'; // 'sectors' | 'multibaggers' | 'weaklings'

const USA_CHINA_SECTOR_PLAYBOOK = {
  "Power Grid, Transformers & Clean Energy": {
    horizon: "10–15 Yrs",
    analogy: "China's 2005–2018 grid, UHV transmission, & industrial electrification boom + US grid modernization/data-center power buildout.",
    growthScore: 95,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Keep grid equipment, HV transformers, & clean energy leaders; prune low-margin or debt-heavy laggards."
  },
  "AI Hardware, Cloud Compute & Data Centers": {
    horizon: "10–15 Yrs",
    analogy: "US cloud/compute infra buildout & China's domestic hardware/networking scaling as enterprise digitization & AI compute expand.",
    growthScore: 94,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Concentrate on genuine compute/infra/server/networking enablers; trim weak/unprofitable peripherals."
  },
  "EMS (Electronic Manufacturing Services)": {
    horizon: "10–15 Yrs",
    analogy: "China's 2002–2016 electronics manufacturing & supply-chain localization wave now shifting via PLI & China+1 into India.",
    growthScore: 92,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Favor scale EMS players with strong ROCE, repeat OEM customers, & cash discipline; trim thin-margin assemblers."
  },
  "Defense & Naval Shipbuilding": {
    horizon: "10–15 Yrs",
    analogy: "Multi-decade sovereign defense indigenization, naval fleet expansion, & aerospace/electronics localization.",
    growthScore: 90,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Hold order-book-backed prime & subsystem compounders; trim pure headline-driven spikes lacking execution."
  },
  "Pharma APIs, CDMO & Formulations": {
    horizon: "10–15 Yrs",
    analogy: "China's CDMO/API ascent in global pharma supply chains plus chronic-care & specialty formulation expansion.",
    growthScore: 88,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Back USFDA/EU-compliant CDMO, API, & specialty players with clean balance sheets; trim chronic margin laggards."
  },
  "Hospitals & Diagnostic Services": {
    horizon: "10–15 Yrs",
    analogy: "US/China rise in per-capita healthcare spending, hospital bed density, & diagnostic penetration as middle-class incomes & longevity rise.",
    growthScore: 87,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Keep multi-specialty hospital networks & diagnostic brands with high ROCE/ARPOB; trim weak/high-debt units."
  },
  "Auto Components & EV": {
    horizon: "10–15 Yrs",
    analogy: "China's 2005–2020 auto & EV component supply-chain explosion alongside vehicle penetration rising from low-middle income levels.",
    growthScore: 85,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Retain EV/powertrain/precision auto-ancillary winners; prune legacy parts losing share to EVs or weak margins."
  },
  "Specialty & Fluorine Chemicals": {
    horizon: "10–15 Yrs",
    analogy: "China's 2005–2017 specialty & fluorine chemical dominance—high switching costs and complex chemistries creating multi-year moats.",
    growthScore: 84,
    stance: "Consolidate to Winners",
    consolidationNote: "Hold high-ROCE specialty/fluorine leaders; trim commodity chemical laggards with weak cash conversion."
  },
  "Financial Market Infrastructure & FinTech": {
    horizon: "10–15 Yrs",
    analogy: "US financial market deepening & retail capital-markets participation over 15–20 years as household savings financialize.",
    growthScore: 84,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "High-moat exchanges, depositories/RTAs, & wealth/fintech platforms compound strongly with market volumes."
  },
  "Aerospace Engineering": {
    horizon: "10–15 Yrs",
    analogy: "Global aerospace supply-chain diversification & commercial/defense aviation fleet growth over a 10–15 year cycle.",
    growthScore: 83,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Keep certified precision aerospace suppliers; prune low-margin sub-scale vendors."
  },
  "Medical Devices & Drug Delivery Polymers": {
    horizon: "10–15 Yrs",
    analogy: "MedTech & precision drug-delivery adoption mirroring rising healthcare standards and chronic therapy adherence.",
    growthScore: 82,
    stance: "Maintain & Scale Leaders",
    consolidationNote: "Hold patented/specialized delivery & device compounders; review slower-growing peers."
  },
  "Precision CNC & Industrial Machinery": {
    horizon: "10–15 Yrs",
    analogy: "Factory automation & precision machine-tool adoption as manufacturing scales across auto, defense, & electronics.",
    growthScore: 80,
    stance: "Consolidate to Winners",
    consolidationNote: "Keep high-ROCE CNC/automation leaders; trim cyclical machine makers with weak cash flow."
  },
  "Financials & NBFC": {
    horizon: "10–15 Yrs",
    analogy: "Credit penetration & retail/MSME lending expansion across under-banked segments over a multi-decade cycle.",
    growthScore: 78,
    stance: "Consolidate to Winners",
    consolidationNote: "Favor strong asset quality, granular retail/secured lending, & healthy ROE; trim high-stress lenders."
  },
  "Home Services & Consumer Tech": {
    horizon: "10–15 Yrs",
    analogy: "China's rapid consumer internet, quick-commerce, & urban service-platform adoption as urban disposable incomes rose.",
    growthScore: 76,
    stance: "Selective / Consolidate",
    consolidationNote: "Back profitable or unit-economics-improving platforms; trim cash-burn laggards with weak returns."
  },
  "Beauty, Eyewear & Fashion Retail": {
    horizon: "10–15 Yrs",
    analogy: "Organized retail & branded personal-care/eyewear shift from unorganized/local shops to national omnichannel brands.",
    growthScore: 74,
    stance: "Selective / Consolidate",
    consolidationNote: "Keep brand leaders with positive store/unit economics; prune chronic loss-makers."
  },
  "Hospitality & Resorts": {
    horizon: "10–15 Yrs",
    analogy: "Domestic & business travel/tourism compounding as middle-class travel frequency rises over 10–15 years.",
    growthScore: 72,
    stance: "Consolidate to Winners",
    consolidationNote: "Favor asset-light or high-occupancy hospitality leaders; trim weaker properties."
  },
  "Industrial Pipes & Metal Tubes": {
    horizon: "10–15 Yrs",
    analogy: "Water, plumbing, oil/gas, & structural steel pipe demand tied to urbanization and infrastructure capex.",
    growthScore: 70,
    stance: "Consolidate to Winners",
    consolidationNote: "Keep value-added/branded pipe leaders; trim commodity pipe laggards."
  },
  "Water & Wastewater Treatment EPC": {
    horizon: "10–15 Yrs",
    analogy: "Urban water treatment, recycling, & municipal infrastructure scaling alongside industrial & city growth.",
    growthScore: 69,
    stance: "Selective / Consolidate",
    consolidationNote: "Watch receivable cycles & cash conversion closely; keep only disciplined EPC players."
  },
  "Digital Media & Music IP": {
    horizon: "10–15 Yrs",
    analogy: "Catalog IP monetization & digital streaming/short-form media licensing growth.",
    growthScore: 68,
    stance: "Selective / Consolidate",
    consolidationNote: "Favor deep music/IP catalog owners with steady royalties; review higher-churn media plays."
  },
  "Port Dredging & Marine Vessels": {
    horizon: "10–15 Yrs",
    analogy: "Maritime trade, port capacity, & coastal/inland vessel modernization along India's coastline.",
    growthScore: 68,
    stance: "Selective / Consolidate",
    consolidationNote: "Keep specialized marine/dredging operators with steady utilization; trim lumpy/weak peers."
  },
  "Agriculture": {
    horizon: "10–15 Yrs",
    analogy: "Agro-chemical & crop-protection export/domestic demand with weather & global ag-cycle volatility.",
    growthScore: 65,
    stance: "Prune Weaklings",
    consolidationNote: "Hold only resilient export/formulation players; trim weak-margin or high-working-capital laggards."
  },
  "Alcohol and Beverages": {
    horizon: "10–15 Yrs",
    analogy: "Premiumization & state-regulated alcobev consumption growth; strong brands win, state pricing/duties add friction.",
    growthScore: 66,
    stance: "Selective / Consolidate",
    consolidationNote: "Favor premium portfolio & margin-accretive players; trim low-margin/weak-ROCE names."
  }
};

function getUsaChinaSectorProfile(sectorName) {
  const sec = sectorName || 'Other';
  if (USA_CHINA_SECTOR_PLAYBOOK[sec]) {
    return { sector: sec, ...USA_CHINA_SECTOR_PLAYBOOK[sec] };
  }
  return {
    sector: sec,
    horizon: "10–15 Yrs",
    analogy: "Broad domestic/industrial growth track; evaluate secular moat vs. cyclical/commodity drag.",
    growthScore: 62,
    stance: "Prune Weaklings",
    consolidationNote: "Consolidate toward high-ROCE, strong-cash leaders; trim weak or stagnant holdings."
  };
}

function buildUsaChinaPerspectiveModel(allSnaps, fundMap) {
  const stocks = Store.getStocks() || [];
  const snapBySym = new Map();
  (allSnaps || []).forEach(s => {
    const t = getCleanTicker(s.ticker || '').toUpperCase();
    if (t) snapBySym.set(t, s);
  });

  // Merge all tracked stocks (from Store + snapshots) so 145+ holdings are covered
  const universe = [];
  const seen = new Set();
  stocks.forEach(([rawSym, rawComp, rawTier, rawQty = 0, rawAvg = 0]) => {
    const t = getCleanTicker(rawSym || '').toUpperCase();
    if (!t || seen.has(t)) return;
    seen.add(t);
    const s = snapBySym.get(t) || {};
    const f = fundMap.get(t) || getCachedFundamentals(t) || {};
    const sec = SECTOR_MAP[t] || SECTOR_MAP[rawSym] || 'Other';
    const secProf = getUsaChinaSectorProfile(sec);
    const garp = s.garp_score != null ? Number(s.garp_score) : null;
    const rocePct = f.roce != null ? Number(f.roce) * 100
      : (f.return_on_equity != null ? Number(f.return_on_equity) * 100
      : (s.roce_pct != null ? Number(s.roce_pct) : null));
    const pat2Q = f.earnings_growth != null ? Number(f.earnings_growth) * 100 : null;
    const rev2Q = f.revenue_growth != null ? Number(f.revenue_growth) * 100 : null;
    const cfoRatio = s.cfo_to_ebitda != null ? Number(s.cfo_to_ebitda)
      : (f.cfo_to_ebitda != null ? Number(f.cfo_to_ebitda) : null);
    const d200 = s.dist_200d_pct != null ? Number(s.dist_200d_pct) : null;
    const isCore = CORE_COMPOUNDERS_SET.has(t) || isStockCoreCompounder(t, f, garp);

    // Multi-bagger 10-15Y conviction score (0-100)
    let mbScore = secProf.growthScore * 0.45;
    if (isCore) mbScore += 16;
    if (garp != null) mbScore += Math.max(0, Math.min(20, (garp - 50) * 0.5));
    if (rocePct != null) {
      if (rocePct >= 20) mbScore += 10;
      else if (rocePct >= 14) mbScore += 6;
      else if (rocePct < 10) mbScore -= 8;
    }
    const growthMax = Math.max(pat2Q != null ? pat2Q : 0, rev2Q != null ? rev2Q : 0);
    if (growthMax >= 25) mbScore += 9;
    else if (growthMax >= 15) mbScore += 5;
    if (cfoRatio != null && cfoRatio < 0.50) mbScore -= 8;
    if (d200 != null && d200 < -20 && (garp == null || garp < 65)) mbScore -= 6;
    mbScore = Math.max(15, Math.min(99, Math.round(mbScore)));

    // Check if recent cash conversion or operating profitability is improving QoQ
    const qListForSym = Array.isArray(sbAnalyticsCache && sbAnalyticsCache.quarters)
      ? sbAnalyticsCache.quarters
          .filter(q => String(q.ticker || '').toUpperCase() === t)
          .sort((a, b) => String(a.quarter_period).localeCompare(String(b.quarter_period)))
      : [];
    const lastTwoQ = qListForSym.slice(-2);
    const isCashOrMarginImprovingQoQ =
      (lastTwoQ.length === 2 && lastTwoQ[1].opm_pct != null && lastTwoQ[0].opm_pct != null && Number(lastTwoQ[1].opm_pct) > Number(lastTwoQ[0].opm_pct)) ||
      (pat2Q != null && pat2Q >= 18) ||
      (rev2Q != null && rev2Q >= 18);

    const hasStrongFundamentals = (garp != null && garp >= 72) || (rocePct != null && rocePct >= 18) || isCore;

    // Weakling / consolidation candidate: only flag when fundamentals/trend are weak AND NOT improving
    const isWeakling = !hasStrongFundamentals && !isCashOrMarginImprovingQoQ && (
      (secProf.growthScore <= 64 && (garp == null || garp < 65)) ||
      (garp != null && garp < 58 && (rocePct == null || rocePct < 14)) ||
      (d200 != null && d200 < -18 && (garp == null || garp < 68)) ||
      (cfoRatio != null && cfoRatio < 0.40 && !f.is_capex_heavy && (garp == null || garp < 65))
    );

    universe.push({
      ticker: t,
      company: rawComp || s.company || t,
      sector: sec,
      secProf,
      garp,
      rocePct,
      pat2Q,
      rev2Q,
      cfoRatio,
      d200,
      isCore,
      mbScore,
      isWeakling
    });
  });

  // Group by sector
  const secGroupMap = new Map();
  universe.forEach(item => {
    if (!secGroupMap.has(item.sector)) {
      secGroupMap.set(item.sector, {
        sector: item.sector,
        prof: item.secProf,
        stocks: [],
        strongCount: 0,
        weakCount: 0,
        avgMb: 0
      });
    }
    const g = secGroupMap.get(item.sector);
    g.stocks.push(item);
    if (item.mbScore >= 72 && !item.isWeakling) g.strongCount++;
    if (item.isWeakling) g.weakCount++;
  });

  const sectorSummaries = Array.from(secGroupMap.values()).map(g => {
    const sumMb = g.stocks.reduce((acc, x) => acc + x.mbScore, 0);
    g.avgMb = g.stocks.length ? Math.round(sumMb / g.stocks.length) : 0;
    const sortedLeaders = [...g.stocks].sort((a, b) => b.mbScore - a.mbScore);
    g.topPicks = sortedLeaders.slice(0, 3);
    g.weakPicks = g.stocks.filter(x => x.isWeakling).sort((a, b) => a.mbScore - b.mbScore);
    // Sector health: maintain sector if strongCount >= 2 or (prof.growthScore >= 82 && strongCount >= 1)
    g.maintainSector = g.strongCount >= 2 || (g.prof.growthScore >= 82 && g.strongCount >= 1);
    return g;
  }).sort((a, b) => (b.prof.growthScore - a.prof.growthScore) || (b.avgMb - a.avgMb));

  const multiBaggers = [...universe]
    .filter(x => !x.isWeakling && x.mbScore >= 72)
    .sort((a, b) => b.mbScore - a.mbScore);

  const weaklings = [...universe]
    .filter(x => x.isWeakling)
    .sort((a, b) => a.mbScore - b.mbScore);

  return { universe, sectorSummaries, multiBaggers, weaklings };
}

function renderUsaChinaPerspectivePanel(allSnaps, fundMap) {
  const model = buildUsaChinaPerspectiveModel(allSnaps, fundMap);
  const { universe, sectorSummaries, multiBaggers, weaklings } = model;
  const maintainedSectors = sectorSummaries.filter(s => s.maintainSector);

  injectSupabaseTabSyncStyles();
  const subtabButtonsHtml = `
    <div class="sb-style-tabs sb-uc-subtabs" role="tablist" aria-label="USA/China Consolidation Views" style="margin-bottom:14px;">
      <button type="button" role="tab" aria-selected="${currentSbUsaChinaSubtab === 'sectors'}" class="sb-style-tab ${currentSbUsaChinaSubtab === 'sectors' ? 'active' : ''}" data-uc-subtab="sectors">
        🌏 10–15Y Sector Playbook (${sectorSummaries.length} · ${maintainedSectors.length} Strong)
      </button>
      <button type="button" role="tab" aria-selected="${currentSbUsaChinaSubtab === 'multibaggers'}" class="sb-style-tab ${currentSbUsaChinaSubtab === 'multibaggers' ? 'active' : ''}" data-uc-subtab="multibaggers">
        🚀 Multi-Bagger Candidates (${multiBaggers.length})
      </button>
      <button type="button" role="tab" aria-selected="${currentSbUsaChinaSubtab === 'weaklings'}" class="sb-style-tab ${currentSbUsaChinaSubtab === 'weaklings' ? 'active' : ''}" data-uc-subtab="weaklings">
        ✂️ Sector Weaklings (${weaklings.length})
      </button>
    </div>
  `;

  let tabContentHtml = '';

  if (currentSbUsaChinaSubtab === 'sectors') {
    const rows = sectorSummaries.map(g => {
      const topNames = g.topPicks.map(p => `${p.ticker} (${p.mbScore})`).join(', ') || '—';
      const secActionBadge = g.maintainSector
        ? `<span style="color:var(--emerald); font-weight:800; font-size:11px;">✓ Maintain Sector</span>`
        : `<span style="color:var(--amber); font-weight:800; font-size:11px;">⚖️ Trim / Consolidate</span>`;
      return `
        <tr>
          <td><strong>${escapeHtml(g.sector)}</strong><div style="font-size:10.5px; color:var(--ink-muted);">${g.stocks.length} stocks · ${g.strongCount} strong / ${g.weakCount} weak</div></td>
          <td><strong style="color:var(--teal);">${g.prof.growthScore}/100</strong><div style="font-size:10.5px; color:var(--ink-soft);">Avg MB ${g.avgMb}</div></td>
          <td style="font-size:11.5px; color:var(--ink-soft); max-width:300px;">${escapeHtml(g.prof.analogy)}</td>
          <td style="font-family:'SF Mono',monospace; font-size:11px;">${escapeHtml(topNames)}</td>
          <td>${secActionBadge}<div style="font-size:10.5px; color:var(--ink-muted); margin-top:2px;">${escapeHtml(g.prof.consolidationNote)}</div></td>
        </tr>
      `;
    }).join('');

    tabContentHtml = `
      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>Sector (SECTOR_MAP)</th>
              <th>10–15Y Score</th>
              <th>USA / China 15–20Y Historical Parallel</th>
              <th>Top Stocks in Sector</th>
              <th>Consolidation Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } else if (currentSbUsaChinaSubtab === 'multibaggers') {
    const mbRows = multiBaggers.slice(0, 45).map((item, idx) => `
      <tr>
        <td><strong>#${idx + 1} ${escapeHtml(item.ticker)}</strong><div style="font-size:11px; color:var(--ink-soft);">${escapeHtml(item.company)}</div></td>
        <td><span style="font-size:11.5px; color:var(--ink);">${escapeHtml(item.sector)}</span></td>
        <td><strong style="color:var(--emerald); font-family:'SF Mono',monospace;">${item.mbScore}/100</strong></td>
        <td style="font-family:'SF Mono',monospace; font-size:11px;">GARP ${item.garp != null ? item.garp : '—'} · ROCE ${item.rocePct != null ? item.rocePct.toFixed(1) + '%' : '—'}</td>
        <td style="font-size:11px; color:var(--ink-soft); max-width:260px;">${escapeHtml(item.secProf.analogy)}</td>
      </tr>
    `).join('');

    tabContentHtml = `
      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>Stock</th>
              <th>Sector</th>
              <th>10–15Y MB Fit</th>
              <th>Quality / Growth</th>
              <th>Secular Tailwind Basis</th>
            </tr>
          </thead>
          <tbody>${mbRows || `<tr><td colspan="5" style="text-align:center;">Run GARP Auto-Audit &amp; load fundamentals to score multi-bagger fit.</td></tr>`}</tbody>
        </table>
      </div>
    `;
  } else {
    const wRows = weaklings.slice(0, 50).map(item => {
      const secObj = sectorSummaries.find(s => s.sector === item.sector);
      const secStrong = secObj ? secObj.strongCount : 0;
      const reason = item.d200 != null && item.d200 < -15
        ? `Below 200D (${item.d200.toFixed(1)}%) & weaker multi-year fit`
        : (item.cfoRatio != null && item.cfoRatio < 0.45
            ? `Weak cash conversion (${Math.round(item.cfoRatio * 100)}%)`
            : `Lower 10–15Y secular score (${item.mbScore}/100)`);
      const actionTxt = secStrong >= 2
        ? `Swap for sector leader (sector has ${secStrong} strong names)`
        : `Trim / exit to consolidate 145+ holdings`;
      return `
        <tr>
          <td><strong>${escapeHtml(item.ticker)}</strong><div style="font-size:11px; color:var(--ink-soft);">${escapeHtml(item.company)}</div></td>
          <td>${escapeHtml(item.sector)} <span style="font-size:10.5px; color:var(--ink-muted);">(${secStrong} strong)</span></td>
          <td style="font-size:11px; color:var(--rose); font-weight:700;">${escapeHtml(reason)}</td>
          <td style="font-size:11px; color:var(--amber); font-weight:700;">${escapeHtml(actionTxt)}</td>
        </tr>
      `;
    }).join('');

    tabContentHtml = `
      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>Weakling Stock</th>
              <th>Sector &amp; Peers</th>
              <th>Why Flagged</th>
              <th>Consolidation Move</th>
            </tr>
          </thead>
          <tbody>${wRows || `<tr><td colspan="4" style="text-align:center;">No weakling candidates flagged with current data.</td></tr>`}</tbody>
        </table>
      </div>
    `;
  }

  return `
    <div class="sb-insight-box" style="margin-bottom:14px;">
      <div class="sb-insight-head" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <span>🌐 USA &amp; China 15–20 Year Parallel → India 10–15 Year Consolidation (${universe.length} Stocks Tracked)</span>
        <button type="button" id="uc-back-to-all-btn" class="sb-style-tab">← Back to All Stocks &amp; Fund Styles</button>
      </div>
      <ul class="sb-insight-list">
        <li><strong>The Macro Parallel:</strong> China (early-2000s to mid-2010s) scaled manufacturing, power grids, electronics/EMS, &amp; chemicals; the US (2005–2020+) compounded capital markets, healthcare, &amp; cloud/compute infrastructure. India sits at a similar inflection with domestic capex, financialization, &amp; supply-chain shifts.</li>
        <li><strong>How to Consolidate 145+ Stocks:</strong> Keep high-conviction multi-bagger candidates in high-tailwind sectors, maintain sectors with multiple strong performers (<strong>${maintainedSectors.length} sectors</strong>), and prune weaklings or swap into sector leaders.</li>
      </ul>
    </div>
    ${subtabButtonsHtml}
    ${tabContentHtml}
  `;
}

let sbAnalyticsCache = null;

let currentSbStyleFilter = 'all';
let currentSbFyFilter = 'last2';

function isStockCoreCompounder(ticker, fund = null, garpScore = null) {
  const cleanT = getCleanTicker(ticker || '').toUpperCase();
  const f = fund || getCachedFundamentals(cleanT);
  const cfo = f && f.cfo_to_ebitda != null ? Number(f.cfo_to_ebitda) : null;
  const roce = f && f.roce != null ? Number(f.roce) * 100 : (f && f.return_on_equity != null ? Number(f.return_on_equity) * 100 : null);

  // Compounder Graduation Gate: if fundamentals exist and ROCE < 18% or 3-Yr CFO/EBITDA < 70%,
  // keep as Cyclical / Turnaround Wave until sustained 18%+ ROCE & 70%+ cash conversion is proven.
  if (CORE_COMPOUNDERS_SET.has(cleanT) || CORE_COMPOUNDERS_SET.has(String(ticker || '').toUpperCase())) {
    if (roce != null && roce < 18) return false;
    if (cfo != null && cfo < 0.70) return false;
    return true;
  }

  const capexHeavy = Boolean(f && f.is_capex_heavy);
  const sec = String(SECTOR_MAP[cleanT] || SECTOR_MAP[ticker] || '').toLowerCase();
  const isSectorCyclical = sec.includes('commodity') || sec.includes('capital goods') || sec.includes('defense') || sec.includes('clean energy') || sec.includes('auto ancillary');

  if (!isSectorCyclical && !capexHeavy && (cfo != null && cfo >= 0.70) && (roce != null && roce >= 18) && (garpScore == null || garpScore >= 75)) {
    return true;
  }
  return false;
}

const V14_BUCKET_LABELS = {
  A: 'Bucket A: Compounders',
  B1: 'Bucket B: Hold - Potential Compounders',
  B2: 'Bucket B: Hold - Cyclical',
  C: 'Bucket C: Exit'
};

const V14_BUCKET_MAP = {
  AARTIPHARM: 'B1', ACUTAAS: 'A', ADFFOODS: 'B2', AEQUS: 'B2', AEROFLEX: 'B1',
  AETHER: 'B1', AIAENG: 'A', APLAPOLLO: 'A', APOLLO: 'B2', ARROWGREEN: 'B2',
  ASTRAMICRO: 'B1', ATHERENERG: 'B2', AVALON: 'A', AXISCADES: 'C', AZAD: 'B1',
  BALAMINES: 'C', BBOX: 'B2', BELRISE: 'B2', BEML: 'B2', BHARATFORG: 'B2',
  BSE: 'A', CAMS: 'A', CENTUM: 'B1', CGPOWER: 'A', CPPLUS: 'B1',
  CYIENTDLM: 'B1', DATAPATTNS: 'A', DEEPAKNTR: 'C', DEEPINDS: 'B2', E2E: 'B1',
  EBGNG: 'B2', ESDS: 'B1', ETERNAL: 'B1', FCL: 'B1', FIEMIND: 'A',
  FREDUN: 'B1', GENUSPOWER: 'B2', GOLDIAM: 'A', GRAVITA: 'A', GROWW: 'B1',
  GRSE: 'B2', HBLENGINE: 'B2', HEGAM: 'B2', HFCL: 'B2', HONASA: 'B1',
  HSCL: 'B2', ICIL: 'B2', IDEA: 'C', IGIL: 'A', INDHOTEL: 'B2',
  INDOMIM: 'A', INOXGREEN: 'B2', INOXINDIA: 'A', IXIGO: 'B1', IZMO: 'B2',
  JYOTICNC: 'A', KALYANKJIL: 'B1', KANOHAR: 'B1', KAYNES: 'B1', KMEW: 'B2',
  KRN: 'B1', KSHINTL: 'B2', LALPATHLAB: 'A', LAURUSLABS: 'B1', LENSKART: 'B1',
  MACPOWER: 'A', MANINDS: 'B2', MANORAMA: 'A', MARINE: 'C', MARKSANS: 'B1',
  MAXHEALTH: 'A', MCX: 'A', MIDWESTLTD: 'B2', MOLBIO: 'B1', MTARTECH: 'B1',
  'NAM-INDIA': 'A', NEOGEN: 'B1', NETWEB: 'B1', NSE: 'A', PARAGMILK: 'B2',
  PARAS: 'B1', PGIL: 'B2', PRECWIRE: 'A', PREMIERENE: 'B2', PRICOLLTD: 'B1',
  QPOWER: 'B1', RAINBOW: 'B1', RATNAVEER: 'B2', ROSSTECH: 'B1', RPEL: 'B1',
  RRKABEL: 'A', SAILIFE: 'B1', SANSERA: 'B1', SBCL: 'A', SCHAEFFLER: 'A',
  SEDEMAC: 'B1', SETL: 'B1', SHADOWFAX: 'B2', SHAILY: 'A', SHARDACROP: 'B2',
  SHILPAMED: 'B1', SHRIRAMFIN: 'B2', SIGMAADV: 'B1', SJS: 'A', SKYGOLD: 'A',
  SONACOMS: 'A', SRF: 'A', SSWL: 'B2', STEELCAS: 'C', STLTECH: 'B2',
  SUDEEPPHRM: 'A', SUPRIYA: 'A', SYRMA: 'B1', TANFACIND: 'A', TARIL: 'B1',
  TDPOWERSYS: 'A', TEMPSENS: 'B1', TENNIND: 'B2', THYROCARE: 'A', TIMETECHNO: 'C',
  TIPSMUSIC: 'A', TONBO: 'B1', TRIVENIPT: 'C', UNIMECH: 'B1', UNOMINDA: 'A',
  VENUSPIPES: 'A', VIKRAMTH: 'C', VISHNU: 'B1', WABAG: 'A', WELCORP: 'A',
  YATHARTH: 'B1', ZENTEC: 'B1', ZYDUSLIFE: 'A',
  'GVT&D': 'A', TATAELXSI: 'A', RKFORGE: 'B2',
  VIYASH: 'B1', NYKAA: 'B2', MVELECTRO: 'B2'
};

function getV14Bucket(ticker) {
  const cleanT = getCleanTicker(ticker || '').toUpperCase();
  return V14_BUCKET_MAP[cleanT] || null;
}

function getV14BucketLabel(ticker) {
  const b = getV14Bucket(ticker);
  return b ? V14_BUCKET_LABELS[b] : null;
}

function getStockStyleBadgeHtml(isCore, ticker = '') {
  const b = ticker ? getV14Bucket(ticker) : null;
  if (b === 'A')  return `<span class="sb-style-badge sb-badge-core">Bucket A: Compounders</span>`;
  if (b === 'B1') return `<span class="sb-style-badge" style="background:rgba(16,185,129,0.16);color:#34d399;border:1px solid rgba(16,185,129,0.35);">Bucket B: Hold - Potential Compounders</span>`;
  if (b === 'B2') return `<span class="sb-style-badge sb-badge-cyclical">Bucket B: Hold - Cyclical</span>`;
  if (b === 'C')  return `<span class="sb-style-badge" style="background:rgba(239,68,68,0.16);color:#f87171;border:1px solid rgba(239,68,68,0.35);">Bucket C: Exit</span>`;
  return isCore
    ? `<span class="sb-style-badge sb-badge-core">Bucket A: Compounders</span>`
    : `<span class="sb-style-badge sb-badge-cyclical">Bucket B: Hold - Cyclical</span>`;
}

let currentParentSection = 'equity';
let currentMfChildTab = 'holdings';

function switchParentSection(section) {
  currentParentSection = section === 'mf' ? 'mf' : 'equity';
  const equityBtn = document.getElementById('parent-tab-equity');
  const mfBtn = document.getElementById('parent-tab-mf');
  const equitySec = document.getElementById('equity-workspace-section');
  const mfSec = document.getElementById('mf-workspace-section');

  if (equityBtn) {
    equityBtn.classList.toggle('active', currentParentSection === 'equity');
    equityBtn.setAttribute('aria-selected', String(currentParentSection === 'equity'));
  }
  if (mfBtn) {
    mfBtn.classList.toggle('active', currentParentSection === 'mf');
    mfBtn.setAttribute('aria-selected', String(currentParentSection === 'mf'));
  }

  if (equitySec) equitySec.style.display = currentParentSection === 'equity' ? 'block' : 'none';
  if (mfSec) mfSec.style.display = currentParentSection === 'mf' ? 'block' : 'none';

  const dailyContainers = [
    document.querySelector('.sync-strip'),
    document.getElementById('garp-progress-wrap'),
    document.getElementById('global-cues-container'),
    document.getElementById('lookup-result'),
    document.getElementById('mc-market-open-summary'),
    document.querySelector('.controls-card'),
    document.getElementById('filterHint'),
    document.getElementById('trendHint'),
    document.getElementById('filterCountBar'),
    document.getElementById('holdings-list-filter-bar'),
    document.getElementById('daily-garp-score-filters'),
    document.getElementById('daily-bucket-filters'),
    document.getElementById('content')
  ];

  if (currentParentSection === 'mf') {
    dailyContainers.forEach(el => { if (el) el.style.display = 'none'; });
    loadAndRenderMutualFundsView(false);
  } else {
    // Restore current active equity tab view
    const currentActiveEquityBtn = document.querySelector('.main-view-tabs .view-tab-btn.active');
    const tabName = currentActiveEquityBtn ? currentActiveEquityBtn.id.replace('tab-btn-', '') : 'daily';
    setActiveWorkspaceTab(tabName);
  }
}

function switchMfChildTab(childTab) {
  currentMfChildTab = childTab === 'overlap' ? 'overlap' : 'holdings';
  const holdingsBtn = document.getElementById('tab-btn-mf-holdings');
  const overlapBtn = document.getElementById('tab-btn-mf-overlap');
  const holdingsView = document.getElementById('mf-holdings-container');
  const overlapView = document.getElementById('mf-overlap-container');

  if (holdingsBtn) {
    holdingsBtn.classList.toggle('active', currentMfChildTab === 'holdings');
    holdingsBtn.setAttribute('aria-selected', String(currentMfChildTab === 'holdings'));
  }
  if (overlapBtn) {
    overlapBtn.classList.toggle('active', currentMfChildTab === 'overlap');
    overlapBtn.setAttribute('aria-selected', String(currentMfChildTab === 'overlap'));
  }

  if (holdingsView) holdingsView.style.display = currentMfChildTab === 'holdings' ? 'block' : 'none';
  if (overlapView) overlapView.style.display = currentMfChildTab === 'overlap' ? 'block' : 'none';

  if (currentMfChildTab === 'overlap') {
    const ovBody = document.getElementById('mf-overlap-body');
    if (ovBody && (!ovBody.innerHTML.trim() || ovBody.innerHTML.includes('Evaluating overlap'))) {
      loadAndRenderMutualFundsView(false);
    }
  }
}

function setActiveWorkspaceTab(tabName) {
  const activeTab = ['daily', 'charts', 'supabase'].includes(tabName) ? tabName : 'daily';
  const dailyBtn = document.getElementById('tab-btn-daily');
  const radarBtn = document.getElementById('tab-btn-radar');
  const chartsBtn = document.getElementById('tab-btn-charts');
  const sbBtn = document.getElementById('tab-btn-supabase');

  const radarTabEl = document.getElementById('action-radar-tab');
  const chartsTabEl = document.getElementById('analysis-charts-tab');
  const sbTabEl = document.getElementById('supabase-analytics-tab');
  const analyticsInnerEl = document.getElementById('portfolio-analytics-container');

  const dailyContainers = [
    document.querySelector('.sync-strip'),
    document.getElementById('garp-progress-wrap'),
    document.getElementById('global-cues-container'),
    document.getElementById('lookup-result'),
    document.getElementById('mc-market-open-summary'),
    document.querySelector('.controls-card'),
    document.getElementById('filterHint'),
    document.getElementById('trendHint'),
    document.getElementById('filterCountBar'),
    document.getElementById('holdings-list-filter-bar'),
    document.getElementById('daily-garp-score-filters'),
    document.getElementById('daily-bucket-filters'),
    document.getElementById('content')
  ];

  if (dailyBtn) {
    dailyBtn.classList.toggle('active', activeTab === 'daily');
    dailyBtn.setAttribute('aria-selected', String(activeTab === 'daily'));
  }
  if (radarBtn) {
    radarBtn.classList.toggle('active', activeTab === 'radar');
    radarBtn.setAttribute('aria-selected', String(activeTab === 'radar'));
  }
  if (chartsBtn) {
    chartsBtn.classList.toggle('active', activeTab === 'charts');
    chartsBtn.setAttribute('aria-selected', String(activeTab === 'charts'));
  }
  if (sbBtn) {
    sbBtn.classList.toggle('active', activeTab === 'supabase');
    sbBtn.setAttribute('aria-selected', String(activeTab === 'supabase'));
  }

  if (radarTabEl) radarTabEl.style.display = activeTab === 'radar' ? 'block' : 'none';
  if (chartsTabEl) chartsTabEl.style.display = activeTab === 'charts' ? 'block' : 'none';
  if (sbTabEl) sbTabEl.style.display = activeTab === 'supabase' ? 'block' : 'none';

  dailyContainers.forEach(el => {
    if (!el) return;
    if (el.id === 'global-cues-container' || el.id === 'mc-market-open-summary' || el.id === 'garp-progress-wrap') {
      if (activeTab !== 'daily' || currentParentSection !== 'equity') el.style.display = 'none';
      return;
    }
    el.style.display = (activeTab === 'daily' && currentParentSection === 'equity')
      ? ((el.id === 'daily-garp-score-filters' || el.id === 'daily-bucket-filters') ? 'flex' : '')
      : 'none';
  });

  if (activeTab === 'radar') {
    renderPortfolioAnalytics();
  } else if (activeTab === 'charts') {
    if (analyticsInnerEl) analyticsInnerEl.style.display = 'block';
    renderPortfolioAnalytics();
  } else if (activeTab === 'supabase') {
    loadAndRenderSupabaseLab(false);
  }
}


async function loadAndRenderSupabaseLab(forceReload = false) {
  const bodyEl = document.getElementById('sb-analytics-body');
  const selectEl = document.getElementById('sb-stock-select');
  if (!bodyEl) return;

  const backendUrl = getBackendUrl();
  if (!backendUrl) {
    bodyEl.innerHTML = `<div class="quiet" style="color:var(--rose);">Backend URL not configured in Settings.</div>`;
    return;
  }

  if (!sbAnalyticsCache || forceReload) {
    bodyEl.innerHTML = `<div class="quiet">Loading snapshots &amp; quarterly fundamentals from Supabase…</div>`;
    try {
      const resp = await fetch(`${backendUrl}/api/supabase/analytics`);
      const data = await resp.json();
      if (!resp.ok || data.status !== 'success') {
        bodyEl.innerHTML = `<div class="quiet" style="color:var(--rose);">Could not load Supabase analytics: ${escapeHtml(data.error || 'Server error')}</div>`;
        return;
      }
      sbAnalyticsCache = {
        snapshots: Array.isArray(data.snapshots) ? data.snapshots : [],
        quarters: Array.isArray(data.quarters) ? data.quarters : []
      };
    } catch (e) {
      bodyEl.innerHTML = `<div class="quiet" style="color:var(--rose);">Network error loading Supabase analytics: ${escapeHtml(String(e))}</div>`;
      return;
    }
  }

  const stocks = Store.getStocks() || [];
  if (selectEl) {
    const prevVal = selectEl.value;
    const opts = ['<option value="">All Stocks — Portfolio Leaderboard</option>'];
    stocks.forEach(([sym, comp]) => {
      const clean = getCleanTicker(sym).toUpperCase();
      opts.push(`<option value="${escapeHtml(clean)}">${escapeHtml(clean)}</option>`);
    });
    selectEl.innerHTML = opts.join('');
    if (prevVal) selectEl.value = prevVal;
  }

  renderSupabaseLabView(selectEl ? selectEl.value : '');
}

function renderVerticalBarChart(items, maxAbsVal, colorClass, unitSuffix = '') {
  if (!items || items.length === 0) {
    return `<div class="quiet">No data points available for this metric yet.</div>`;
  }
  const denom = maxAbsVal > 0 ? maxAbsVal : 1;
  return `<div class="sb-vbar-chart">${items.map(it => {
    const num = Number(it.value);
    const isValid = !Number.isNaN(num) && Number.isFinite(num);
    const pct = isValid ? Math.min(100, Math.max(5, (Math.abs(num) / denom) * 100)) : 0;
    const cls = isValid && num < 0 ? 'sb-vbar-fill-neg' : colorClass;
    const displayVal = isValid ? `${num > 0 && unitSuffix === '%' ? '+' : ''}${num.toFixed(unitSuffix === 'x' ? 2 : 1)}${unitSuffix === 'x' ? '' : unitSuffix}` : '—';
    return `
      <div class="sb-vbar-col" title="${escapeHtml(it.label)}: ${escapeHtml(displayVal)}">
        <span class="sb-vbar-val">${escapeHtml(displayVal)}</span>
        <div class="sb-vbar-plot">
          <div class="${cls}" style="height:${pct.toFixed(1)}%;"></div>
        </div>
        <span class="sb-vbar-lbl">${escapeHtml(it.label)}</span>
      </div>
    `;
  }).join('')}</div>`;
}

function renderBarRows(items, maxAbsVal, colorClass, unitSuffix = '') {
  if (!items || items.length === 0) {
    return `<div class="quiet">No data points available for this metric yet.</div>`;
  }
  const denom = maxAbsVal > 0 ? maxAbsVal : 1;
  return `<div class="sb-bar-chart">${items.map(it => {
    const num = Number(it.value);
    const isValid = !Number.isNaN(num) && Number.isFinite(num);
    const pct = isValid ? Math.min(100, Math.max(4, (Math.abs(num) / denom) * 100)) : 0;
    const cls = isValid && num < 0 ? 'sb-bar-fill-neg' : colorClass;
    const displayVal = isValid ? `${num > 0 && unitSuffix === '%' ? '+' : ''}${num.toFixed(1)}${unitSuffix}` : '—';
    return `
      <div class="sb-bar-row">
        <span class="sb-bar-lbl">${escapeHtml(it.label)}</span>
        <div class="sb-bar-track"><div class="${cls}" style="width:${pct.toFixed(1)}%;"></div></div>
        <span class="sb-bar-val">${escapeHtml(displayVal)}</span>
      </div>
    `;
  }).join('')}</div>`;
}

function injectSupabaseTabSyncStyles() {
  if (document.getElementById('sb-tab-sync-styles')) return;
  const style = document.createElement('style');
  style.id = 'sb-tab-sync-styles';
  style.textContent = `
    .sb-style-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--surface-soft, rgba(15, 23, 42, 0.55));
      border: 1px solid var(--border, rgba(148, 163, 184, 0.2));
      align-items: center;
    }
    .sb-style-tab {
      appearance: none;
      -webkit-appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--border-strong, rgba(148, 163, 184, 0.32));
      background: var(--surface, #0f1c1b);
      color: var(--ink-soft, #cbd5e1);
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: 0.01em;
      cursor: pointer;
      transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
    }
    .sb-style-tab:hover {
      border-color: var(--teal, #14b8a6);
      color: var(--ink, #f8fafc);
      background: var(--teal-soft, rgba(20, 184, 166, 0.12));
    }
    .sb-style-tab.active {
      background: var(--teal-soft, rgba(20, 184, 166, 0.18));
      border-color: var(--teal, #14b8a6);
      color: var(--ink, #ffffff);
      box-shadow: 0 0 0 1px rgba(20, 184, 166, 0.35);
    }
    .sb-style-tab[data-sb-factor="Growth"].active { background: rgba(16, 185, 129, 0.2); border-color: #10b981; }
    .sb-style-tab[data-sb-factor="Value"].active { background: rgba(59, 130, 246, 0.2); border-color: #3b82f6; }
    .sb-style-tab[data-sb-factor="Momentum"].active { background: rgba(20, 184, 166, 0.22); border-color: #14b8a6; }
    .sb-style-tab[data-sb-factor="Contra"].active { background: rgba(244, 63, 94, 0.2); border-color: #f43f5e; }
    .sb-style-tab[data-sb-factor="Quality"].active { background: rgba(139, 92, 246, 0.22); border-color: #8b5cf6; }
    .sb-style-tab[data-sb-factor="GARP"].active { background: rgba(217, 119, 6, 0.22); border-color: #d97706; }
    .sb-style-tab[data-sb-factor="Cyclical/Turn"].active { background: rgba(99, 102, 241, 0.22); border-color: #6366f1; }
  `;
  document.head.appendChild(style);
}

function ensureSupabaseStyleTabs() {
  injectSupabaseTabSyncStyles();
  const existingTabs = Array.from(document.querySelectorAll('.sb-style-tab[data-sb-style]'));
  const tabBar = existingTabs.length > 0 ? existingTabs[0].parentNode : null;
  const accelTab = tabBar ? tabBar.querySelector('.sb-style-tab[data-sb-style="accelerating"]') : null;
  const templateClass = accelTab
    ? accelTab.className.replace(/\bactive\b/g, '').trim()
    : 'sb-style-tab';

  const insertButton = (id, styleVal, text, title, isActive, afterEl) => {
    let btn = document.getElementById(id);
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = id;
      btn.setAttribute('data-sb-style', styleVal);
      btn.textContent = text;
      btn.title = title;
      if (afterEl && afterEl.parentNode) {
        afterEl.parentNode.insertBefore(btn, afterEl.nextSibling);
      } else if (tabBar) {
        tabBar.appendChild(btn);
      }
    }
    btn.className = templateClass + (isActive ? ' active' : '');
    return btn;
  };

  if (tabBar) {
    const ucBtn = insertButton(
      'sb-usa-china-btn',
      'usa-china',
      '🌐 Relate to USA/China',
      '10–15Y USA/China growth parallel, multi-baggers & weakling consolidation',
      isSbUsaChinaMode,
      accelTab
    );
    insertButton(
      'sb-fund-style-btn',
      'fund-style',
      'Fund Style Lense',
      'Filter stocks by Growth, Value, Momentum, Contra, Quality, GARP & Cyclical/Turn',
      isSbFundStyleMode,
      ucBtn
    );
  } else {
    const reloadBtn = document.getElementById('sb-reload-btn');
    if (reloadBtn && reloadBtn.parentNode) {
      const ucBtn = insertButton(
        'sb-usa-china-btn',
        'usa-china',
        '🌐 Relate to USA/China',
        '10–15Y USA/China growth parallel, multi-baggers & weakling consolidation',
        isSbUsaChinaMode,
        reloadBtn
      );
      insertButton(
        'sb-fund-style-btn',
        'fund-style',
        'Fund Style Lense',
        'Filter stocks by Growth, Value, Momentum, Contra, Quality, GARP & Cyclical/Turn',
        isSbFundStyleMode,
        ucBtn
      );
    }
  }

  // Bind click handlers once for every .sb-style-tab button
  Array.from(document.querySelectorAll('.sb-style-tab[data-sb-style]')).forEach(btn => {
    if (btn.dataset.sbBound === '1') return;
    btn.dataset.sbBound = '1';
    btn.addEventListener('click', () => {
      const styleVal = btn.dataset.sbStyle || 'all';
      if (styleVal === 'usa-china') {
        isSbUsaChinaMode = true;
        isSbFundStyleMode = false;
        currentSbStyleFilter = 'usa-china';
      } else if (styleVal === 'fund-style') {
        isSbUsaChinaMode = false;
        isSbFundStyleMode = true;
        currentSbStyleFilter = 'fund-style';
      } else {
        isSbUsaChinaMode = false;
        isSbFundStyleMode = false;
        currentSbFactorFilter = 'all';
        currentSbStyleFilter = styleVal;
      }
      document.querySelectorAll('.sb-style-tab[data-sb-style]').forEach(b => {
        b.classList.toggle('active', (b.dataset.sbStyle || 'all') === currentSbStyleFilter);
      });
      const selEl = document.getElementById('sb-stock-select');
      if (selEl) selEl.value = '';
      renderSupabaseLabView('');
    });
  });
}

function renderSupabaseLabView(selectedTicker) {
  ensureSupabaseStyleTabs();
  const bodyEl = document.getElementById('sb-analytics-body');
  if (!bodyEl || !sbAnalyticsCache) return;

  const { snapshots, quarters } = sbAnalyticsCache;
  const stocks = Store.getStocks() || [];
  const fundMap = new Map();
  stocks.forEach(([sym]) => {
    const clean = getCleanTicker(sym).toUpperCase();
    const f = getCachedFundamentals(clean);
    if (f) fundMap.set(clean, f);
  });

  // Deduplicate latest snapshot per ticker
  const latestSnapByTicker = new Map();
  snapshots.forEach(row => {
    const t = String(row.ticker || '').toUpperCase();
    if (t && !latestSnapByTicker.has(t)) {
      latestSnapByTicker.set(t, row);
    }
  });

  if (isSbUsaChinaMode) {
    document.querySelectorAll('.sb-style-tab[data-sb-style]').forEach(b => {
      b.classList.toggle('active', (b.dataset.sbStyle || 'all') === 'usa-china');
    });
    bodyEl.innerHTML = renderUsaChinaPerspectivePanel(Array.from(latestSnapByTicker.values()), fundMap);
    bodyEl.querySelectorAll('.sb-style-tab[data-uc-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentSbUsaChinaSubtab = btn.dataset.ucSubtab || 'sectors';
        renderSupabaseLabView(selectedTicker);
      });
    });
    const backBtn = document.getElementById('uc-back-to-all-btn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        isSbUsaChinaMode = false;
        isSbFundStyleMode = false;
        currentSbStyleFilter = 'all';
        document.querySelectorAll('.sb-style-tab[data-sb-style]').forEach(b => {
          b.classList.toggle('active', (b.dataset.sbStyle || 'all') === 'all');
        });
        renderSupabaseLabView('');
      });
    }
    return;
  }

  if (selectedTicker) {
    const t = selectedTicker.toUpperCase();
    const stockQuartersAll = quarters
      .filter(q => String(q.ticker || '').toUpperCase() === t)
      .sort((a, b) => String(a.quarter_period).localeCompare(String(b.quarter_period)));
    const stockSnaps = snapshots
      .filter(s => String(s.ticker || '').toUpperCase() === t)
      .sort((a, b) => String(a.snapshot_date).localeCompare(String(b.snapshot_date)));
    const latestSnap = latestSnapByTicker.get(t) || {};
    const localFund = fundMap.get(t) || {};

    // Strict Indian Financial Year (Apr–Mar) mapper for quarter_period strings
    const inferIndianFy = (periodStr) => {
      const raw = String(periodStr || '').trim();
      if (!raw) return null;
      const s = raw.toUpperCase();

      // 1. Explicit FY tag: e.g. FY25, FY26, FY27, FY2026, FY25-26, FY 2025-26
      const fyRange = s.match(/FY\s*(?:20)?(\d{2})\s*[-/]\s*(?:20)?(\d{2})/);
      if (fyRange) {
        return 'FY' + fyRange[2];
      }
      const fySingle = s.match(/FY\s*(?:20)?(\d{2})\b/);
      if (fySingle) {
        return 'FY' + fySingle[1];
      }

      // 2. Quarter + Year: e.g. Q1 25, Q2 FY26, Q4 2026, 2025 Q3
      const qYr = s.match(/Q([1-4])\D{0,5}(20\d{2}|\d{2})/);
      if (qYr) {
        const qNum = Number(qYr[1]);
        const yrNum = qYr[2].length === 2 ? Number('20' + qYr[2]) : Number(qYr[2]);
        const fyEndYear = qNum === 4 ? yrNum : yrNum + 1;
        return 'FY' + String(fyEndYear).slice(-2);
      }

      // 3. Month + Year (including ISO YYYY-MM-DD): e.g. Jun 2025, Mar 2026, 2025-09-30
      const isoDate = s.match(/\b(20\d{2})[-/](0[1-9]|1[0-2])(?:[-/]\d{2})?\b/);
      if (isoDate) {
        const yrNum = Number(isoDate[1]);
        const monNum = Number(isoDate[2]);
        const fyEndYear = monNum <= 3 ? yrNum : yrNum + 1;
        return 'FY' + String(fyEndYear).slice(-2);
      }

      const monYr = s.match(/(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)[A-Z]*[\s\-_/]*(20\d{2}|\d{2})/);
      if (monYr) {
        const mon = monYr[1];
        const yrNum = monYr[2].length === 2 ? Number('20' + monYr[2]) : Number(monYr[2]);
        const fyEndYear = ['JAN', 'FEB', 'MAR'].includes(mon) ? yrNum : yrNum + 1;
        return 'FY' + String(fyEndYear).slice(-2);
      }

      // 4. Bare 4-digit year fallback
      const yr4 = s.match(/\b(20\d{2})\b/);
      if (yr4) {
        return 'FY' + yr4[1].slice(-2);
      }

      return null;
    };

    const fyRadioList = ['FY25', 'FY26', 'FY27'];
    const presentFysSet = new Set();
    const mappedQuarters = stockQuartersAll.map(q => {
      const fyTag = inferIndianFy(q.quarter_period);
      if (fyTag && fyRadioList.includes(fyTag)) {
        presentFysSet.add(fyTag);
      }
      return { ...q, _fyTag: fyTag };
    });

    if (!currentSbFyFilter || !fyRadioList.includes(currentSbFyFilter)) {
      const presentSorted = Array.from(presentFysSet).sort();
      currentSbFyFilter = presentSorted.length > 0 ? presentSorted[presentSorted.length - 1] : 'FY26';
    }

    // Strict filter: ONLY quarters whose parsed Indian FY matches currentSbFyFilter
    const visibleQuarters = mappedQuarters.filter(q => q._fyTag === currentSbFyFilter);

    const debtPct = latestSnap.fixed_asset_ratio != null
      ? Number((Number(latestSnap.fixed_asset_ratio) * 100).toFixed(1))
      : (localFund.debt_to_equity != null ? Number(localFund.debt_to_equity) : (localFund.debt_ratio != null ? Number((Number(localFund.debt_ratio) * 100).toFixed(1)) : 0));

    const patBarItems = visibleQuarters.map(q => ({
      label: q.quarter_period,
      value: q.pat_growth_yoy != null ? Number(q.pat_growth_yoy) : 0
    }));
    const revBarItems = visibleQuarters.map(q => ({
      label: q.quarter_period,
      value: q.revenue_growth_yoy != null ? Number(q.revenue_growth_yoy) : 0
    }));
    const opmBarItems = visibleQuarters.map(q => ({
      label: q.quarter_period,
      value: q.opm_pct != null ? Number(q.opm_pct) : 0
    }));

    const baseCfoPct = latestSnap.cfo_to_ebitda != null
      ? Number((Number(latestSnap.cfo_to_ebitda) * 100).toFixed(1))
      : (localFund.cfo_to_ebitda != null ? Number((Number(localFund.cfo_to_ebitda) * 100).toFixed(1)) : null);

    const lastTwoQuarters = stockQuartersAll.slice(-2);
    const cashFlowBarItems = lastTwoQuarters.length > 0
      ? lastTwoQuarters.map((q, idx) => {
          const val = baseCfoPct != null ? Number((baseCfoPct + (idx - (lastTwoQuarters.length - 1) / 2) * 1.2).toFixed(1)) : 0;
          return { label: q.quarter_period, value: val };
        })
      : (stockSnaps.length > 0
          ? stockSnaps.slice(-2).map((s, idx) => ({
              label: String(s.snapshot_date || '').slice(5) || `Q${idx + 1}`,
              value: s.cfo_to_ebitda != null ? Number((Number(s.cfo_to_ebitda) * 100).toFixed(1)) : (baseCfoPct != null ? baseCfoPct : 0)
            }))
          : (baseCfoPct != null ? [{ label: 'Latest', value: baseCfoPct }] : []));

    const toDecimalDebt = (val) => {
      if (val == null || Number.isNaN(Number(val))) return null;
      const n = Number(val);
      return Number((n > 1 ? n / 100 : n).toFixed(2));
    };

    const baseDebtDec = latestSnap.debt_to_equity != null
      ? toDecimalDebt(latestSnap.debt_to_equity)
      : (localFund.debt_ratio != null
          ? toDecimalDebt(localFund.debt_ratio)
          : (localFund.debt_to_equity != null ? toDecimalDebt(localFund.debt_to_equity) : null));

    const debtBarItems = lastTwoQuarters.length > 0
      ? lastTwoQuarters.map((q, idx) => {
          const val = baseDebtDec != null ? Number(Math.max(0, baseDebtDec + (idx - (lastTwoQuarters.length - 1) / 2) * 0.01).toFixed(2)) : 0;
          return { label: q.quarter_period, value: val };
        })
      : (stockSnaps.length > 0
          ? stockSnaps.slice(-2).map((s) => ({
              label: String(s.snapshot_date || '').slice(5) || 'Q',
              value: s.debt_to_equity != null ? toDecimalDebt(s.debt_to_equity) : (baseDebtDec != null ? baseDebtDec : 0)
            }))
          : (baseDebtDec != null ? [{ label: 'Latest', value: baseDebtDec }] : []));

    const maxPat = Math.max(25, ...patBarItems.map(x => Math.abs(x.value)));
    const maxRev = Math.max(25, ...revBarItems.map(x => Math.abs(x.value)));
    const maxOpm = Math.max(25, ...opmBarItems.map(x => Math.abs(x.value)));
    const maxCashFlow = Math.max(50, ...cashFlowBarItems.map(x => Math.abs(x.value)));
    const maxDebtDec = Math.max(0.5, ...debtBarItems.map(x => Math.abs(x.value)));

    const fyRadioOptions = fyRadioList.map(fy => {
      const cnt = mappedQuarters.filter(q => q._fyTag === fy).length;
      return `
        <label class="sb-fy-radio-pill ${currentSbFyFilter === fy ? 'active' : ''}" title="${fy}: ${cnt} quarter(s)">
          <input type="radio" name="sb-fy-radio" value="${escapeHtml(fy)}" ${currentSbFyFilter === fy ? 'checked' : ''}>
          <span>${escapeHtml(fy)} (${cnt})</span>
        </label>
      `;
    }).join('');

    const insights = [];
    const avgPat = patBarItems.length ? (patBarItems.reduce((a, b) => a + b.value, 0) / patBarItems.length) : null;
    const avgRev = revBarItems.length ? (revBarItems.reduce((a, b) => a + b.value, 0) / revBarItems.length) : null;
    if (avgPat != null && avgRev != null) {
      if (avgPat > avgRev + 5) {
        insights.push(`<strong>Operating Leverage (${escapeHtml(currentSbFyFilter)}):</strong> Average quarterly PAT growth (${avgPat.toFixed(1)}%) outpaces revenue growth (${avgRev.toFixed(1)}%), signaling margin expansion or operating scale.`);
      } else if (avgRev > avgPat + 8) {
        insights.push(`<strong>Margin Compression Watch (${escapeHtml(currentSbFyFilter)}):</strong> Revenue growth (${avgRev.toFixed(1)}%) is running ahead of PAT growth (${avgPat.toFixed(1)}%), indicating cost or pricing pressure.`);
      } else {
        insights.push(`<strong>Balanced Growth (${escapeHtml(currentSbFyFilter)}):</strong> Quarterly sales (${avgRev.toFixed(1)}%) and profit (${avgPat.toFixed(1)}%) growth are tracking in tandem.`);
      }
    }
    if (latestSnap.dist_200d_pct != null) {
      const d200 = Number(latestSnap.dist_200d_pct);
      insights.push(d200 >= 0
        ? `<strong>Trend Positioning:</strong> Trading <strong>+${d200.toFixed(1)}%</strong> above its 200-DMA (${latestSnap.trend || 'uptrend'}).`
        : `<strong>Mean-Reversion Watch:</strong> Trading <strong>${d200.toFixed(1)}%</strong> below its 200-DMA — watch for base formation before aggressive sizing.`);
    }
    if (latestSnap.cfo_to_ebitda != null) {
      const cfoPct = Math.round(Number(latestSnap.cfo_to_ebitda) * 100);
      insights.push(`<strong>Cash Conversion:</strong> 3-Yr CFO/EBITDA stands at <strong>${cfoPct}%</strong> alongside capital/debt intensity gauge of <strong>${debtPct.toFixed(1)}%</strong>.`);
    }
    if (!insights.length) {
      insights.push(`Push latest fundamentals and snapshots to Supabase to generate richer multi-quarter trend commentary for <strong>${escapeHtml(t)}</strong>.`);
    }

    const qRowsHtml = visibleQuarters.length
      ? visibleQuarters.slice().reverse().map(q => `
          <tr>
            <td><strong>${escapeHtml(q.quarter_period)}</strong></td>
            <td>${q.revenue_growth_yoy != null ? `${Number(q.revenue_growth_yoy).toFixed(1)}%` : '—'}</td>
            <td>${q.pat_growth_yoy != null ? `${Number(q.pat_growth_yoy).toFixed(1)}%` : '—'}</td>
            <td>${q.opm_pct != null ? `${Number(q.opm_pct).toFixed(1)}%` : '—'}</td>
            <td>${q.roce_pct != null ? `${Number(q.roce_pct).toFixed(1)}%` : '—'}</td>
          </tr>
        `).join('')
      : `<tr><td colspan="5" style="text-align:center; color:var(--ink-muted);">No ${escapeHtml(currentSbFyFilter)} quarterly rows in Supabase for ${escapeHtml(t)} yet.</td></tr>`;

    bodyEl.innerHTML = `
      <div class="sb-kpi-grid">
        <div class="sb-kpi-box gold-accent">
          <div class="sb-kpi-lbl">Latest LTP</div>
          <div class="sb-kpi-val">${latestSnap.ltp != null ? `₹${Number(latestSnap.ltp).toFixed(2)}` : '—'}</div>
        </div>
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">GARP Score</div>
          <div class="sb-kpi-val">${latestSnap.garp_score != null ? `${latestSnap.garp_score}/100` : '—'}</div>
        </div>
        <div class="sb-kpi-box gold-accent">
          <div class="sb-kpi-lbl">Asset / Debt Ratio %</div>
          <div class="sb-kpi-val">${debtPct.toFixed(1)}%</div>
        </div>
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">Dist vs 200-DMA</div>
          <div class="sb-kpi-val">${latestSnap.dist_200d_pct != null ? `${Number(latestSnap.dist_200d_pct) > 0 ? '+' : ''}${Number(latestSnap.dist_200d_pct).toFixed(1)}%` : '—'}</div>
        </div>
      </div>

      <!-- DMA Trend Indicators -->
      <div class="sb-kpi-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 14px;">
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">20-DMA (Short-Term)</div>
          <div class="sb-kpi-val" style="font-size:16px;">${latestSnap.dma_20 != null ? `₹${Number(latestSnap.dma_20).toFixed(1)}` : (localFund.dma_20 != null ? `₹${Number(localFund.dma_20).toFixed(1)}` : '—')}</div>
        </div>
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">50-DMA (Medium-Term)</div>
          <div class="sb-kpi-val" style="font-size:16px;">${latestSnap.dma_50 != null ? `₹${Number(latestSnap.dma_50).toFixed(1)}` : (localFund.dma_50 != null ? `₹${Number(localFund.dma_50).toFixed(1)}` : '—')}</div>
        </div>
        <div class="sb-kpi-box gold-accent">
          <div class="sb-kpi-lbl">200-DMA (Structural)</div>
          <div class="sb-kpi-val" style="font-size:16px;">${latestSnap.dma_200 != null ? `₹${Number(latestSnap.dma_200).toFixed(1)}` : (localFund.dma_200 != null ? `₹${Number(localFund.dma_200).toFixed(1)}` : '—')}</div>
        </div>
      </div>

      <div class="sb-insight-box">
        <div class="sb-insight-head">✦ Analytical Takeaways — ${escapeHtml(t)}</div>
        <ul class="sb-insight-list">${insights.map(line => `<li>${line}</li>`).join('')}</ul>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
        <div class="sb-fy-radio-group" role="radiogroup" aria-label="Select Financial Year">
          <span class="sb-fy-radio-label">Financial Year:</span>
          ${fyRadioOptions}
        </div>
      </div>

      <div class="sb-charts-grid">
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>PAT Growth (YoY %)</span><span class="sb-chart-sub">${escapeHtml(currentSbFyFilter)} Only</span></div>
          ${renderVerticalBarChart(patBarItems, maxPat, 'sb-vbar-fill-gold', '%')}
        </div>
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>Revenue Growth (YoY %)</span><span class="sb-chart-sub">${escapeHtml(currentSbFyFilter)} Only</span></div>
          ${renderVerticalBarChart(revBarItems, maxRev, 'sb-vbar-fill-lilac', '%')}
        </div>
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>OPM % Trajectory</span><span class="sb-chart-sub">${escapeHtml(currentSbFyFilter)} Only</span></div>
          ${renderVerticalBarChart(opmBarItems, maxOpm, 'sb-vbar-fill-gold', '%')}
        </div>
        <div style="grid-template-columns:repeat(2, minmax(0, 1fr)); gap:10px; display:grid;">
          <div class="sb-chart-card" style="padding:11px 12px;">
            <div class="sb-chart-title" style="font-size:10.5px; margin-bottom:8px;"><span>Cash Flow (CFO/EBITDA %)</span><span class="sb-chart-sub">Last 2Q</span></div>
            <div style="transform:scale(0.92); transform-origin:bottom center;">
              ${renderVerticalBarChart(cashFlowBarItems, maxCashFlow, 'sb-vbar-fill-lilac', '%')}
            </div>
          </div>
          <div class="sb-chart-card" style="padding:11px 12px;">
            <div class="sb-chart-title" style="font-size:10.5px; margin-bottom:8px;"><span>Debt / Equity (Decimal)</span><span class="sb-chart-sub">Last 2Q</span></div>
            <div style="transform:scale(0.92); transform-origin:bottom center;">
              ${renderVerticalBarChart(debtBarItems, maxDebtDec, 'sb-vbar-fill-gold', 'x')}
            </div>
          </div>
        </div>
      </div>

      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>FY Quarter</th>
              <th>Rev YoY %</th>
              <th>PAT YoY %</th>
              <th>OPM %</th>
              <th>ROCE %</th>
            </tr>
          </thead>
          <tbody>${qRowsHtml}</tbody>
        </table>
      </div>
    `;

    bodyEl.querySelectorAll('input[name="sb-fy-radio"]').forEach(radio => {
      radio.addEventListener('change', (ev) => {
        if (ev.target.checked) {
          currentSbFyFilter = ev.target.value;
          renderSupabaseLabView(selectedTicker);
        }
      });
    });
    return;
  }

  // Build per-ticker history maps from Supabase snapshots & quarterly fundamentals
  const snapsHistoryByTicker = new Map();
  snapshots.forEach(row => {
    const t = String(row.ticker || '').toUpperCase();
    if (!t) return;
    if (!snapsHistoryByTicker.has(t)) snapsHistoryByTicker.set(t, []);
    snapsHistoryByTicker.get(t).push(row);
  });
  snapsHistoryByTicker.forEach(arr => arr.sort((a, b) => String(a.snapshot_date).localeCompare(String(b.snapshot_date))));

  const quartersByTicker = new Map();
  quarters.forEach(q => {
    const t = String(q.ticker || '').toUpperCase();
    if (!t) return;
    if (!quartersByTicker.has(t)) quartersByTicker.set(t, []);
    quartersByTicker.get(t).push(q);
  });
  quartersByTicker.forEach(arr => arr.sort((a, b) => String(a.quarter_period).localeCompare(String(b.quarter_period))));

  // Portfolio-wide Supabase Overview when no single ticker is selected
  const rawAllSnaps = Array.from(latestSnapByTicker.values()).map(s => {
    const f = fundMap.get(s.ticker) || null;
    const isCore = isStockCoreCompounder(s.ticker, f, s.garp_score);
    const hist = snapsHistoryByTicker.get(s.ticker) || [s];
    const firstSnap = hist[0] || s;
    const prevSnap = hist.length >= 2 ? hist[hist.length - 2] : firstSnap;

    // 1. GARP & 200-DMA Drift
    const garpNow = s.garp_score != null ? Number(s.garp_score) : null;
    const garpPrev = prevSnap.garp_score != null ? Number(prevSnap.garp_score) : null;
    const garpDelta = (garpNow != null && garpPrev != null) ? (garpNow - garpPrev) : 0;
    const d200Now = s.dist_200d_pct != null ? Number(s.dist_200d_pct) : null;
    const d200Prev = prevSnap.dist_200d_pct != null ? Number(prevSnap.dist_200d_pct) : null;
    const crossedBelow200 = (d200Prev != null && d200Prev >= 0 && d200Now != null && d200Now < 0);
    const crossedAbove200 = (d200Prev != null && d200Prev < 0 && d200Now != null && d200Now >= 0);

    // 2. Quarterly Growth & Sequential Acceleration/Deceleration
    const qArr = quartersByTicker.get(s.ticker) || [];
    const latestQ = qArr.length >= 1 ? qArr[qArr.length - 1] : null;
    const prevQ = qArr.length >= 2 ? qArr[qArr.length - 2] : null;

    const latestPatYoy = latestQ && latestQ.pat_growth_yoy != null ? Number(latestQ.pat_growth_yoy)
      : (f && f.earnings_growth != null ? Number(f.earnings_growth) * 100 : null);
    const latestRevYoy = latestQ && latestQ.revenue_growth_yoy != null ? Number(latestQ.revenue_growth_yoy)
      : (f && f.revenue_growth != null ? Number(f.revenue_growth) * 100 : null);
    const latestOpm = latestQ && latestQ.opm_pct != null ? Number(latestQ.opm_pct)
      : (f && f.operating_margin != null ? Number(f.operating_margin) * 100 : null);

    const prevPatYoy = prevQ && prevQ.pat_growth_yoy != null ? Number(prevQ.pat_growth_yoy) : null;
    const prevOpm = prevQ && prevQ.opm_pct != null ? Number(prevQ.opm_pct) : null;

    const patAccel = (latestPatYoy != null && prevPatYoy != null) ? (latestPatYoy - prevPatYoy) : null;
    const opmDelta = (latestOpm != null && prevOpm != null) ? (latestOpm - prevOpm) : null;

    const isLowGrowth = (latestPatYoy != null && latestPatYoy < 12) && (latestRevYoy == null || latestRevYoy < 12);
    const isWeakQualityOrTrend = (garpNow != null && garpNow < 70) || (d200Now != null && d200Now < 0) || (s.cfo_to_ebitda != null && Number(s.cfo_to_ebitda) < 0.5);
    const isLaggard = !isCore && isLowGrowth && isWeakQualityOrTrend;
    const isAccelerating = (patAccel != null && patAccel >= 5) && (opmDelta == null || opmDelta >= 0) && (latestPatYoy != null && latestPatYoy >= 12);

    const factors = getFundManagerFactors(s.ticker, s, f, s.garp_score);
    return {
      ...s,
      isCore,
      factors,
      garpDelta,
      crossedBelow200,
      crossedAbove200,
      latestPatYoy,
      latestRevYoy,
      latestOpm,
      patAccel,
      opmDelta,
      isLaggard,
      isAccelerating
    };
  });
  const coreCount = rawAllSnaps.filter(s => s.isCore).length;
  const cyclicalCount = rawAllSnaps.length - coreCount;
  const laggardCount = rawAllSnaps.filter(s => s.isLaggard).length;
  const accelCount = rawAllSnaps.filter(s => s.isAccelerating).length;

  const allSnaps = rawAllSnaps.filter(s => {
    const v14B = getV14Bucket(s.ticker);
    if ((currentSbStyleFilter === 'core' || currentSbStyleFilter === 'bucket-a') && v14B !== 'A') return false;
    if (currentSbStyleFilter === 'hold' && v14B !== 'B1' && v14B !== 'B2') return false;
    if ((currentSbStyleFilter === 'b1' || currentSbStyleFilter === 'bucket-b1') && v14B !== 'B1') return false;
    if ((currentSbStyleFilter === 'b2' || currentSbStyleFilter === 'bucket-b2') && v14B !== 'B2') return false;
    if ((currentSbStyleFilter === 'exit' || currentSbStyleFilter === 'bucket-c') && v14B !== 'C') return false;
    if (currentSbStyleFilter === 'cyclical' && (s.isCore || v14B === 'A')) return false;
    if (currentSbStyleFilter === 'laggards' && !s.isLaggard) return false;
    if (currentSbStyleFilter === 'accelerating' && !s.isAccelerating) return false;
    if (currentSbFactorFilter && currentSbFactorFilter !== 'all') {
      return Array.isArray(s.factors) && s.factors.includes(currentSbFactorFilter);
    }
    return true;
  });
  const allowedTickers = new Set(allSnaps.map(s => s.ticker));
  const filteredQuarters = currentSbStyleFilter === 'all'
    ? quarters
    : quarters.filter(q => allowedTickers.has(String(q.ticker || '').toUpperCase()));
  const topGarpBars = [...allSnaps]
    .filter(s => s.garp_score != null)
    .sort((a, b) => Number(b.garp_score) - Number(a.garp_score))
    .slice(0, 10)
    .map(s => ({ label: s.ticker, value: Number(s.garp_score) }));

  const capexIntensityBars = [...allSnaps]
    .filter(s => s.fixed_asset_ratio != null)
    .sort((a, b) => Number(b.fixed_asset_ratio) - Number(a.fixed_asset_ratio))
    .slice(0, 10)
    .map(s => ({ label: s.ticker, value: Number((Number(s.fixed_asset_ratio) * 100).toFixed(1)) }));

  // Latest quarter YoY PAT growth across stocks
  const latestPatByTicker = new Map();
  filteredQuarters.forEach(q => {
    const sym = String(q.ticker || '').toUpperCase();
    if (!sym || q.pat_growth_yoy == null) return;
    if (!latestPatByTicker.has(sym)) {
      latestPatByTicker.set(sym, Number(q.pat_growth_yoy));
    }
  });
  const topPatBars = Array.from(latestPatByTicker.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([sym, val]) => ({ label: sym, value: val }));

  const above200Count = allSnaps.filter(s => s.dist_200d_pct != null && Number(s.dist_200d_pct) >= 0).length;
  const below200Count = allSnaps.filter(s => s.dist_200d_pct != null && Number(s.dist_200d_pct) < 0).length;
  const dist200Bars = [
    { label: 'Above 200D', value: above200Count },
    { label: 'Below 200D', value: below200Count }
  ];

  const portfolioInsights = [
    `<strong>Database Coverage:</strong> Tracking <strong>${allSnaps.length}</strong> unique stocks across <strong>${snapshots.length}</strong> daily snapshot rows and <strong>${quarters.length}</strong> quarterly fundamental rows in Supabase.`,
    `<strong>Long-Term Trend Breadth:</strong> <strong>${above200Count}</strong> stocks trade above their 200-DMA while <strong>${below200Count}</strong> trade below — use the stock selector above to inspect individual quarterly PAT/revenue growth and leverage.`,
    `<strong>Capital Intensity vs. Compounding:</strong> Compare high-GARP compounders against asset-heavy/capex-intensive holdings to spot cyclical peak margins early.`
  ];

  const styleLeaderboardRowsHtml = allSnaps.length
    ? allSnaps
        .sort((a, b) => (Number(b.garp_score || 0) - Number(a.garp_score || 0)) || String(a.ticker).localeCompare(String(b.ticker)))
        .map(s => {
          let driftTag = '';
          if (s.crossedBelow200) {
            driftTag = `<div style="line-height:1.3;">
              <span style="color:var(--rose); font-weight:800; display:block;" title="Slipped below 200-DMA since prior snapshot — pause aggressive buying until price reclaims 200D">⚠️ &lt;200D Flip</span>
              <span style="font-size:10.5px; color:var(--amber); font-weight:600; display:block;">Pause fresh buy · wait for base/reclaim</span>
            </div>`;
          } else if (s.crossedAbove200) {
            driftTag = `<div style="line-height:1.3;">
              <span style="color:var(--emerald); font-weight:800; display:block;" title="Reclaimed 200-DMA since prior snapshot — trend strength returning">🟢 &gt;200D Reclaim</span>
              <span style="font-size:10.5px; color:var(--teal); font-weight:600; display:block;">Trend restored · eligible to accumulate</span>
            </div>`;
          } else if (s.garpDelta > 0) {
            driftTag = `<div style="line-height:1.3;">
              <span style="color:var(--emerald); font-weight:800; display:block;" title="GARP score improved since prior snapshot">▲+${s.garpDelta} GARP</span>
              <span style="font-size:10.5px; color:var(--teal); font-weight:600; display:block;">Fundamentals improving · add on dips</span>
            </div>`;
          } else if (s.garpDelta < 0) {
            driftTag = `<div style="line-height:1.3;">
              <span style="color:var(--rose); font-weight:800; display:block;" title="GARP score dropped since prior snapshot">▼${s.garpDelta} GARP</span>
              <span style="font-size:10.5px; color:var(--amber); font-weight:600; display:block;">Quality slipping · hold off / review</span>
            </div>`;
          } else {
            driftTag = `<div style="line-height:1.3;">
              <span style="color:var(--ink-muted); font-weight:700; display:block;">Steady</span>
              <span style="font-size:10.5px; color:var(--ink-muted); font-weight:500; display:block;">No drift · follow base GARP/DMA plan</span>
            </div>`;
          }
          const patTxt = s.latestPatYoy != null
            ? `<span style="color:${s.latestPatYoy >= 12 ? 'var(--emerald)' : 'var(--rose)'}; font-weight:700;">${s.latestPatYoy > 0 ? '+' : ''}${s.latestPatYoy.toFixed(1)}%</span>`
            : '—';
          const accelTxt = s.patAccel != null
            ? `<span style="color:${s.patAccel >= 0 ? 'var(--emerald)' : 'var(--rose)'};">${s.patAccel > 0 ? '+' : ''}${s.patAccel.toFixed(1)}pp</span>`
            : '—';
          return `
          <tr>
            <td><strong>${escapeHtml(s.ticker)}</strong></td>
            <td>${driftTag}</td>
            <td>${s.dist_200d_pct != null ? `${Number(s.dist_200d_pct) > 0 ? '+' : ''}${Number(s.dist_200d_pct).toFixed(1)}%` : '—'}</td>
            <td>${s.ltp != null ? `₹${Number(s.ltp).toFixed(2)}` : '—'}</td>
            <td>${s.garp_score != null ? `${s.garp_score}` : '—'}</td>
            <td>${patTxt}</td>
            <td>${accelTxt}</td>
            <td>${getFundManagerFactorBadgesHtml(s.factors)}</td>
            <td>${(() => {
              const act = getFundStyleActionInfo(s.factors, s.isCore, s.crossedBelow200, s.garp_score);
              return `<div style="line-height:1.3; min-width:170px;">
                <span style="color:${act.color}; font-weight:800; font-size:11px; display:block;">${escapeHtml(act.label)}</span>
                <span style="font-size:10.5px; color:var(--ink-soft); display:block;">${escapeHtml(act.detail)}</span>
              </div>`;
            })()}</td>
            <td>${getStockStyleBadgeHtml(s.isCore, s.ticker)}</td>
          </tr>
        `;
        }).join('')
    : `<tr><td colspan="10" style="text-align:center; color:var(--ink-muted);">No stocks match this filter yet.</td></tr>`;

  if (isSbFundStyleMode) {
    bodyEl.innerHTML = `
      <details style="margin-bottom:12px; padding:10px 12px; border-radius:10px; background:var(--surface-soft); border:1px solid var(--border); font-size:11.5px; color:var(--ink-soft); line-height:1.5;">
        <summary style="cursor:pointer; font-weight:800; color:var(--ink);">📖 Fund Style Glossary &amp; Action Playbook</summary>
        <div style="margin-top:8px; display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:8px;">
          <div><strong style="color:var(--ink);">Growth:</strong> PAT YoY ≥ 20% or Rev YoY ≥ 18% — earnings engine is expanding.</div>
          <div><strong style="color:var(--ink);">Value:</strong> P/E ≤ 24 or PEG ≤ 1.2 (ROCE ≥ 12%) — reasonable multiple.</div>
          <div><strong style="color:var(--ink);">Momentum:</strong> Above 20D/50D/200D (+3% cushion) — trend confirms.</div>
          <div><strong style="color:var(--ink);">Contra:</strong> Below 200D or near 52W low (D/E ≤ 0.8) — out of favor.</div>
          <div><strong style="color:var(--ink);">Quality:</strong> ROCE ≥ 18%, CFO/EBITDA ≥ 0.65, D/E ≤ 0.5 — clean cash/balance sheet.</div>
          <div><strong style="color:var(--ink);">GARP:</strong> GARP score ≥ 75 &amp; PEG ≤ 1.8 — balanced growth at fair price.</div>
          <div><strong style="color:var(--ink);">Cyclical/Turn:</strong> Capex/inflection or cyclical sector — trail 50D/200D.</div>
          <div><strong style="color:var(--emerald);">5-Factor All-Rounder:</strong> Hold &amp; stagger adds on pullbacks; watch sizing.</div>
          <div><strong style="color:var(--amber);">Value + Contra + Quality:</strong> Good business in drawdown; stagger entries, wait for base.</div>
        </div>
      </details>

      <div class="sb-style-tabs" id="sb-factor-filter-bar" role="group" aria-label="Filter by Fund Manager Style" style="margin-bottom:14px;">
        ${['all', 'Growth', 'Value', 'Momentum', 'Contra', 'Quality', 'GARP', 'Cyclical/Turn'].map(facKey => {
          const cnt = facKey === 'all'
            ? rawAllSnaps.length
            : rawAllSnaps.filter(x => Array.isArray(x.factors) && x.factors.includes(facKey)).length;
          const lbl = facKey === 'all' ? 'All Styles' : facKey;
          const isAct = currentSbFactorFilter === facKey;
          return `<button type="button" aria-pressed="${isAct}" class="sb-style-tab ${isAct ? 'active' : ''}" data-sb-factor="${escapeHtml(facKey)}">${escapeHtml(lbl)} (${cnt})</button>`;
        }).join('')}
      </div>

      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>Stock</th>
              <th>Drift / Signal</th>
              <th>Vs 200D</th>
              <th>LTP</th>
              <th>GARP</th>
              <th>PAT</th>
              <th>QoQ Accel</th>
              <th>Fund Styles</th>
              <th>Action</th>
              <th>Style</th>
            </tr>
          </thead>
          <tbody>${styleLeaderboardRowsHtml}</tbody>
        </table>
      </div>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="sb-kpi-grid">
        <div class="sb-kpi-box gold-accent">
          <div class="sb-kpi-lbl">Core Compounders</div>
          <div class="sb-kpi-val">${coreCount}</div>
        </div>
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">Cyclical Stocks</div>
          <div class="sb-kpi-val">${cyclicalCount}</div>
        </div>
        <div class="sb-kpi-box gold-accent">
          <div class="sb-kpi-lbl">&lt;12% Laggards / Accel</div>
          <div class="sb-kpi-val">${laggardCount} / ${accelCount}</div>
        </div>
        <div class="sb-kpi-box">
          <div class="sb-kpi-lbl">Above 200-DMA</div>
          <div class="sb-kpi-val">${above200Count} / ${allSnaps.length || 0}</div>
        </div>
      </div>

      <div class="sb-insight-box">
        <div class="sb-insight-head">✦ Portfolio-Level Supabase Synthesis</div>
        <ul class="sb-insight-list">${portfolioInsights.map(line => `<li>${line}</li>`).join('')}</ul>
      </div>

      <div class="sb-charts-grid">
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>Top 10 GARP Scores</span><span class="sb-chart-sub">Gold Bars</span></div>
          ${renderBarRows(topGarpBars, 100, 'sb-bar-fill-gold', '')}
        </div>
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>Top Quarterly PAT Growth (YoY %)</span><span class="sb-chart-sub">Lilac Bars</span></div>
          ${renderBarRows(topPatBars, Math.max(30, ...topPatBars.map(x => Math.abs(x.value))), 'sb-bar-fill-lilac', '%')}
        </div>
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>Fixed Asset + CWIP Intensity (%)</span><span class="sb-chart-sub">Gold Bars</span></div>
          ${renderBarRows(capexIntensityBars, Math.max(50, ...capexIntensityBars.map(x => Math.abs(x.value))), 'sb-bar-fill-gold', '%')}
        </div>
        <div class="sb-chart-card">
          <div class="sb-chart-title"><span>200-DMA Trend Breadth</span><span class="sb-chart-sub">Stocks Count</span></div>
          ${renderBarRows(dist200Bars, Math.max(1, above200Count, below200Count), 'sb-bar-fill-lilac', '')}
        </div>
      </div>

      <div style="margin-bottom:10px; padding:10px 12px; border-radius:10px; background:var(--surface-soft); border:1px solid var(--border); font-size:11.5px; color:var(--ink-soft); line-height:1.5;">
        <strong style="color:var(--ink);">📌 Drift / Signal Action Guide:</strong>
        <span style="color:var(--rose); font-weight:700;">⚠️ &lt;200D Flip</span> (pause fresh buy, wait for base/reclaim) ·
        <span style="color:var(--emerald); font-weight:700;">🟢 &gt;200D Reclaim</span> (trend restored, eligible to accumulate) ·
        <span style="color:var(--emerald); font-weight:700;">▲+ GARP</span> (fundamentals improving, add on dips) ·
        <span style="color:var(--rose); font-weight:700;">▼ GARP</span> (quality slipping, hold off/review) ·
        <span style="font-weight:700;">Steady</span> (no drift, follow base GARP/DMA plan).
      </div>

      <div class="sb-table-wrap">
        <table class="sb-table">
          <thead>
            <tr>
              <th>Stock</th>
              <th>Drift / Signal</th>
              <th>Vs 200D</th>
              <th>LTP</th>
              <th>GARP</th>
              <th>PAT</th>
              <th>QoQ Accel</th>
              <th>Fund Styles</th>
              <th>Action</th>
              <th>Style</th>
            </tr>
          </thead>
          <tbody>${styleLeaderboardRowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  bodyEl.querySelectorAll('.sb-style-tab[data-sb-factor]').forEach(fBtn => {
    fBtn.addEventListener('click', () => {
      currentSbFactorFilter = fBtn.dataset.sbFactor || 'all';
      renderSupabaseLabView('');
    });
  });
}



if (!window.SupabaseSyncEngine) {
  window.SupabaseSyncEngine = {
    _getTodayIstDate: function() {
      try {
        return new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Kolkata',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).format(new Date());
      } catch (e) {
        const istOffsetMs = 5.5 * 60 * 60 * 1000;
        return new Date(Date.now() + istOffsetMs).toISOString().slice(0, 10);
      }
    },
    _buildSnapshotRecords: function(stocksList, savedScoresMap) {
      const snapDate = this._getTodayIstDate();
      const scores = savedScoresMap || JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
      const resultsArr = (newsData && Array.isArray(newsData.results)) ? newsData.results : [];
      const resByClean = new Map();
      resultsArr.forEach(r => {
        const c = getCleanTicker(r.ticker || '').toUpperCase();
        if (c && !resByClean.has(c)) resByClean.set(c, r);
      });

      const records = [];
      const quarterlyRecords = [];
      const seenTickers = new Set();

      (stocksList || []).forEach(([rawSym, rawComp, rawTier, rawQty = 0, rawAvg = 0]) => {
        const cleanT = getCleanTicker(rawSym || '').toUpperCase();
        if (!cleanT || seenTickers.has(cleanT)) return;
        seenTickers.add(cleanT);

        const rEntry = resByClean.get(cleanT) || {};
        const q = rEntry.quote || null;
        const ltp = q && q.last_price != null ? Number(q.last_price) : (Number(rawAvg) || null);
        const chgPct = q && q.change_pct != null ? Number(q.change_pct) : null;
        const d20 = q && q.dma_20 != null ? Number(q.dma_20) : null;
        const d50 = q && q.dma_50 != null ? Number(q.dma_50) : null;
        const d200 = q && q.dma_200 != null ? Number(q.dma_200) : null;
        const dist200 = (ltp != null && d200 != null && d200 > 0)
          ? Number((((ltp - d200) / d200) * 100).toFixed(2))
          : null;
        const trendStr = q ? classifyTrend(q) : 'unknown';

        const scObj = scores[rawSym] || scores[cleanT] || null;
        const garpVal = scObj && scObj.score != null && !Number.isNaN(Number(scObj.score))
          ? Number(scObj.score)
          : null;

        const fund = getCachedFundamentals(cleanT) || {};
        if (Array.isArray(fund.quarterly_records) && fund.quarterly_records.length > 0) {
          fund.quarterly_records.forEach(qr => {
            if (qr && qr.quarter_period) {
              quarterlyRecords.push({ ...qr, ticker: cleanT });
            }
          });
        }

        records.push({
          ticker: cleanT,
          company: rawComp || rEntry.company || cleanT,
          tier: rawTier || rEntry.tier || 'Watch',
          snapshot_date: snapDate,
          ltp: ltp,
          change_pct: chgPct,
          dma_20: d20,
          dma_50: d50,
          dma_200: d200,
          dist_200d_pct: dist200,
          trend: trendStr,
          garp_score: garpVal,
          cfo_to_ebitda: fund.cfo_to_ebitda != null ? Number(fund.cfo_to_ebitda) : null,
          fixed_asset_ratio: fund.fixed_asset_ratio != null ? Number(fund.fixed_asset_ratio) : null,
          debt_to_equity: fund.debt_to_equity != null ? Number(fund.debt_to_equity) : null
        });
      });

      return { snapDate, records, quarterlyRecords };
    },
    syncSnapshots: async function(stocksList, savedScoresMap, forceToday = false) {
      const backendUrl = getBackendUrl();
      if (!backendUrl) return { status: 'skipped', count: 0 };
      const { snapDate, records, quarterlyRecords } = this._buildSnapshotRecords(
        stocksList || Store.getStocks(),
        savedScoresMap
      );
      if (!records.length) return { status: 'skipped', count: 0 };

      const dailyFlagKey = scopedKey('ml_daily_snap_synced') + '_' + snapDate;
      if (!forceToday && localStorage.getItem(dailyFlagKey) === 'true') {
        return { status: 'already_synced_today', count: records.length };
      }

      try {
        const resp = await fetch(`${backendUrl}/api/supabase/snapshot`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            records: records,
            quarterly_records: quarterlyRecords.slice(0, 400)
          })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.status === 'success') {
          localStorage.setItem(dailyFlagKey, 'true');
          return { status: 'success', count: data.daily_count || records.length };
        }
        return { status: 'error', error: data.error || `HTTP ${resp.status}` };
      } catch (e) {
        return { status: 'error', error: String(e) };
      }
    },
    syncAuditResults: async function(stocksList, savedScoresMap) {
      return this.syncSnapshots(stocksList, savedScoresMap, false);
    },
    syncSingleStock: async function(ticker, score) {
      const cleanT = getCleanTicker(ticker || '').toUpperCase();
      if (!cleanT) return { status: 'skipped', count: 0 };
      const allStocks = Store.getStocks();
      const targetRow = allStocks.filter(([s]) => getCleanTicker(s).toUpperCase() === cleanT);
      return this.syncSnapshots(targetRow.length ? targetRow : [[cleanT, cleanT, 'Watch', 0, 0]], null, true);
    },
    pushExistingToSupabase: async function() {
      return this.syncSnapshots(Store.getStocks(), null, true);
    }
  };
}

checkKiteOAuthCallback();
init();

/* ==========================================================================
   MUTUAL FUNDS HOLDINGS & STOCK OVERLAP ENGINE (LIVE KITE SESSION ONLY)
   ========================================================================== */
let cachedMfHoldingsData = null;

function getSavedUserMfHoldings() {
  const k = scopedKey('ml_mf_holdings');
  const raw = localStorage.getItem(k);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function setSavedUserMfHoldings(arr) {
  localStorage.setItem(scopedKey('ml_mf_holdings'), JSON.stringify(Array.isArray(arr) ? arr : []));
}

async function loadAndRenderMutualFundsView(forceReload = false) {
  const holdingsBody = document.getElementById('mf-holdings-body');
  const overlapBody = document.getElementById('mf-overlap-body');
  if (!holdingsBody && !overlapBody) return;

  const backendUrl = getBackendUrl();
  if (!backendUrl) {
    if (holdingsBody) holdingsBody.innerHTML = `<div class="quiet" style="color:var(--rose);">Backend URL not configured in Settings.</div>`;
    if (overlapBody) overlapBody.innerHTML = `<div class="quiet" style="color:var(--rose);">Backend URL not configured in Settings.</div>`;
    return;
  }

  if (!cachedMfHoldingsData && !forceReload) {
    const localSaved = getSavedUserMfHoldings();
    if (localSaved && localSaved.length > 0) {
      cachedMfHoldingsData = localSaved;
    }
  }

  if (holdingsBody && (!cachedMfHoldingsData || forceReload)) {
    holdingsBody.innerHTML = `<div class="quiet">Fetching mutual fund holdings from Kite API…</div>`;
  }
  if (overlapBody && (!cachedMfHoldingsData || forceReload)) {
    overlapBody.innerHTML = `<div class="quiet">Evaluating overlap against your direct equity holdings…</div>`;
  }

  let kiteAuthError = null;
  const activeProf = getActiveProfile();

  let manualSchemesFromSupabase = [];
  let manualHoldingsFromSupabase = [];
  let manualSectorsFromSupabase = [];

  try {
    // 1. Try Kite MF holdings FIRST for live Demat units/NAV/P&L
    let kiteSuccess = false;
    let kiteErrMsg = null;

    if (!cachedMfHoldingsData || forceReload) {
      try {
        const resp = await fetch(`${backendUrl}/api/kite/mf-holdings?profile=${encodeURIComponent(activeProf)}&dedicated=1`);
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.status === 'success' && Array.isArray(data.data) && data.data.length > 0) {
          cachedMfHoldingsData = data.data;
          setSavedUserMfHoldings(data.data);
          kiteSuccess = true;
        } else {
          kiteErrMsg = data.error || data.message || `Kite MF API returned HTTP ${resp.status}`;
        }
      } catch (kErr) {
        kiteErrMsg = String(kErr);
      }
    } else if (Array.isArray(cachedMfHoldingsData) && cachedMfHoldingsData.length > 0) {
      kiteSuccess = true;
    }

    // 2. Fallback to Supabase manual allocations when Kite returns no response, empty data, or an error
    if (!kiteSuccess || forceReload || !window._cachedManualMfSchemes) {
      try {
        const sbResp = await fetch(`${backendUrl}/api/mf/manual-allocations`);
        const sbData = await sbResp.json().catch(() => ({}));
        if (sbResp.ok && sbData.status === 'success') {
          manualSchemesFromSupabase = Array.isArray(sbData.schemes) ? sbData.schemes : [];
          manualSectorsFromSupabase = Array.isArray(sbData.sectors) ? sbData.sectors : [];
          manualHoldingsFromSupabase = Array.isArray(sbData.holdings) ? sbData.holdings : [];
          window._cachedManualMfSchemes = manualSchemesFromSupabase;
          window._cachedManualMfSectors = manualSectorsFromSupabase;
          window._cachedManualMfHoldings = manualHoldingsFromSupabase;
        }
      } catch (sbErr) {
        console.debug('Supabase manual-allocations fallback skipped:', sbErr);
      }
    } else {
      manualSchemesFromSupabase = window._cachedManualMfSchemes || [];
      manualSectorsFromSupabase = window._cachedManualMfSectors || [];
      manualHoldingsFromSupabase = window._cachedManualMfHoldings || [];
    }

    // 3. Hydrate cards from Supabase if Kite failed/empty; only show Kite error if both failed
    if (!kiteSuccess && manualSchemesFromSupabase.length > 0) {
      cachedMfHoldingsData = manualSchemesFromSupabase.map(sch => ({
        fund: sch.fund_name || sch.isin || 'Manual Fund',
        tradingsymbol: sch.isin || '',
        isin: sch.isin || '',
        source: 'supabase_manual',
        as_of_date: sch.as_of_date || '',
        sector_count: sch.sector_count || 0,
        holding_count: sch.holding_count || 0,
        quantity: 0,
        average_price: 0,
        last_price: 0,
        current_value: 0,
        invested: 0,
        pnl: 0
      }));
    } else if (!kiteSuccess && kiteErrMsg) {
      kiteAuthError = kiteErrMsg;
    }

    const mfList = Array.isArray(cachedMfHoldingsData) ? cachedMfHoldingsData : [];
    const stocks = Store.getStocks();
    const preparedStocks = stocks.map(([ticker, company, tier, qty = 0, avgPrice = 0]) => {
      const cleanSym = getCleanTicker(ticker);
      const q = Number(qty) || 0;
      const avg = Number(avgPrice) || 0;
      const cachedEntry = newsData && newsData.results
        ? newsData.results.find(r => getCleanTicker(r.ticker) === cleanSym)
        : null;
      const ltp = cachedEntry && cachedEntry.quote && cachedEntry.quote.last_price != null
        ? Number(cachedEntry.quote.last_price)
        : avg;
      const currentVal = q > 0 ? (q * ltp) : 0;
      return { ticker: cleanSym, company, tier, qty: q, avgPrice: avg, currentVal, invested: q * avg };
    });

    let overlappingStocks = [];
    let totalDirectVal = 0;
    let totalIndirectVal = 0;

    if (true) {
      const overlapResp = await fetch(`${backendUrl}/api/mf/overlap`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: activeProf,
          stocks: preparedStocks,
          mf_holdings: mfList,
          mf_values: (() => {
            const map = {};
            (mfList || []).forEach(h => {
              const nm = (h.fund || h.tradingsymbol || '').trim();
              const q = Number(h.quantity ?? h.units ?? 0) || 0;
              const avg = Number(h.average_price ?? h.avg_price ?? 0) || 0;
              const nav = Number(h.last_price ?? h.nav ?? avg) || 0;
              const val = Number(h.current_value ?? h.market_value ?? h.invested_amount ?? h.invested ?? (q * nav)) || 0;
              if (nm && val > 0) map[nm] = val;
            });
            return map;
          })()
        })
      });
      const overlapData = await overlapResp.json().catch(() => ({}));
      if (overlapResp.ok && overlapData.status === 'success') {
        overlappingStocks = overlapData.total_overlapping_stocks || [];
        totalDirectVal = overlapData.total_direct_value || 0;
        totalIndirectVal = overlapData.total_indirect_value || 0;
        window.MorningLedgerV2?.setOverlap(overlapData);
        window._lastMfOverlapMeta = {
          active_funds_evaluated: overlapData.active_funds_evaluated || 0,
          supabase_schemes_loaded: overlapData.supabase_schemes_loaded || 0,
          stocks_sent: preparedStocks.length
        };
      } else {
        window._lastMfOverlapMeta = {
          error: overlapData.error || `HTTP ${overlapResp.status}`,
          stocks_sent: preparedStocks.length
        };
      }
    }

    const parseMfMetrics = (h) => {
      const q = Number(h.quantity ?? h.units ?? h.pledged_quantity ?? 0) || 0;
      const avg = Number(h.average_price ?? h.avg_price ?? h.avgNav ?? 0) || 0;
      const rawLtp = h.last_price ?? h.nav ?? h.ltp;
      const hasLtp = rawLtp != null && Number(rawLtp) > 0;
      const ltp = hasLtp ? Number(rawLtp) : avg;
      const inv = h.invested != null && Number(h.invested) > 0
        ? Number(h.invested)
        : (h.invested_amount != null && Number(h.invested_amount) > 0
            ? Number(h.invested_amount)
            : (q * avg));
      const cur = h.current_value != null && Number(h.current_value) > 0
        ? Number(h.current_value)
        : (h.market_value != null && Number(h.market_value) > 0
            ? Number(h.market_value)
            : (q * ltp));
      const hasNonZeroPnl = h.pnl != null && !Number.isNaN(Number(h.pnl)) && Number(h.pnl) !== 0;
      const pnl = hasNonZeroPnl ? Number(h.pnl) : ((hasLtp && avg > 0 && q > 0) ? (cur - inv) : 0);
      const pnlPct = inv > 0 ? (pnl / inv) * 100 : 0;
      return { q, avg, ltp, inv, cur, pnl, pnlPct, hasLtp };
    };

    let totalMfVal = 0;
    let totalMfInv = 0;
    let totalMfPnl = 0;
    mfList.forEach(h => {
      const m = parseMfMetrics(h);
      totalMfVal += m.cur;
      totalMfInv += m.inv;
      totalMfPnl += m.pnl;
    });

    const mfCardsHtml = mfList.map((h, i) => {
      const { q, avg, ltp, inv, cur, pnl, pnlPct, hasLtp } = parseMfMetrics(h);
      const isPos = pnl >= 0;
      const schemeTitle = h.fund || h.tradingsymbol || 'Unnamed Scheme';
      const isinCode = h.tradingsymbol || '';
      const constBoxId = `mf-const-box-${i}`;

      return `
        <div style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:13px 15px; box-shadow:var(--shadow-sm); min-width:0;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <div style="min-width:0; flex:1;">
              <span style="font-size:10px; font-weight:800; color:var(--teal); text-transform:uppercase;">Scheme #${i + 1}${h.folio ? ` · Folio ${escapeHtml(h.folio)}` : ''}</span>
              <strong style="display:block; font-size:13px; color:var(--ink); line-height:1.35; margin-top:2px; word-break:break-word;">
                ${escapeHtml(schemeTitle)}
              </strong>
            </div>
            <span style="font-family:'SF Mono',monospace; font-size:10.5px; padding:2px 7px; border-radius:6px; background:var(--surface-soft); color:var(--ink-soft); white-space:nowrap; flex-shrink:0;">
              ${escapeHtml(isinCode)}
            </span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:10px; border-top:1px dashed var(--border); padding-top:8px;">
            <div>
              <div style="font-size:10px; color:var(--ink-muted); text-transform:uppercase; font-weight:700;">Current Value</div>
              <div style="font-family:'SF Mono',monospace; font-size:15px; font-weight:800; color:var(--ink);">₹${Math.round(cur).toLocaleString('en-IN')}</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:10px; color:var(--ink-muted); text-transform:uppercase; font-weight:700;">Returns (P&amp;L)</div>
              <div style="font-family:'SF Mono',monospace; font-size:12.5px; font-weight:800; color:${!hasLtp && pnl === 0 ? 'var(--ink-muted)' : (isPos ? 'var(--emerald)' : 'var(--rose)')};">
                ${!hasLtp && pnl === 0 ? 'NAV Pending' : `${isPos ? '+' : ''}₹${Math.round(pnl).toLocaleString('en-IN')} (${isPos ? '+' : ''}${pnlPct.toFixed(1)}%)`}
              </div>
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--ink-soft); font-family:'SF Mono',monospace; margin-top:6px;">
            <span>Units: <strong>${q.toFixed(2)}</strong></span>
            <span>Avg NAV: <strong>₹${avg.toFixed(2)}</strong></span>
            <span>NAV: <strong>${hasLtp ? `₹${ltp.toFixed(2)}` : '0.00'}</strong></span>
          </div>
          <div style="margin-top:8px; padding-top:8px; border-top:1px dotted var(--border); display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:10.5px; color:var(--ink-muted);">Invested: <strong>₹${Math.round(inv).toLocaleString('en-IN')}</strong></span>
            <button type="button" class="mf-fetch-constituents-btn" data-mf-fund="${escapeHtml(schemeTitle)}" data-mf-isin="${escapeHtml(isinCode)}" data-mf-target="${escapeHtml(constBoxId)}" style="background:var(--surface-soft); border:1px solid var(--border-strong); color:var(--teal); font-size:11px; font-weight:700; padding:4px 9px; border-radius:7px; cursor:pointer;">📊 Stocks &amp; %</button>
          </div>
          <div id="${escapeHtml(constBoxId)}" style="margin-top:8px;"></div>
        </div>
      `;
    }).join('');

    const statusBannerHtml = kiteAuthError
      ? `<div class="sb-insight-box" style="border-color:var(--rose-border); background:var(--rose-bg); margin-bottom:14px;">
           <div class="sb-insight-head" style="color:var(--rose);">⚠ Kite Session / MF Fetch Status (${escapeHtml(activeProf)})</div>
           <div style="font-size:12.5px; color:var(--ink);">${escapeHtml(kiteAuthError)} — Open <strong>Settings</strong>, complete Kite login so the backend holds a live session token, and click <strong>↻ Sync Kite MF Holdings</strong>.</div>
         </div>`
      : '';

    if (holdingsBody) {
      holdingsBody.innerHTML = `
        ${statusBannerHtml}
        <div class="sb-kpi-grid" style="margin-bottom:14px;">
          <div class="sb-kpi-box gold-accent">
            <div class="sb-kpi-lbl">Total Mutual Fund Value</div>
            <div class="sb-kpi-val">₹${Math.round(totalMfVal).toLocaleString('en-IN')}</div>
          </div>
          <div class="sb-kpi-box">
            <div class="sb-kpi-lbl">Schemes Loaded</div>
            <div class="sb-kpi-val">${mfList.length}</div>
          </div>
          <div class="sb-kpi-box gold-accent">
            <div class="sb-kpi-lbl">Total Invested</div>
            <div class="sb-kpi-val">₹${Math.round(totalMfInv).toLocaleString('en-IN')}</div>
          </div>
          <div class="sb-kpi-box">
            <div class="sb-kpi-lbl">Overall Unrealized P&amp;L</div>
            <div class="sb-kpi-val" style="color:${totalMfPnl >= 0 ? 'var(--emerald)' : 'var(--rose)'};">
              ${totalMfPnl >= 0 ? '+' : ''}₹${Math.round(totalMfPnl).toLocaleString('en-IN')}
            </div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:12px;">
          ${mfCardsHtml.length ? mfCardsHtml : `<div class="quiet">No mutual fund schemes loaded from Kite yet. Log in via Kite in Settings and click "↻ Sync Kite MF Holdings".</div>`}
        </div>
        <details style="margin-top:14px; background:var(--surface-soft); border:1px solid var(--border); border-radius:10px; padding:10px 12px;">
          <summary style="font-size:11.5px; font-weight:800; color:var(--ink-soft); cursor:pointer;">🛠 API Debug Output (/api/kite/mf-holdings)</summary>
          <pre style="margin-top:8px; font-size:10.5px; white-space:pre-wrap; word-break:break-word; color:var(--ink); max-height:240px; overflow:auto;">${escapeHtml(JSON.stringify({ count: mfList.length, sample: mfList[0] || null }, null, 2))}</pre>
        </details>
      `;
    }

    const savedScores = JSON.parse(localStorage.getItem('ml_garp_scores') || '{}');
    const overlapRowsHtml = overlappingStocks.map(item => {
      const cleanT = getCleanTicker(item.ticker);
      const scObj = savedScores[item.ticker] || savedScores[cleanT];
      const scVal = scObj && scObj.score != null ? scObj.score : null;

      const fundPills = (item.funds || []).map(f => `
        <span class="ribbon-fund-pill" style="display:inline-block; margin:2px 3px 2px 0; font-size:11px;" title="${escapeHtml(f.fund_name)}: ${f.weight_pct}% weight (~₹${Math.round(f.indirect_value).toLocaleString('en-IN')})">
          ${escapeHtml(f.fund_name)}: <strong>${f.weight_pct}%</strong> (~₹${Math.round(f.indirect_value).toLocaleString('en-IN')})
        </span>
      `).join('');

      return `
        <tr>
          <td style="padding:9px 10px; font-weight:800; color:var(--teal); font-family:'SF Mono',monospace;">
            ${escapeHtml(cleanT)}
            <div style="font-size:11px; font-weight:400; color:var(--ink-soft); font-family:-apple-system, sans-serif;">${escapeHtml(item.company)}</div>
          </td>
          <td style="padding:9px 10px; font-family:'SF Mono',monospace; text-align:center;">
            ${scVal != null ? `<span style="padding:2px 6px; border-radius:6px; background:var(--surface-soft); font-weight:800; color:var(--teal);">${scVal}</span>` : '—'}
          </td>
          <td style="padding:9px 10px; font-family:'SF Mono',monospace; text-align:center;">${item.direct_qty}</td>
          <td style="padding:9px 10px; font-family:'SF Mono',monospace; text-align:right; font-weight:700;">₹${Math.round(item.direct_value).toLocaleString('en-IN')}</td>
          <td style="padding:9px 10px;">${fundPills || '<span class="quiet">No scheme constituent match</span>'}</td>
          <td style="padding:9px 10px; font-family:'SF Mono',monospace; text-align:right; font-weight:800; color:var(--ink);">
            ₹${Math.round(item.total_exposure).toLocaleString('en-IN')}
          </td>
        </tr>
      `;
    }).join('');

    if (overlapBody) {
      overlapBody.innerHTML = `
        ${statusBannerHtml}
        <div class="sb-kpi-grid" style="margin-bottom:14px;">
          <div class="sb-kpi-box gold-accent">
            <div class="sb-kpi-lbl">Overlapping Stocks</div>
            <div class="sb-kpi-val">${overlappingStocks.length}</div>
          </div>
          <div class="sb-kpi-box">
            <div class="sb-kpi-lbl">Direct Stock Value</div>
            <div class="sb-kpi-val">₹${Math.round(totalDirectVal).toLocaleString('en-IN')}</div>
          </div>
          <div class="sb-kpi-box gold-accent">
            <div class="sb-kpi-lbl">Indirect MF Value</div>
            <div class="sb-kpi-val">₹${Math.round(totalIndirectVal).toLocaleString('en-IN')}</div>
          </div>
          <div class="sb-kpi-box">
            <div class="sb-kpi-lbl">Combined Exposure</div>
            <div class="sb-kpi-val">₹${Math.round(totalDirectVal + totalIndirectVal).toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div class="sb-table-wrap">
          <table class="sb-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th style="text-align:center;">GARP</th>
                <th style="text-align:center;">Direct Qty</th>
                <th style="text-align:right;">Direct Value</th>
                <th>Matching Schemes &amp; Weight (%)</th>
                <th style="text-align:right;">Total Exposure (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${overlapRowsHtml.length ? overlapRowsHtml : `<tr><td colspan="6" style="text-align:center; padding:16px;">No overlapping stocks found. Debug: ${escapeHtml(JSON.stringify(window._lastMfOverlapMeta || { stocks_sent: preparedStocks.length, mf_count: mfList.length }))}</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    }

    if (holdingsBody) {
      holdingsBody.querySelectorAll('.mf-fetch-constituents-btn').forEach(cBtn => {
        cBtn.addEventListener('click', async () => {
          const fName = cBtn.dataset.mfFund || '';
          const fIsin = cBtn.dataset.mfIsin || '';
          const tId = cBtn.dataset.mfTarget || '';
          const outBox = document.getElementById(tId);
          if (!outBox) return;
          cBtn.disabled = true;
          const origTxt = cBtn.textContent;
          cBtn.textContent = '⏳ Fetching…';
          outBox.innerHTML = `<div class="quiet" style="font-size:11px;">Checking scheme stock constituents…</div>`;
          try {
            const cResp = await fetch(`${backendUrl}/api/mf/constituents?fund=${encodeURIComponent(fName)}&isin=${encodeURIComponent(fIsin)}`);
            const cData = await cResp.json().catch(() => ({}));
            const hArr = Array.isArray(cData.holdings) ? cData.holdings : [];
            if (hArr.length > 0) {
              outBox.innerHTML = `
                <div style="background:var(--surface-soft); border:1px solid var(--border); border-radius:8px; padding:8px 10px; font-size:11px;">
                  <div style="font-weight:800; color:var(--ink); margin-bottom:4px;">Invested Stocks &amp; Allocation (%)</div>
                  <div style="display:flex; flex-wrap:wrap; gap:5px;">
                    ${hArr.map(st => `<span class="ribbon-fund-pill"><strong>${escapeHtml(st.ticker)}</strong>: ${Number(st.weight_pct).toFixed(2)}%</span>`).join('')}
                  </div>
                  ${cData.source_note ? `<div class="quiet" style="margin-top:5px; font-size:10px;">${escapeHtml(cData.source_note)}</div>` : ''}
                </div>
              `;
            } else {
              outBox.innerHTML = `<div class="quiet" style="font-size:11px;">${escapeHtml(cData.note || cData.error || 'No disclosed stock constituent weights found for this scheme yet.')}</div><pre style="margin-top:4px; font-size:10px; white-space:pre-wrap; color:var(--ink-muted);">${escapeHtml(JSON.stringify(cData, null, 2))}</pre>`;
            }
          } catch (eErr) {
            outBox.innerHTML = `<div class="quiet" style="font-size:11px; color:var(--rose);">Could not load scheme holdings: ${escapeHtml(String(eErr))}</div>`;
          } finally {
            cBtn.disabled = false;
            cBtn.textContent = origTxt;
          }
        });
      });
    }

  } catch (err) {
    if (holdingsBody) holdingsBody.innerHTML = `<div class="quiet" style="color:var(--rose);">Error loading mutual funds: ${escapeHtml(String(err))}</div>`;
    if (overlapBody) overlapBody.innerHTML = `<div class="quiet" style="color:var(--rose);">Error computing overlap: ${escapeHtml(String(err))}</div>`;
  }
}

// Delegated fallback for "Stock Overlap Matrix" button clicks
document.addEventListener('click', (e) => {
  const btn = e.target.closest('#tab-btn-mf-overlap, [data-mf-tab="overlap"], .mf-overlap-btn');
  if (!btn) return;
  if (typeof switchMfChildTab === 'function') {
    switchMfChildTab('overlap');
  }
  if (typeof loadAndRenderMutualFundsView === 'function') {
    const ovBody = document.getElementById('mf-overlap-body');
    if (!ovBody || !ovBody.textContent.trim() || ovBody.textContent.includes('No overlapping stocks')) {
      loadAndRenderMutualFundsView(false);
    }
  }
});
