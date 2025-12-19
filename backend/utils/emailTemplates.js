export const generateVerificationOtpEmailTemplate = (verificationCode, name = "") => {
  return {
    subject: "Library System - Verification Code",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.4;">
        <h2>Hello ${name || "User"},</h2>
        <p>Your verification code for the Library System is:</p>
        <h1 style="letter-spacing: 6px;">${verificationCode}</h1>
        <p>This code will expire in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `,
    text: `Your verification code is ${verificationCode}. It will expire in 15 minutes.`,
  };
};
