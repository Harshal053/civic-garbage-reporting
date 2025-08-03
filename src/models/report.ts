class Report {
    id: number;
    location: string;
    description: string;
    status: 'open' | 'in-progress' | 'closed';

    constructor(id: number, location: string, description: string, status: 'open' | 'in-progress' | 'closed' = 'open') {
        this.id = id;
        this.location = location;
        this.description = description;
        this.status = status;
    }

    validate(): boolean {
        if (!this.location || !this.description) {
            return false;
        }
        return true;
    }
}

export default Report;