# VESILA — Virtual Enterprise Simulation Lab

VESILA is a bilingual (Vietnamese/English) work simulation for students preparing for their first internship. The GreenBite scenario takes learners through a four-week business development internship, with practice tasks, team communication, mentor reviews, and work evidence for a career portfolio.

## Run locally

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Demo walkthrough

1. Choose Vietnamese or English from the language switch. Your choice is saved in this browser.
2. Open the workspace and follow the four-week internship roadmap.
3. Submit a task, switch to Mentor, and review it with the five weighted criteria.
4. Try Team Up to choose a department role and start the AI CEO simulation.
5. Practice an interview answer; Gemini reviews the written response. Register for a solo or team challenge.
6. Open the portfolio to review mentor-approved work evidence.
7. Use the role selector to explore student, mentor, and organization views.

## Evaluation rubric

- Product quality: 35%
- Consistency and ownership: 15%
- Creativity: 15%
- Professional skills: 25%
- Growth potential: 10%

Mentors can award a separate 5-point bonus when a learner contributes a useful improvement beyond the original brief. The final score is capped at 100.

The weighted total is calculated from mentor-entered criterion scores. Gemini powers the AI Mentor and mock interview feedback. Human mentors remain responsible for assignment review and approval.

## Gemini setup

Set `GEMINI_API_KEYS` and `GEMINI_MODEL` in the Vercel project environment variables. Put up to three active Gemini keys in `GEMINI_API_KEYS`, separated by commas; the API tries each key when quota or access errors occur. Set the variables for Production and redeploy. The keys stay in the server function and are never sent to the browser. Mentor chat and interview review do not use canned fallback replies.

Gemini requests may include the learner's message, recent conversation, selected task, interview question, and written interview answer. Avoid entering personal or confidential information.

## Demo data and limitations

- Tasks, users, team setup, interview practice history, challenge registration, reviews, and program settings are saved to browser LocalStorage.
- AI Mentor and interview feedback require a live Gemini API key. The AI CEO and simulated company colleagues remain role-play experiences.
- GreenBite and its employees are fictional. The certificate is a preview, not a real credential or internship confirmation.
- File attachment selection stores only the file name; it does not upload file contents.

## Project structure

```text
src/
  components/                Shared interface components
  context/AppContext.jsx     Persistent demo state and actions
  data/seed.js               Initial company, task, and rubric data
  pages/                     Landing, workspace, and practice experiences
  services/                  Storage, Gemini API, role-play simulation, assessment, and demo clock
  i18n.js                    Vietnamese/English copy
  App.jsx                    Routes and role-aware workspace layout
  styles.css                 Responsive interface styles
```

The independent Android Studio project is in the sibling folder `VESILA Mobile`.

## Sync the Android app bundle

The Android project loads the Web app from bundled assets and works without a development server. After changing the Web app, run this from the Web project to rebuild it and replace the Android bundle:

```bash
npm run sync:mobile
```

This expects `VESILA` and `VESILA Mobile` to remain sibling folders.
