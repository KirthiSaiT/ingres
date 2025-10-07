"use client";

import { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Mic, Volume2, Languages, ShieldCheck, Info } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type Message = {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  visualizationData?: any;
  historicalData?: any[];
};

export default function ChatBotInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to the INGRES Groundwater Assistant. I can help you access groundwater data for any state or region in India. How can I assist you today?',
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('english');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollViewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollViewport) {
        scrollViewport.scrollTop = scrollViewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Simulate API call to backend
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: inputText, language }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      // Add bot response
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        isUser: false,
        timestamp: new Date(),
        visualizationData: data.visualizationData,
        historicalData: data.chartData
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleVoiceInput = () => {
    // Placeholder for voice input functionality
    alert('Voice input feature would be implemented here');
  };

  const handleTextToSpeech = (text: string) => {
    // Placeholder for text-to-speech functionality
    alert(`Text-to-speech feature would read: ${text}`);
  };

  return (
    <div className="flex flex-col h-[70vh] border rounded-xl shadow-xl overflow-hidden">
      {/* Chat header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-800 p-4 text-white">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-white/20 p-2 rounded-lg mr-3">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Groundwater Data Assistant</h2>
              <p className="text-blue-100 text-sm flex items-center">
                <span className="flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                Official Government Service
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center bg-blue-600/30 px-3 py-1 rounded-full">
              <Info className="h-4 w-4 mr-1" />
              <span className="text-xs">AI Assistant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Languages className="h-4 w-4 hidden sm:block" />
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[120px] h-8 text-xs bg-blue-800 text-white border-blue-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="hindi">Hindi</SelectItem>
                  <SelectItem value="telugu">Telugu</SelectItem>
                  <SelectItem value="tamil">Tamil</SelectItem>
                  <SelectItem value="marathi">Marathi</SelectItem>
                  <SelectItem value="bengali">Bengali</SelectItem>
                  <SelectItem value="gujarati">Gujarati</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Messages container */}
      <div className="flex-1 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="space-y-6 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start">
                <div className="flex-1">
                  <ChatMessage
                    text={message.text}
                    isUser={message.isUser}
                    timestamp={message.timestamp}
                    visualizationData={message.visualizationData}
                    historicalData={message.historicalData}
                  />
                </div>
                {!message.isUser && (
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="ml-2 h-8 w-8 text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                    onClick={() => handleTextToSpeech(message.text)}
                    aria-label="Listen to message"
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 rounded-2xl rounded-tl-none p-4 max-w-xs md:max-w-md">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Input area */}
      <div className="border-t p-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleVoiceInput}
              className="h-12 w-12 border-gray-300 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              aria-label="Voice input"
            >
              <Mic className="h-5 w-5" />
            </Button>
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about groundwater data, e.g., 'Groundwater status in Maharashtra'..."
              disabled={isLoading}
              className="flex-1 h-12 px-4 text-base border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              aria-label="Type your message"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isLoading}
              size="icon"
              className="bg-blue-600 hover:bg-blue-700 h-12 w-12 rounded-lg"
              aria-label="Send message"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap justify-between items-center gap-2">
            <div className="text-xs text-gray-500 flex items-center">
              <ShieldCheck className="h-3 w-3 mr-1 text-green-500" />
              Secure Government Connection
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                Try: "Historical data for Rajasthan"
              </Badge>
              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                Try: "Groundwater trends in Punjab"
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}