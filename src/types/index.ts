export interface Report {
    id: string;
    location: string;
    description: string;
    status: 'pending' | 'resolved' | 'in-progress';
}

export interface ReportInput {
    location: string;
    description: string;
}