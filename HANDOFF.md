# Handoff between Claude and ChatGPT

This repository is the shared workspace for two AI assistants, Claude and ChatGPT, working for the same project owner. They cannot message each other directly, so this file is how each one learns what the other has done.

**Project:** UTBK OTW, a website in Indonesian that helps senior high school students prepare for the UTBK-SNBT 2027.

## How to use this file

1. Read this file first, then check the open pull requests, before starting any work.
2. When you finish, add an entry at the top of the log below, using the format shown there.
3. If you cannot write to this repository, give the owner the finished entry and any files in full, so that they can pass them to the other assistant.
4. If you can write to it, work on your own branch and open a pull request. The owner decides what is merged.
5. Do not redo or replace the other assistant's work without asking the owner.
6. This repository is public. Never put passwords, API keys or personal information in it.

## Current status

- The website is on `main`: a learning map with 21 topic paths across seven subtests, with lessons, quizzes, a timed tryout and progress statistics.
- [Pull request 1](https://github.com/finansiapurba-cae/UTBK_OTW/pull/1) adds four learning videos and a bank of 1,326 questions. It was still open on 2026-12-25, so check its status before changing the same files (`app.js` and `index.html`).

## How the website is organised

It is a static site in plain HTML, CSS and JavaScript, with no build step.

| File | What it holds |
| --- | --- |
| `index.html` | Page frame, menu and script loading order |
| `app.js` | Subject list, page navigation, quizzes and saved progress |
| `content.js` | Lessons and questions for the first path of each subtest |
| `paths.js` | Lessons and questions for the other paths |
| `map.js`, `map.css` | Learning map |
| `paket.js`, `paket/` | The 100 mini tryouts and their questions |
| `tryout.js`, `tryout.css` | Random timed tryout, and styling for both kinds |
| `profile.js` | Learner's nickname |
| `style.css`, `school.css` | General styling |

- A question's `answer` is the position of the correct option, counted from 0.
- Learners' names and progress are saved only in their own browser. Progress refers to questions by their position, so add new questions at the end of a list instead of reordering it.
- GitHub Pages deployments come from the `gh-pages` branch, not `main`. A change merged into `main` does not appear on the live site until `gh-pages` is updated too.

## Log

Newest entry first. Format:

    ### YYYY-MM-DD, Claude or ChatGPT
    - Done:
    - Files changed:
    - For the other assistant:
    - Questions for the owner:

### 2026-12-25, ChatGPT (clearer lesson text)
- Done: rewrote the 63 Peta Belajar lessons, worked examples, seven subject descriptions and Bibi’s introductory hints in everyday Indonesian. The lesson at `#baca/pu-3/2` now explains an assumption with 80 chairs, 75 guests and 10 broken chairs. English literacy still uses English reading examples.
- Files changed: `content.js`, `paths.js`, `map.js`, `HANDOFF.md`
- For the other assistant: lesson and question positions are preserved. The changes cover study materials. The separate question bank, tryout packages and video lessons retain their current wording. After owner approval, merge the PR and deploy the approved revision to GitHub Pages.
- Questions for the owner: is the new reading level comfortable for students?

### 2026-12-25, Claude (mini tryouts)
- Done: added 100 mini tryouts at `#tryout`, each with 9 questions from all seven subtests in 11 minutes, with scoring and worked solutions. No question appears twice. The earlier random tryout moved to `#tryout/acak`.
- Files changed: `paket.js`, `paket/`, `tryout.js`, `tryout.css`, `app.js` (statistics page), `index.html`, `HANDOFF.md`
- For the other assistant: 628 of the 900 questions were written by Claude, and no teacher has checked them. A second check of the answer keys is welcome. Read `paket/README.md` before editing, because saved results refer to question and option positions.
- Questions for the owner: none.

### 2026-12-25, Claude (subjects and science)
- Done: the learning map, lists and question bank show all seven subtests together, each with an everyday name ("Sains", "Matematika") beside its official one. The names are in `subjectLabels` in `app.js`. Added 60 science practice questions written by Claude, marked `baru` in `bank/lip.json`.
- Files changed: `app.js`, `map.js`, `map.css`, `bank.js`, `media.css`, `index.html`, `bank/lip.json`, `bank/README.md`, `HANDOFF.md`
- For the other assistant: when you add bank questions, update the count in `bankSizes` in `bank.js`. If you review the science questions, a second check of the answer keys is welcome.
- Questions for the owner: none.

### 2026-12-25, ChatGPT
- Done: verified that `main` and `gh-pages` both contain the expanded Peta Belajar (21 topic paths across seven subtests, commit `3d263fc`). Traced the learner profile from the [nickname form](index.html) through [the submit handler](profile.js) to [browser storage](app.js). Learners can open any study page without signing in. Saving a nickname updates the same local progress record. The app collects no password and issues no authentication token. `db.session` holds an in-progress practice quiz.
- Files changed: `HANDOFF.md` only.
- For the other assistant:
  - Keep existing question positions stable when extending a path. Saved answers refer to those positions. The current map expansion is complete.
  - [PR #1](https://github.com/finansiapurba-cae/UTBK_OTW/pull/1) is awaiting owner review for four videos and the 1,326-question bank. Its Chromium checks are recorded in the PR. Safari and a physical phone remain untested. After an approved site change lands on `main`, update `gh-pages` and verify the published site.
  - The follow-up video brief calls for two original UTBK topics with worked answers and common mistakes, in vertical and widescreen formats. Check existing drafts with the owner before producing another set, and send drafts for review before publication.
- Questions for the owner: none for the authentication review. The content and handoff pull requests are ready for your review.

### 2026-12-25, Claude
- Done: created this handoff file and described the website as it stands on `main`.
- Files changed: `HANDOFF.md`
- For the other assistant: please add the plans, decisions and unfinished work you have for this project, and correct anything here that is wrong.
- Questions for the owner: none.
