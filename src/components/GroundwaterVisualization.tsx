"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Database, TrendingUp, TrendingDown, Minus } from "lucide-react";

type GroundwaterData = {
  state: string;
  recharge: string;
  extraction: string;
  status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited';
  trend: 'Improving' | 'Stable' | 'Declining';
  stageOfExtraction: string;
};

type HistoricalData = {
  year: number;
  recharge: string;
  extraction: string;
  status: 'Safe' | 'Semi-Critical' | 'Critical' | 'Over-Exploited';
  stageOfExtraction: string;
};

type GroundwaterVisualizationProps = {
  data: GroundwaterData;
  historicalData?: HistoricalData[];
};

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'Safe': return 'default';
    case 'Semi-Critical': return 'secondary';
    case 'Critical': return 'destructive';
    case 'Over-Exploited': return 'destructive';
    default: return 'default';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Safe': return 'bg-green-100 text-green-800';
    case 'Semi-Critical': return 'bg-yellow-100 text-yellow-800';
    case 'Critical': return 'bg-orange-100 text-orange-800';
    case 'Over-Exploited': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'Improving': return <TrendingUp className="h-4 w-4 text-green-600" />;
    case 'Declining': return <TrendingDown className="h-4 w-4 text-red-600" />;
    case 'Stable': return <Minus className="h-4 w-4 text-blue-600" />;
    default: return null;
  }
};

export default function GroundwaterVisualization({ data, historicalData }: GroundwaterVisualizationProps) {
  const [viewMode, setViewMode] = useState<'current' | 'historical'>('current');
  
  // Simple visualization of recharge vs extraction
  const rechargeValue = parseFloat(data.recharge);
  const extractionValue = parseFloat(data.extraction);
  
  // For visualization purposes, we'll assume the values are in BCM
  const maxValue = Math.max(rechargeValue, extractionValue, 20);
  const rechargePercentage = (rechargeValue / maxValue) * 100;
  const extractionPercentage = (extractionValue / maxValue) * 100;

  // Format historical data for charts
  const formattedHistoricalData = historicalData?.map(item => ({
    ...item,
    recharge: parseFloat(item.recharge),
    extraction: parseFloat(item.extraction),
    stageOfExtraction: parseFloat(item.stageOfExtraction)
  })) || [];

  // Prepare data for pie chart
  const pieData = [
    { name: 'Recharge', value: rechargeValue },
    { name: 'Extraction', value: extractionValue }
  ];

  return (
    <Card className="mt-4 w-full border-t-4 border-t-blue-500 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <CardTitle className="text-xl flex items-center">
              <Database className="h-5 w-5 mr-2 text-blue-600" />
              Groundwater Data for {data.state}
            </CardTitle>
            <CardDescription className="mt-1">
              Comprehensive analysis of groundwater resources
            </CardDescription>
          </div>
          {historicalData && historicalData.length > 0 && (
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
              <Button 
                variant={viewMode === 'current' ? 'default' : 'ghost'} 
                size="sm"
                className="h-8"
                onClick={() => setViewMode('current')}
              >
                Current
              </Button>
              <Button 
                variant={viewMode === 'historical' ? 'default' : 'ghost'} 
                size="sm"
                className="h-8"
                onClick={() => setViewMode('historical')}
              >
                Historical
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {viewMode === 'current' ? (
          <div className="space-y-6">
            {/* Key metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                <p className="text-sm text-blue-800 font-medium">Recharge</p>
                <p className="text-2xl font-bold text-blue-900 mt-1">{data.recharge} BCM</p>
                <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(rechargePercentage, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
                <p className="text-sm text-red-800 font-medium">Extraction</p>
                <p className="text-2xl font-bold text-red-900 mt-1">{data.extraction} BCM</p>
                <div className="mt-2 w-full bg-red-200 rounded-full h-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full" 
                    style={{ width: `${Math.min(extractionPercentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            {/* Status and trend */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <p className="text-sm text-gray-600">Groundwater Status</p>
                <Badge variant={getStatusVariant(data.status)} className={`mt-2 px-3 py-1 text-sm ${getStatusColor(data.status)}`}>
                  {data.status}
                </Badge>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <p className="text-sm text-gray-600">Trend Analysis</p>
                <div className="flex items-center mt-2">
                  {getTrendIcon(data.trend)}
                  <span className="ml-2 font-medium">{data.trend}</span>
                </div>
              </div>
            </div>
            
            {/* Pie chart visualization */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Recharge vs Extraction</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={60}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent as number * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} BCM`, 'Value']} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Stage of extraction */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm">
                <span className="font-medium">Stage of Extraction:</span> {data.stageOfExtraction}%
              </p>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-2.5 rounded-full" 
                  style={{ width: `${Math.min(parseFloat(data.stageOfExtraction), 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-80">
            {historicalData && historicalData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={formattedHistoricalData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="year" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '0.5rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="recharge" 
                    stroke="#3b82f6" 
                    name="Recharge (BCM)" 
                    strokeWidth={3}
                    dot={{ r: 5, strokeWidth: 2, fill: '#fff' }}
                    activeDot={{ r: 7, strokeWidth: 2, fill: '#fff' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="extraction" 
                    stroke="#ef4444" 
                    name="Extraction (BCM)" 
                    strokeWidth={3}
                    dot={{ r: 5, strokeWidth: 2, fill: '#fff' }}
                    activeDot={{ r: 7, strokeWidth: 2, fill: '#fff' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <Database className="h-12 w-12 mb-3" />
                <p className="text-lg font-medium">No historical data available</p>
                <p className="text-sm mt-1">Historical data for this region is not currently available</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}