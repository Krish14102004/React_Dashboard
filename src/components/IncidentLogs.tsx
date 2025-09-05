import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { FileText, Shield, MapPin, User, Upload, Send, UserPlus, Search } from 'lucide-react';
import exampleImage from 'figma:asset/9d5508b6c7518eb9d4000f2f6e11b4ff201c8c20.png';

export function IncidentLogs() {
  const [formData, setFormData] = useState({
    name: 'John Smith',
    age: '28',
    currentLocation: 'Marina Bay, Singapore',
    description: '',
    attachments: null as File | null
  });
  const [reportingFor, setReportingFor] = useState<'self' | 'other'>('self');
  const [searchLocation, setSearchLocation] = useState('');

  const incidents = [
    {
      id: 'INC-2024-001',
      type: 'SOS Response',
      touristId: 'T4521',
      location: 'Marina Bay, Zone A2',
      timestamp: '2024-12-03 09:15:00',
      status: 'Resolved',
      officer: 'Off. Rodriguez',
      description: 'Tourist reported feeling unwell, medical assistance provided',
      severity: 'Medium',
      responseTime: '3m 15s',
      blockchainHash: 'bc1a2f3e...',
      verified: true
    },
    {
      id: 'INC-2024-002',
      type: 'Anomaly Investigation',
      touristId: 'T6789',
      location: 'Chinatown, Zone B1',
      timestamp: '2024-12-03 08:45:00',
      status: 'In Progress',
      officer: 'Off. Chen',
      description: 'Prolonged inactivity detected, currently investigating',
      severity: 'High',
      responseTime: '1m 45s',
      blockchainHash: 'bc2b3c4d...',
      verified: true
    },
    {
      id: 'INC-2024-003',
      type: 'Emergency Response',
      touristId: 'T1234',
      location: 'Sentosa Island, Zone C3',
      timestamp: '2024-12-03 07:30:00',
      status: 'Resolved',
      officer: 'Off. Kumar',
      description: 'Tourist lost, assistance provided to return to hotel',
      severity: 'Low',
      responseTime: '8m 30s',
      blockchainHash: 'bc3c4d5e...',
      verified: true
    },
    {
      id: 'INC-2024-004',
      type: 'SOS Response',
      touristId: 'T9876',
      location: 'Orchard Road, Zone D1',
      timestamp: '2024-12-02 18:22:00',
      status: 'Resolved',
      officer: 'Off. Williams',
      description: 'Tourist reported theft, police report filed',
      severity: 'High',
      responseTime: '2m 10s',
      blockchainHash: 'bc4d5e6f...',
      verified: true
    },
    {
      id: 'INC-2024-005',
      type: 'Welfare Check',
      touristId: 'T5555',
      location: 'Clarke Quay, Zone E1',
      timestamp: '2024-12-02 16:15:00',
      status: 'Resolved',
      officer: 'Off. Singh',
      description: 'Routine welfare check, tourist confirmed safe',
      severity: 'Low',
      responseTime: '5m 00s',
      blockchainHash: 'bc5e6f7g...',
      verified: true
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, attachments: file }));
  };

  const handleSubmit = () => {
    // Mock submission logic
    alert(`Incident report submitted for ${reportingFor === 'self' ? 'yourself' : 'another person'}`);
    // Reset form
    setFormData({
      name: '',
      age: '',
      currentLocation: '',
      description: '',
      attachments: null
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'in progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };



  return (
    <div className="space-y-6">
      {/* Floating Ticket-Style Incident Report Card */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 shadow-2xl">
        <div className="relative">
          {/* Bright White Floating Card */}
          <Card className="bg-white shadow-xl border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="space-y-4 p-6">
                {/* Toggle Buttons */}
                <div className="flex items-center justify-center space-x-2 mb-6">
                  <Button 
                    variant={reportingFor === 'self' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setReportingFor('self')}
                    className="text-xs px-4"
                  >
                    Report for Myself
                  </Button>
                  <Button 
                    variant={reportingFor === 'other' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setReportingFor('other')}
                    className="text-xs px-4"
                  >
                    <UserPlus className="h-3 w-3 mr-1" />
                    Report for Another Person
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">
                      {reportingFor === 'self' ? 'Your Name' : 'Person\'s Name'}
                    </label>
                    <Input 
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="h-9 text-sm bg-gray-50 border-gray-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Age</label>
                    <Input 
                      placeholder="Age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      className="h-9 text-sm bg-gray-50 border-gray-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Current Location</label>
                  <Input 
                    placeholder="Marina Bay, Singapore"
                    value={formData.currentLocation}
                    onChange={(e) => handleInputChange('currentLocation', e.target.value)}
                    className="h-9 text-sm bg-gray-50 border-gray-200"
                  />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Incident Description
                  </label>
                  <Textarea 
                    placeholder={reportingFor === 'self' 
                      ? "Describe what happened to you..." 
                      : "Describe the incident or why this person needs help..."
                    }
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="text-sm resize-none bg-gray-50 border-gray-200"
                    rows={3}
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2">
                    <input
                      type="file"
                      id="file-upload"
                      className="hidden"
                      accept="image/*,video/*,.pdf"
                      onChange={handleFileUpload}
                    />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-xs h-8"
                      onClick={() => document.getElementById('file-upload')?.click()}
                    >
                      <Upload className="h-3 w-3 mr-1" />
                      {formData.attachments ? 'File Added' : 'Attach File'}
                    </Button>
                    {formData.attachments && (
                      <span className="text-xs text-muted-foreground">
                        {formData.attachments.name}
                      </span>
                    )}
                  </div>
                  
                  <Button 
                    className="text-xs px-6 h-8"
                    onClick={handleSubmit}
                    disabled={!formData.name || !formData.description}
                  >
                    <Send className="h-3 w-3 mr-1" />
                    Submit Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-4 h-4 bg-slate-900 transform rotate-45 -translate-x-2 -translate-y-2"></div>
          <div className="absolute top-0 right-0 w-4 h-4 bg-slate-900 transform rotate-45 translate-x-2 -translate-y-2"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 bg-slate-900 transform rotate-45 -translate-x-2 translate-y-2"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-slate-900 transform rotate-45 translate-x-2 translate-y-2"></div>
        </div>
      </div>

      {/* Help People Around You */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            Help People Around You
          </CardTitle>
          <CardDescription>
            Find people in your area who need assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by Tourist ID"
              className="pl-10 h-10"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
            />
          </div>
          
          {searchLocation && (
            <div className="space-y-3 pt-2">
              <div className="text-sm text-muted-foreground">
                People needing help near "{searchLocation}":
              </div>
              
              <div className="space-y-2">
                {[
                  { name: "Sarah M.", distance: "0.3 km", issue: "Lost and confused", priority: "Medium", description: "Tourist lost near shopping area" },
                  { name: "Mark K.", distance: "0.7 km", issue: "Medical assistance", priority: "High", description: "Elderly person needs help with medication" },
                  { name: "Lisa P.", distance: "1.1 km", issue: "Language barrier", priority: "Low", description: "Needs help communicating with locals" }
                ].map((person, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        person.priority === 'High' ? 'bg-red-500' : 
                        person.priority === 'Medium' ? 'bg-orange-500' : 'bg-green-500'
                      }`}></div>
                      <div>
                        <p className="text-sm">{person.name}</p>
                        <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                          <span>{person.distance} away</span>
                          <span>•</span>
                          <span>{person.issue}</span>
                          <span>•</span>
                          <span className={person.priority === 'High' ? 'text-red-600' : person.priority === 'Medium' ? 'text-orange-600' : 'text-green-600'}>
                            {person.priority}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{person.description}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs">
                      Offer Help
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Blockchain Verification - Moved to bottom */}
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-2 rounded-full bg-green-100">
              <Shield className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-center">
              <p className="text-sm text-green-800 mb-1">Blockchain Verification Active</p>
              <p className="text-xs text-green-600">
                All reports are secured and tamper-proof • Legally valid documentation
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}