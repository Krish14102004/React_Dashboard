import { useState } from 'react';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { AlertTriangle, Users, MapPin, FileText, Settings, Bell, Shield, Compass, Home } from 'lucide-react';
import { DashboardOverview } from './components/DashboardOverview';
import { TouristMonitoring } from './components/TouristMonitoring';
import { AlertManagement } from './components/AlertManagement';
import { IncidentLogs } from './components/IncidentLogs';
import { MapView } from './components/MapView';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [alertCount, setAlertCount] = useState(3);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Mobile Header - Fixed */}
      <header className="bg-primary text-primary-foreground px-4 py-3 shadow-lg sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Compass className="h-6 w-6" />
              <Shield className="h-3 w-3 absolute -bottom-0.5 -right-0.5 bg-primary rounded-full p-0.5" />
            </div>
            <div>
              <h1 className="text-lg leading-tight">Tourist Safety Network</h1>
              <p className="text-xs opacity-85 leading-tight">Safety Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-primary-foreground/10 h-9 w-9">
              <Bell className="h-4 w-4" />
              {alertCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-destructive text-destructive-foreground text-[10px]">
                  {alertCount}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 h-9 w-9">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content - Scrollable */}
      <main className="flex-1 overflow-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
          {/* Tab Content */}
          <div className="flex-1 p-3 pb-20">
            <TabsContent value="overview" className="mt-0">
              <DashboardOverview setActiveTab={setActiveTab} />
            </TabsContent>

            <TabsContent value="tourists" className="mt-0">
              <TouristMonitoring />
            </TabsContent>

            <TabsContent value="alerts" className="mt-0">
              <AlertManagement setAlertCount={setAlertCount} />
            </TabsContent>

            <TabsContent value="incidents" className="mt-0">
              <IncidentLogs />
            </TabsContent>

            <TabsContent value="map" className="mt-0">
              <MapView />
            </TabsContent>
          </div>

          {/* Bottom Navigation - Fixed */}
          <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 shadow-lg">
            <TabsList className="grid w-full grid-cols-5 h-16 bg-transparent rounded-none">
              <TabsTrigger value="overview" className="flex flex-col gap-1 p-2 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <Home className="h-5 w-5" />
                <span className="text-[10px] leading-tight">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="tourists" className="flex flex-col gap-1 p-2 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <Users className="h-5 w-5" />
                <span className="text-[10px] leading-tight">Tourists</span>
              </TabsTrigger>
              <TabsTrigger value="alerts" className="flex flex-col gap-1 p-2 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary relative">
                <AlertTriangle className="h-5 w-5" />
                <span className="text-[10px] leading-tight">Alerts</span>
                {alertCount > 0 && (
                  <Badge className="absolute top-1 right-2 h-4 w-4 p-0 flex items-center justify-center bg-destructive text-destructive-foreground text-[9px]">
                    {alertCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="incidents" className="flex flex-col gap-1 p-2 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <FileText className="h-5 w-5" />
                <span className="text-[10px] leading-tight">Incidents</span>
              </TabsTrigger>
              <TabsTrigger value="map" className="flex flex-col gap-1 p-2 h-full data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-[10px] leading-tight">Map</span>
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </main>
    </div>
  );
}