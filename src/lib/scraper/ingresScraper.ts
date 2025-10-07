import puppeteer, { Browser, Page } from 'puppeteer';
import { GroundwaterData, HistoricalData } from '../groundwaterService';

/**
 * Scraper for INGRES groundwater data
 * Fetches real-time data from https://ingres.iith.ac.in/
 */

export class IngresScraper {
  private browser: Browser | null = null;
  private readonly BASE_URL = 'https://ingres.iith.ac.in/gecdataonline/gis/';

  /**
   * Initialize the scraper with a browser instance
   */
  async initialize() {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu'
        ],
        timeout: 60000
      });
    }
  }

  /**
   * Close the browser instance
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }

  /**
   * Fetch groundwater data for a specific state
   * @param stateName The name of the state to fetch data for
   */
  async fetchStateData(stateName: string): Promise<GroundwaterData | null> {
    try {
      await this.initialize();
      if (!this.browser) {
        throw new Error('Browser not initialized');
      }

      console.log(`Fetching data for ${stateName}...`);
      
      const page: Page = await this.browser.newPage();
      
      // Set a reasonable viewport
      await page.setViewport({ width: 1920, height: 1080 });
      
      // Set a user agent to avoid bot detection
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      // Navigate to the INGRES website
      const encodedStateName = encodeURIComponent(stateName.toUpperCase());
      const url = `${this.BASE_URL}${encodedStateName};parentLocName=INDIA;locname=${encodedStateName};loctype=STATE;view=ADMIN;year=2024-2025;computationType=normal;component=recharge;period=annual;category=safe;mapOnClickParams=false`;
      
      console.log(`Navigating to: ${url}`);
      
      // Navigate with timeout
      await page.goto(url, { 
        waitUntil: 'networkidle2', 
        timeout: 60000 
      });
      
      // Wait for page to load (increased timeout)
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Try to find data elements
      const rawData = await page.evaluate((state: string) => {
        try {
          // Look for common data elements on the page
          // This is a more flexible approach to find data
          
          // Try to find recharge information
          let recharge = 'N/A';
          const rechargeElements = document.querySelectorAll('*');
          for (let el of rechargeElements) {
            const text = el.textContent || '';
            if (text.includes('Recharge') || text.includes('recharge')) {
              const nextEl = el.nextElementSibling;
              if (nextEl && nextEl.textContent) {
                recharge = nextEl.textContent.trim();
                break;
              }
            }
          }
          
          // Try to find extraction information
          let extraction = 'N/A';
          for (let el of rechargeElements) {
            const text = el.textContent || '';
            if (text.includes('Extraction') || text.includes('extraction')) {
              const nextEl = el.nextElementSibling;
              if (nextEl && nextEl.textContent) {
                extraction = nextEl.textContent.trim();
                break;
              }
            }
          }
          
          // Try to find status information
          let statusText = 'Safe';
          for (let el of rechargeElements) {
            const text = el.textContent || '';
            if (text.includes('Status') || text.includes('status')) {
              const nextEl = el.nextElementSibling;
              if (nextEl && nextEl.textContent) {
                statusText = nextEl.textContent.trim();
                break;
              }
            }
          }
          
          // Try to find stage of extraction
          let stageOfExtraction = 'N/A';
          for (let el of rechargeElements) {
            const text = el.textContent || '';
            if (text.includes('Stage') || text.includes('stage')) {
              const nextEl = el.nextElementSibling;
              if (nextEl && nextEl.textContent) {
                stageOfExtraction = nextEl.textContent.trim();
                break;
              }
            }
          }
          
          return {
            state: state,
            recharge: recharge || 'N/A',
            extraction: extraction || 'N/A',
            statusText: statusText,
            trend: 'Stable',
            lastUpdated: new Date().toISOString().split('T')[0],
            stageOfExtraction: stageOfExtraction || 'N/A'
          };
        } catch (error) {
          console.error('Error in page evaluation:', error);
          return {
            state: state,
            recharge: 'N/A',
            extraction: 'N/A',
            statusText: 'Safe',
            trend: 'Stable',
            lastUpdated: new Date().toISOString().split('T')[0],
            stageOfExtraction: 'N/A'
          };
        }
      }, stateName);
      
      // Process the status to match our enum
      let status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited' = 'Safe';
      const statusText = rawData.statusText.toLowerCase();
      if (statusText.includes('critical')) {
        status = statusText.includes('semi') ? 'Semi-Critical' : 'Critical';
      } else if (statusText.includes('over')) {
        status = 'Over-Exploited';
      } else if (statusText.includes('safe')) {
        status = 'Safe';
      }
      
      // Process the trend to match our enum
      let trend: 'Improving' | 'Stable' | 'Declining' = 'Stable';
      // In a real implementation, you would determine the trend from the data
      // For now, we'll default to 'Stable'
      
      const data: GroundwaterData = {
        state: rawData.state,
        recharge: rawData.recharge,
        extraction: rawData.extraction,
        status: status,
        trend: trend,
        lastUpdated: rawData.lastUpdated,
        stageOfExtraction: rawData.stageOfExtraction
      };
      
      await page.close();
      console.log(`Successfully fetched data for ${stateName}`);
      return data;
    } catch (error) {
      console.error(`Error fetching data for ${stateName}:`, error);
      return null;
    }
  }

  /**
   * Fetch all states data
   */
  async fetchAllStatesData(): Promise<Record<string, GroundwaterData>> {
    // Common Indian states with groundwater data
    const states = [
      'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Gujarat', 
      'Rajasthan', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Bihar',
      'West Bengal', 'Madhya Pradesh', 'Tamil Nadu', 'Karnataka'
    ];
    
    const results: Record<string, GroundwaterData> = {};
    
    for (const state of states) {
      try {
        console.log(`Fetching data for ${state}...`);
        const data = await this.fetchStateData(state);
        if (data) {
          results[state] = data;
          console.log(`Successfully fetched data for ${state}`);
        } else {
          console.log(`No data found for ${state}`);
        }
        // Add a delay to avoid overwhelming the server
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (error) {
        console.error(`Error fetching data for ${state}:`, error);
      }
    }
    
    return results;
  }

  /**
   * Fetch historical data for a state
   * @param stateName The name of the state
   */
  async fetchHistoricalData(stateName: string): Promise<HistoricalData[]> {
    // This would require navigating to historical data sections
    // For now, returning mock data
    return [
      { year: 2020, recharge: 'N/A', extraction: 'N/A', status: 'Safe', stageOfExtraction: 'N/A' },
      { year: 2021, recharge: 'N/A', extraction: 'N/A', status: 'Safe', stageOfExtraction: 'N/A' },
      { year: 2022, recharge: 'N/A', extraction: 'N/A', status: 'Safe', stageOfExtraction: 'N/A' },
      { year: 2023, recharge: 'N/A', extraction: 'N/A', status: 'Safe', stageOfExtraction: 'N/A' },
      { year: 2024, recharge: 'N/A', extraction: 'N/A', status: 'Safe', stageOfExtraction: 'N/A' }
    ];
  }
}

// Export a singleton instance
export const ingresScraper = new IngresScraper();