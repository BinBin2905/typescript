type HasEmail = {
  email: string;
};

export function pluckEmails<T extends HasEmail>(arr: T[]): string[] {
  const result: string[] = [];
  for (const mail of arr) {
    result.push(mail.email);
  }
  return result;
}
