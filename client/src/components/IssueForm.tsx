import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Camera, Upload, X } from "lucide-react";

interface IssueFormProps {
  onSubmit?: (data: IssueFormData) => void;
  onCancel?: () => void;
  initialData?: Partial<IssueFormData>;
}

export interface IssueFormData {
  title: string;
  description: string;
  category: "pothole" | "garbage" | "streetlight" | "other";
  latitude?: number;
  longitude?: number;
  address?: string;
  imageFile?: File;
}

export default function IssueForm({ onSubmit, onCancel, initialData }: IssueFormProps) {
  const [formData, setFormData] = useState<IssueFormData>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    category: initialData?.category || "other",
    latitude: initialData?.latitude,
    longitude: initialData?.longitude,
    address: initialData?.address || "",
    imageFile: initialData?.imageFile,
  });
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const handleInputChange = (field: keyof IssueFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleInputChange("imageFile", file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target?.result as string);
      reader.readAsDataURL(file);
      console.log("Image selected:", file.name);
    }
  };

  const removeImage = () => {
    handleInputChange("imageFile", undefined);
    setImagePreview(null);
    console.log("Image removed");
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      console.log("Geolocation is not supported by this browser");
      return;
    }

    setIsGettingLocation(true);
    console.log("Getting current location...");
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        handleInputChange("latitude", latitude);
        handleInputChange("longitude", longitude);
        handleInputChange("address", `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        setIsGettingLocation(false);
        console.log("Location obtained:", { latitude, longitude });
      },
      (error) => {
        console.error("Error getting location:", error.message);
        setIsGettingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      console.log("Title and description are required");
      return;
    }

    setIsSubmitting(true);
    console.log("Submitting issue:", formData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onSubmit?.(formData);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      title: "",
      description: "",
      category: "other",
      latitude: undefined,
      longitude: undefined,
      address: "",
      imageFile: undefined,
    });
    setImagePreview(null);
  };

  const handleCancel = () => {
    console.log("Form cancelled");
    onCancel?.();
  };

  return (
    <Card className="w-full max-w-2xl mx-auto max-h-[90vh] flex flex-col" data-testid="card-issue-form">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          Report a Community Issue
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Issue Title *</Label>
            <Input
              id="title"
              placeholder="Brief description of the issue"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              data-testid="input-title"
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
              <SelectTrigger data-testid="select-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pothole">🕳️ Pothole</SelectItem>
                <SelectItem value="garbage">🗑️ Garbage/Waste</SelectItem>
                <SelectItem value="streetlight">💡 Streetlight</SelectItem>
                <SelectItem value="other">📝 Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Provide detailed information about the issue..."
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              data-testid="textarea-description"
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Photo (Optional)</Label>
            <div className="border-2 border-dashed border-muted rounded-lg p-4">
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-md"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={removeImage}
                    data-testid="button-remove-image"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <Label htmlFor="image-upload" className="cursor-pointer text-primary hover:underline">
                    Click to upload an image
                  </Label>
                  <Input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                    data-testid="input-image"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <Label>Location</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Enter address or use GPS"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                className="flex-1"
                data-testid="input-address"
              />
              <Button
                type="button"
                variant="outline"
                onClick={getCurrentLocation}
                disabled={isGettingLocation}
                data-testid="button-get-location"
              >
                <MapPin className="h-4 w-4" />
                {isGettingLocation ? "Getting..." : "GPS"}
              </Button>
            </div>
            {formData.latitude && formData.longitude && (
              <p className="text-sm text-muted-foreground">
                📍 Coordinates: {formData.latitude.toFixed(4)}, {formData.longitude.toFixed(4)}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting || !formData.title.trim() || !formData.description.trim()}
              data-testid="button-submit"
            >
              {isSubmitting ? "Submitting..." : "Submit Report"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}