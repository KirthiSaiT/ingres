import { format } from 'date-fns';
import GroundwaterVisualization from './GroundwaterVisualization';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Bot } from "lucide-react";

type ChatMessageProps = {
  text: string;
  isUser: boolean;
  timestamp: Date;
  visualizationData?: any;
  historicalData?: any[];
};

export default function ChatMessage({ text, isUser, timestamp, visualizationData, historicalData }: ChatMessageProps) {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full`}>
      <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start max-w-full`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 mx-2 my-1 ${isUser ? 'bg-blue-600' : 'bg-gray-200'} rounded-full p-2`}>
          {isUser ? (
            <User className="h-4 w-4 text-white" />
          ) : (
            <Bot className="h-4 w-4 text-gray-700" />
          )}
        </div>
        
        {/* Message bubble */}
        <Card className={`max-w-xs md:max-w-2xl ${isUser ? 
          "bg-blue-600 border-blue-600 text-white rounded-tr-none" : 
          "bg-white border-gray-200 text-gray-800 rounded-tl-none shadow-sm"} rounded-2xl`}>
          <CardContent className="p-4">
            <p className="whitespace-pre-wrap">{text}</p>
            
            {visualizationData && !isUser && (
              <div className="mt-4">
                <GroundwaterVisualization data={visualizationData} historicalData={historicalData} />
              </div>
            )}
            
            <div className={`text-xs mt-2 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <span className={isUser ? 'text-blue-200' : 'text-gray-500'}>
                {format(timestamp, 'HH:mm')}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}