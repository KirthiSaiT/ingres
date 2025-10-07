import { NextResponse } from 'next/server';
import { 
  getStateGroundwaterData, 
  getStatesByStatus, 
  searchStates,
  getAssessmentUnits,
  getHistoricalData,
  translateMessage
} from '@/lib/groundwaterService';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, language = 'english' } = body;

    // Simple response logic based on message content
    let response = "";
    let visualizationData = null;
    let chartData = null;
    
    // Handle multilingual input
    let processedMessage = message;
    if (language !== 'english') {
      processedMessage = translateMessage(message, language);
    }
    
    if (processedMessage.toLowerCase().includes("hello") || processedMessage.toLowerCase().includes("hi")) {
      response = "Hello! I'm your INGRES Groundwater Assistant. You can ask me about groundwater data for different states in India. Try asking about groundwater status, recharge rates, or extraction data for specific states.";
    } else if (processedMessage.toLowerCase().includes("help")) {
      response = "I can help you with groundwater data. Try asking:\n- Groundwater status in [State]\n- Recharge rate in [State]\n- Extraction data for [State]\n- Which states are over-exploited?\n- Show me assessment units in [State]\n- Historical data for [State]\n- Trend analysis for [State]";
    } else if (processedMessage.toLowerCase().includes("historical") || processedMessage.toLowerCase().includes("trend")) {
      const stateMatch = processedMessage.match(/(?:in|for)\s+(\w+(?:\s+\w+)?)/i);
      if (stateMatch && stateMatch[1]) {
        const state = stateMatch[1];
        const historicalData = await getHistoricalData(state);
        if (historicalData && historicalData.length > 0) {
          response = `Historical Groundwater Data for ${state}:\n\n`;
          response += "Year | Recharge | Extraction | Status | Stage\n";
          response += "-----|----------|------------|--------|------\n";
          historicalData.forEach(data => {
            response += `${data.year} | ${data.recharge} | ${data.extraction} | ${data.status} | ${data.stageOfExtraction}\n`;
          });
          chartData = historicalData;
        } else {
          response = `I don't have historical data for ${state}.`;
        }
      } else {
        response = "Please specify a state. For example: 'Historical data for Maharashtra'";
      }
    } else if (processedMessage.toLowerCase().includes("assessment units") || processedMessage.toLowerCase().includes("units in")) {
      const stateMatch = processedMessage.match(/(?:in|for)\s+(\w+(?:\s+\w+)?)/i);
      if (stateMatch && stateMatch[1]) {
        const state = stateMatch[1];
        const units = await getAssessmentUnits(state);
        if (units && units.length > 0) {
          response = `Assessment Units in ${state}:\n`;
          units.forEach(unit => {
            response += `\n${unit.name} (${unit.type}):\n`;
            response += `- Recharge: ${unit.recharge}\n`;
            response += `- Extraction: ${unit.extraction}\n`;
            response += `- Stage of Extraction: ${unit.stageOfExtraction}\n`;
            response += `- Status: ${unit.status}\n`;
            response += `- Last Updated: ${unit.lastUpdated}\n`;
          });
        } else {
          response = `I don't have assessment unit data for ${state}.`;
        }
      } else {
        response = "Please specify a state. For example: 'Show me assessment units in Maharashtra'";
      }
    } else if (processedMessage.toLowerCase().includes("groundwater status") || processedMessage.toLowerCase().includes("status in")) {
      const stateMatch = processedMessage.match(/(?:in|for)\s+(\w+(?:\s+\w+)?)/i);
      if (stateMatch && stateMatch[1]) {
        const state = stateMatch[1];
        const data = await getStateGroundwaterData(state);
        if (data) {
          response = `Groundwater Status in ${data.state}:
- Recharge: ${data.recharge}
- Extraction: ${data.extraction}
- Stage of Extraction: ${data.stageOfExtraction}
- Status: ${data.status}
- Trend: ${data.trend}
- Last Updated: ${data.lastUpdated}`;
          visualizationData = data;
          
          // Get historical data for visualization
          const historicalData = await getHistoricalData(state);
          if (historicalData && historicalData.length > 0) {
            chartData = historicalData;
          }
        } else {
          response = `I don't have specific data for ${state}. Try asking about Andhra Pradesh, Telangana, Maharashtra, Gujarat, Rajasthan, or Punjab.`;
        }
      } else {
        response = "Please specify a state. For example: 'Groundwater status in Maharashtra'";
      }
    } else if (processedMessage.toLowerCase().includes("recharge") || processedMessage.toLowerCase().includes("recharge rate")) {
      const stateMatch = processedMessage.match(/(?:in|for)\s+(\w+(?:\s+\w+)?)/i);
      if (stateMatch && stateMatch[1]) {
        const state = stateMatch[1];
        const data = await getStateGroundwaterData(state);
        if (data) {
          response = `Annual groundwater recharge in ${data.state} is ${data.recharge}. Stage of extraction is ${data.stageOfExtraction}.`;
          visualizationData = data;
          
          // Get historical data for visualization
          const historicalData = await getHistoricalData(state);
          if (historicalData && historicalData.length > 0) {
            chartData = historicalData;
          }
        } else {
          response = `I don't have specific recharge data for ${state}.`;
        }
      } else {
        response = "Please specify a state. For example: 'Recharge rate in Maharashtra'";
      }
    } else if (processedMessage.toLowerCase().includes("extraction")) {
      const stateMatch = processedMessage.match(/(?:in|for)\s+(\w+(?:\s+\w+)?)/i);
      if (stateMatch && stateMatch[1]) {
        const state = stateMatch[1];
        const data = await getStateGroundwaterData(state);
        if (data) {
          response = `Annual groundwater extraction in ${data.state} is ${data.extraction}. Stage of extraction is ${data.stageOfExtraction}.`;
          visualizationData = data;
          
          // Get historical data for visualization
          const historicalData = await getHistoricalData(state);
          if (historicalData && historicalData.length > 0) {
            chartData = historicalData;
          }
        } else {
          response = `I don't have specific extraction data for ${state}.`;
        }
      } else {
        response = "Please specify a state. For example: 'Extraction data for Maharashtra'";
      }
    } else if (processedMessage.toLowerCase().includes("over-exploited") || processedMessage.toLowerCase().includes("over exploited")) {
      const states = await getStatesByStatus('Over-Exploited');
      if (states.length > 0) {
        response = "Over-Exploited States:\n";
        states.forEach(state => {
          response += `- ${state.state} (Stage: ${state.stageOfExtraction})\n`;
        });
      } else {
        response = "No over-exploited states found in the data.";
      }
    } else if (processedMessage.toLowerCase().includes("critical")) {
      const states = await getStatesByStatus('Critical');
      if (states.length > 0) {
        response = "Critical States:\n";
        states.forEach(state => {
          response += `- ${state.state} (Stage: ${state.stageOfExtraction})\n`;
        });
      } else {
        response = "No critical states found in the data.";
      }
    } else if (processedMessage.toLowerCase().includes("semi-critical") || processedMessage.toLowerCase().includes("semi critical")) {
      const states = await getStatesByStatus('Semi-Critical');
      if (states.length > 0) {
        response = "Semi-Critical States:\n";
        states.forEach(state => {
          response += `- ${state.state} (Stage: ${state.stageOfExtraction})\n`;
        });
      } else {
        response = "No semi-critical states found in the data.";
      }
    } else if (processedMessage.toLowerCase().includes("safe")) {
      const states = await getStatesByStatus('Safe');
      if (states.length > 0) {
        response = "Safe States:\n";
        states.forEach(state => {
          response += `- ${state.state} (Stage: ${state.stageOfExtraction})\n`;
        });
      } else {
        response = "No safe states found in the data.";
      }
    } else {
      // Default response for unrecognized queries
      response = "I'm sorry, I didn't understand that. Try asking about groundwater status, recharge rates, or extraction data for specific states. You can also ask about historical data or assessment units. Type 'help' for more information.";
    }

    // Translate response back to the user's language if needed
    if (language !== 'english') {
      response = translateMessage(response, language);
    }

    return NextResponse.json({ 
      response,
      visualizationData,
      chartData
    });
  } catch (error) {
    console.error('Error processing chat request:', error);
    return NextResponse.json({ 
      response: "Sorry, I encountered an error processing your request. Please try again.",
      visualizationData: null,
      chartData: null
    }, { status: 500 });
  }
}