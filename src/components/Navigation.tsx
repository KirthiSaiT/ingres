"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { ShieldCheck, MessageSquare, FileText } from "lucide-react";

export default function Navigation() {
  const pathname = usePathname();
  
  return (
    <nav className="bg-white shadow-sm py-3 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-2 rounded-lg shadow-md">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="font-bold text-xl text-gray-900">INGRES ChatBOT</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full ml-2">GOVERNMENT</span>
            </div>
          </Link>
          
          <div className="flex space-x-1">
            <Link href="/">
              <Button 
                variant={pathname === '/' ? "default" : "ghost"}
                size="sm"
                className={`flex items-center ${pathname === '/' ? 'bg-blue-600' : ''}`}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Chat
              </Button>
            </Link>
            <Link href="/docs">
              <Button 
                variant={pathname === '/docs' ? "default" : "ghost"}
                size="sm"
                className={`flex items-center ${pathname === '/docs' ? 'bg-blue-600' : ''}`}
              >
                <FileText className="h-4 w-4 mr-2" />
                Documentation
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}