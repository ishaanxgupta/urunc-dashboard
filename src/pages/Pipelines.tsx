import { GitBranch, PlayCircle, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const pipelines = [
    { id: 1, name: "Deploy-Prod", branch: "main", status: "Active", lastRun: "2h ago" },
    { id: 2, name: "Test-Staging", branch: "staging", status: "Active", lastRun: "5m ago" },
    { id: 3, name: "Build-Dev", branch: "dev", status: "Paused", lastRun: "1d ago" },
    { id: 4, name: "Security-Scan", branch: "all", status: "Active", lastRun: "3h ago" },
];

export function Pipelines() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Pipelines</h2>
                <Button>
                    <PlayCircle className="mr-2 h-4 w-4" />
                    New Pipeline
                </Button>
            </div>

            <div className="grid gap-4">
                {pipelines.map((pipeline) => (
                    <div
                        key={pipeline.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-2 rounded-full bg-primary/10 text-primary">
                                <GitBranch className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold">{pipeline.name}</h3>
                                <p className="text-sm text-muted-foreground">Branch: {pipeline.branch}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="text-sm text-right">
                                <p className="font-medium">{pipeline.status}</p>
                                <p className="text-muted-foreground">Last run: {pipeline.lastRun}</p>
                            </div>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
