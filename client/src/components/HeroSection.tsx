import { Button } from "@/components/ui/button";
import { MapPin, Camera, Users, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Community_infrastructure_hero_image_f730a4fa.png";

interface HeroSectionProps {
  onReportIssue?: () => void;
  onLearnMore?: () => void;
}

export default function HeroSection({ onReportIssue, onLearnMore }: HeroSectionProps) {
  const handleReportIssue = () => {
    console.log("Report issue clicked");
    onReportIssue?.();
  };

  const handleLearnMore = () => {
    console.log("Learn more clicked");
    onLearnMore?.();
  };

  const stats = [
    { icon: MapPin, value: "1,234", label: "Issues Resolved" },
    { icon: Camera, value: "567", label: "Reports This Month" },
    { icon: Users, value: "2,890", label: "Active Citizens" },
    { icon: TrendingUp, value: "89%", label: "Resolution Rate" },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Community infrastructure"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Make Your Community
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-green-100 to-green-200">
              Better Together
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Report potholes, broken streetlights, garbage issues, and other civic problems. 
            Track their status and help build a stronger community.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg font-semibold"
              onClick={handleReportIssue}
              data-testid="button-report-issue"
            >
              <Camera className="mr-2 h-5 w-5" />
              Report an Issue
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold"
              onClick={handleLearnMore}
              data-testid="button-learn-more"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Explore Community
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover-elevate"
                data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-white">{value}</div>
                    <div className="text-sm text-white/80 font-medium">{label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* How it works indicator */}
          <div className="mt-16 text-center">
            <p className="text-white/80 mb-4">Simple • Fast • Effective</p>
            <div className="flex justify-center items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <span className="text-white/90">Report</span>
              </div>
              <div className="w-8 h-px bg-white/40"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <span className="text-white/90">Track</span>
              </div>
              <div className="w-8 h-px bg-white/40"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <span className="text-white/90">Resolve</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}