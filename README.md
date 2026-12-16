![Omar Saro — Full-stack development and AI automation in Cairo, Egypt](./assets/profile.svg)

I build web apps in Arabic and English and automate the follow-up, from appointment reminders to lead scoring.

I work with **TypeScript, React and Next.js** on the web, **Python, FastAPI and PostgreSQL** on the backend, and **n8n** to connect them.

**Open to collaboration** · [LinkedIn](https://www.linkedin.com/in/omar-saro-54381936a) · [All repositories](https://github.com/omarsaro-dev?tab=repositories)

## [Basma · بسمة](https://github.com/omarsaro-dev/Full_patient_system) — Dental booking in Arabic

Patients can book a dental appointment on an Arabic website or through a Telegram assistant that speaks Egyptian Arabic. Both use the same Supabase database, so a slot booked in one channel is unavailable in the other.

The assistant uses Gemini to understand the request, asks for confirmation, then calls a database function to book the slot. An n8n workflow sends reminders the day before the visit.

**[Try Basma](https://fullpatientsystem.vercel.app/)** and choose **تجربة بدون حجز** to explore the booking flow without saving an appointment.

[Telegram workflow](https://github.com/omarsaro-dev/Full_patient_system/blob/main/n8n/basma-clinic.workflow.json) · [Booking and reminder SQL](https://github.com/omarsaro-dev/Full_patient_system/blob/main/supabase/004_telegram_bot.sql) · [دليل الإعداد بالعربي](https://github.com/omarsaro-dev/Full_patient_system/blob/main/n8n/SETUP-ar.md)

## More projects

| Project | What I built | Explore |
| --- | --- | --- |
| [**LeadFlow**](https://github.com/omarsaro-dev/lead-management-system) | A Next.js dashboard that sends new leads to n8n for scoring and stores their priority through a FastAPI backend. | [Dashboard](https://lead-management-system-8jr9.vercel.app/) · [API docs](https://lead-management-system-phi-opal.vercel.app/docs) |
| [**Wasl**](https://github.com/omarsaro-dev/Wasl) | An English and Arabic agency site that routes inquiries to the team and replies in the visitor’s language. | [Website](https://wasleg.vercel.app/) · [Workflow](https://github.com/omarsaro-dev/Wasl/blob/main/n8n/wasl-contact-workflow.json) |
| [**RenovaFlow**](https://github.com/omarsaro-dev/renovaflow) | A workspace where contractors track budgets and share progress photos, and customers review changes to the job. | [Website](https://renovaflow-olive.vercel.app/) |
| [**Moussa**](https://github.com/omarsaro-dev/mohamed-portiflio-mousaa) | An architecture portfolio that turns project inquiries into leads for the studio to follow up on. | [Portfolio](https://mohamedmousaa.vercel.app/) |

You can also explore the source for my [animated portfolio](https://github.com/omarsaro-dev/My-PORTIFLIO) and [NOVA’s lead dashboard](https://github.com/omarsaro-dev/nova-renovations).
