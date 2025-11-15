
export async function categorizeEmail(text) {
    if (text.includes("interested")) return "Interested";
    if (text.includes("meeting")) return "Meeting Booked";
    if (text.includes("not interested")) return "Not Interested";
    if (text.includes("out of office")) return "Out of Office";
    return "Spam";
}
