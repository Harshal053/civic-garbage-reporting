import { Router } from 'express';
import ReportController from '../controllers/reportController';

const router = Router();
const reportController = new ReportController();

export function setReportRoutes(app) {
    app.use('/api/reports', router);
    
    router.post('/', reportController.createReport.bind(reportController));
    router.get('/', reportController.getReports.bind(reportController));
    router.delete('/:id', reportController.deleteReport.bind(reportController));
}