import { Slack, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useState } from "react";

export function Settings() {
    const [notifications, setNotifications] = useState(true);

    return (
        <div className="space-y-6 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">Settings</h2>

            <div className="space-y-4">
                <div className="rounded-lg border border-border bg-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="space-y-0.5">
                            <h3 className="text-lg font-medium">Smart Notifications</h3>
                            <p className="text-sm text-muted-foreground">
                                Receive alerts only when it matters.
                            </p>
                        </div>
                        <Button
                            variant={notifications ? "default" : "outline"}
                            onClick={() => setNotifications(!notifications)}
                        >
                            {notifications ? "Enabled" : "Disabled"}
                        </Button>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-md border border-border bg-muted/20">
                            <div className="flex items-center gap-3">
                                <Slack className="h-5 w-5 text-purple-500" />
                                <span className="font-medium">Slack Integration</span>
                            </div>
                            <Button variant="outline" size="sm">Configure</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-md border border-border bg-muted/20">
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-blue-500" />
                                <span className="font-medium">Email Digest</span>
                            </div>
                            <Button variant="outline" size="sm">Configure</Button>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="text-lg font-medium mb-4">Alert Thresholds</h3>
                    <div className="space-y-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Notify after consecutive failures</label>
                            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                <option>2 Failures</option>
                                <option>3 Failures</option>
                                <option>5 Failures</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
