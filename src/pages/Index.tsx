import { useState } from "react";
import AuthScreen from "@/components/AuthScreen";
import MainDashboard from "@/components/MainDashboard";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <AuthScreen onAuthSuccess={() => setIsAuthenticated(true)} />;
  }

  return <MainDashboard />;
};

export default Index;
