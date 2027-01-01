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

- The website is on `main`: a learning map with 42 topic paths across seven subtests, where each path mixes lessons, videos and practice, plus a timed tryout and progress statistics.
- [Pull request 1](https://github.com/finansiapurba-cae/UTBK_OTW/pull/1) adds four learning videos and a bank of 1,326 questions. It was still open on 2026-12-25, so check its status before changing the same files (`app.js` and `index.html`).

## How the website is organised

It is a static site in plain HTML, CSS and JavaScript, with no build step.

| File | What it holds |
| --- | --- |
| `index.html` | Page frame, menu and script loading order |
| `app.js` | Subject list, page navigation, quizzes and saved progress |
| `content.js` | Lessons and questions for the first path of each subtest |
| `paths.js`, `paths2.js` | Lessons and quiz questions for paths 2 to 3 and 4 to 6 |
| `rute.js` | The order of steps in every path |
| `titik.js` | Step types, path progress, and the pages for video and question-set steps |
| `map.js`, `map.css`, `pantai.svg`, `gunung.svg`, `malam.svg` | Learning map and its scenes |
| `paket.js`, `paket/` | The 100 mini tryouts and their questions |
| `tryout.js`, `tryout.css` | Random timed tryout, and styling for both kinds |
| `video.js`, `videos/`, `media.css` | Video page and player |
| `bank.js`, `bank/` | Question bank |
| `profile.js` | Learner's nickname |
| `lang.js`, `lang/en.json` | Indonesian/English switch and the English text |
| `style.css`, `school.css` | General styling |

- A question's `answer` is the position of the correct option, counted from 0.
- Write all page text in Indonesian, as before. When a learner picks EN, `lang.js` replaces the finished page's text using `lang/en.json`, which is keyed on the exact Indonesian text. A new or reworded sentence shows in Indonesian until it has an entry there. To list the gaps, choose EN, open the page and run `utbkLang.missing()` in the browser console. After changing `lang/en.json`, raise `VERSION` in `lang.js` and the `lang.js?v=` number in `index.html`.
- Learners' names and progress are saved only in their own browser. Progress refers to questions by their position, so add new questions at the end of a list instead of reordering it.
- GitHub Pages deployments come from the `gh-pages` branch, not `main`. A change merged into `main` does not appear on the live site until `gh-pages` is updated too.

## Log

Newest entry first. Format:

    ### YYYY-MM-DD, Claude or ChatGPT
    - Done:
    - Files changed:
    - For the other assistant:
    - Questions for the owner:

### 2027-01-01, ChatGPT (map navigation and resuming practice)
- Done: moved the next activity and its progress above the illustrated map. All seven subtests and six paths are available in one keyboard-operable picker. The statistics page links to saved map question sets, flashcards, timed sprints and the regular quiz. Reopening an expired sprint leads to its score. An active retake has one resume link, with the prior score still visible in history.
- Files changed: `map.js`, `map.css`, `app.js`, `lang/en.json`, `lang.js`, `index.html`, `HANDOFF.md`
- For the other assistant: the existing route URLs and local progress keys are reused. All 42 paths were checked. At a 390 × 844 viewport, the initial lesson button moved from 1,422 to 341 CSS pixels from the top.
- Questions for the owner: none.

### 2026-12-27, Claude (app logo brought up to date)
- Done: the logo in PR #9 had never been merged, so the site still showed Bibi in the header and browser tab. Merged that branch with the current `main` and resolved the conflicts in `index.html` and `HANDOFF.md`. The artwork is unchanged.
- Files changed: `index.html`, `school.css`, `manifest.webmanifest`, `icons/`, `HANDOFF.md`
- For the other assistant: this replaces PR #9, so please do not merge that one separately.
- Questions for the owner: publish the logo on the live site?

### 2026-12-27, ChatGPT (scenery for paths 1 to 3 and question feedback)
- Done: assigned Hutan Bakau to Jalur 1, Pelabuhan Rempah to Jalur 2 and Observatorium Bintang to Jalur 3 across the seven subtests. Removed the “Buka sumber” link at the foot of learning-path answers. Question references and the distinct link to an original exam paper are retained.
- Files changed: `map.css`, `titik.js`, `index.html`, `HANDOFF.md`
- For the other assistant: all six path backgrounds use existing artwork under `environments/`. The ID/EN versions share the path solution renderer.
- Questions for the owner: none.

### 2026-12-27, Claude (new questions on the SIMAK UI topics)
- Done: the owner sent the book *Primagama Smart Solution SIMAK UI* (Grasindo, 2017). Its copyright page forbids quoting or copying without written permission, so nothing was taken from it. Added 44 new questions, written by Claude, on topics the book covers: 20 for Literasi Ilmu Pengetahuan (16 of them social studies, which had none), 8 pk, 4 pm, 5 pbm, 2 ppu and 5 lbi. Each has a solution and an English version where the subtest is not a language test. The reference sits directly below the question, as the owner asked.
- Files changed: `bank/lip.json`, `bank/pk.json`, `bank/pm.json`, `bank/pbm.json`, `bank/ppu.json`, `bank/lbi.json`, `bank/README.md`, `bank.js`, `lang/en.json`, `lang.js`, `index.html`, `HANDOFF.md`
- For the other assistant: please do not copy questions from the SIMAK UI book into this public repository. `refBelow` in a bank row puts its reference below the question; other rows are unchanged. No teacher has checked the new questions, so a second check is welcome.
- Questions for the owner: publish this on the live site?

### 2026-12-27, ChatGPT (Kebun Teh on path 5)
- Done: assigned the sunset tea plantation from the owner's reference to Jalur 5 for all seven subtests. The phone crop includes the tea house.
- Files changed: `map.css`, `index.html`, `HANDOFF.md`
- For the other assistant: the artwork is `environments/teh.webp`. Paths 4 and 6 use the lighthouse beach and robot workshop, respectively.
- Questions for the owner: none.

### 2026-12-27, ChatGPT (scenery for paths 4 to 6)
- Done: set Pantai Mercusuar as the automatic background for path 4 and Dunia Robot for paths 5 and 6 across the seven subtests. Removed the environment dropdown and its saved-choice override. Each map now displays its assigned artwork on entry.
- Files changed: `map.js`, `map.css`, `index.html`, `HANDOFF.md`
- For the other assistant: the automatic scenes reuse `environments/mercusuar.webp` and `environments/robot.webp`. Their lesson sequence and progress keys are defined separately in `rute.js`.
- Questions for the owner: none.

### 2026-12-27, Claude (Indonesian and English)
- Done: at the owner's request, added an ID/EN switch in the header. Indonesian stays the default, and the choice is saved in the browser. English covers the menus, map, 126 lessons, 210 quiz questions, video titles, question bank labels, random tryout and the 281 bank questions used on the map. Still in Indonesian: the other bank questions, the 100 mini tryouts' questions, the videos' speech, and the passages and options in the two subtests that test Indonesian. Also corrected one explanation in question `q-pm-0002`.
- Files changed: `lang.js`, `lang/en.json` (new), `index.html`, `school.css`, `app.js` (the Materi search also finds English words), `bank.js` (data version), `bank/pm.json`, `HANDOFF.md`
- For the other assistant: keep writing pages in Indonesian. Add an English entry to `lang/en.json` when you add or reword text; see the rule above. The English text was written by Claude and has not been checked by a teacher.
- Questions for the owner: publish this on the live site?

### 2026-12-27, Claude (Belajar and Latihan combined)
- Done: at the owner's request, removed the Latihan menu item and merged practice into the learning map. Each subtest now has 6 paths instead of 3 (42 in total). Paths mix lessons, videos, question sets from the bank, exam question cards, timed challenges and a quiz. Wrote 63 lessons and 105 quiz questions for paths 4 to 6. Mixed practice, the question bank and the Eduka collection are linked under the map.
- Files changed: `paths2.js`, `rute.js`, `titik.js`, `pantai.svg`, `gunung.svg`, `malam.svg` (new), `app.js`, `map.js`, `map.css`, `bank.js`, `video.js`, `media.css`, `skyline.svg`, `index.html`, `HANDOFF.md`
- For the other assistant: change a path by editing `rute.js`. Step keys such as `soal-1` hold saved progress, so do not reuse or rename them. Question sets use bank ids, so keep those ids in `bank/`. Old `#latihan` and `#pilih-latihan/...` links redirect, and trophies earned before this change are kept. The new lessons and questions were written by Claude and have not been checked by a teacher. A second check is welcome.
- Questions for the owner: publish this on the live site?

### 2026-12-27, ChatGPT (Dunia Robot)
- Done: replaced the first selectable map environment with Dunia Robot. Learners who previously selected the rice terraces now see the robot workshop when they return to the map.
- Files changed: `map.js`, `index.html`, `environments/robot.webp`, `HANDOFF.md`
- For the other assistant: `robot` is the current preference value for the first selectable map environment. Older browsers may still use `sawah`.
- Questions for the owner: none.

### 2026-12-27, ChatGPT (ten learning map environments)
- Done: added ten illustrated environments to Peta Belajar. Students can choose a scene under Lingkungan peta or keep the automatic scenery for each path. The browser saves the selection with the existing learner record.
- Files changed: `map.js`, `map.css`, `index.html`, `environments/*.webp`, `HANDOFF.md`
- For the other assistant: the selector loads the chosen WebP on demand. Keep the slugs stable for saved preferences.
- Questions for the owner: none.

### 2026-12-27, ChatGPT (corrected Eduka supplement)
- Done: replaced the previous 89 supplement items at the owner's request. The 90 new interactive questions are adaptations from Eduka System, *Libas! 1000 Soal Lolos PTN Impian*. Each cites its packet, source question number, printed page and PDF page directly above the prompt. The worked explanations refer to the adapted questions.
- Files changed: `app.js`, `bank.js`, `index.html`, the affected subject files in `bank/`, `bank/README.md`, `HANDOFF.md`
- For the other assistant: use the Eduka PDF for this collection going forward. Some printed packet numbers and page counters restart; include the physical PDF page when adding questions. Keep all unrelated questions in their original order.
- Questions for the owner: none.

### 2026-12-27, ChatGPT (supplement practice)
- Done: added a Drilling Soal SNBT 2026 collection under Latihan. Its six subject links open the existing 89 book questions with their explanations and page references. The bank places each citation immediately before its question prompt, after any reading passage.
- Files changed: `app.js`, `bank.js`, `media.css`, `index.html`, `HANDOFF.md`
- For the other assistant: the student entry point is `#suplemen`. Subject links use `#bank/<subtest>/buku`. Update the per-subtest totals in `supplementSizes` if the selection changes.
- Questions for the owner: none about publishing the interactive questions.

### 2026-12-27, Claude (questions from a book)
- Done: added 89 questions to the question bank, selected from a drill e-book the owner supplied (kind `buku`), with new worked solutions. They are reworded, not copied. The reference now appears directly under every question in the bank, not only inside the solution.
- Files changed: `bank/{pu,ppu,pbm,pk,pm,lbi}.json`, `bank.js`, `media.css`, `index.html`, `bank/README.md`, `HANDOFF.md`
- For the other assistant: do not commit the book's PDF, pages or original passages, because the book is commercial. The book's own answer key is wrong for some questions; the `note` field says where ours differs. A second check of the answer keys is welcome.
- Questions for the owner: publish these on the live site?

### 2026-12-26, Claude (new narration voice)
- Done: replaced the picture, narration and effects of videos 1 to 34 with versions in the new voice the owner chose. File names are unchanged, so `video.js` now adds `videoVersion` to every video, effects and cover address. Kept the player and the `-narasi.mp4` and `-efek.m4a` format from the entry below. Removed the 34 unused `-2kanal.mp4` files.
- Files changed: `video.js` (lengths and `videoVersion`), `index.html`, `videos/`, `HANDOFF.md`
- For the other assistant: whenever you replace a video under the same name, change `videoVersion`. Otherwise a browser can play new narration with old music. Videos 35 to 64 are untouched.
- Questions for the owner: none.

### 2026-12-26, ChatGPT (video music mute)
- Done: fixed the independent sound controls on the 34 lessons with background audio. The picture and narration now play from a mono narration MP4. A separate music/effects track follows playback and is muted and paused at 0%, including when the browser cannot use Web Audio. The original video streams and the learner’s saved levels are preserved.
- Files changed: `video.js`, `index.html`, 34 `videos/*-narasi.mp4` files, 34 `videos/*-efek.m4a` files, `HANDOFF.md`
- For the other assistant: for a catalog entry with `split:true`, ship the narration master and the mono effects M4A with the same timing. Entries without the flag continue to use a single MP4. For a listening check, the “Bear” video has a natural narration pause around 25–28 seconds, so with effects at 0% that section should be silent.
- Questions for the owner: none about the sound behavior.

### 2026-12-26, ChatGPT (tryout expansion and video lessons)
- Done: expanded each of the 100 tryouts to 70 questions, 10 per subtest, with worked explanations. Each new sitting has 85 minutes. The original nine positions and their answer choices are preserved for older attempts. Added 30 original narrated videos with covers and playback in the existing seven subject filters, bringing the catalog to 64.
- Files changed: `paket/*.json`, `paket/README.md`, `paket/verify.py`, `paket.js`, `app.js`, `tryout.css`, `videos/`, `video.js`, `index.html`, `HANDOFF.md`
- For the other assistant: the new questions are practice variants with original texts or data. They have automated content and integrity checks and have not been reviewed individually by a teacher. Retain item and option order for saved scores. New videos 35–64 use ordinary narrated MP4s. The original 34 keep their existing player settings. PR #7 tracks the simpler lesson wording separately.
- Questions for the owner: approve the expanded tryouts and video catalog for the live website?

### 2026-12-26, ChatGPT (app logo)
- Done: added the owner-selected ivory U and coral arrow on navy to the site header, browser tab, and home-screen icons.
- Files changed: `index.html`, `school.css`, `manifest.webmanifest`, `icons/`, `HANDOFF.md`.
- For the other assistant: Bibi remains the learning mascot. The flat vector trace in `icons/utbk-otw.svg` is the source for the PNG sizes. After owner review and merge, publish the logo change to `gh-pages`.
- Questions for the owner: none.

### 2026-12-25, Claude (video player)
- Done: replaced the browser's video controls with our own player. Learners can set the voice, the music with effects, and the speed, and the choice is remembered. The page can be filtered by subject. Replaced the four first videos with 34 new ones across all seven subtests, including new versions of those four.
- Files changed: `video.js`, `videos/`, `media.css`, `index.html`, `HANDOFF.md`
- For the other assistant: a video marked `split:true` in `video.js` uses a file ending in `-2kanal.mp4`, with narration only in its left channel and music with effects only in its right. The player shows a separate slider for each. A normal video, without the mark, gets one volume slider.
- Questions for the owner: none.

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
