import { ingresScraper } from './ingresScraper';

async function testScraper() {
  console.log('Testing INGRES scraper...');
  
  try {
    // Initialize the scraper
    await ingresScraper.initialize();
    
    // Test fetching data for a single state
    console.log('Fetching data for Andhra Pradesh...');
    const data = await ingresScraper.fetchStateData('Andhra Pradesh');
    console.log('Data for Andhra Pradesh:', data);
    
    // Test fetching all states data
    console.log('Fetching data for all states...');
    const allData = await ingresScraper.fetchAllStatesData();
    console.log('All states data:', allData);
    
    // Close the scraper
    await ingresScraper.close();
    
    console.log('Test completed successfully!');
  } catch (error) {
    console.error('Error during test:', error);
  }
}

// Run the test
testScraper();