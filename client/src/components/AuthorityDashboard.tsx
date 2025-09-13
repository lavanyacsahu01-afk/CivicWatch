import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge from "./StatusBadge";
import { CheckCircle, Clock, AlertTriangle, MapPin, User, Calendar } from "lucide-react";

interface Issue {
  id: string;
  title: string;
  description: string;
  category: "pothole" | "garbage" | "streetlight" | "other";
  status: "pending" | "in_progress" | "resolved";
  latitude: number;
  longitude: number;
  address?: string;
  imageUrl?: string;
  reportedBy: string;
  createdAt: string;
}

interface AuthorityDashboardProps {
  issues?: Issue[];
  onResolveIssue?: (issueId: string) => void;
  onStartProgress?: (issueId: string) => void;
}

export default function AuthorityDashboard({ 
  issues = [], 
  onResolveIssue, 
  onStartProgress 
}: AuthorityDashboardProps) {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "pending" | "in_progress">("all");

  const pendingIssues = issues.filter(issue => issue.status === "pending");
  const inProgressIssues = issues.filter(issue => issue.status === "in_progress");
  const resolvedIssues = issues.filter(issue => issue.status === "resolved");

  const filteredIssues = issues.filter(issue => {
    if (selectedFilter === "all") return issue.status !== "resolved";
    return issue.status === selectedFilter;
  });

  const handleStartProgress = (issueId: string) => {
    console.log("Starting progress on issue:", issueId);
    onStartProgress?.(issueId);
  };

  const handleResolveIssue = (issueId: string) => {
    console.log("Resolving issue:", issueId);
    onResolveIssue?.(issueId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const categoryConfig = {
    pothole: { label: "Pothole", color: "bg-red-100 text-red-800 border-red-200", icon: "🕳️" },
    garbage: { label: "Garbage", color: "bg-orange-100 text-orange-800 border-orange-200", icon: "🗑️" },
    streetlight: { label: "Streetlight", color: "bg-purple-100 text-purple-800 border-purple-200", icon: "💡" },
    other: { label: "Other", color: "bg-gray-100 text-gray-800 border-gray-200", icon: "📝" },
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Issues</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingIssues.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{inProgressIssues.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                <p className="text-2xl font-bold text-green-600">{resolvedIssues.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Issue Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Button
              variant={selectedFilter === "all" ? "default" : "outline"}
              onClick={() => setSelectedFilter("all")}
              data-testid="button-filter-active"
            >
              Active Issues ({pendingIssues.length + inProgressIssues.length})
            </Button>
            <Button
              variant={selectedFilter === "pending" ? "default" : "outline"}
              onClick={() => setSelectedFilter("pending")}
              data-testid="button-filter-pending"
            >
              Pending ({pendingIssues.length})
            </Button>
            <Button
              variant={selectedFilter === "in_progress" ? "default" : "outline"}
              onClick={() => setSelectedFilter("in_progress")}
              data-testid="button-filter-progress"
            >
              In Progress ({inProgressIssues.length})
            </Button>
          </div>

          {/* Issues List */}
          <div className="space-y-4">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <Card key={issue.id} className="hover-elevate" data-testid={`card-authority-issue-${issue.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className={categoryConfig[issue.category].color}>
                            {categoryConfig[issue.category].icon} {categoryConfig[issue.category].label}
                          </Badge>
                          <StatusBadge status={issue.status} />
                        </div>
                        
                        <h3 className="font-semibold text-lg mb-2" data-testid={`text-authority-title-${issue.id}`}>
                          {issue.title}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm mb-4 leading-relaxed" data-testid={`text-authority-description-${issue.id}`}>
                          {issue.description}
                        </p>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          {issue.address && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4 text-primary" />
                              <span>{issue.address}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4 text-primary" />
                            <span>Reported by {issue.reportedBy}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>{formatDate(issue.createdAt)}</span>
                          </div>
                        </div>
                      </div>

                      {issue.imageUrl && (
                        <div className="flex-shrink-0">
                          <img
                            src={issue.imageUrl}
                            alt="Issue photo"
                            className="w-20 h-20 rounded-md object-cover"
                          />
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-6 pt-4 border-t">
                      {issue.status === "pending" && (
                        <Button
                          onClick={() => handleStartProgress(issue.id)}
                          className="flex-1"
                          data-testid={`button-start-progress-${issue.id}`}
                        >
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Start Working
                        </Button>
                      )}
                      
                      {issue.status === "in_progress" && (
                        <Button
                          onClick={() => handleResolveIssue(issue.id)}
                          className="flex-1"
                          data-testid={`button-resolve-${issue.id}`}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark as Resolved
                        </Button>
                      )}

                      {issue.status === "pending" && (
                        <Button
                          variant="outline"
                          onClick={() => handleResolveIssue(issue.id)}
                          className="flex-1"
                          data-testid={`button-resolve-directly-${issue.id}`}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Resolve Directly
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">No {selectedFilter === "all" ? "active" : selectedFilter} issues</p>
                <p>Great job keeping the community in good shape!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}