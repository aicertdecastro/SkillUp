# SkillUp

SkillUp is a sports-learning website for young learners who are new to **basketball, volleyball and
soccer**. Learners read short lessons, practise with challenge games, take a final quiz for each sport,
and earn points, streaks and badges along the way.

> Built by our team as an *Web Systems** and **HCI (Human-Computer Interaction) course project**.

---

## Table of contents
- [Quick start: run the team's live setup](#quick-start-run-the-teams-live-setup)
1. [Project overview](#1-project-overview)
2. [Technology stack](#2-technology-stack)
3. [System requirements](#3-system-requirements)
4. [Installation guide](#4-installation-guide)
5. [Environment configuration](#5-environment-configuration)
6. [Development setup](#6-development-setup)
7. [Project structure](#7-project-structure)
8. [Available scripts and commands](#8-available-scripts-and-commands)
9. [Features and functionalities](#9-features-and-functionalities)
10. [Database structure](#10-database-structure)
11. [Deployment guide](#11-deployment-guide)
12. [Troubleshooting](#12-troubleshooting)
13. [Contributing guidelines](#13-contributing-guidelines)
14. [License](#14-license)

---

## Quick start: run the team's live setup

**No Supabase work is needed for this.** The team has already set up the Supabase project (database,
login and content). `js/data/config.js` in this repository already points to it, so a fresh copy of the
code connects to the team's database straight away.

**You need:** VS Code with the **Live Server** extension, and an internet connection.

1. Download the code:
   ```bash
   git clone https://github.com/aicertdecastro/SkillUp.git
   ```
2. In VS Code, **File → Open Folder…** and choose the `SkillUp` folder (the one with `index.html` in it).
3. Right-click `index.html` → **Open with Live Server**. The site opens at `http://127.0.0.1:5500/index.html`.
4. Click **SIGN UP FREE** to create an account, or log in with the demo account the team sent you.

Sections 4–6 (creating a Supabase project, running the SQL files, editing `config.js`) are **only** for
someone who wants their own separate copy of the database.

**Limits of the shared setup:**
- **Forgot password:** the team uses Supabase's built-in email, which only sends to members of the team's
  Supabase organization. Other email addresses won't get the reset email. Sign up and log in work normally.
- **Reset link address:** the reset link only works when the site runs at `http://127.0.0.1:5500`. Live
  Server uses another port (for example 5501) if 5500 is busy.
- **Where your data goes:** accounts and progress you create are stored in the team's database.

> **For the team, before sharing the project:**
> - Make sure all SQL files up to `012_replay_badges.sql` have been run.
> - Open the Supabase dashboard and check the project isn't **paused**. Free projects pause after a period
>   of no use; click **Restore** if needed.
> - Run `demo_jamie.sql` the day before a demo.
> - Send any demo password privately. Never put it in this README or the repository.

---

## 1. Project overview

### What SkillUp is
SkillUp teaches the basics of three sports in small steps:
- **Lessons:** 5 per sport, each with key-point cards to tick and a place for a lesson video.
- **Challenge games:** Positions, Rules, Timing and Choose play, each with Level 1 and Level 2.
- **Sport Final:** a quiz for each sport that opens after all 5 lessons are finished.
- **Rewards:** points, a daily streak, and Bronze / Silver / Gold badges on a trophy shelf.
- **Profile:** progress for every sport in one place.

### The problem it solves
Beginners often don't know where to stand on the court or field, what the basic rules are, or when to
shoot, serve or pass. Long rulebooks and videos are hard for young learners to follow, and there is little
reason to keep practising.

### Goals
- Teach each sport in short lessons with only a few key points each.
- Let learners practise right away with simple games. The server checks every answer, so results can be trusted.
- Keep learners motivated with points, a daily streak and badges, and make progress easy to see.
- Keep the interface friendly: big buttons, plain words, and the same layout for every sport.

> **Needs confirmation (team):** any user-research findings or course requirements to add here.

### Key features at a glance
| Area | What learners can do |
|---|---|
| Accounts | Sign up, log in ("Keep me logged in"), reset a forgotten password by email, edit name and username |
| Dashboard | Choose a sport, see progress, continue the last lesson, open lessons or challenges |
| Lessons | Tick key-point cards, watch the lesson video (when added), finish the lesson for points |
| Challenges | 4 games × 2 levels per sport, checked on the server |
| Sport Final | One question at a time, with feedback and a link to the lesson to review |
| Results | Score, badge tier, next steps, celebration sound ON/OFF |
| Profile | Stats, this week's streak, trophy shelf (15 badges), how to earn points, progress tracker |

Section 9 has more detail on each feature.

---

## 2. Technology stack

Only technologies found in the project files are listed.

| Layer | Technology | Where it is used |
|---|---|---|
| Frontend | **HTML5** | 10 pages in the project root (`index.html`, `dashboard.html`, …) |
| Frontend | **CSS3** (custom properties, grid, flexbox, `clamp()`, container query units) | `css/` |
| Frontend | **JavaScript ES modules** (`<script type="module">`, top-level `await`) | `js/` |
| Frontend | **Web Audio API** (sound effects made in code, no audio files) | `js/presentation/components/sound.js` |
| Frontend | **Inline SVG** (court and pitch drawings, icons) | `js/presentation/components/*Art.js`, `icons.js` |
| Backend (hosted) | **Supabase**: Auth (email + password, password reset by email) and **PostgreSQL** (tables, Row Level Security, `security definer` SQL functions called as RPC) | `supabase/*.sql`, `js/data/` |
| Library | **supabase-js v2**, loaded from the jsDelivr CDN: `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm` | `js/data/supabaseClient.js` |
| Fonts | **Google Fonts**: Lilita One (headings) and Nunito (text) | `<link>` in every HTML page |
| Storage (optional) | **Supabase Storage**, a public bucket for lesson videos and captions | set up by hand (section 6.5) |
| Dev tool | **VS Code Live Server** extension (static web server) | how the team runs the site |

**What is *not* used:** there is no Node.js, `npm`, `package.json`, bundler or build step, no frontend
framework (React, Vue, …) and no custom backend server. All backend logic is SQL running inside Supabase.

---

## 3. System requirements

| Requirement | Version / notes |
|---|---|
| Web browser | A current version of **Chrome, Edge, Firefox or Safari**. The site needs ES modules with top-level `await` and CSS container query units (browsers from about 2023 onward). |
| Static web server | **VS Code** + the **Live Server** extension (recommended), or any other static file server |
| Git | Any recent version, to clone the repository |
| Supabase account | A free account at [supabase.com](https://supabase.com/) and one project |
| Internet connection | Needed while using the site: supabase-js and Google Fonts load from the internet, and the database is hosted by Supabase |
| Node.js / npm | **Not needed** |

---

## 4. Installation guide

> Just want to run the site? Use the [Quick start](#quick-start-run-the-teams-live-setup): it uses the
> team's Supabase project. Follow this section to set up **your own** Supabase project.

### 4.1 Clone the repository
```bash
git clone https://github.com/aicertdecastro/SkillUp.git
cd SkillUp
```
Open this folder (the one with `index.html` in it) in VS Code with **File → Open Folder…**. It must be the
top folder in VS Code; see [Troubleshooting](#12-troubleshooting).

### 4.2 Install dependencies
There is **nothing to install** with a package manager. The two outside resources load in the browser
when a page opens:
- `supabase-js` v2 from the jsDelivr CDN (`js/data/supabaseClient.js`);
- the Lilita One and Nunito fonts from Google Fonts (`<link>` in each HTML file).

You only need to install the **Live Server** extension in VS Code: open **Extensions** (Ctrl+Shift+X),
search for "Live Server" and click **Install**.

### 4.3 Create a Supabase project
1. Sign in at [supabase.com](https://supabase.com/) → **New project**. The team uses the **Singapore**
   region. Save the database password somewhere safe.
2. Wait until the project is ready.

### 4.4 Initialise the database (run the SQL files)
There is no migration tool. The database is set up by pasting each SQL file into the Supabase
**SQL Editor** and pressing **Run**.

1. Open **SQL Editor → New query**.
2. Run the files **one at a time, in this order**. Run each file **whole**, with nothing highlighted:
   Supabase runs only the highlighted text if there is any.

| # | File | What it does | Safe to run again? |
|---|---|---|---|
| 1 | [supabase/schema.sql](supabase/schema.sql) | Main tables, Row Level Security, the sign-up trigger, point and badge helpers | No |
| 2 | [supabase/seed.sql](supabase/seed.sql) | 3 sports, 15 lessons, 24 challenge levels, 15 badges, first quiz questions | No |
| 3 | [supabase/002_home.sql](supabase/002_home.sql) | Dashboard and profile: `get_home()`, `username_available()`, name and username editing | No |
| 4 | [supabase/003_learn_quiz.sql](supabase/003_learn_quiz.sql) | Lesson page and Sport Final functions, `lesson_cards` table | No |
| 5 | [supabase/003_content.sql](supabase/003_content.sql) | Lesson cards and Sport Final questions (rows marked DRAFT need a coach's review) | Yes |
| 6 | [supabase/004_basketball_lessons.sql](supabase/004_basketball_lessons.sql) | Basketball lesson 1–5 cards | Yes |
| 7 | [supabase/005_volleyball_lessons.sql](supabase/005_volleyball_lessons.sql) | Volleyball lesson 1–5 cards | Yes |
| 8 | [supabase/006_soccer_lessons.sql](supabase/006_soccer_lessons.sql) | Soccer lesson 1–5 cards, "Timing bar: shooting", Soccer Final Q9–Q10 | Yes |
| 9 | [supabase/007_basketball_challenges.sql](supabase/007_basketball_challenges.sql) | Challenge game functions plus Basketball challenge content; answers go in `challenge_keys` | **Only before 008** (see warning) |
| 10 | [supabase/008_replay_practice.sql](supabase/008_replay_practice.sql) | Replays are practice: no points on replays | **Only before 012** (see warning) |
| 11 | [supabase/009_volleyball_challenges.sql](supabase/009_volleyball_challenges.sql) | Volleyball challenge content and answers (DRAFT parts for a coach) | Yes |
| 12 | [supabase/010_soccer_challenges.sql](supabase/010_soccer_challenges.sql) | Soccer challenge content and answers (DRAFT parts for a coach) | Yes |
| 13 | [supabase/011_badge_names.sql](supabase/011_badge_names.sql) | Names for the last 3 badges: Playmaker, Hoop Hero, Goal Getter | Yes |
| 14 | [supabase/012_replay_badges.sql](supabase/012_replay_badges.sql) | A better replay score can now give or upgrade the badge (still no points) | Yes |

> ⚠️ **Warning:** do **not** run `007_basketball_challenges.sql` again after 008 and 012 have been run.
> It would put back the old game functions (`_finish_challenge`, `start_challenge`, `get_challenge_result`).
> Running `008_replay_practice.sql` again after 012 has the same problem: it puts back the older
> `_finish_challenge` and `finish_quiz`. If you ever re-run 007 or 008, run **every later file again, in
> order** (008 → 009 → 010 → 011 → 012).
>
> Files 1–4 can only be run **once** per project. They create tables and functions and stop with an
> "already exists" error on a second run.

Already set up the database before? Only run the files that are new to you, in order.

### 4.5 Configure Supabase Auth
1. **Authentication → Sign In / Providers → Email:** turn **Confirm email** OFF, so new accounts can log in
   straight away. If you leave it ON, learners must confirm their email before they can log in.
2. **Authentication → URL Configuration:**
   - set **Site URL** to `http://127.0.0.1:5500` (the Live Server address);
   - under **Redirect URLs**, click **Add URL** and add `http://127.0.0.1:5500/reset.html`. The "Forgot it?"
     email link opens this page.
3. **Password reset emails:** Supabase's built-in email is only for testing. It only sends to members of
   your Supabase team (**Organization → Team**), and only a few emails per hour. For real learners, set up
   custom SMTP under **Authentication → Emails → SMTP Settings**. The email wording is in
   **Authentication → Emails → Templates → Reset Password**.
4. **Recommended:** under **Authentication → Sign In / Providers → Email**, turn on **Secure password change**.
   Supabase then asks for a fresh login before a password change.

### 4.6 Connect the website to your project
Put your project URL and anon key in `js/data/config.js`; section 5 shows how.

---

## 5. Environment configuration

### No `.env` file
SkillUp is a static site with no build step, so the browser can't read a `.env` file. (`.gitignore` lists
`.env` files, but no code reads them.) No `.env.example` is provided because none would be used.

The only settings live in **[js/data/config.js](js/data/config.js)**:

| Setting | What it is for | Where to find it |
|---|---|---|
| `SUPABASE_URL` | The address of your Supabase project; every database and login call goes here | Supabase → **Project Settings → API** → Project URL |
| `SUPABASE_ANON_KEY` | The public **anon / publishable** key, which lets the browser call Supabase as a normal user | Supabase → **Project Settings → API** (or **API Keys**) → anon / publishable key |

Template:

```js
// DATA LAYER · Supabase connection settings
// Paste your values from Supabase → Project Settings → API.
// Use the anon / publishable key ONLY. Never put the service_role / secret key here.

export const SUPABASE_URL = 'https://YOUR-PROJECT-ID.supabase.co';
export const SUPABASE_ANON_KEY = 'YOUR-ANON-OR-PUBLISHABLE-KEY';
```

### Security notes
- **What's in the repo now:** `config.js` is committed and points at the team's own Supabase project. If
  you set up your own project (section 4), replace both values with yours.
- **The anon key is meant to be public.** Anyone can read the files a website sends. The data is protected
  by Row Level Security and by the SQL functions, which always use the logged-in learner (`auth.uid()`).
- **Never** put the **service_role / secret** key, the database password or any other secret into the
  website or the repository.

### Browser storage used by the site (for reference, nothing to configure)
| Key | Storage | Purpose |
|---|---|---|
| `skillup.remember` | localStorage | "Keep me logged in" choice |
| Supabase session (set by supabase-js) | localStorage *or* sessionStorage | The login. It goes in localStorage when "Keep me logged in" is ticked, and in sessionStorage (ends when the browser closes) when it isn't |
| `skillup.recovery` | sessionStorage | Marks a tab that was opened from a password-reset email |
| `skillup.sound` | localStorage | Celebration sound ON/OFF |

---

## 6. Development setup

### 6.1 Start the development server
There is only a frontend to start; the backend is your hosted Supabase project.

1. Open the project folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**. You can also click **Go Live** in the status bar.
3. The browser opens **http://127.0.0.1:5500/index.html**.

Live Server reloads the page when you save a file.

**Why not just double-click `index.html`?** Opening a file directly (`file://…`) doesn't work. The pages
use JavaScript modules, and browsers only load modules from a web server.

**Any other static server works too**, as long as it serves this folder as the site root, for example
`python -m http.server 5500` (if you have Python). Then add that exact address (for example
`http://localhost:5500/reset.html`) to the Supabase **Redirect URLs**.

### 6.2 Access the application
| Page | Local URL |
|---|---|
| Log in | http://127.0.0.1:5500/index.html |
| Sign up | http://127.0.0.1:5500/signup.html |
| Dashboard (after login) | http://127.0.0.1:5500/dashboard.html |

All page addresses and their URL parameters are in [section 9.3](#93-pages-and-urls).

### 6.3 Create an account
Click **SIGN UP FREE**. Fill in your name, a username (3–20 characters: small letters, numbers or `_`),
your email and a password (8+ characters, typed twice).

### 6.4 Optional: demo and test data
**Demo account "Jamie" (matches the Figma screens):**
1. Sign up with name `Jamie Dela Cruz`, username `jamiedc`, email `jamie@skillup.test` and any password.
2. Run [supabase/demo_jamie.sql](supabase/demo_jamie.sql) in the SQL Editor.
3. Refresh the dashboard. It should show 1,240 points, a 5-day streak, 3 badges, Basketball 3/5, and
   Continue: Lesson 4.

The file is safe to run again: it clears Jamie's progress and fills it back in. Run it before a
presentation so the streak ends on that day.

**Unlock a Sport Final for testing:** [supabase/test_unlock_final.sql](supabase/test_unlock_final.sql)
finishes all 5 lessons of one sport for one account (+10 points each).
1. Edit `v_username` and `v_sport` at the top of the file.
2. Run it.

**Test databases only. Never run it on the real class database.**

### 6.5 Optional: lesson videos
Until a lesson has a video, the lesson page shows a "Video goes here" placeholder. To add one:
1. In Supabase, **Storage → New bucket** named `lesson-videos`, set to **Public**.
2. Upload the video, for example `basketball-4.mp4`. Optionally also upload WebVTT captions, for example
   `basketball-4.vtt`, for the CC button.
3. In **Table Editor → lessons**, fill in for that lesson:
   - `video_url`: the public video URL;
   - `captions_url`: the public `.vtt` URL (optional);
   - `video_seconds`: the length in seconds.

The page uses the browser's own `<video>` player, so `video_url` must link **directly to a video file**
(`.mp4` works everywhere). YouTube or Google Drive page links **don't** work.

### 6.6 Code rules for developers
Read the [code rules in section 13.2](#132-code-rules) before changing code. They explain the layer
rules, the security rules and the SQL file conventions.

---

## 7. Project structure

Every tracked file in the repository (97 files):

```
.
├── .gitignore                     files Git should ignore (.env, node_modules/, .vscode/, …)
├── README.md                      this file
│
├── index.html                     Log in page ("Player login")
├── signup.html                    Sign up page ("Join the team")
├── forgot.html                    Forgot password: asks for the email to send a reset link to
├── reset.html                     New password page, opened from the reset email link
├── dashboard.html                 Dashboard: "Pick your sport!"
├── lesson.html                    Lesson page: video + key-point cards
├── challenge.html                 Challenge games page
├── final.html                     Sport Final quiz page
├── result.html                    Results screen (Sport Final or a challenge level)
├── profile.html                   Learner profile, trophy shelf and progress tracker
│
├── assets/img/                    pictures cut from the Figma export
│   ├── deco-basketball.png        decoration around the login / sign-up card
│   ├── deco-soccer.png            decoration around the login / sign-up card
│   ├── deco-trophy.png            decoration around the login / sign-up card
│   ├── deco-volleyball.png        decoration around the login / sign-up card
│   ├── flame-off.png              profile week strip: a day not played
│   ├── flame-on.png               profile week strip: a day played
│   ├── icon-basketball-orange.png SkillUp ball icon (browser tab icon, top bars, Resume banner)
│   ├── icon-coin.png              points icon
│   ├── icon-flame.png             streak icon in the dashboard top bar
│   ├── icon-trophy.png            badges icon in the dashboard top bar
│   ├── logo.png                   SkillUp logo on the login / sign-up / password pages
│   ├── shield-bronze.png          Bronze badge
│   ├── shield-gold.png            Gold badge
│   ├── shield-locked.png          badge not earned yet
│   ├── shield-silver.png          Silver badge
│   ├── sport-basketball-off.png   basketball picture on a dashboard card (not selected)
│   ├── sport-basketball-on.png    basketball picture on the selected dashboard card
│   ├── sport-soccer-off.png       soccer picture (not selected)
│   ├── sport-soccer-on.png        soccer picture (selected; also profile Resume banner)
│   ├── sport-volleyball-off.png   volleyball picture (not selected)
│   ├── sport-volleyball-on.png    volleyball picture (selected; also profile Resume banner)
│   ├── status-complete.png        profile tracker: lesson complete
│   ├── status-empty.png           profile tracker: lesson not started
│   └── status-next.png            profile tracker: lesson up next / in progress
│
├── css/
│   ├── base.css                   shared colours, fonts, buttons, top bar, toasts
│   ├── auth.css                   login, sign-up, forgot and reset pages
│   ├── dashboard.css              dashboard
│   ├── profile.css                profile
│   ├── learn.css                  lesson page, Sport Final, results (and the shared lesson top bar)
│   └── challenge.css              challenge games
│
├── js/
│   ├── presentation/              PRESENTATION LAYER (DOM only)
│   │   ├── pages/                 one script per HTML page
│   │   │   ├── loginPage.js       index.html: log in, "Keep me logged in"
│   │   │   ├── signupPage.js      signup.html: sign-up form and checks
│   │   │   ├── forgotPage.js      forgot.html: sends the reset link
│   │   │   ├── resetPage.js       reset.html: new password (only from the email link)
│   │   │   ├── dashboardPage.js   dashboard.html: sport cards, About box, top bar chips
│   │   │   ├── lessonPage.js      lesson.html: video, cards to tick, sidebar, footer button
│   │   │   ├── challengePage.js   challenge.html: game tabs, Level 1 / 2 tabs, loads the game
│   │   │   ├── quizPage.js        final.html: Sport Final, one question at a time
│   │   │   ├── resultPage.js      result.html: score, badge, next steps, sound switch
│   │   │   └── profilePage.js     profile.html: stats, week, shelf, tracker, edit profile, log out
│   │   └── components/            pieces shared by the pages
│   │       ├── guard.js           requireLogin(): sends logged-out visitors to the login page
│   │       ├── ui.js              helpers: esc(), richText(), toast(), form errors, "Coming soon" links
│   │       ├── icons.js           inline SVG icons
│   │       ├── learnTopbar.js     top bar of the lesson, challenge and Sport Final pages
│   │       ├── sound.js           short sound effects (Web Audio) and the ON/OFF setting
│   │       ├── sportArt.js        picks the right drawings for each sport
│   │       ├── courtArt.js        basketball court drawings (SVG)
│   │       ├── volleyArt.js       volleyball court drawings (SVG)
│   │       ├── soccerArt.js       soccer pitch drawings (SVG)
│   │       └── games/             the four challenge games
│   │           ├── common.js      shared parts: How to play box, status bar, key box
│   │           ├── positionsGame.js  Positions: drag or tap tokens onto spots
│   │           ├── rulesGame.js   Rules: click the player who broke the rule
│   │           ├── timingGame.js  Timing bar: press in the green zone (or Space)
│   │           └── playGame.js    Choose play: START, then pick before the clock ends
│   │
│   ├── business/                  BUSINESS LAYER (rules, wording, links)
│   │   ├── authService.js         sign-up / login / reset rules and friendly error messages
│   │   ├── homeService.js         dashboard and profile data, profile edit checks
│   │   ├── lessonService.js       lesson page data; lessonHref() and finalHref()
│   │   ├── challengeService.js    challenge page and results data; challengeHref()
│   │   └── quizService.js         Sport Final and its results screen
│   │
│   └── data/                      DATA LAYER (the only code that talks to Supabase)
│       ├── config.js              Supabase project URL + anon / publishable key
│       ├── supabaseClient.js      the one Supabase connection; "Keep me logged in"; reset-link flag
│       ├── authRepository.js      Supabase Auth calls (sign up, log in, log out, reset)
│       ├── homeRepository.js      get_home(), badge list, profile update
│       ├── lessonRepository.js    lesson calls (get lesson, tick card, save step, finish lesson)
│       ├── quizRepository.js      Sport Final calls (start, answer, finish, result)
│       ├── challengeRepository.js challenge calls (get, start, move, finish timing, result)
│       ├── sportInfo.js           fixed sport facts and lesson times for the dashboard
│       ├── lessonUi.js            fixed wording: lesson steps, ways to earn, badge tiers, practice text
│       └── challengeUi.js         fixed wording: game names, How to play, rule reminders; CHALLENGES_READY
│
└── supabase/                      DATABASE (run in the Supabase SQL Editor, see section 4.4)
    ├── schema.sql                 tables, Row Level Security, sign-up trigger, point / badge helpers
    ├── seed.sql                   sports, lessons, challenge levels, badges, first quiz questions
    ├── 002_home.sql               get_home(), username_available(), profile editing rights
    ├── 003_learn_quiz.sql         lesson page + Sport Final functions, lesson_cards table
    ├── 003_content.sql            lesson cards and Sport Final questions
    ├── 004_basketball_lessons.sql Basketball lesson cards
    ├── 005_volleyball_lessons.sql Volleyball lesson cards
    ├── 006_soccer_lessons.sql     Soccer lesson cards, Soccer Final Q9–Q10
    ├── 007_basketball_challenges.sql  challenge game functions + Basketball challenges
    ├── 008_replay_practice.sql    replays are practice (no points)
    ├── 009_volleyball_challenges.sql  Volleyball challenges
    ├── 010_soccer_challenges.sql  Soccer challenges
    ├── 011_badge_names.sql        names for the last 3 badges
    ├── 012_replay_badges.sql      a better replay can give or upgrade the badge
    ├── demo_jamie.sql             fills the demo account "Jamie" (matches the Figma screens)
    └── test_unlock_final.sql      TEST ONLY: finishes one sport's lessons for one account
```

### How the code is organised (three layers)
| Layer | Folder | Responsibility | May call |
|---|---|---|---|
| Presentation | `js/presentation/` | Builds the page (DOM only) and handles clicks | Business layer |
| Business | `js/business/` | Rules, form checks, and turning data into the words and links pages show | Data layer |
| Data | `js/data/` | The only code that talks to Supabase, plus fixed wording | Supabase |
| Database | `supabase/` | Tables, Row Level Security and the trusted rules (SQL functions) | — |

**How a page loads:**
1. The HTML loads its page script.
2. The script calls `requireLogin()`, which sends logged-out visitors to `index.html`.
3. The page asks a business service for data.
4. The service calls a repository.
5. The repository calls a Supabase RPC function.

```
 Browser page (HTML + js/presentation/pages/*.js)
        │  asks for data / sends a click
        ▼
 Business service (js/business/*Service.js)      rules, wording, links
        │
        ▼
 Data repository (js/data/*Repository.js)        supabase.rpc(...) / supabase.auth...
        │  HTTPS, anon key + the learner's login token
        ▼
 Supabase
   ├─ Auth      (sign up, log in, reset password)
   └─ Postgres  (tables with Row Level Security + "security definer" functions)
```

---

## 8. Available scripts and commands

The project has **no `package.json`** and no other script runner, so there are no `npm` scripts. These
are the only commands and actions you need:

| Command / action | What it does |
|---|---|
| `git clone https://github.com/aicertdecastro/SkillUp.git` | Downloads the project |
| VS Code: right-click `index.html` → **Open with Live Server** | Starts the local web server at `http://127.0.0.1:5500` and opens the site |
| Supabase **SQL Editor**: run `supabase/*.sql` in the order in section 4.4 | Creates and updates the database |
| Supabase **SQL Editor**: run `supabase/demo_jamie.sql` | Fills (or resets) the demo account |
| Supabase **SQL Editor**: run `supabase/test_unlock_final.sql` | Test only: unlocks a Sport Final for one account |

There is no build, lint or automated test command in the project. Testing is done by hand with the
checklist in section 13.

---

## 9. Features and functionalities

### 9.1 Pages and features
| Page | What a learner can do |
|---|---|
| **Log in** (`index.html`) | Log in with email and password. "Keep me logged in" keeps you logged in after the browser closes. Logged-in visitors go straight to the dashboard. |
| **Sign up** (`signup.html`) | Create an account (name, username, email, password typed twice). The username is checked before the account is made. A profile is created automatically. |
| **Forgot password** (`forgot.html`) | Enter an email to get a reset link. The page shows the same message whether or not the email has an account. |
| **Reset password** (`reset.html`) | Opened from the email link: set a new password. It only works from the email link, not for someone who is just logged in. Expired or used links show **Send a new link**. |
| **Dashboard** (`dashboard.html`) | Top bar: points, streak, badges, and a **Continue** chip to the lesson you were on. Sport cards have a sticker (NEW!, LESSON N or DONE!) and a progress bar. The **About this sport** box has **PLAY LESSON N** (or **REVIEW LESSONS** when all 5 are done) and **Challenges**. |
| **Lesson** (`lesson.html`) | The lesson video (or a placeholder) and the key-point cards to tick. Ticks are saved right away. A sidebar shows the 5 lessons with their status and the Sport Final button. The footer button finishes the lesson: +10 points the first time ("Finish = +10 pts") and opens the next lesson or that lesson's challenge. |
| **Challenges** (`challenge.html`) | A "Challenge:" row of game tabs, Level 1 (Easy) and Level 2 (Normal) tabs, and the game. Locked games say which lesson or level to finish first. |
| **Sport Final** (`final.html`) | One question at a time. Each answer shows right or wrong, the correct answer, and a link to the lesson to review. A refresh carries on from the same question. |
| **Results** (`result.html`) | Score, badge tier, and Try again / Dashboard / Next buttons. Has a celebration sound ON/OFF switch, which is remembered. |
| **Profile** (`profile.html`) | Points, streak, lessons and badges. This week's streak (M–S, today highlighted). A Resume banner. The **trophy shelf**, where **SEE ALL 15 BADGES** shows every badge and how to earn it. How to earn points. A progress tracker per sport. Edit profile (name and username) and log out. |

### 9.2 The four challenge games
| Game | How it works | Opens after |
|---|---|---|
| **Positions** | Drag each token (or tap a token, then a spot) onto the right place. Wrong spots count as misses. | Lesson 2 |
| **Rules** | Look at a paused picture and click the player who broke the rule. A wrong pick shows a hint. | Lesson 3 |
| **Timing** | Press START, then SHOOT! / SERVE! / KICK! (or Space) when the marker is in the green zone. 5 tries: Level 1 needs 3 hits, Level 2 needs 4. A coach tip appears after each try. If saving fails, **Save again** resends the score. | Lesson 4 |
| **Choose play** | Press START, read the situation and pick the best play before time runs out (Level 1: 5 s, Level 2: 3 s). The reason is shown afterwards. | Lesson 5 |

Every pick (and the Choose play time limit) is checked **on the server**. The answers are never sent to
the browser.

### 9.3 Pages and URLs
| Page | URL parameters | Who can open it |
|---|---|---|
| `index.html`, `signup.html` | none | Anyone (logged-in learners are sent to the dashboard) |
| `forgot.html` | none | Anyone |
| `reset.html` | Added by Supabase from the email link (`#access_token=…&type=recovery`) | Only from a valid reset email link |
| `dashboard.html` | none | Logged in |
| `lesson.html` | `?sport=basketball&lesson=2`. `sport` = basketball / volleyball / soccer, `lesson` = 1–5. Both optional: without them the server opens the lesson to continue | Logged in |
| `challenge.html` | `?sport=soccer&game=timing&level=2`. `game` = positions / rules / timing / play, `level` = 1 / 2. Without `game` the server opens the next game to play | Logged in |
| `final.html` | `?sport=volleyball` | Logged in. It only starts once all 5 lessons are finished |
| `result.html` | `?quiz=<attempt id>` (Sport Final) or `?level=<attempt id>` (challenge) | Logged in, own results only |
| `profile.html` | optional `#trophies` (scrolls to the trophy shelf) | Logged in |

### 9.4 Main user workflows
1. **First visit:** Sign up → dashboard (0 points, NEW! on every sport) → pick a sport → **PLAY LESSON 1**.
2. **Learning:** tick every card → footer button → +10 points → next lesson, or that lesson's challenge
   (Lessons 2–5).
3. **Practising:** challenge Level 1 → pass (+20 points, badge if the score is 70%+) → Level 2 → results →
   **Next** goes to the next game and finally the Sport Final.
4. **Sport Final:** finish all 5 lessons → the Final unlocks → answer every question (+5 for each right
   answer) → results and badge.
5. **Coming back:** the dashboard **Continue** chip or the profile **Resume** banner opens where you left
   off. Each active day adds to the streak.
6. **Forgot password:** **Forgot it?** → email → open the link → new password → dashboard.

### 9.5 Points, unlocking, streaks, badges and replays
- **Points:**
  - Finish a lesson: **+10**, first time only.
  - Correct Sport Final answer: **+5**, the first time that question is answered right.
  - Pass a challenge level: **+20**, first time only.
- **Unlocking:**
  - Lessons can be opened in any order.
  - Each challenge game opens after its lesson; Level 2 opens after Level 1 is passed.
  - The Sport Final opens after all 5 lessons of that sport are finished.
- **Streak:** every day you do something counts as an active day (Philippine time, Asia/Manila). The
  streak is the number of active days in a row, ending today or yesterday.
- **Badges:**
  - 5 per sport (one per challenge game, one for the Sport Final), 15 in total.
  - Your best score sets the tier: **70%+ Bronze, 85%+ Silver, 100% Gold**.
  - A badge never goes down.
- **Replays (practice mode):** finished lessons, passed levels and a finished Sport Final can be played
  again with a "Practice mode" banner. Replays give **no points**, but a better score can still give or
  upgrade the badge, and the day still counts for the streak.

### 9.6 Content status
Some lesson cards, challenge details, badge names and quiz questions are marked `DRAFT` in the SQL files
and still need a coach's review. Lesson videos are not added yet; each lesson shows a placeholder until
`video_url` is set.

---

## 10. Database structure

**Technology:** PostgreSQL hosted by **Supabase**, with Supabase Auth for user accounts.

**Security model:**
- **Row Level Security** is on for every table.
- Content tables can be read by everyone.
- Learners can only read their own rows.
- Points, passes, badges and answer checks are only written by `security definer` SQL functions that use
  `auth.uid()`, never by the browser directly.

### 10.1 Tables
**Content (the same for every learner):**

| Table | What it holds | Defined in |
|---|---|---|
| `sports` | The 3 sports: id, name, colour, order | schema |
| `lessons` | 5 per sport: title, goal, number of cards, linked challenge type, `video_url`, `captions_url`, `video_seconds` | schema, 003 |
| `lesson_cards` | The key-point cards of each lesson (label, heading, body, icon) | 003 |
| `challenge_levels` | 24 levels (3 sports × 4 games × 2 levels): title, settings (tries, hits to pass, seconds), points, `content` (what the screen shows) | schema, 007 |
| `challenge_keys` | The answer for each challenge level. **No policy at all**: the browser can never read it | 007 |
| `quiz_questions` | Sport Final questions. **No read policy**: only the quiz functions read them, so `correct_index` stays private | schema |
| `badges` | The 15 badges: name, sport, source (challenge or quiz), challenge type | schema, 002 |

**Learner data (each learner only sees their own rows):**

| Table | What it holds |
|---|---|
| `profiles` | Username and display name. Created automatically on sign-up; learners may only edit these two columns |
| `lesson_progress` | Cards ticked (`cards_done`), current step, when the lesson was finished |
| `challenge_attempts` | Every challenge try: live state, result, score, passed, points, practice flag |
| `challenge_passes` | The first pass of each level and the best score |
| `quiz_attempts` | Every Sport Final attempt: answers, score, badge tier, practice flag |
| `user_badges` | Badges earned, with tier and best score |
| `points_ledger` | Every point given, one row each; `(user_id, source_key)` is unique, so a reward can't be paid twice |
| `activity_days` | One row per active day; drives the streak and the week strip |

### 10.2 Relationships
```
auth.users 1──1 profiles
sports     1──* lessons          1──* lesson_cards
sports     1──* challenge_levels 1──1 challenge_keys
sports     1──* quiz_questions
sports     1──* badges

profiles 1──* lesson_progress    *──1 lessons
profiles 1──* challenge_attempts *──1 challenge_levels
profiles 1──* challenge_passes   *──1 challenge_levels
profiles 1──* quiz_attempts      *──1 sports
profiles 1──* user_badges        *──1 badges
profiles 1──* points_ledger
profiles 1──* activity_days
```

### 10.3 Functions the website calls (RPC)
| Function | What it does |
|---|---|
| `username_available(p_username)` | Sign-up check: is this username free? (yes/no only) |
| `get_home()` | Everything for the dashboard and profile in one call |
| `get_lesson(p_sport, p_lesson_no)` | Everything for the lesson page; with no values it picks the lesson to continue |
| `tick_lesson_card(p_lesson_id, p_card_no)` | Saves a ticked card |
| `save_lesson_step(p_lesson_id, p_step)` | Saves the current lesson step |
| `complete_lesson(p_lesson_id)` | Finishes a lesson (every card must be ticked); +10 the first time |
| `start_quiz(p_sport)` | Starts or resumes the Sport Final (questions without answers) |
| `answer_quiz_question(p_attempt, p_question_id, p_index)` | Checks one answer; +5 the first time it's right |
| `finish_quiz(p_attempt)` | Works out the score and gives or upgrades the badge |
| `get_quiz_result(p_attempt)` | The results screen for a Sport Final |
| `get_challenge(p_sport, p_type, p_level)` | Everything for the challenge page, including lock reasons |
| `start_challenge(p_level_id, p_restart)` | Opens (or continues) a try; marks replays as practice |
| `challenge_move(p_attempt, p_move)` | Checks one pick (Positions, Rules, Choose play) against `challenge_keys` |
| `finish_timing(p_attempt, p_hits, p_tries)` | Closes a Timing try after checking the numbers make sense |
| `get_challenge_result(p_attempt)` | The results screen for a challenge try |

Two direct table calls are also used: reading `badges` (the badge list) and updating `profiles` (name
and username only).

Private helpers, which the browser can't call: `_award`, `_award_badge`, `_finish_challenge`,
`_challenge_lock`, `_final_unlocked`, `_sport_lessons`, `current_streak`, `tier_for`, `manila_today`.

---

## 11. Deployment guide

SkillUp has **no build step**. The production site is the same files you run locally. The repository
has no deployment configuration, and the team hasn't chosen a host yet (**needs confirmation**).

### 11.1 Prepare for production
1. **Database:** make sure every SQL file in section 4.4 has been run on the production Supabase project.
   Do **not** run `demo_jamie.sql` or `test_unlock_final.sql` there.
2. **Config:** `js/data/config.js` must point at the production project and use the **anon / publishable**
   key only.
3. **Auth emails:** set up custom SMTP (section 4.5), because the built-in email won't reach real learners.
4. **Content:** have a coach review the rows marked `DRAFT` in the SQL files.

### 11.2 Host the files
Upload the whole project folder to any static web host. Keep the folder structure as it is: `index.html`
at the top, with `css/`, `js/` and `assets/` next to it.

> **Important: host the site at the root of a domain** (for example `https://skillup.example.com/`), not
> in a sub-folder (for example `https://example.github.io/SkillUp/`). The password reset link is built
> from the site's origin plus `/reset.html` (`js/presentation/pages/forgotPage.js` and
> `js/business/authService.js`). In a sub-folder, that link would point to a page that doesn't exist.

### 11.3 Update Supabase for the live address
In **Authentication → URL Configuration**:
1. Set **Site URL** to the live address, for example `https://your-site.example`.
2. Add `https://your-site.example/reset.html` to **Redirect URLs**. Keep the `http://127.0.0.1:5500/...`
   entries if the team still develops locally.

### 11.4 Check the live site
Work through the manual test checklist in section 13 on the live address, especially sign-up, login and
the password reset email.

---

## 12. Troubleshooting

| Problem | Possible cause and fix |
|---|---|
| **Blank page**, or the console shows a **CORS** / "Failed to load module script" error | The file was opened directly (`file://…`). Use **Open with Live Server** or another web server. |
| Fonts look plain / the site shows a network error on load | supabase-js and Google Fonts load from the internet. Check your connection. |
| **"Wrong email or password"** although the details are right | Check `js/data/config.js` has the right project URL and anon key. Check the user exists in **Authentication → Users**. If **Confirm email** is ON, the account must be confirmed first. |
| An error toast on a page, or the console says "Could not find the function …" | A SQL file hasn't been run. Run the missing files in order (section 4.4). |
| An SQL file stops with "already exists" | Files 1–4 can only run once. Skip them and run only the newer files. |
| Replays give points again, or badges don't upgrade on replays | 007 or 008 was run again after 012. Run 008 → 009 → 010 → 011 → 012 again, in order. |
| **The reset email doesn't arrive** | The built-in Supabase email only sends to members of your Supabase team, a few per hour. Set up custom SMTP. |
| **The reset link opens the wrong page or "not found"** | Add the exact `…/reset.html` address to **Redirect URLs**. Serve the project folder as the site root: open the folder that has `index.html` itself in VS Code, not a parent folder, and don't host in a sub-folder. |
| `reset.html` says "Open this page from the reset link in your email…" | This is on purpose: the page only works when opened from the email link. Request a new link with **Forgot it?**. |
| **A challenge stays locked** | Finish the matching lesson first (tick every card, then press the footer button): Positions ← Lesson 2, Rules ← 3, Timing ← 4, Choose play ← 5. Level 2 needs Level 1 passed. |
| **The Sport Final is locked** | Finish all 5 lessons of that sport. For testing, use `test_unlock_final.sql` (test databases only). |
| **A lesson video doesn't play** | `video_url` must link directly to a video file (`.mp4`) in a **public** bucket. YouTube / Google Drive page links don't work. |
| Captions (CC) don't show | `captions_url` must link to a `.vtt` file in a public bucket. |
| Badges show "TODO …" names | Run `011_badge_names.sql` (and 009 and 010). |
| Logged out after closing the browser | "Keep me logged in" was not ticked; the login then lasts until the browser closes. |

---

## 13. Contributing guidelines

### 13.1 Workflow
1. Get the latest code: `git switch main` then `git pull`.
2. Create a branch for your change, for example `git switch -c feature/short-name`.
3. Make the change, following the code rules below.
4. Test it by hand in the browser with Live Server, at desktop and phone sizes (Chrome DevTools → device
   toolbar). Use the checklist below.
5. Commit with a clear message, push the branch, and open a pull request into `main` on GitHub.

### 13.2 Code rules
- **Keep the layers separate:**
  - presentation code only touches the page and never calls Supabase;
  - business code holds rules and wording;
  - only `js/data/` talks to Supabase.
- **Security:**
  - Anything that gives points, badges or passes, or checks an answer, is a `security definer` SQL function using `auth.uid()`.
  - Answers never reach the browser before the question is answered.
  - Only the anon / publishable key goes in `config.js`.
  - Escape user text with `esc()` before putting it in `innerHTML`.
- **Links:** build lesson links with `lessonHref()` and challenge links with `challengeHref()`.
- **Database changes** go in a **new numbered SQL file** (for example `013_…sql`). Never edit a file the
  team has already run.
- **SQL files are plain ASCII.** Write `''` for apostrophes and use `E'...'` escape codes for symbols.
  Content upserts use `on conflict ... do update`. Mark unreviewed content `-- DRAFT`.
- **Card text** may use `**bold**`; render it with `richText()`.
- **Unfinished pages:** give the link the `soon` class, which shows a "Coming soon" toast.

### 13.3 Manual test checklist
Accounts and pages:
- [ ] New account → dashboard shows 0 points, 0/5 lessons, NEW! on every sport
- [ ] Wrong password → "Wrong email or password. Try again!"
- [ ] Signing up with a taken username → "That username is taken."
- [ ] Open `dashboard.html` while logged out → sent to the login page
- [ ] Keep me logged in ON → close the browser, reopen → still logged in; OFF → logged out
- [ ] Edit profile → name and username change on the profile and dashboard
- [ ] Trophy shelf shows "x / 15 earned"; **SEE ALL 15 BADGES** lists 5 per sport (locked ones say how to earn them); **SHOW LESS** closes it
- [ ] Profile week strip: today is a navy pill; played days show a flame
- [ ] Log out works
- [ ] **Forgot it?** → a team member's real email → "If an account uses that email…" (same words for any email)
- [ ] The email link opens `reset.html` → new password (8+ characters, typed twice) → "Password changed!" → dashboard; the new password works and the old one doesn't
- [ ] Opening the same email link again → "This reset link …" + **Send a new link**
- [ ] Logged in normally, open `reset.html` → "Open this page from the reset link in your email…"
- [ ] In Supabase **Table Editor**, every table shows "RLS enabled"; `challenge_keys` has no policies
- [ ] No badge name starts with "TODO"

Dashboard and lessons:
- [ ] Stickers: NEW! (not started), LESSON N (current lesson), DONE! (all 5 finished)
- [ ] The **Continue** chip shows "CONTINUE" above e.g. "Basketball · L4" and opens that lesson
- [ ] Phone size: top bar shows logo + avatar, menu, points/streak/badges, then Continue
- [ ] **Challenges** opens the games for all three sports
- [ ] Tick cards → refresh → still ticked; the footer button only works once every card is ticked
- [ ] Points chip: "Finish = +10 pts" on an unfinished lesson; "+N this lesson" otherwise
- [ ] The "Scroll inside the box…" hint only shows when the cards don't all fit
- [ ] Lesson 1 footer → +10 pts → Lesson 2; Lessons 2–5 → +10 pts → that lesson's challenge
- [ ] Finishing a lesson again → "Lesson reviewed.", no extra points
- [ ] Lesson colours follow the sport: Basketball orange, Volleyball yellow, Soccer green
- [ ] Bold words in cards show bold, never as `**`

Challenges (all sports):
- [ ] A "Challenge:" row of game tabs sits above the Level 1 / Level 2 tabs
- [ ] Locked games show a lock and say which lesson to finish; Level 2 stays locked until Level 1 is passed
- [ ] Positions: drag or tap-then-tap; wrong spot → miss + "Not there! …"; Reset starts again
- [ ] Rules: a wrong pick shows the hint and adds to "Tries so far"
- [ ] Timing: 5 tries, L1 needs 3 hits, L2 needs 4; the coach tip stays while the next try starts
- [ ] Timing: Space shoots only when nothing else is focused (or the shoot button is); holding Space fires once
- [ ] Timing: if saving fails (internet off on the last try) → "We couldn't save your score…" + **Save again** / **Try again**
- [ ] Choose play: 5 s (L1) / 3 s (L2) countdown; on a phone START sits above the court and scrolls the answers into view
- [ ] "Level N passed! +20 pts" only the first time
- [ ] Results: score, badge tier, Try again, Next (Level 2 → next game → Sport Final)
- [ ] Refresh in the middle of Positions or Rules → carries on where you were

Sport Final and replays:
- [ ] The Final is locked until all 5 lessons are finished ("Sport final locked")
- [ ] A wrong answer shows the right one + a review link; a refresh carries on from the same question
- [ ] 7/10 → Bronze, 9/10 → Silver, 10/10 → Gold
- [ ] Results: celebration sound OFF is remembered
- [ ] A finished sport shows **REVIEW LESSONS** on the dashboard
- [ ] Replays show the "Practice mode" banner and give no points; a better score upgrades the badge; a worse one never lowers it
- [ ] A replay day still counts for the streak

Demo account (after `demo_jamie.sql`):
- [ ] 1,240 points, 5-day streak, 3 badges, Basketball 3/5, Continue: Lesson 4
- [ ] Positions and Rules show both levels passed; Timing and Choose play locked until Lessons 4 and 5 are done

### 13.4 Team
> **Needs confirmation (team):** member names and roles, course name and code, school, term, instructor,
> and the Figma design link.

**Credits:**
- Fonts: [Lilita One](https://fonts.google.com/specimen/Lilita+One) and
  [Nunito](https://fonts.google.com/specimen/Nunito) from Google Fonts.
- Login and database: [Supabase](https://supabase.com/), with `supabase-js` served by
  [jsDelivr](https://www.jsdelivr.com/).

---

## 14. License

**No license has been specified yet.** The repository has no `LICENSE` file. Until the team adds one, all
rights are reserved by the authors by default.

> **Needs confirmation (team):** choose a license (for example MIT) if the project will be shared publicly.
