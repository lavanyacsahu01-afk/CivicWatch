import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StatusBadge from "./StatusBadge";
import { MapPin, Calendar, User, Eye, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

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

interface IssueCardProps {
  issue: Issue;
  onViewDetails?: (id: string) => void;
  onAddComment?: (id: string) => void;
  className?: string;
}

export default function IssueCard({ 
  issue, 
  onViewDetails, 
  onAddComment,
  className 
}: IssueCardProps) {
  const categoryConfig = {
    pothole: { label: "Pothole", color: "bg-red-100 text-red-800 border-red-200" },
    garbage: { label: "Garbage", color: "bg-orange-100 text-orange-800 border-orange-200" },
    streetlight: { label: "Streetlight", color: "bg-purple-100 text-purple-800 border-purple-200" },
    other: { label: "Other", color: "bg-gray-100 text-gray-800 border-gray-200" },
  };

  const { label: categoryLabel, color: categoryColor } = categoryConfig[issue.category];

  const handleViewDetails = () => {
    console.log("View details clicked for issue:", issue.id);
    onViewDetails?.(issue.id);
  };

  const handleAddComment = () => {
    console.log("Add comment clicked for issue:", issue.id);
    onAddComment?.(issue.id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className={cn("hover-elevate transition-all duration-200", className)} data-testid={`card-issue-${issue.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={categoryColor} data-testid={`badge-category-${issue.category}`}>
                {categoryLabel}
              </Badge>
              <StatusBadge status={issue.status} />
            </div>
            <h3 className="font-semibold text-lg text-foreground leading-tight line-clamp-2" data-testid={`text-issue-title-${issue.id}`}>
              {issue.title}
            </h3>
          </div>
          {issue.imageUrl && (
            <div className="flex-shrink-0">
              <img
                src={issue.imageUrl}
                alt="Issue photo"
                className="w-16 h-16 rounded-md object-cover"
                data-testid={`img-issue-${issue.id}`}
              />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3" data-testid={`text-description-${issue.id}`}>
          {issue.description}
        </p>

        <div className="space-y-2 text-sm text-muted-foreground">
          {issue.address && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="truncate" data-testid={`text-address-${issue.id}`}>{issue.address}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <span data-testid={`text-reported-by-${issue.id}`}>Reported by {issue.reportedBy}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span data-testid={`text-created-at-${issue.id}`}>{formatDate(issue.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleViewDetails}
            data-testid={`button-view-details-${issue.id}`}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            onClick={handleAddComment}
            data-testid={`button-add-comment-${issue.id}`}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Comment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}