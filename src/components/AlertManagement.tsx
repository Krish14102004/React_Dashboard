import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { AlertTriangle, Phone, Users, MapPin, Clock, Zap, CheckCircle, MoreHorizontal } from 'lucide-react';

interface AlertManagementProps {
  setAlertCount: (count: number) => void;
}

export function AlertManagement({ setAlertCount }: AlertManagementProps) {
  const [filter, setFilter] = useState('all');
  const [alerts, setAlerts] = useState([
    {
      id: 'SOS-001',
      type: 'SOS',
      tourist: 'T4521',
      location: 'Marina Bay, Zone A2',
      coordinates: '1.2832, 103.8607',
      time: '2 min ago',
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
      severity: 'high',
      status: 'active',
      description: 'Emergency SOS signal received',
      country: 'US'
    },
    {
      id: 'ANM-003',
      type: 'Anomaly',
      tourist: 'T6789',
      location: 'Chinatown, Zone B1',
      coordinates: '1.2812, 103.8448',
      time: '5 min ago',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      severity: 'medium',
      status: 'investigating',
      description: 'Prolonged inactivity detected (45+ minutes)',
      country: 'UK'
    },
    {
      id: 'SOS-002',
      type: 'SOS',
      tourist: 'T1234',
      location: 'Sentosa Island, Zone C3',
      coordinates: '1.2494, 103.8303',
      time: '8 min ago',
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      severity: 'high',
      status: 'resolved',
      description: 'Emergency SOS signal - Tourist found safe',
      country: 'AU'
    },
    {
      id: 'ANM-004',
      type: 'Anomaly',
      tourist: 'T7777',
      location: 'Chinatown, Zone B2',
      coordinates: '1.2821, 103.8458',
      time: '12 min ago',
      timestamp: new Date(Date.now() - 12 * 60 * 1000),
      severity: 'low',
      status: 'active',
      description: 'Unusual movement pattern detected',
      country: 'FR'
    }
  ]);

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'active') return alert.status === 'active';
    if (filter === 'sos') return alert.type === 'SOS';
    if (filter === 'anomaly') return alert.type === 'Anomaly';
    return true;
  });

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  
  // Update alert count when alerts change
  useEffect(() => {
    setAlertCount(activeAlerts.length);
  }, [activeAlerts.length, setAlertCount]);

  const handleDispatchPolice = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: 'investigating' as const }
        : alert
    ));
  };

  const handleNotifyEmbassy = (alertId: string) => {
    // Mock embassy notification
    alert('Embassy notification sent for alert ' + alertId);
  };

  const handleMarkResolved = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: 'resolved' as const }
        : alert
    ));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-orange-500 bg-orange-50';
      case 'low': return 'border-l-yellow-500 bg-yellow-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="destructive" className="animate-pulse">Active</Badge>;
      case 'investigating': return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Investigating</Badge>;
      case 'resolved': return <Badge variant="secondary" className="bg-green-100 text-green-800">Resolved</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Alert Management */}
      <Card>
        <CardHeader className="pb-6">
          <div>
            <CardTitle className="text-lg mb-2">Alert Management</CardTitle>
            <CardDescription className="mb-4">
              Manage incoming SOS alerts and AI-flagged anomalies
            </CardDescription>
            
            {/* Filter Toggle Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className="h-8 px-3 text-xs"
              >
                All Alerts
              </Button>
              <Button
                size="sm"
                variant={filter === 'active' ? 'default' : 'outline'}
                onClick={() => setFilter('active')}
                className="h-8 px-3 text-xs"
              >
                Active ({activeAlerts.length})
              </Button>
              <Button
                size="sm"
                variant={filter === 'sos' ? 'default' : 'outline'}
                onClick={() => setFilter('sos')}
                className="h-8 px-3 text-xs"
              >
                SOS Alerts
              </Button>
              <Button
                size="sm"
                variant={filter === 'anomaly' ? 'default' : 'outline'}
                onClick={() => setFilter('anomaly')}
                className="h-8 px-3 text-xs"
              >
                AI Anomalies
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Alert List - Minimized */}
      <div className="space-y-3">
        {filteredAlerts.map((alertItem) => (
          <Card key={alertItem.id} className={`border-l-4 ${getSeverityColor(alertItem.severity)}`}>
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Header with type, priority, and status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant={alertItem.type === 'SOS' ? 'destructive' : 'secondary'} className="text-xs">
                      {alertItem.type}
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        alertItem.severity === 'high' ? 'border-red-200 text-red-700' :
                        alertItem.severity === 'medium' ? 'border-orange-200 text-orange-700' :
                        'border-yellow-200 text-yellow-700'
                      }`}
                    >
                      {alertItem.severity.toUpperCase()}
                    </Badge>
                  </div>
                  {getStatusBadge(alertItem.status)}
                </div>

                {/* Location and distance */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm">{alertItem.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{alertItem.time}</span>
                  </div>
                </div>

                {/* Brief description */}
                <p className="text-xs text-muted-foreground">{alertItem.description}</p>

                {/* Action buttons for active alerts */}
                {alertItem.status === 'active' && (
                  <div className="flex space-x-2 pt-2">
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDispatchPolice(alertItem.id)}
                      className="text-xs h-7 px-3"
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Dispatch Police
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleNotifyEmbassy(alertItem.id)}
                      className="text-xs h-7 px-3"
                    >
                      <Users className="h-3 w-3 mr-1" />
                      Notify Embassy
                    </Button>
                  </div>
                )}

                {/* Investigating status */}
                {alertItem.status === 'investigating' && (
                  <div className="flex items-center justify-between p-2 bg-orange-50 rounded text-xs">
                    <span className="text-orange-800">Investigation in progress...</span>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleMarkResolved(alertItem.id)}
                      className="text-xs h-6 px-2"
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Resolve
                    </Button>
                  </div>
                )}

                {/* Resolved status */}
                {alertItem.status === 'resolved' && (
                  <div className="flex items-center space-x-2 p-2 bg-green-50 rounded text-xs">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-green-800">Resolved</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <p className="text-lg">No alerts found</p>
            <p className="text-muted-foreground">All tourists are safe and monitored</p>
          </CardContent>
        </Card>
      )}

      {/* More Button */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" className="flex items-center gap-2">
          <MoreHorizontal className="h-4 w-4" />
          More...
        </Button>
      </div>
    </div>
  );
}