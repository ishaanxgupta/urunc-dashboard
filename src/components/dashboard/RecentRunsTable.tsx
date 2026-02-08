import { recentRuns } from "@/lib/mockData";
import { CheckCircle2, XCircle, Clock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const statusConfig = {
    Success: { icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10 border-green-500/20" },
    Failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10 border-red-500/20" },
    Running: { icon: Loader2, color: "text-blue-500 animate-spin", bg: "bg-blue-500/10 border-blue-500/20" },
    Queued: { icon: Clock, color: "text-yellow-500", bg: "bg-yellow-500/10 border-yellow-500/20" },
};

export function RecentRunsTable() {
    return (
        <div className="rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm shadow-sm overflow-hidden">
            <div className="p-6 border-b border-border/50">
                <h3 className="text-lg font-semibold">Recent Pipeline Runs</h3>
                <p className="text-sm text-muted-foreground">Latest execution status across all branches</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground font-medium">
                        <tr>
                            <th className="px-6 py-3">Pipeline Name</th>
                            <th className="px-6 py-3">Commit</th>
                            <th className="px-6 py-3">Duration</th>
                            <th className="px-6 py-3">Triggered By</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {recentRuns.map((run) => {
                            const status = statusConfig[run.status as keyof typeof statusConfig] || statusConfig.Queued;
                            const StatusIcon = status.icon;

                            return (
                                <tr key={run.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium">{run.name}</td>
                                    <td className="px-6 py-4 font-mono text-xs text-muted-foreground bg-muted/30 rounded px-1.5 py-0.5 w-fit">{run.commit}</td>
                                    <td className="px-6 py-4">{run.duration}</td>
                                    <td className="px-6 py-4">{run.triggeredBy}</td>
                                    <td className="px-6 py-4">
                                        <div className={cn("flex items-center gap-2 px-2.5 py-1 rounded-full border w-fit text-xs font-medium", status.bg, status.color.split(" ")[0])}>
                                            <StatusIcon className={cn("h-3.5 w-3.5", run.status === "Running" && "animate-spin")} />
                                            {run.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{run.date}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
