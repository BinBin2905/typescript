export function processMail(mail) {
    let addressees = "";
    for (const addressee of mail.to) {
        addressees += `${addressee.name}@${addressee.domain},`;
    }
    addressees = addressees.slice(0, -1);
    let copies = "";
    if (mail.cc) {
        copies = "\nCC: ";
        for (const addressee of mail.cc) {
            copies += `${addressee.name}@${addressee.domain}, `;
        }
        copies = copies.slice(0, -2);
    }
    return `FROM: ${mail.from.name}@${mail.from.domain}
TO: ${addressees}${copies}
SUBJECT: ${mail.urgent ? "[URGENT] " : ""}${mail.subject}
BODY: ${mail.body}`;
}
//# sourceMappingURL=utils.js.map