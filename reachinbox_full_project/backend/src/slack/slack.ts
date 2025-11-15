
import axios from 'axios';
export async function triggerSlack(subject) {
    await axios.post("https://hooks.slack.com/services/abc/xyz", {
        text: "New Interested Email: " + subject
    });
}
