import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertTriangle, MapPin, Zap, BellOff, Newspaper, AlertCircle, Info } from 'lucide-react';

interface DashboardOverviewProps {
  setActiveTab?: (tab: string) => void;
}

export function DashboardOverview({ setActiveTab }: DashboardOverviewProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const bulletins = [
    {
      id: 1,
      type: 'important',
      title: 'Weather Alert: Heavy Rain Expected',
      content: 'Monsoon season begins. Tourist areas may experience flooding. Exercise caution near Marina Bay.',
      time: '1 hour ago',
      priority: 'high'
    },
    {
      id: 2,
      type: 'update',
      title: 'New Safety Checkpoint Active',
      content: 'Additional security measures implemented at Sentosa Island entrance for enhanced tourist safety.',
      time: '3 hours ago',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'info',
      title: 'Festival Safety Guidelines Updated',
      content: 'New crowd management protocols for upcoming cultural festivals. All officers review updated procedures.',
      time: '1 day ago',
      priority: 'low'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Status Header - Reduced Height */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Network Status - {currentTime.toLocaleString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Zap className="h-3 w-3 mr-1" />
              Active
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Central SOS Button */}
      <div className="flex justify-center my-8">
        <div className="relative">
          <Button 
            size="lg"
            variant="destructive"
            className="w-60 h-60 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-2xl border-4 border-red-400"
          >
            <div className="flex flex-col items-center space-y-2">
              <AlertTriangle className="h-12 w-12" />
              <span className="text-xl">SOS</span>
              <span className="text-xs">Emergency Alert</span>
            </div>
          </Button>
          
          {/* Silent Notification Button */}
          <Button
            size="sm"
            variant="outline"
            className="absolute bottom-4 right-4 w-10 h-10 p-0 rounded-lg bg-white/90 backdrop-blur-sm border-gray-300"
          >
            <BellOff className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Bulletin Board */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Newspaper className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Bulletin Board</CardTitle>
            </div>
            <Badge variant="outline" className="text-xs">
              {bulletins.length} Updates
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {bulletins.map((bulletin) => (
            <div key={bulletin.id} className="border-l-4 border-l-primary/30 pl-3 py-2 bg-muted/20 rounded-r-lg">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    {bulletin.type === 'important' && (
                      <AlertCircle className="h-3 w-3 text-red-500" />
                    )}
                    {bulletin.type === 'update' && (
                      <Zap className="h-3 w-3 text-orange-500" />
                    )}
                    {bulletin.type === 'info' && (
                      <Info className="h-3 w-3 text-blue-500" />
                    )}
                    <Badge 
                      variant="outline" 
                      className={`text-[10px] px-1.5 py-0.5 h-auto ${
                        bulletin.priority === 'high' ? 'border-red-200 text-red-700' :
                        bulletin.priority === 'medium' ? 'border-orange-200 text-orange-700' :
                        'border-blue-200 text-blue-700'
                      }`}
                    >
                      {bulletin.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm mb-1">{bulletin.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {bulletin.content}
                  </p>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                  {bulletin.time}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Map Navigation - Reduced Height */}
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => setActiveTab && setActiveTab('map')}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm">Interactive Map</p>
                <p className="text-xs text-muted-foreground">Current Location: Marina Bay, Singapore</p>
              </div>
            </div>
            <div className="text-muted-foreground">
              <MapPin className="h-4 w-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}