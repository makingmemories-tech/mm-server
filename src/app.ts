import express from 'express';
import { catchAllErrors } from './utils/error';
import Routes from './routes/index';
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(Routes);
app.use(catchAllErrors);

export default app;