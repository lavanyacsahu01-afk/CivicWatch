import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Components
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import IssueCard from "@/components/IssueCard";
import IssueForm from "@/components/IssueForm";
import MapView from "@/components/MapView";
import LoginForm from "@/components/LoginForm";
import AuthorityDashboard from "@/components/AuthorityDashboard";
import NotFound from "@/pages/not-found";

// Mock data - TODO: replace with real data from backend
const mockIssues = [
  {
    id: "issue-1",
    title: "Large pothole on Main Street causing traffic issues",
    description: "There's a significant pothole near the intersection of Main St and Oak Ave that's been getting worse. It's causing cars to swerve and could be dangerous, especially at night.",
    category: "pothole" as const,
    status: "pending" as const,
    latitude: 40.7128,
    longitude: -74.0060,
    address: "123 Main Street, Downtown",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop",
    reportedBy: "Sarah Johnson",
    createdAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "issue-2", 
    title: "Broken streetlight at Park Avenue intersection",
    description: "The streetlight has been out for over a week, making it dangerous for pedestrians to cross at night. Multiple residents have reported near-miss incidents.",
    category: "streetlight" as const,
    status: "in_progress" as const,
    latitude: 40.7580,
    longitude: -73.9855,
    address: "456 Park Avenue, Midtown",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=200&h=200&fit=crop",
    reportedBy: "Mike Chen",
    createdAt: "2024-01-14T15:45:00Z"
  },
  {
    id: "issue-3",
    title: "Overflowing garbage bins attracting pests",
    description: "The garbage bins on Oak Street have been overflowing for days. This is attracting rats and creating a health hazard for the neighborhood.",
    category: "garbage" as const,
    status: "resolved" as const,
    latitude: 40.7589,
    longitude: -73.9851,
    address: "789 Oak Street, Upper East",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop",
    reportedBy: "Lisa Wang",
    createdAt: "2024-01-13T09:15:00Z"
  },
  {
    id: "issue-4",
    title: "Damaged sidewalk creating accessibility issues",
    description: "The sidewalk is severely cracked and uneven, making it difficult for wheelchair users and people with mobility aids to navigate safely.",
    category: "other" as const,
    status: "pending" as const,
    latitude: 40.7505,
    longitude: -73.9934,
    address: "321 Elm Street, West Side",
    reportedBy: "David Rodriguez",
    createdAt: "2024-01-12T14:20:00Z"
  }
];

function HomePage({ issues }: { issues: any[] }) {
  const [showReportForm, setShowReportForm] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection 
        onReportIssue={() => setShowReportForm(true)}
        onLearnMore={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      />
      
      {/* Recent Issues Section */}
      <section className="py-16 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Recent Community Reports</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what your neighbors are working on to improve our community together.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {issues.slice(0, 3).map((issue: any) => (
            <IssueCard 
              key={issue.id} 
              issue={issue}
              onViewDetails={(id) => console.log('Viewing issue:', id)}
              onAddComment={(id) => console.log('Adding comment to:', id)}
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Want to see all community issues and their locations?
          </p>
          <a href="/community" className="text-primary hover:underline font-medium">
            View Community Map →
          </a>
        </div>
      </section>

      {showReportForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <IssueForm 
            onSubmit={(data) => {
              console.log('New issue submitted:', data);
              setShowReportForm(false);
            }}
            onCancel={() => setShowReportForm(false)}
          />
        </div>
      )}
    </div>
  );
}

function CommunityPage({ issues }: { issues: any[] }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Community Issues</h1>
          <p className="text-muted-foreground">
            Explore all reported issues in your area and track their progress.
          </p>
        </div>
        
        <MapView
          issues={issues}
          onIssueClick={(issue) => console.log('Issue selected:', issue)}
          onAddIssue={(lat, lng) => console.log('Report issue at:', { lat, lng })}
        />
        
        {/* All Issues List */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">All Community Issues</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {issues.map((issue: any) => (
              <IssueCard 
                key={issue.id} 
                issue={issue}
                onViewDetails={(id) => console.log('Viewing issue:', id)}
                onAddComment={(id) => console.log('Adding comment to:', id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Report a Community Issue</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Help improve your neighborhood by reporting issues that need attention.
            Your report will be forwarded to the appropriate authorities.
          </p>
        </div>
        
        <IssueForm 
          onSubmit={(data) => {
            console.log('Issue submitted:', data);
            // TODO: Show success message and redirect
          }}
          onCancel={() => window.history.back()}
        />
      </div>
    </div>
  );
}

function AuthorityPage({ 
  issues, 
  onResolveIssue, 
  onStartProgress 
}: { 
  issues: any[]; 
  onResolveIssue: (id: string) => void; 
  onStartProgress: (id: string) => void; 
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Authority Dashboard</h1>
          <p className="text-muted-foreground">
            Manage and resolve community issues reported by citizens.
          </p>
        </div>
        
        <AuthorityDashboard
          issues={issues}
          onResolveIssue={onResolveIssue}
          onStartProgress={onStartProgress}
        />
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState<any>(null); // TODO: Replace with proper user type
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [issues, setIssues] = useState(mockIssues);

  const handleLogin = (loginData: any) => {
    console.log('User logged in:', loginData);
    
    // Simple credential check for authority
    if (loginData.role === 'authority' && 
        loginData.username === 'admin' && 
        loginData.password === 'admin123') {
      setUser({
        id: "authority-1",
        username: loginData.username,
        role: loginData.role,
        fullName: "Authority Administrator",
      });
      setShowLoginForm(false);
      return;
    }
    
    // For citizens, accept any credentials for demo
    if (loginData.role === 'citizen') {
      setUser({
        id: "user-1",
        username: loginData.username,
        role: loginData.role,
        fullName: loginData.username,
      });
      setShowLoginForm(false);
      return;
    }
    
    console.log('Invalid credentials');
  };

  const handleRegister = (registerData: any) => {
    console.log('User registered:', registerData);
    // TODO: Implement actual registration logic
    setUser({
      id: "user-1", 
      username: registerData.username,
      role: registerData.role,
      fullName: registerData.fullName,
    });
    setShowLoginForm(false);
  };

  const handleLogout = () => {
    console.log('User logged out');
    setUser(null);
  };

  const handleResolveIssue = (issueId: string) => {
    setIssues(prev => prev.map((issue: any) => 
      issue.id === issueId 
        ? { ...issue, status: 'resolved' }
        : issue
    ));
    console.log('Issue resolved:', issueId);
  };

  const handleStartProgress = (issueId: string) => {
    setIssues(prev => prev.map((issue: any) => 
      issue.id === issueId 
        ? { ...issue, status: 'in_progress' }
        : issue
    ));
    console.log('Issue started progress:', issueId);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header
            isLoggedIn={!!user}
            userRole={user?.role}
            userName={user?.fullName}
            onLoginClick={() => setShowLoginForm(true)}
            onLogoutClick={handleLogout}
          />
          
          <main>
            <Switch>
              <Route path="/" component={() => <HomePage issues={issues} />} />
              <Route path="/community" component={() => <CommunityPage issues={issues} />} />
              <Route path="/report" component={ReportPage} />
              <Route path="/authority" component={() => <AuthorityPage issues={issues} onResolveIssue={handleResolveIssue} onStartProgress={handleStartProgress} />} />
              <Route component={NotFound} />
            </Switch>
          </main>

          {showLoginForm && (
            <LoginForm
              onLogin={handleLogin}
              onRegister={handleRegister} 
              onClose={() => setShowLoginForm(false)}
            />
          )}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;