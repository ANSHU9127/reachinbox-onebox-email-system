
import express from 'express';
import emailRoutes from './routes/email.js';
import { startImapSync } from './imap/imap.js';

const app = express();
app.use(express.json());
app.use('/emails', emailRoutes);

startImapSync();

app.listen(3001, () => console.log("Backend running on 3001"));
