// Enhanced service for groundwater data
// In a real implementation, this would connect to the actual INGRES database
// Now using real data scraping from INGRES website

import { IngresScraper } from './scraper/ingresScraper';

export type GroundwaterData = {
  state: string;
  recharge: string; // Billion Cubic Meters
  extraction: string; // Billion Cubic Meters
  status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited';
  trend: 'Improving' | 'Stable' | 'Declining';
  lastUpdated: string; // ISO date string
  stageOfExtraction: string; // Percentage
};

export type AssessmentUnitData = {
  name: string;
  type: 'Block' | 'Mandal' | 'Taluk' | 'District';
  recharge: string;
  extraction: string;
  stageOfExtraction: string;
  status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited';
  lastUpdated: string;
};

export type HistoricalData = {
  year: number;
  recharge: string;
  extraction: string;
  status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited';
  stageOfExtraction: string;
};

// Initialize scraper
const scraper = new IngresScraper();

// Previously mock data - now will be populated with real data
let stateDataCache: Record<string, GroundwaterData> = {};
let assessmentUnitsCache: Record<string, AssessmentUnitData[]> = {};
let historicalDataCache: Record<string, HistoricalData[]> = {};

// Cache expiration time (5 minutes)
const CACHE_EXPIRATION = 5 * 60 * 1000;
let lastCacheUpdate = 0;

// Refresh cache if needed
async function refreshCacheIfNeeded() {
  const now = Date.now();
  if (now - lastCacheUpdate > CACHE_EXPIRATION) {
    try {
      console.log('Refreshing groundwater data cache...');
      stateDataCache = await scraper.fetchAllStatesData();
      lastCacheUpdate = now;
      console.log('Cache refreshed successfully');
    } catch (error) {
      console.error('Error refreshing cache:', error);
      // If cache refresh fails, continue with existing data or mock data
    }
  }
}

// Get state-wise groundwater data
export async function getStateGroundwaterData(state: string): Promise<GroundwaterData | null> {
  await refreshCacheIfNeeded();
  
  const normalizedState = state.trim().toLowerCase();
  const foundState = Object.keys(stateDataCache).find(
    key => key.toLowerCase() === normalizedState
  );
  
  if (foundState) {
    return stateDataCache[foundState];
  }
  
  // If not in cache, try to fetch directly
  try {
    const data = await scraper.fetchStateData(state);
    if (data) {
      stateDataCache[state] = data;
      return data;
    }
  } catch (error) {
    console.error(`Error fetching data for ${state}:`, error);
  }
  
  return null;
}

// Get assessment units for a state
export async function getAssessmentUnits(state: string): Promise<AssessmentUnitData[] | null> {
  // For now, returning mock data as assessment units would require additional scraping
  const normalizedState = state.trim().toLowerCase();
  const foundState = Object.keys(assessmentUnitsCache).find(
    key => key.toLowerCase() === normalizedState
  );
  
  if (foundState) {
    return assessmentUnitsCache[foundState];
  }
  
  return null;
}

// Get states by status category
export async function getStatesByStatus(status: GroundwaterData['status']): Promise<GroundwaterData[]> {
  await refreshCacheIfNeeded();
  return Object.values(stateDataCache).filter(state => state.status === status);
}

// Search for states by keyword
export async function searchStates(keyword: string): Promise<GroundwaterData[]> {
  await refreshCacheIfNeeded();
  const normalizedKeyword = keyword.trim().toLowerCase();
  return Object.values(stateDataCache).filter(state => 
    state.state.toLowerCase().includes(normalizedKeyword)
  );
}

// Get historical data for a state
export async function getHistoricalData(state: string): Promise<HistoricalData[] | null> {
  await refreshCacheIfNeeded();
  
  const normalizedState = state.trim().toLowerCase();
  const foundState = Object.keys(historicalDataCache).find(
    key => key.toLowerCase() === normalizedState
  );
  
  if (foundState) {
    return historicalDataCache[foundState];
  }
  
  // If not in cache, try to fetch directly
  try {
    const data = await scraper.fetchHistoricalData(state);
    if (data) {
      historicalDataCache[state] = data;
      return data;
    }
  } catch (error) {
    console.error(`Error fetching historical data for ${state}:`, error);
  }
  
  return null;
}

// Multilingual support - translations for common queries
export const translations: Record<string, Record<string, string>> = {
  hindi: {
    "hello": "नमस्ते",
    "groundwater status": "भूजल की स्थिति",
    "recharge rate": "पुनर्भरण दर",
    "extraction data": "निष्कर्षण डेटा",
    "over-exploited": "अत्यधिक दोहन",
    "critical": "गंभीर",
    "safe": "सुरक्षित",
    "semi-critical": "अर्ध-गंभीर",
    "declining": "घटता हुआ",
    "improving": "सुधारता हुआ",
    "stable": "स्थिर"
  },
  telugu: {
    "hello": "హలో",
    "groundwater status": "భూజల స్థితి",
    "recharge rate": "రీచార్జ్ రేటు",
    "extraction data": "ఎక్స్‌ట్రాక్షన్ డేటా",
    "over-exploited": "అతిగా దోచుకున్న",
    "critical": "కీలకమైన",
    "safe": "సురక్షితం",
    "semi-critical": "సెమీ-క్రిటికల్",
    "declining": "తగ్గుతోంది",
    "improving": "మెరుగుపడుతోంది",
    "stable": "స్థిరమైన"
  },
  tamil: {
    "hello": "ஹலோ",
    "groundwater status": "நீர்மட்ட நிலை",
    "recharge rate": "மீள்நிரப்பல் விகிதம்",
    "extraction data": "எடுப்பு தரவு",
    "over-exploited": "அதிகமாக பயன்படுத்தப்பட்டது",
    "critical": "முக்கியமான",
    "safe": "பாதுகாப்பான",
    "semi-critical": "பாதித்தீவிரமான",
    "declining": "குறைந்து வருகிறது",
    "improving": "மேம்படுகிறது",
    "stable": "நிலையான"
  },
  marathi: {
    "hello": "हॅलो",
    "groundwater status": "भूजल स्थिती",
    "recharge rate": "रीचार्ज दर",
    "extraction data": "एक्सट्रॅक्शन डेटा",
    "over-exploited": "अतिभारित",
    "critical": "गंभीर",
    "safe": "सुरक्षित",
    "semi-critical": "अर्ध-गंभीर",
    "declining": "घटत आहे",
    "improving": "सुधारत आहे",
    "stable": "स्थिर"
  },
  bengali: {
    "hello": "হ্যালো",
    "groundwater status": "ভূগর্ভস্থ জলের অবস্থা",
    "recharge rate": "রিচার্জ হার",
    "extraction data": "এক্সট্রাকশন ডেটা",
    "over-exploited": "অতিরিক্ত ব্যবহৃত",
    "critical": "গুরুতর",
    "safe": "নিরাপদ",
    "semi-critical": "অর্ধ-গুরুতর",
    "declining": "হ্রাস পাচ্ছে",
    "improving": "উন্নতি হচ্ছে",
    "stable": "স্থিতিশীল"
  },
  gujarati: {
    "hello": "હેલ્લો",
    "groundwater status": "ભૂજળ સ્થિતિ",
    "recharge rate": "રીચાર્જ દર",
    "extraction data": "એક્સટ્રેક્શન ડેટા",
    "over-exploited": "અતિઉપયોગ",
    "critical": "ગંભીર",
    "safe": "સલામત",
    "semi-critical": "અર્ધ-ગંભીર",
    "declining": "ઘટતું",
    "improving": "સુધારો",
    "stable": "સ્થિર"
  }
};

// Translate a message to a specific language
export function translateMessage(message: string, language: string): string {
  const langTranslations = translations[language.toLowerCase()];
  if (!langTranslations) return message;
  
  // Simple word replacement - in a real implementation, this would be more sophisticated
  let translated = message;
  for (const [english, translation] of Object.entries(langTranslations)) {
    const regex = new RegExp(`\\b${english}\\b`, 'gi');
    translated = translated.replace(regex, translation);
  }
  
  return translated;
}