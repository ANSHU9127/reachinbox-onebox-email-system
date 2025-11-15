
import { Client } from '@elastic/elasticsearch';

const es = new Client({ node: 'http://localhost:9200' });

export async function indexEmail(email) {
    await es.index({
        index: 'emails',
        document: email
    });
}

export async function searchEmails(q) {
    const result = await es.search({
        index: 'emails',
        query: {
            multi_match: {
                query: q,
                fields: ['subject', 'text', 'html']
            }
        }
    });
    return result.hits.hits;
}
