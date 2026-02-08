export type PipelineRun = {
    id: string;
    name: string;
    commit: string;
    author: string;
    status: "Success" | "Failed" | "Running" | "Queued";
    duration: string;
    triggeredBy: string;
    date: string;
};

export type DurationData = {
    day: string;
    duration: number; // in seconds
    failures: number;
};

export const recentRuns: PipelineRun[] = [
    {
        id: "run-1234",
        name: "Deploy-Prod",
        commit: "a1b2c3d",
        author: "Jane Doe",
        status: "Success",
        duration: "1m 45s",
        triggeredBy: "Jane Doe",
        date: "Oct 28, 14:30",
    },
    {
        id: "run-1235",
        name: "Test-Staging",
        commit: "e4f5g6h",
        author: "John Smith",
        status: "Running",
        duration: "2m 10s",
        triggeredBy: "John Smith",
        date: "Oct 28, 14:35",
    },
    {
        id: "run-1236",
        name: "Build-Dev",
        commit: "i7j8k9l",
        author: "Automated",
        status: "Failed",
        duration: "3m 20s",
        triggeredBy: "Scheduler",
        date: "Oct 28, 14:15",
    },
    {
        id: "run-1237",
        name: "Security-Scan",
        commit: "m0n1o2p",
        author: "Jane Doe",
        status: "Success",
        duration: "45s",
        triggeredBy: "Jane Doe",
        date: "Oct 28, 13:50",
    },
    {
        id: "run-1238",
        name: "Deploy-Staging",
        commit: "q3r4s5t",
        author: "John Smith",
        status: "Success",
        duration: "2m 05s",
        triggeredBy: "John Smith",
        date: "Oct 28, 12:30",
    },
];

export const durationTrend: DurationData[] = [
    { day: "Mon", duration: 180, failures: 1 },
    { day: "Tue", duration: 165, failures: 0 },
    { day: "Wed", duration: 210, failures: 2 },
    { day: "Thu", duration: 150, failures: 0 },
    { day: "Fri", duration: 140, failures: 0 },
    { day: "Sat", duration: 130, failures: 1 },
    { day: "Sun", duration: 125, failures: 0 },
];
