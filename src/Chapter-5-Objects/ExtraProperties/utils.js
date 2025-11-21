// don't touch below this line
export function processMail(mail) {
    return `FROM: ${mail.from}
TO: ${mail.to.join(",")}
CC: ${mail.cc.join(",")}
SUBJECT: ${mail.urgent ? "[URGENT] " : ""}${mail.subject}
BODY: ${mail.body}`;
}
//# sourceMappingURL=utils.js.map