import { useState } from "react";
import { Link } from "react-router-dom";
import { Smartphone, Home, Shield, Mail, Sparkles, Trash2, Image, MessageSquare, Zap, HardDrive, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import AISuggestions from "@/components/AISuggestions";

const Dashboard = () => {
  // Mock storage data
  const totalStorage = 128; // GB
  const usedStorage = 98; // GB
  const freeStorage = totalStorage - usedStorage;
  const usagePercentage = (usedStorage / totalStorage) * 100;

  const topFolders = [
    { name: "Photos", size: 42.5, color: "bg-primary", icon: Image },
    { name: "Videos", size: 28.3, color: "bg-accent", icon: Image },
    { name: "WhatsApp", size: 15.7, color: "bg-primary", icon: MessageSquare },
    { name: "Downloads", size: 8.2, color: "bg-accent", icon: Folder },
    { name: "Others", size: 3.3, color: "bg-muted", icon: HardDrive },
  ];

  const cleanerOptions = [
    {
      title: "Duplicate Media Cleaner",
      description: "Find and remove duplicate photos and videos",
      icon: Image,
      potential: "~12.4 GB",
      action: "Scan for Duplicates",
    },
    {
      title: "WhatsApp Junk Cleaner",
      description: "Remove old media and cached files from WhatsApp",
      icon: MessageSquare,
      potential: "~8.2 GB",
      action: "Clean WhatsApp",
    },
    {
      title: "Boost Mode",
      description: "Free up RAM and optimize performance",
      icon: Zap,
      potential: "Speed up 2-3x",
      action: "Boost Now",
    },
  ];

  const handleCleanAction = (title: string) => {
    toast.success(`${title} initiated!`, {
      description: "This is a demo. In production, this would perform the actual cleaning.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              PhoneDiet
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link to="/privacy">
              <Button variant="ghost" size="sm">
                <Shield className="h-4 w-4 mr-2" />
                Privacy
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                Contact
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Storage Dashboard</h1>
          <p className="text-muted-foreground">Monitor and optimize your phone's storage</p>
        </div>

        {/* Storage Overview */}
        <Card className="mb-8 border-2 shadow-medium">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <HardDrive className="h-6 w-6 text-primary" />
                  Storage Overview
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  {usedStorage} GB used of {totalStorage} GB
                </CardDescription>
              </div>
              <Badge variant={usagePercentage > 80 ? "destructive" : "secondary"} className="text-lg px-4 py-2">
                {Math.round(usagePercentage)}% Full
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Used: {usedStorage} GB</span>
                <span className="text-muted-foreground">Free: {freeStorage} GB</span>
              </div>
              <Progress value={usagePercentage} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Top Folders */}
          <div className="lg:col-span-2 space-y-8">
            {/* Top Folders */}
            <Card className="border-2 shadow-soft">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Folder className="h-5 w-5 text-primary" />
                  Top Storage Consumers
                </CardTitle>
                <CardDescription>Your largest folders and files</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topFolders.map((folder, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${folder.color} flex items-center justify-center`}>
                          <folder.icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{folder.name}</p>
                          <p className="text-sm text-muted-foreground">{folder.size} GB</p>
                        </div>
                      </div>
                      <Badge variant="outline">{((folder.size / usedStorage) * 100).toFixed(1)}%</Badge>
                    </div>
                    <Progress value={(folder.size / usedStorage) * 100} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Cleaner Options */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Cleaning Tools</h2>
              {cleanerOptions.map((option, index) => (
                <Card key={index} className="border-2 hover:shadow-medium transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                          <option.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{option.title}</CardTitle>
                          <CardDescription className="text-sm mt-1">
                            {option.description}
                          </CardDescription>
                          <Badge className="mt-2" variant="secondary">
                            Potential: {option.potential}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        onClick={() => handleCleanAction(option.title)}
                        className="bg-gradient-primary hover:opacity-90"
                      >
                        {option.action}
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column - AI Suggestions */}
          <div className="lg:col-span-1">
            <AISuggestions storageData={{ totalStorage, usedStorage, topFolders }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;