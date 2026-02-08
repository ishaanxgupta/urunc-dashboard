import { Activity, Clock, Zap } from "lucide-react";
import { MetricsCard } from "@/components/dashboard/MetricsCards";
import { DurationChart } from "@/components/dashboard/DurationChart";
import { RecentRunsTable } from "@/components/dashboard/RecentRunsTable";

export function Overview() {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Overview</h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <MetricsCard
                    title="Success Rate"
                    value="98.5%"
                    description="Last 30 days"
                    icon={Activity}
                    trend="up"
                    trendValue="2.1%"
                    className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/20"
                />
                <MetricsCard
                    title="Avg Duration"
                    value="2m 14s"
                    description="Trending faster"
                    icon={Clock}
                    trend="down"
                    trendValue="12s"
                    className="bg-gradient-to-br from-blue-500/10 to-indigo-500/5 border-blue-500/20"
                />
                <MetricsCard
                    title="Active Runs"
                    value="5"
                    description="Currently running"
                    icon={Zap}
                    className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 border-amber-500/20"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-1">
                <DurationChart />
            </div>

            <RecentRunsTable />
        </div>
    );
}
