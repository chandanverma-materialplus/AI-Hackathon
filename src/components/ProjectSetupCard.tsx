import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Project } from "./MainDashboard";

interface ProjectSetupCardProps {
  currentProject: Project | null;
  onProjectChange: (project: Project) => void;
}

const ProjectSetupCard = ({ currentProject, onProjectChange }: ProjectSetupCardProps) => {
  const [name, setName] = useState(currentProject?.name || "");
  const [type, setType] = useState(currentProject?.type || "web");
  const [size, setSize] = useState(currentProject?.size || "small");
  const [memoryMode, setMemoryMode] = useState(currentProject?.memoryMode || "no-memory");
  const [confluenceSpace, setConfluenceSpace] = useState(currentProject?.confluenceSpace || "");
  const [githubRepo, setGithubRepo] = useState(currentProject?.githubRepo || "");
  const [showConfluence, setShowConfluence] = useState(false);
  const [showGithub, setShowGithub] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    if (!name) {
      toast({
        title: "Error",
        description: "Project name is required",
        variant: "destructive",
      });
      return;
    }

    const project: Project = {
      id: currentProject?.id || crypto.randomUUID(),
      name,
      type,
      size,
      memoryMode,
      confluenceSpace: confluenceSpace || undefined,
      githubRepo: githubRepo || undefined,
    };

    onProjectChange(project);
    toast({
      title: "Project Saved",
      description: `Project "${name}" has been saved successfully`,
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Project Setup</CardTitle>
        <CardDescription>Configure your project settings and data sources</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="project-name">Project Name</Label>
          <Input
            id="project-name"
            placeholder="My Awesome Project"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Project name"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="project-type">Type of Project</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="project-type" aria-label="Project type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web">Web</SelectItem>
                <SelectItem value="mobile">Mobile</SelectItem>
                <SelectItem value="backend">Backend</SelectItem>
                <SelectItem value="data">Data</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="project-size">Size of Project</Label>
            <Select value={size} onValueChange={setSize}>
              <SelectTrigger id="project-size" aria-label="Project size">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tiny">Tiny</SelectItem>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label>Memory Mode</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p><strong>No memory:</strong> Fresh context each time</p>
                  <p><strong>Project memory:</strong> Reuse project structure</p>
                  <p><strong>Material memory:</strong> Include docs & standards</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <RadioGroup value={memoryMode} onValueChange={setMemoryMode}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no-memory" id="no-memory" />
              <Label htmlFor="no-memory" className="font-normal">No memory</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="project-memory" id="project-memory" />
              <Label htmlFor="project-memory" className="font-normal">Project memory</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="material-memory" id="material-memory" />
              <Label htmlFor="material-memory" className="font-normal">Material memory</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>Data Source Connectors</Label>
          <div className="flex gap-2">
            <Dialog open={showConfluence} onOpenChange={setShowConfluence}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" aria-label="Connect Confluence">
                  Connect Confluence
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Connect Confluence</DialogTitle>
                  <DialogDescription>
                    Enter your Confluence space key to import documentation
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="confluence-space">Space Key</Label>
                    <Input
                      id="confluence-space"
                      placeholder="MYSPACE"
                      value={confluenceSpace}
                      onChange={(e) => setConfluenceSpace(e.target.value)}
                      aria-label="Confluence space key"
                    />
                  </div>
                  <Button
                    onClick={() => {
                      setShowConfluence(false);
                      toast({
                        title: "Confluence Connected",
                        description: `Space "${confluenceSpace}" has been connected`,
                      });
                    }}
                    className="w-full"
                  >
                    Connect
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={showGithub} onOpenChange={setShowGithub}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" aria-label="Connect GitHub">
                  Connect GitHub
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Connect GitHub</DialogTitle>
                  <DialogDescription>
                    Enter your GitHub repository (owner/repo format)
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="github-repo">Repository</Label>
                    <Input
                      id="github-repo"
                      placeholder="owner/repo"
                      value={githubRepo}
                      onChange={(e) => setGithubRepo(e.target.value)}
                      aria-label="GitHub repository"
                    />
                  </div>
                  <Button
                    onClick={() => {
                      setShowGithub(false);
                      toast({
                        title: "GitHub Connected",
                        description: `Repository "${githubRepo}" has been connected`,
                      });
                    }}
                    className="w-full"
                  >
                    Connect
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} className="flex-1" aria-label="Save project">
            Save Project
          </Button>
          <Button variant="outline" className="flex-1" aria-label="Load existing project">
            Load Existing
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectSetupCard;
