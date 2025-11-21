export function getEmailDescription(email) {
    return `[EMAIL] ${email.subject}: ${email.body}`;
}
export function getTextMessageDescription(text) {
    return `[TEXT] ${text.text}` + ` - Sent via ${text.carrier}`;
}
//# sourceMappingURL=utils.js.map