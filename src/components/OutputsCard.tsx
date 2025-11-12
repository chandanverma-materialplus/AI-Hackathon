import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import type { Project } from "./MainDashboard";

interface OutputsCardProps {
  currentProject: Project | null;
}

interface RunHistoryItem {
  id: string;
  time: string;
  target: string;
  status: "running" | "success" | "failed";
  iterations: number;
  prLink?: string;
  testStatus: "passed" | "failed" | "pending";
  logs: string;
}

const OutputsCard = ({ currentProject }: OutputsCardProps) => {
  const [filter1, setFilter1] = useState("all");
  const [filter2, setFilter2] = useState("all");
  const [filter3, setFilter3] = useState("all");
  const [filter4, setFilter4] = useState("all");
  const [runHistory, setRunHistory] = useState<RunHistoryItem[]>([
    {
      id: "1",
      time: new Date().toLocaleTimeString(),
      target: "src/handlers/UserService.ts",
      status: "running",
      iterations: 2,
      testStatus: "pending",
      logs: "Starting code generation...\nAnalyzing project structure...\nGenerating code...",
    },
  ]);

  // Simulate polling for run status
  useEffect(() => {
    const interval = setInterval(() => {
      setRunHistory((prev) =>
        prev.map((run) =>
          run.status === "running"
            ? {
                ...run,
                status: Math.random() > 0.5 ? "success" : "running",
                testStatus: Math.random() > 0.5 ? "passed" : "pending",
                prLink:
                  Math.random() > 0.5
                    ? "https://github.com/example/repo/pull/123"
                    : undefined,
                logs:
                  run.logs + "\nRunning tests...\nGenerating documentation...\nCompleted!",
              }
            : run
        )
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      running: "secondary",
      success: "default",
      failed: "destructive",
    };
    return (
      <Badge variant={variants[status] || "default"}>
        {status}
      </Badge>
    );
  };

  const getTestStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      passed: "default",
      failed: "destructive",
      pending: "secondary",
    };
    return (
      <Badge variant={variants[status] || "secondary"}>
        {status}
      </Badge>
    );
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Outputs / Status</CardTitle>
        <CardDescription>Monitor your code generation runs</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="output-1">Output 1</Label>
            <Select value={filter1} onValueChange={setFilter1}>
              <SelectTrigger id="output-1" aria-label="Output 1 filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="pr-url">PR URL</SelectItem>
                <SelectItem value="test-status">Test Status</SelectItem>
                <SelectItem value="logs">Logs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="output-2">Output 2</Label>
            <Select value={filter2} onValueChange={setFilter2}>
              <SelectTrigger id="output-2" aria-label="Output 2 filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="artifacts">Artifacts</SelectItem>
                <SelectItem value="coverage">Coverage</SelectItem>
                <SelectItem value="metrics">Metrics</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="output-3">Output 3</Label>
            <Select value={filter3} onValueChange={setFilter3}>
              <SelectTrigger id="output-3" aria-label="Output 3 filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="errors">Errors</SelectItem>
                <SelectItem value="warnings">Warnings</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="output-4">Output 4</Label>
            <Select value={filter4} onValueChange={setFilter4}>
              <SelectTrigger id="output-4" aria-label="Output 4 filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="timing">Timing</SelectItem>
                <SelectItem value="resources">Resources</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Run History</Label>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Target / Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Iterations</TableHead>
                  <TableHead>PR</TableHead>
                  <TableHead>Tests</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {runHistory.map((run) => (
                  <TableRow key={run.id}>
                    <TableCell className="text-sm">{run.time}</TableCell>
                    <TableCell className="text-sm font-mono">{run.target}</TableCell>
                    <TableCell>{getStatusBadge(run.status)}</TableCell>
                    <TableCell>{run.iterations}</TableCell>
                    <TableCell>
                      {run.prLink ? (
                        <a
                          href={run.prLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
                          aria-label="View pull request"
                        >
                          <ExternalLink className="h-3 w-3" />
                          View
                        </a>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell>{getTestStatusBadge(run.testStatus)}</TableCell>
                    <TableCell>
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button variant="ghost" size="sm" aria-label="View logs">
                            View Logs
                          </Button>
                        </SheetTrigger>
                        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
                          <SheetHeader>
                            <SheetTitle>Run Logs</SheetTitle>
                            <SheetDescription>
                              Detailed logs for {run.target}
                            </SheetDescription>
                          </SheetHeader>
                          <div className="mt-6">
                            <pre className="p-4 bg-muted rounded-lg text-sm font-mono whitespace-pre-wrap">
                              {run.logs}
                            </pre>
                            <div className="mt-4">
                              <Button variant="outline" size="sm" aria-label="Download artifacts">
                                Download Artifacts
                              </Button>
                            </div>
                          </div>
                        </SheetContent>
                      </Sheet>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutputsCard;
