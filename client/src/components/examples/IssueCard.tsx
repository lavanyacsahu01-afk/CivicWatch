import IssueCard from '../IssueCard'

export default function IssueCardExample() {
  const sampleIssue = {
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
  };

  return (
    <div className="max-w-md">
      <IssueCard 
        issue={sampleIssue}
        onViewDetails={(id) => console.log('View details clicked for:', id)}
        onAddComment={(id) => console.log('Add comment clicked for:', id)}
      />
    </div>
  )
}