import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import type { Project } from "./MainDashboard";

interface PromptWindowCardProps {
  currentProject: Project | null;
}

const examplePrompts = [
  "Create CRUD service",
  "Add repository pattern",
  "Add API README",
  "Implement authentication",
  "Add error handling",
  "Create unit tests",
];

const generateSessionId = () => {
  return Array.from({ length: 16 }, () => 
    Math.random().toString(36)[2] || '0'
  ).join('');
};

const PromptWindowCard = ({ currentProject }: PromptWindowCardProps) => {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("typescript");
  const [model, setModel] = useState("gpt-4o-mini");
  const [targetPath, setTargetPath] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleChipClick = (text: string) => {
    setPrompt((prev) => (prev ? `${prev}\n${text}` : text));
  };

  const handleGenerateCode = async () => {
    if (!currentProject) {
      toast({
        title: "No Project",
        description: "Please save a project first",
        variant: "destructive",
      });
      return;
    }

    if (!prompt || !targetPath) {
      toast({
        title: "Missing Fields",
        description: "Please provide both prompt and target path",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    try {
      // Prepare the memory value based on project memory mode
      const memoryValue = currentProject.memoryMode !== "no-memory";
      
      // Prepare the API payload
      const payload = {
        prompt,
        language,
        model,
        target_path: targetPath,
        memory: memoryValue,
        session_id: generateSessionId()
      };

      // Call the API
      const response = await fetch('http://20.57.134.240:5678/webhook/api/codegen/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API call failed with status ${response.status}`);
      }

      const result = await response.json();
      
      toast({
        title: "Code Generated",
        description: `Generated code for ${targetPath}`,
      });
    } catch (error) {
      console.error('API call error:', error);
      toast({
        title: "Generation Failed",
        description: "Failed to generate code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateDocs = async (docType: string) => {
    if (!currentProject) {
      toast({
        title: "No Project",
        description: "Please save a project first",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    try {
      // Prepare the memory value based on project memory mode
      const memoryValue = currentProject.memoryMode !== "no-memory";
      
      // Prepare the API payload
      const payload = {
        prompt: `${prompt} - Generate ${docType} documentation`,
        language,
        model,
        target_path: targetPath || `docs/${docType.replace(/\s+/g, '_').toLowerCase()}.md`,
        memory: memoryValue,
        session_id: generateSessionId()
      };

      // Call the API
      const response = await fetch('http://20.57.134.240:5678/webhook/api/codegen/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API call failed with status ${response.status}`);
      }

      const result = await response.json();
      
      toast({
        title: "Documentation Generated",
        description: `Generated ${docType}`,
      });
    } catch (error) {
      console.error('API call error:', error);
      toast({
        title: "Generation Failed",
        description: "Failed to generate documentation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Prompt Window</CardTitle>
        <CardDescription>Enter your generation requirements</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="prompt-input">Input Field</Label>
          <Textarea
            id="prompt-input"
            placeholder="Describe what you want to generate..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={6}
            aria-label="Prompt input"
          />
        </div>

        <div className="space-y-2">
          <Label>Example Prompts</Label>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((example) => (
              <Button
                key={example}
                variant="outline"
                size="sm"
                onClick={() => handleChipClick(example)}
                aria-label={`Add example prompt: ${example}`}
              >
                {example}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language" aria-label="Programming language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="typescript">TypeScript</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="java">Java</SelectItem>
                <SelectItem value="go">Go</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="model" aria-label="AI model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4.1">GPT-4.1</SelectItem>
                <SelectItem value="gpt-4o-mini">GPT-4o Mini</SelectItem>
                <SelectItem value="o3-mini">O3 Mini</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="target-path">Target Path</Label>
          <Input
            id="target-path"
            placeholder="src/handlers/UserService.ts"
            value={targetPath}
            onChange={(e) => setTargetPath(e.target.value)}
            aria-label="Target file path"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleGenerateCode}
            disabled={isGenerating}
            className="flex-1"
            aria-label="Generate code"
          >
            {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Code
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                disabled={isGenerating}
                aria-label="Generate documentation"
              >
                Generate Docs
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleGenerateDocs("Architecture Overview")}>
                Architecture Overview
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleGenerateDocs("API README")}>
                API README
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleGenerateDocs("ADR Summary")}>
                ADR Summary
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
};

export default PromptWindowCard;
