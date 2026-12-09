export function buildEmailPrompt(data: {
  name: string;
  senderEmail: string;
  company?: string;
  role?: string;
  reason: string;
  additional?: string;
}) {
  const { name, senderEmail, company = "", role = "", reason, additional = "" } = data;

  return `You are an assistant that writes professional outreach emails.

Use only the information provided. Do not invent facts.

Create a concise, professional email using the following details:
- Sender name: ${name}
- Sender email: ${senderEmail}
- Company: ${company}
- Role: ${role}
- Reason: ${reason}
- Additional context: ${additional}

Produce output as JSON with two fields: "subject" and "body".
- subject: short, ~6-10 words, descriptive
- body: formal but natural, 3-6 short paragraphs, include a clear CTA and sign-off using the sender's name.

Return only JSON. Do not include any commentary or additional fields.
`; }