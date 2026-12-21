export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isMoldovanPhone(value: string) {
  return /^(?:(?:\+|00)373|0)\d{8}$/.test(value.replace(/[\s().-]/g, ""));
}

export type ContactValues = {
  name: string;
  reply: string;
  message: string;
};

export type ContactError =
  | "nameRequired"
  | "replyRequired"
  | "replyInvalid"
  | "messageRequired"
  | "messageShort"
  | "tooLong";

export type ContactErrors = Partial<Record<keyof ContactValues, ContactError>>;

export const contactLimits = { name: 100, reply: 150, message: 3000 };

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const reply = values.reply.trim();
  const message = values.message.trim();

  if (!name) errors.name = "nameRequired";
  else if (name.length > contactLimits.name) errors.name = "tooLong";

  if (!reply) errors.reply = "replyRequired";
  else if (reply.length > contactLimits.reply) errors.reply = "tooLong";
  else if (!isEmail(reply) && !isMoldovanPhone(reply)) {
    errors.reply = "replyInvalid";
  }

  if (!message) errors.message = "messageRequired";
  else if (message.length < 10) errors.message = "messageShort";
  else if (message.length > contactLimits.message) errors.message = "tooLong";

  return errors;
}
