import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { MapPin, Users, AlertTriangle, Navigation, Maximize2, Minimize2 } from 'lucide-react';

export function MapView() {
  const [showTourists, setShowTourists] = useState(true);
  const [showIncidents, setShowIncidents] = useState(true);
  const [isMapExpanded, setIsMapExpanded] = useState(false);



  const hotspots = [
    {
      location: 'Marina Bay Sands',
      intensity: 'high',
      touristCount: 134,
      type: 'attraction'
    },
    {
      location: 'Chinatown Food Street',
      intensity: 'medium',
      touristCount: 89,
      type: 'dining'
    },
    {
      location: 'Universal Studios',
      intensity: 'high',
      touristCount: 156,
      type: 'attraction'
    },
    {
      location: 'Orchard Road Mall',
      intensity: 'medium',
      touristCount: 98,
      type: 'shopping'
    }
  ];



  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-orange-500';
      case 'low': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      {/* Simplified Map Controls */}
      <Card>
        <CardHeader className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <CardTitle className="text-base">Current Location</CardTitle>
            </div>
            <Button variant="outline" size="sm" className="h-8 px-2">
              <Navigation className="h-3 w-3 mr-1" />
              Center
            </Button>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <Switch 
                id="show-tourists" 
                checked={showTourists}
                onCheckedChange={setShowTourists}
              />
              <Label htmlFor="show-tourists" className="text-xs">Tourist Markers</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch 
                id="show-incidents" 
                checked={showIncidents}
                onCheckedChange={setShowIncidents}
              />
              <Label htmlFor="show-incidents" className="text-xs">Incident Markers</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compact Map Display */}
      <Card>
        <CardContent className="p-0">
          <div className={`relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden transition-all duration-300 ${
            isMapExpanded ? 'h-96' : 'h-48'
          }`}>
            {/* Satellite Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-50 to-green-50 opacity-80" />
            <div className="absolute inset-0 bg-gray-900 opacity-10" />

            {/* Tourist Markers */}
            {showTourists && (
              <>
                <div className="absolute top-1/4 left-1/3 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                <div className="absolute top-1/2 left-1/4 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                <div className="absolute top-3/4 right-1/3 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                <div className="absolute top-2/3 left-1/2 w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
              </>
            )}

            {/* Incident Markers */}
            {showIncidents && (
              <>
                <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-1.5 w-1.5 text-white" />
                </div>
                <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-orange-500 rounded-full" />
              </>
            )}

            {/* Expand/Collapse Button */}
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-3 right-3 h-8 w-8 p-0"
              onClick={() => setIsMapExpanded(!isMapExpanded)}
            >
              {isMapExpanded ? (
                <Minimize2 className="h-3 w-3" />
              ) : (
                <Maximize2 className="h-3 w-3" />
              )}
            </Button>

            {/* Compact Legend */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded p-2 shadow-sm">
              <div className="flex items-center space-x-3 text-xs">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>Tourists</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span>Alerts</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compact Tourist Hotspots */}
      <Card>
        <CardHeader className="px-4 pt-4 pb-3">
          <CardTitle className="text-base">Tourist Hotspots</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="space-y-2">
            {hotspots.map((hotspot, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${getIntensityColor(hotspot.intensity)}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-tight truncate">{hotspot.location}</p>
                    <p className="text-xs text-muted-foreground">{hotspot.touristCount} tourists</p>
                  </div>
                </div>
                <Badge 
                  variant="outline" 
                  className={`text-xs h-5 px-1.5 ${
                    hotspot.intensity === 'high' ? 'border-red-200 text-red-700' :
                    hotspot.intensity === 'medium' ? 'border-orange-200 text-orange-700' :
                    'border-yellow-200 text-yellow-700'
                  }`}
                >
                  {hotspot.intensity}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}