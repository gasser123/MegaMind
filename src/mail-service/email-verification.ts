import "server-only";
import { sendMail } from "./mail-util";

export async function sendEmailVerificationLink(
  email: string,
  verificationLink: string
) {
  const htmlBody = `
  <div style="font-family: Arial, sans-serif; background: #f9f9f9; padding: 32px;">
    <table width="100%" style="max-width: 480px; margin: auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
      <tr>
        <td style="padding: 32px 24px;">
          <h2 style="color: #222; margin-bottom: 16px;">Verify your email address</h2>
          <p style="color: #555; margin-bottom: 24px;">
            Thank you for signing up! Please confirm your email address by clicking the button below.
          </p>
          <a href="${verificationLink}" style="display: inline-block; padding: 12px 24px; background: #2563eb; color: #fff; border-radius: 4px; text-decoration: none; font-weight: bold;">
            Verify Email
          </a>
          <p style="color: #888; font-size: 13px; margin-top: 32px;">
            If you did not create an account, you can safely ignore this email.
          </p>
        </td>
      </tr>
    </table>
    <p style="text-align: center; color: #aaa; font-size: 12px; margin-top: 24px;">
      &copy; ${new Date().getFullYear()} MegaMind. All rights reserved.
    </p>
  </div>
`;
  await sendMail(email, "Verify your email", htmlBody, "html");
}
