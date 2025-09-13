import { Badge } from "@/components/ui/badge";
import { Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "pending" | "in_progress" | "resolved";
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: "Pending",
      icon: Clock,
      className: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200",
    },
    in_progress: {
      label: "In Progress", 
      icon: AlertTriangle,
      className: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
    },
    resolved: {
      label: "Resolved",
      icon: CheckCircle,
      className: "bg-green-100 text-green-800 border-green-200 hover:bg-green-200",
    },
  };

  const { label, icon: Icon, className: statusClassName } = statusConfig[status];

  return (
    <Badge
      className={cn(statusClassName, className)}
      data-testid={`badge-status-${status}`}
    >
      <Icon className="w-3 h-3 mr-1" />
      {label}
    </Badge>
  );
}