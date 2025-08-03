import express from 'express';
import { setReportRoutes } from './routes/reportRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setReportRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});