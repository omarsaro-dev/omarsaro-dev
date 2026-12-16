<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/profile-light.svg">
  <img src="./assets/profile-light.svg" width="100%" alt="Omar Saro — AI Automation &amp; Full-Stack Web · Cairo, Egypt">
</picture>

[Visit my portfolio](https://omar-mohamed-portfolio-nine.vercel.app)

## About me

I build web apps in English and Arabic with **React** and **TypeScript**.<br>
I design **Supabase** databases with **PostgreSQL** policies that protect patient records.<br>
I connect **n8n** AI agents to **Gemini** so patients can book appointments in Egyptian Arabic.

## Featured projects

### [Basma · بسمة](https://github.com/omarsaro-dev/Full_patient_system) — Dental clinic management

The website and Telegram bot share one appointment calendar. A unique index in PostgreSQL prevents double bookings, even when two patients choose the same slot at once.

- **Patient website** — A React booking flow uses Supabase RPCs to list services, check availability and reserve a slot.
- **Doctor dashboard** — Clinic staff manage appointments, patient records and visits. Supabase Row Level Security (RLS) restricts access to authorized staff.
- **Telegram assistant** — Gemini understands Egyptian Arabic. An n8n workflow asks for confirmation before booking and sends automatic reminders the day before linked appointments.

[Try Basma](https://fullpatientsystem.vercel.app/) · [Telegram workflow](https://github.com/omarsaro-dev/Full_patient_system/blob/main/n8n/basma-clinic.workflow.json) · [Booking functions](https://github.com/omarsaro-dev/Full_patient_system/blob/main/supabase/002_public_booking.sql) · [دليل الإعداد](https://github.com/omarsaro-dev/Full_patient_system/blob/main/n8n/SETUP-ar.md)

Choose **تجربة بدون حجز** to try the booking flow without saving an appointment.

| Project | What it does | Tech stack |
| --- | --- | --- |
| [**LeadFlow**](https://github.com/omarsaro-dev/lead-management-system) | Sends new leads to n8n for scoring and shows their priority in a [dashboard](https://lead-management-system-8jr9.vercel.app/). | Next.js, FastAPI, SQLite, n8n |
| [**Wasl**](https://github.com/omarsaro-dev/Wasl) | Routes inquiries from a [bilingual website](https://wasleg.vercel.app/) to the team and replies in the visitor’s language. | Next.js, TypeScript, Tailwind CSS, n8n |
| [**RenovaFlow**](https://github.com/omarsaro-dev/renovaflow) | Lets contractors track costs and customers review progress photos and approve changes in a [shared portal](https://renovaflow-olive.vercel.app/). | Next.js, Prisma, PostgreSQL |
| [**Moussa**](https://github.com/omarsaro-dev/mohamed-portiflio-mousaa) | Connects an [architect’s portfolio](https://mohamedmousaa.vercel.app/) to a dashboard for tracking client inquiries. | Next.js, Three.js, Supabase, n8n |

## Tech stack

<p align="center">
  <img src="./assets/badges/react.svg" alt="React">
  <img src="./assets/badges/typescript.svg" alt="TypeScript">
  <img src="./assets/badges/vite.svg" alt="Vite">
  <img src="./assets/badges/tailwindcss.svg" alt="Tailwind CSS">
  <br>
  <img src="./assets/badges/supabase.svg" alt="Supabase">
  <img src="./assets/badges/postgresql.svg" alt="PostgreSQL">
  <img src="./assets/badges/n8n.svg" alt="n8n">
  <img src="./assets/badges/nodedotjs.svg" alt="Node.js">
  <img src="./assets/badges/git.svg" alt="Git">
</p>

## GitHub stats

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/stats/overview-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/stats/overview-light.svg">
    <img width="49%" src="./assets/stats/overview-light.svg" alt="GitHub commits, pull requests, merges and reviews">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/stats/streak-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/stats/streak-light.svg">
    <img width="49%" src="./assets/stats/streak-light.svg" alt="Total contributions, current streak and longest streak">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/stats/languages-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/stats/languages-light.svg">
    <img src="./assets/stats/languages-light.svg" alt="Top languages by code volume in my public repositories">
  </picture>
</p>

## Connect with me

<p align="center">
  <a href="https://www.linkedin.com/in/omar-saro-54381936a"><img src="./assets/badges/linkedin.svg" alt="LinkedIn"></a>
  <a href="mailto:omarsaro2026@gmail.com"><img src="./assets/badges/gmail.svg" alt="Email Omar Saro"></a>
</p>
