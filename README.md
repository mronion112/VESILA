# VESILA — Virtual Enterprise Simulation Lab

An interactive SaaS prototype for role-based work simulation. The GreenBite demo puts a student in a Business Development internship supporting a Thailand market expansion, with connected student, mentor, and organization views.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Demo walkthrough

1. Start on the landing page and choose **Launch interactive demo**.
2. Use the role selector in the top bar to switch between Student, Mentor, Organization, and Admin.
3. In Student view, open **My Tasks**, edit a task, save a draft, and submit it.
4. Switch to Mentor view, open **Submission Reviews**, request a revision or approve the work, then switch back to Student to see the update.
5. Open **My Portfolio** to see approved evidence. **Export / Print** uses the browser print dialog.
6. To replay application, assessment, and onboarding, open **Explore programs** and apply for Business Development Intern.
7. In Organization view, open **Customize Program** to change the program name, duration, threshold, competencies, roadmap, rubric, or culture settings.
8. Use **+1 day**, **+3 days**, and **Reset time** to move the shared demo clock. **Reset demo** restores sample data after confirmation.

The dashboard includes pitch shortcuts for six scenarios in the brief. They update shared demo state so effects appear in the connected role views.

## What is simulated

- Tasks, users, submissions, mentor reviews, notifications, and program settings use demo data.
- Changes persist in browser LocalStorage under `vesila-demo-v1`.
- VESI AI responses and assessment scoring are clearly labeled simulations. No live AI service is connected.
- GreenBite and its staff are fictional demo entities. The certificate is a preview, not a legal credential or real internship confirmation.
- File attachment selection stores only the file name; this prototype does not upload file contents.

## Project structure

```text
src/
  components/ui.jsx          Shared UI elements
  components/WeeklyChart.jsx Recharts cohort analytics
  context/AppContext.jsx     Persistent demo state and business actions
  data/seed.js               Initial GreenBite data and resources
  services/                  Storage, AI demo, assessment, and demo-clock logic
  pages/                     Landing, student, mentor, and organization views
  App.jsx                    Router and role-aware workspace layout
  main.jsx                   React entry point
  styles.css                 Responsive design system
```

The independent Android Studio project is in the sibling folder `VESILA Mobile`.
