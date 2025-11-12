import { useState } from "react";
import ProjectSetupCard from "./ProjectSetupCard";
import PromptWindowCard from "./PromptWindowCard";
import RulesManagerCard from "./RulesManagerCard";
import OutputsCard from "./OutputsCard";

export interface Project {
  id: string;
  name: string;
  type: string;
  size: string;
  memoryMode: string;
  confluenceSpace?: string;
  githubRepo?: string;
}

const MainDashboard = () => {
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Auto-Doc 3000</h1>
          <p className="text-sm text-muted-foreground">
            Generate company-standard code and docs with a few prompts
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <ProjectSetupCard
            currentProject={currentProject}
            onProjectChange={setCurrentProject}
          />
          <RulesManagerCard currentProject={currentProject} />
          <PromptWindowCard currentProject={currentProject} />
          <OutputsCard currentProject={currentProject} />
        </div>
      </main>
    </div>
  );
};

export default MainDashboard;
