import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricsCardProps {
    title: string;
    value: string;
    description: string;
    icon?: LucideIcon;
    trend?: "up" | "down" | "neutral";
    trendValue?: string;
    className?: string; // Allow custom styles (gradients)
}

export function MetricsCard({ title, value, description, icon: Icon, trend, trendValue, className }: MetricsCardProps) {
    return (
        <div className={cn("rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-md", className)}>
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold">{value}</span>
                {trend && (
                    <span
                        className={cn(
                            "text-xs font-medium",
                            trend === "up" ? "text-green-500" : trend === "down" ? "text-red-500" : "text-muted-foreground"
                        )}
                    >
                        {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
                    </span>
                )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
    );
}
