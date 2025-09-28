import "server-only";
import nodemailer from "nodemailer";

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_AUTH_USERNAME,
    pass: process.env.EMAIL_AUTH_PASSWORD,
  },
});

export async function sendMail(
  recieverEmail: string,
  subject: string,
  body: string,
  type: "text" | "html" = "text"
) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: recieverEmail,
    subject,
    [type]: body,
  });
}
