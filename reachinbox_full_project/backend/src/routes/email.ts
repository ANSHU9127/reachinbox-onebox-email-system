
import { Router } from 'express';
import { searchEmails } from '../elastic/elastic.js';

const r = Router();

r.get('/search', async (req, res) => {
    const q = req.query.q || "";
    const data = await searchEmails(q);
    res.json(data);
});

export default r;
