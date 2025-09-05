import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Users, MapPin, Search, Filter, QrCode, Shield, AlertTriangle, Clock } from 'lucide-react';

export function TouristMonitoring() {
  const [searchTerm, setSearchTerm] = useState('');

  const clusters = [
    {
      id: 'zone-a',
      name: 'Marina Bay (Zone A)',
      count: 234,
      status: 'safe',
      lastUpdate: '2 min ago'
    },
    {
      id: 'zone-b',
      name: 'Chinatown (Zone B)',
      count: 156,
      status: 'alert',
      lastUpdate: '1 min ago'
    },
    {
      id: 'zone-c',
      name: 'Sentosa Island (Zone C)',
      count: 189,
      status: 'safe',
      lastUpdate: '3 min ago'
    },
    {
      id: 'zone-d',
      name: 'Orchard Road (Zone D)',
      count: 312,
      status: 'safe',
      lastUpdate: '1 min ago'
    }
  ];

  const tourists = [
    {
      id: 'T4521',
      status: 'alert',
      location: 'Marina Bay, Zone A2',
      lastSeen: '2 min ago',
      verified: true,
      country: 'US',
      checkInTime: '09:15 AM'
    },
    {
      id: 'T6789',
      status: 'missing',
      location: 'Chinatown, Zone B1',
      lastSeen: '45 min ago',
      verified: true,
      country: 'UK',
      checkInTime: '08:30 AM'
    },
    {
      id: 'T1234',
      status: 'safe',
      location: 'Sentosa Island, Zone C3',
      lastSeen: '1 min ago',
      verified: true,
      country: 'AU',
      checkInTime: '10:00 AM'
    },
    {
      id: 'T9876',
      status: 'safe',
      location: 'Orchard Road, Zone D1',
      lastSeen: '5 min ago',
      verified: true,
      country: 'JP',
      checkInTime: '07:45 AM'
    },
    {
      id: 'T5555',
      status: 'safe',
      location: 'Marina Bay, Zone A1',
      lastSeen: '3 min ago',
      verified: true,
      country: 'DE',
      checkInTime: '09:30 AM'
    },
    {
      id: 'T7777',
      status: 'alert',
      location: 'Chinatown, Zone B2',
      lastSeen: '10 min ago',
      verified: false,
      country: 'FR',
      checkInTime: '08:15 AM'
    }
  ];

  const filteredTourists = tourists.filter(tourist => 
    tourist.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tourist.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-green-100 text-green-800 border-green-200';
      case 'alert': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'missing': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getClusterStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'text-green-600';
      case 'alert': return 'text-orange-600';
      case 'danger': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-xs text-muted-foreground">Total Monitored</p>
                <p className="text-base">{tourists.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <div>
                <p className="text-xs text-muted-foreground">Needs Attention</p>
                <p className="text-base">{tourists.filter(t => t.status !== 'safe').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search tourist ID or location..." 
          className="pl-10 h-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Minimalist Tourist List */}
      <div className="space-y-2">
        {filteredTourists.map((tourist) => (
          <Card key={tourist.id} className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {tourist.country}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">#{tourist.id}</span>
                    {tourist.verified && <Shield className="h-3 w-3 text-green-600" />}
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{tourist.location.split(',')[0]}</span>
                    <span>•</span>
                    <span>{tourist.lastSeen}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(tourist.status)} size="sm">
                  {tourist.status}
                </Badge>
                {tourist.status !== 'safe' && (
                  <Button size="sm" variant="outline" className="text-xs h-7 px-2">
                    Action
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}