import MapView from '../MapView'

export default function MapViewExample() {
  // Mock data for demonstration
  const sampleIssues = [
    {
      id: "issue-1",
      title: "Large pothole on Main Street",
      category: "pothole" as const,
      status: "pending" as const,
      latitude: 40.7128,
      longitude: -74.0060,
      address: "123 Main Street, Downtown",
      reportedBy: "Sarah Johnson",
      createdAt: "2024-01-15T10:30:00Z"
    },
    {
      id: "issue-2", 
      title: "Broken streetlight at Park Ave",
      category: "streetlight" as const,
      status: "in_progress" as const,
      latitude: 40.7580,
      longitude: -73.9855,
      address: "456 Park Avenue, Midtown",
      reportedBy: "Mike Chen",
      createdAt: "2024-01-14T15:45:00Z"
    },
    {
      id: "issue-3",
      title: "Overflowing garbage bin",
      category: "garbage" as const,
      status: "resolved" as const,
      latitude: 40.7589,
      longitude: -73.9851,
      address: "789 Oak Street, Upper East",
      reportedBy: "Lisa Wang",
      createdAt: "2024-01-13T09:15:00Z"
    }
  ];

  return (
    <MapView
      issues={sampleIssues}
      onIssueClick={(issue) => console.log('Issue clicked:', issue)}
      onAddIssue={(lat, lng) => console.log('Add issue at:', { lat, lng })}
    />
  )
}