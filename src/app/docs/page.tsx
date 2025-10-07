import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            INGRES Groundwater ChatBOT - Documentation
          </h1>
          <p className="text-gray-600">
            AI-powered assistant for accessing India's groundwater resource data
          </p>
        </header>
        
        <main className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
              <CardDescription>
                AI-powered assistant for accessing India's groundwater resource data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                The INGRES Groundwater ChatBOT is an intelligent virtual assistant designed to simplify 
                access to India's groundwater resource data. It enables users to query groundwater data, 
                access historical and current assessments, and obtain instant insights without navigating 
                complex datasets.
              </p>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Intelligent natural language processing for groundwater queries</li>
                <li>Real-time access to current and historical assessment results</li>
                <li>Interactive data visualizations and charts</li>
                <li>Multilingual support for Indian regional languages</li>
                <li>Seamless integration with the INGRES database</li>
                <li>Accessibility features including voice input and text-to-speech</li>
                <li>User-friendly interface for researchers, policymakers, and the general public</li>
              </ul>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Badge className="mr-2">Frontend</Badge>
                  Technology Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 text-gray-600 text-sm space-y-1">
                  <li>Next.js 13+ with App Router</li>
                  <li>React Server Components</li>
                  <li>TypeScript</li>
                  <li>shadcn/ui Components</li>
                  <li>Recharts for Data Visualization</li>
                  <li>Tailwind CSS</li>
                  <li>Responsive UI design</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Badge className="mr-2">Backend</Badge>
                  Technology Stack
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 text-gray-600 text-sm space-y-1">
                  <li>Next.js API Routes</li>
                  <li>Node.js</li>
                  <li>RESTful API architecture</li>
                  <li>Database integration layer</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Multilingual Support</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                The ChatBOT supports multiple Indian languages to ensure accessibility for users across India:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Badge variant="secondary">English</Badge>
                <Badge variant="secondary">Hindi</Badge>
                <Badge variant="secondary">Telugu</Badge>
                <Badge variant="secondary">Tamil</Badge>
                <Badge variant="secondary">Marathi</Badge>
                <Badge variant="secondary">Bengali</Badge>
                <Badge variant="secondary">Gujarati</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Interactive Visualizations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                The ChatBOT provides interactive data visualizations including:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Current groundwater status charts</li>
                <li>Historical trend analysis with line charts</li>
                <li>Recharge vs extraction comparison</li>
                <li>Regional assessment unit data</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Accessibility Features</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                The ChatBOT includes several accessibility features:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Voice input for users with visual impairments</li>
                <li>Text-to-speech for message reading</li>
                <li>High contrast UI elements</li>
                <li>Keyboard navigation support</li>
                <li>Responsive design for all device sizes</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Example Queries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>"What is the groundwater status in Maharashtra?"</li>
                  <li>"Show me recharge rates for Gujarat"</li>
                  <li>"Which states are over-exploited?"</li>
                  <li>"Groundwater extraction data for Punjab"</li>
                  <li>"Trend analysis for Rajasthan"</li>
                  <li>"Historical data for Andhra Pradesh"</li>
                </ul>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Implementation Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  This is a frontend prototype demonstrating the user interface and interaction patterns. 
                  The backend integration with the actual INGRES database would require:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mt-2 space-y-1">
                  <li>Secure database connection setup</li>
                  <li>Authentication and authorization mechanisms</li>
                  <li>Advanced NLP processing for domain-specific queries</li>
                  <li>Data caching for improved performance</li>
                  <li>Comprehensive error handling and logging</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </main>
        
        <div className="text-center">
          <Link href="/">
            <Button>Back to ChatBOT</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}