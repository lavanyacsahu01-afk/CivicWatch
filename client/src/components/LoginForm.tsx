import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, Mail, Lock, UserPlus, LogIn, MapPin } from "lucide-react";

interface LoginFormProps {
  onLogin?: (data: LoginData) => void;
  onRegister?: (data: RegisterData) => void;
  onClose?: () => void;
}

interface LoginData {
  username: string;
  password: string;
  role: "citizen" | "authority";
}

interface RegisterData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "citizen" | "authority";
}

export default function LoginForm({ onLogin, onRegister, onClose }: LoginFormProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [loginData, setLoginData] = useState<LoginData>({
    username: "",
    password: "",
    role: "citizen",
  });

  const [registerData, setRegisterData] = useState<RegisterData>({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "citizen",
  });

  const handleLoginChange = (field: keyof LoginData, value: string) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegisterChange = (field: keyof RegisterData, value: string) => {
    setRegisterData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.username.trim() || !loginData.password.trim()) {
      console.log("Username and password are required");
      return;
    }

    setIsSubmitting(true);
    console.log("Logging in:", { ...loginData, password: "[HIDDEN]" });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onLogin?.(loginData);
    setIsSubmitting(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!registerData.fullName.trim() || !registerData.username.trim() || 
        !registerData.email.trim() || !registerData.password.trim()) {
      console.log("All fields are required");
      return;
    }
    
    if (registerData.password !== registerData.confirmPassword) {
      console.log("Passwords do not match");
      return;
    }

    if (registerData.password.length < 6) {
      console.log("Password must be at least 6 characters");
      return;
    }

    setIsSubmitting(true);
    console.log("Registering:", { ...registerData, password: "[HIDDEN]", confirmPassword: "[HIDDEN]" });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onRegister?.(registerData);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary p-3 rounded-lg">
              <MapPin className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to CivicReport</CardTitle>
          <p className="text-muted-foreground">
            Join your community in making a difference
          </p>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "login" | "register")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" data-testid="tab-login">Sign In</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Sign Up</TabsTrigger>
            </TabsList>
            
            {/* Login Tab */}
            <TabsContent value="login" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">Username</Label>
                  <Input
                    id="login-username"
                    placeholder="Enter your username"
                    value={loginData.username}
                    onChange={(e) => handleLoginChange("username", e.target.value)}
                    data-testid="input-login-username"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => handleLoginChange("password", e.target.value)}
                    data-testid="input-login-password"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-role">I am a</Label>
                  <Select value={loginData.role} onValueChange={(value) => handleLoginChange("role", value)}>
                    <SelectTrigger data-testid="select-login-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="citizen">👤 Citizen</SelectItem>
                      <SelectItem value="authority">🏛️ Authority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-testid="button-login-submit"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    {isSubmitting ? "Signing in..." : "Sign In"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    data-testid="button-login-cancel"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register" className="space-y-4">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-fullname">Full Name</Label>
                  <Input
                    id="register-fullname"
                    placeholder="Enter your full name"
                    value={registerData.fullName}
                    onChange={(e) => handleRegisterChange("fullName", e.target.value)}
                    data-testid="input-register-fullname"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-username">Username</Label>
                  <Input
                    id="register-username"
                    placeholder="Choose a username"
                    value={registerData.username}
                    onChange={(e) => handleRegisterChange("username", e.target.value)}
                    data-testid="input-register-username"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-email">Email</Label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="Enter your email"
                    value={registerData.email}
                    onChange={(e) => handleRegisterChange("email", e.target.value)}
                    data-testid="input-register-email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-password">Password</Label>
                  <Input
                    id="register-password"
                    type="password"
                    placeholder="Create a password (6+ chars)"
                    value={registerData.password}
                    onChange={(e) => handleRegisterChange("password", e.target.value)}
                    data-testid="input-register-password"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-confirm">Confirm Password</Label>
                  <Input
                    id="register-confirm"
                    type="password"
                    placeholder="Confirm your password"
                    value={registerData.confirmPassword}
                    onChange={(e) => handleRegisterChange("confirmPassword", e.target.value)}
                    data-testid="input-register-confirm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-role">I am a</Label>
                  <Select value={registerData.role} onValueChange={(value) => handleRegisterChange("role", value)}>
                    <SelectTrigger data-testid="select-register-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="citizen">👤 Citizen</SelectItem>
                      <SelectItem value="authority">🏛️ Authority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isSubmitting}
                    data-testid="button-register-submit"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    {isSubmitting ? "Creating account..." : "Create Account"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    data-testid="button-register-cancel"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}