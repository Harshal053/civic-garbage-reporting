class ReportController {
    private reports: Array<{ id: number; location: string; description: string; status: string }> = [];
    private nextId: number = 1;

    createReport(location: string, description: string): { id: number; location: string; description: string; status: string } {
        const newReport = {
            id: this.nextId++,
            location,
            description,
            status: 'open'
        };
        this.reports.push(newReport);
        return newReport;
    }

    getReports(): Array<{ id: number; location: string; description: string; status: string }> {
        return this.reports;
    }

    deleteReport(id: number): boolean {
        const index = this.reports.findIndex(report => report.id === id);
        if (index !== -1) {
            this.reports.splice(index, 1);
            return true;
        }
        return false;
    }
}

export default ReportController;