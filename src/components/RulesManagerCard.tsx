import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { FileUp } from "lucide-react";
import type { Project } from "./MainDashboard";

interface RulesManagerCardProps {
  currentProject: Project | null;
}

interface Ruleset {
  id: string;
  name: string;
  created: string;
}

const RulesManagerCard = ({ currentProject }: RulesManagerCardProps) => {
  const [yamlContent, setYamlContent] = useState("");
  const [rulesets, setRulesets] = useState<Ruleset[]>([]);
  const { toast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setYamlContent(content);
      };
      reader.readAsText(file);
    }
  };

  const handleImport = () => {
    if (!currentProject) {
      toast({
        title: "No Project",
        description: "Please save a project first",
        variant: "destructive",
      });
      return;
    }

    if (!yamlContent) {
      toast({
        title: "No Content",
        description: "Please upload or paste YAML content",
        variant: "destructive",
      });
      return;
    }

    const newRuleset: Ruleset = {
      id: crypto.randomUUID(),
      name: `Ruleset ${rulesets.length + 1}`,
      created: new Date().toLocaleString(),
    };

    setRulesets([newRuleset, ...rulesets].slice(0, 3));
    setYamlContent("");

    toast({
      title: "Rules Imported",
      description: `Successfully imported ${newRuleset.name}`,
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Rules Manager</CardTitle>
        <CardDescription>Upload or paste your rules YAML configuration</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="yaml-upload">Upload Rules YAML</Label>
          <div className="flex gap-2">
            <label
              htmlFor="yaml-upload"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
            >
              <FileUp className="h-4 w-4" />
              <span className="text-sm">Choose File</span>
              <input
                id="yaml-upload"
                type="file"
                accept=".yaml,.yml"
                onChange={handleFileUpload}
                className="sr-only"
                aria-label="Upload YAML file"
              />
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="yaml-content">Or Paste YAML Content</Label>
          <Textarea
            id="yaml-content"
            placeholder="version: 1&#10;rules:&#10;  - name: example&#10;    pattern: '*.ts'"
            value={yamlContent}
            onChange={(e) => setYamlContent(e.target.value)}
            rows={6}
            className="font-mono text-sm"
            aria-label="YAML content"
          />
        </div>

        <Button onClick={handleImport} className="w-full" aria-label="Import rules">
          Import Rules
        </Button>

        {rulesets.length > 0 && (
          <div className="space-y-2">
            <Label>Recent Rulesets</Label>
            <div className="space-y-2">
              {rulesets.map((ruleset) => (
                <div
                  key={ruleset.id}
                  className="p-3 bg-muted rounded-lg flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium text-sm">{ruleset.name}</p>
                    <p className="text-xs text-muted-foreground">{ruleset.created}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RulesManagerCard;
