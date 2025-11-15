
import axios from 'axios';
export async function triggerWebhook(subject) {
    await axios.post("https://webhook.site/your-id", {
        subject
    });
}
