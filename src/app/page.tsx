"use client";

import Link from 'next/link';
import ChatBotInterface from '../components/ChatBotInterface';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Database, BarChart3, Globe, Lightbulb, Users } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Database className="h-6 w-6" />,
      title: "Real-time Data Access",
      description: "Access current groundwater assessment results from INGRES database",
      details: "Get up-to-date information on groundwater levels, recharge rates, and extraction data for all Indian states."
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Historical Analysis",
      description: "Compare groundwater data across years and regions",
      details: "Analyze trends and patterns with historical data visualization for informed decision-making."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multilingual Support",
      description: "Query data in multiple Indian languages",
      details: "Communicate in your preferred language with support for Hindi, Telugu, Tamil, and more."
    }
  ];

  const usageExamples = [
    {
      title: "Basic Queries",
      examples: [
        "Groundwater status in Maharashtra",
        "Recharge rate in Gujarat",
        "Extraction data for Punjab"
      ]
    },
    {
      title: "Advanced Queries",
      examples: [
        "Historical data for Rajasthan",
        "Show me assessment units in Telangana",
        "Which states are over-exploited?"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Government Header */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-4 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-full">
              <ShieldCheck className="h-8 w-8 text-blue-800" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Central Ground Water Board</h1>
              <p className="text-blue-200 text-sm">Ministry of Jal Shakti, Government of India</p>
            </div>
          </div>
          <div className="hidden md:block">
            <Badge variant="secondary" className="bg-blue-700 text-blue-100">
              Official Government Platform
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="text-center py-8">
          <div className="inline-flex items-center justify-center bg-blue-100 text-blue-800 px-4 py-1 rounded-full mb-4">
            <Lightbulb className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">AI-Powered Groundwater Assistant</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            INGRES Groundwater <span className="text-blue-700">ChatBOT</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Access India's comprehensive groundwater resource data through our AI-powered assistant
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="text-blue-700 border-blue-700">
              Central Ground Water Board
            </Badge>
            <Badge variant="outline" className="text-blue-700 border-blue-700">
              Ministry of Jal Shakti
            </Badge>
            <Badge variant="outline" className="text-blue-700 border-blue-700">
              IIT Hyderabad
            </Badge>
          </div>
        </header>
        
        <main className="flex flex-col items-center">
          <div className="w-full max-w-4xl mb-12">
            <ChatBotInterface />
          </div>
          
          {/* Features Section */}
          <div className="mb-16 w-full">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our AI assistant provides comprehensive access to India's groundwater data with advanced capabilities
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-t-blue-600 rounded-xl">
                  <CardHeader>
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="flex items-center text-xl">
                      <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">
                        {index + 1}
                      </span>
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      {feature.details}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* How to Use Section */}
          <Card className="w-full max-w-4xl bg-white shadow-lg mb-16 rounded-xl">
            <CardHeader>
              <div className="flex items-center">
                <Users className="h-6 w-6 text-blue-600 mr-2" />
                <CardTitle className="text-2xl">How to Use the ChatBOT</CardTitle>
              </div>
              <CardDescription>
                Simple steps to get started with groundwater data queries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {usageExamples.map((category, index) => (
                  <div key={index}>
                    <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center">
                      <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">
                        {index + 1}
                      </span>
                      {category.title}
                    </h3>
                    <ul className="space-y-3">
                      {category.examples.map((example, exIndex) => (
                        <li key={exIndex} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-gray-700 font-mono text-sm bg-gray-50 px-3 py-1 rounded">
                            {example}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <h4 className="font-bold text-blue-800 mb-2 flex items-center">
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Pro Tip
                </h4>
                <p className="text-blue-700 text-sm">
                  Try asking specific questions like "Show me groundwater trends in Rajasthan over the last 5 years" 
                  for more detailed analysis.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
        
        <footer className="text-center py-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-700 font-medium">Powered by</p>
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                <span className="text-gray-600">Central Ground Water Board</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">Ministry of Jal Shakti</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">IIT Hyderabad</span>
              </div>
            </div>
            <div>
              <Link href="/docs" className="text-blue-700 hover:underline font-medium">
                View Documentation
              </Link>
            </div>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Central Ground Water Board. All rights reserved.</p>
            <p className="mt-1">This is an official government platform. Data is updated regularly.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}