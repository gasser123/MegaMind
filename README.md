# 🧠 MegaMind

**MegaMind** is an **AI SaaS platform** integrating advanced **OpenAI** and **Replicate AI** models to provide AI-driven tools for **chat**, **code generation**, **image generation**, **music generation**, and **video generation**.

It includes **user authentication**, **subscriptions & payments**, **customer support**, and **email verification**, all built with modern web technologies.

---

## 🚀 Features

- 🤖 **AI Integrations**

  - **OpenAI**: Chat, code generation, and image generation.
  - **Replicate AI**: Music and video generation.

- 🔐 **Authentication**

  - Implemented using **Auth.js**
  - Supports **Email & Password** and **Google OAuth** providers.

- 💳 **Payments & Subscriptions**

  - Managed using **Stripe** for secure payments and recurring billing.

- 💬 **Customer Support**

  - Integrated with **Crisp** for real-time in-app support.

- 📧 **Email Services**

  - **Nodemailer** for sending verification emails.
  - **Mailpit** used for testing email functionality in development.

- 🧩 **Tech Stack**
  - **Next.js** (App Router)
  - **Prisma ORM**
  - **Tailwind CSS**
  - **TypeScript**
  - **Auth.js**, **Stripe**, **Crisp**, **OpenAI**, **Replicate AI**

---

## ⚙️ Environment Variables

Create a `.env.development.local` file in the project root with the following variables:

| Variable                | Description                                                |
| ----------------------- | ---------------------------------------------------------- |
| `AUTH_SECRET`           | Secret key for **Auth.js**                                 |
| `DATABASE_URL`          | Database connection URL used by **Prisma ORM**             |
| `SALT_ROUNDS`           | Number of salt rounds for **bcrypt** password hashing      |
| `AUTH_GOOGLE_ID`        | Google OAuth client ID                                     |
| `AUTH_GOOGLE_SECRET`    | Google OAuth client secret                                 |
| `EMAIL_AUTH_USERNAME`   | Username for the email service                             |
| `EMAIL_AUTH_PASSWORD`   | Password for the email service                             |
| `EMAIL_HOST`            | Host for the email service                                 |
| `EMAIL_PORT`            | Port number for the email service                          |
| `EMAIL_FROM`            | Sender address for outgoing emails                         |
| `FRONTEND_URL`          | Frontend URL (e.g., `http://localhost:3000`)               |
| `NEXT_PUBLIC_APP_URL`   | Public frontend URL (same as `FRONTEND_URL` in most cases) |
| `OPENAI_API_KEY`        | API key for **OpenAI** integration                         |
| `REPLICATE_API_KEY`     | API key for **Replicate AI** integration                   |
| `STRIPE_SECRET_KEY`     | Secret key for **Stripe** payments                         |
| `STRIPE_WEBHOOK_SECRET` | Webhook secret for **Stripe** event handling               |

---

## 🧰 Installation & Setup

```bash
    npm install    # Install packages
```

```bash
     npm run migrate:generate    # Generates Prisma client and applies database migrations (You need to install dotenv cli for this script)
```

```bash
  npm run dev      # Start the development server
```
