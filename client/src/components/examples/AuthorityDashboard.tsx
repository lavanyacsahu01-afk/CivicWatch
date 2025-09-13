import AuthorityDashboard from '../AuthorityDashboard'

export default function AuthorityDashboardExample() {
  const sampleIssues = [
    {
      id: "issue-1",
      title: "Large pothole on Main Street causing traffic issues",
      description: "There's a significant pothole near the intersection of Main St and Oak Ave that's been getting worse.",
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
      description: "The streetlight has been out for over a week, making it dangerous for pedestrians.",
      category: "streetlight" as const,
      status: "in_progress" as const,
      latitude: 40.7580,
      longitude: -73.9855,
      address: "456 Park Avenue, Midtown",
      reportedBy: "Mike Chen",
      createdAt: "2024-01-14T15:45:00Z"
    }
  ];

  return (
    <AuthorityDashboard
      issues={sampleIssues}
      onResolveIssue={(id) => console.log('Resolve issue:', id)}
      onStartProgress={(id) => console.log('Start progress:', id)}
    />
  )
}