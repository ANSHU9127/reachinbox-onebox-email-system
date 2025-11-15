
import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { indexEmail } from '../elastic/elastic.js';
import { categorizeEmail } from '../ai/classifier.js';
import { triggerSlack } from '../slack/slack.js';
import { triggerWebhook } from '../webhook/webhook.js';

export async function startImapSync() {
    const accounts = [
        {
            host: "imap.gmail.com",
            port: 993,
            secure: true,
            auth: { user: "test1@gmail.com", pass: "password" }
        },
        {
            host: "imap.gmail.com",
            port: 993,
            secure: true,
            auth: { user: "test2@gmail.com", pass: "password" }
        }
    ];

    for (const acc of accounts) {
        const client = new ImapFlow(acc);
        client.connect();

        client.on('exists', async () => {
            for await (let msg of client.fetch('1:*', { source: true })) {
                const parsed = await simpleParser(msg.source);
                const category = await categorizeEmail(parsed.text || parsed.html || "");

                await indexEmail({
                    subject: parsed.subject,
                    text: parsed.text,
                    html: parsed.html,
                    from: parsed.from?.text,
                    date: parsed.date,
                    category
                });

                if (category === "Interested") {
                    triggerSlack(parsed.subject);
                    triggerWebhook(parsed.subject);
                }
            }
        });
    }
}
