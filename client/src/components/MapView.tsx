import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge from "./StatusBadge";
import { MapPin, Filter, List, Map, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface MapIssue {
  id: string;
  title: string;
  category: "pothole" | "garbage" | "streetlight" | "other";
  status: "pending" | "in_progress" | "resolved";
  latitude: number;
  longitude: number;
  address?: string;
  reportedBy: string;
  createdAt: string;
}

interface MapViewProps {
  issues?: MapIssue[];
  onIssueClick?: (issue: MapIssue) => void;
  onAddIssue?: (lat: number, lng: number) => void;
  className?: string;
}

export default function MapView({ 
  issues = [], 
  onIssueClick, 
  onAddIssue,
  className 
}: MapViewProps) {
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  // Mock map click handler
  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Convert to mock lat/lng (this would be real coordinates in production)
    const lat = 40.7128 + (Math.random() - 0.5) * 0.01;
    const lng = -74.0060 + (Math.random() - 0.5) * 0.01;
    
    console.log("Map clicked at:", { x, y, lat, lng });
    onAddIssue?.(lat, lng);
  };

  const handleIssueClick = (issue: MapIssue) => {
    console.log("Issue clicked:", issue.id);
    onIssueClick?.(issue);
  };

  const filteredIssues = issues.filter(issue => {
    if (selectedCategory && issue.category !== selectedCategory) return false;
    if (selectedStatus && issue.status !== selectedStatus) return false;
    return true;
  });

  const categoryConfig = {
    pothole: { label: "Pothole", color: "bg-red-500", icon: "🕳️" },
    garbage: { label: "Garbage", color: "bg-orange-500", icon: "🗑️" },
    streetlight: { label: "Streetlight", color: "bg-purple-500", icon: "💡" },
    other: { label: "Other", color: "bg-gray-500", icon: "📝" },
  };

  const categories = Object.keys(categoryConfig) as Array<keyof typeof categoryConfig>;
  const statuses = ["pending", "in_progress", "resolved"] as const;

  return (
    <div className={cn("space-y-4", className)}>
      {/* Controls */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Community Issues Map
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "map" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("map")}
                data-testid="button-map-view"
              >
                <Map className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                data-testid="button-list-view"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              data-testid="button-filter-all"
            >
              <Filter className="h-4 w-4 mr-1" />
              All ({issues.length})
            </Button>
            {categories.map(category => {
              const count = issues.filter(i => i.category === category).length;
              return (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category === selectedCategory ? null : category)}
                  data-testid={`button-filter-${category}`}
                >
                  {categoryConfig[category].icon} {categoryConfig[category].label} ({count})
                </Button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {statuses.map(status => {
              const count = issues.filter(i => i.status === status).length;
              return (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status === selectedStatus ? null : status)}
                  data-testid={`button-filter-${status}`}
                >
                  <StatusBadge status={status} className="mr-1" />
                  ({count})
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Map/List View */}
      <Card className="h-96">
        <CardContent className="p-0 h-full">
          {viewMode === "map" ? (
            <div 
              className="relative h-full bg-gradient-to-br from-green-100 to-green-200 rounded-lg overflow-hidden cursor-crosshair"
              onClick={handleMapClick}
              data-testid="div-map"
            >
              {/* Mock map background */}
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
              </div>

              {/* Street grid overlay */}
              <div className="absolute inset-0">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={`h-${i}`} 
                       className="absolute w-full h-px bg-primary/20" 
                       style={{ top: `${12.5 * (i + 1)}%` }} />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`v-${i}`} 
                       className="absolute h-full w-px bg-primary/20" 
                       style={{ left: `${16.67 * (i + 1)}%` }} />
                ))}
              </div>

              {/* Issue markers */}
              {filteredIssues.map((issue, index) => (
                <div
                  key={issue.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover-elevate"
                  style={{
                    left: `${25 + (index % 4) * 15}%`,
                    top: `${25 + Math.floor(index / 4) * 20}%`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleIssueClick(issue);
                  }}
                  data-testid={`marker-issue-${issue.id}`}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg",
                    categoryConfig[issue.category].color
                  )}>
                    {categoryConfig[issue.category].icon}
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-background border rounded-lg p-2 shadow-lg min-w-48 opacity-0 hover:opacity-100 transition-opacity z-10">
                    <p className="font-medium text-sm">{issue.title}</p>
                    <p className="text-xs text-muted-foreground">{issue.address}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className="text-xs">{categoryConfig[issue.category].label}</Badge>
                      <StatusBadge status={issue.status} />
                    </div>
                  </div>
                </div>
              ))}

              {/* Click instruction */}
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-2 text-sm text-muted-foreground">
                <Plus className="h-4 w-4 inline mr-1" />
                Click anywhere to report an issue
              </div>

              {/* Legend */}
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
                <h4 className="font-medium text-sm">Legend</h4>
                {categories.map(category => (
                  <div key={category} className="flex items-center gap-2 text-sm">
                    <div className={cn("w-3 h-3 rounded-full", categoryConfig[category].color)}></div>
                    <span>{categoryConfig[category].label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-2 h-full overflow-y-auto" data-testid="div-list">
              {filteredIssues.length > 0 ? (
                filteredIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover-elevate cursor-pointer"
                    onClick={() => handleIssueClick(issue)}
                    data-testid={`item-list-issue-${issue.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{issue.title}</h4>
                      <p className="text-xs text-muted-foreground">{issue.address}</p>
                      <p className="text-xs text-muted-foreground">By {issue.reportedBy}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge className="text-xs">{categoryConfig[issue.category].label}</Badge>
                      <StatusBadge status={issue.status} />
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <MapPin className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No issues match your filters</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}