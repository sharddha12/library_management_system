import { generateVerificationOtpEmailTemplate } from "./emailTemplates.js";
import sendEmail from "./sendEmail.js";

export const sendVerificationCode = async ({ email, code, name }) => {
  const { subject, html, text } = generateVerificationOtpEmailTemplate(code, name);
  await sendEmail({ email, subject, message: html });
};
