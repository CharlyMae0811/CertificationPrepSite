# Cert Prep (demo)

> **This is a demo.** The question banks contain AI-generated practice questions
> written for this demo (about 70 per certification, marked `source: "ai"` and
> `example: true`). No real exam questions, course questions or practice-test
> content is included.
>
> Not affiliated with or endorsed by AWS, Amazon, Udemy or Tutorials Dojo.
> AWS service names are used only to describe the topics.

Live demo: https://charlymae0811.github.io/AIPractitioner/

A self-built study kit for AWS certifications: quizzes, timed mock exams,
flashcards, progress charts, a daily streak, a study buddy, cross-device sync and
an Android app with home-screen widgets. Plain HTML and JavaScript, no framework.

![Main page](docs/screenshots/home.png)

## What works in the demo and what is a placeholder

Everything that runs in the browser works: Quiz Me, Mock Exam, Questions,
History, My Progress, flashcards, cheat sheets, the daily streak and the guided
tour. Progress is kept in the browser's local storage.

Features that need the AWS backend or content that is not published look the same
as in the full version. When you use one, a small note explains what the full
version does:

| In the demo | In the full version |
| --- | --- |
| **Sync** chip: sign in, forgot password, request access | Invite-only accounts in Amazon Cognito. Progress is merged across devices through an API on Amazon API Gateway and AWS Lambda and stored in Amazon DynamoDB. Access requests go to the owner through Amazon SNS. |
| **Study buddy** chat | The buddy answers through Amazon Bedrock, explains wrong answers, recommends what to study next and keeps notes about the learner. Picking, naming and moving the buddy works in the demo. |
| **Android app** download | An APK that bundles the site for offline use, with a self-updater and two home-screen widgets. The source is in `android-app/`. |
| **AWS Practice** question-source chip | Switches a question source on and off. The full version has one chip per imported question set. |

The sync and study buddy code is included (`sync.js`, `mascot.js`, `backend/`).
It makes no network calls until a backend is configured.

## Features

- **Four certifications**: AI Practitioner, Solutions Architect Associate,
  AI Business Strategist and Solutions Architect Professional.
- **Quiz Me**: practice by topic, exam domain or question type; unseen,
  bookmarked and mistake-only modes; **Unmastered only**, **Less repetitive**
  and **Curated** toggles.
- **Mock Exam**: timed, weighted by exam domain like the real exam, flag for
  review, full review afterwards.
- **Questions**: browse the whole bank with answers and explanations.
- **History**: sessions, accuracy charts, mock exam scores, bookmarks, export and import.
- **My Progress**: ring and bar charts of questions seen and mastered, by topic or domain.
  A question counts as mastered after two correct answers in a row.
- **Daily streak** with *Boxy*, a delivery-box mascot that reacts to your streak.
- **Study buddy**: a critter you pick and name that lives in a corner of every page.
- **"Show me around"** guided tour on the main page.
- **Training material**: for AI Practitioner a slide deck for a four-hour live session,
  a services self-study deck, an extended deck, session sheets and a full workbook to
  print; for Solutions Architect Associate a study kickoff deck. The exam checks in the
  decks and the workbook use the demo questions.

![Quiz](docs/screenshots/quiz.png)
![My Progress](docs/screenshots/progress.png)

## Run it locally

```bash
python3 -m http.server 8459 --bind 127.0.0.1
```

Then open http://localhost:8459/. Opening `index.html` from the file system
also works; the Sync chip and the study buddy only appear over http(s).

## Add your own questions

Each certification folder has a `quiz-data.js` with a `quizQuestions` array:

```js
{ q: "Question text", options: ["A", "B", "C", "D"], correct: 1,
  section: "s2", group: "services", related: "Amazon S3", domain: "d3",
  source: "ai", explanation: "Why the answer is right." }
```

Multi-select questions use `correct: [0, 2], type: "multi"`. Ordering and
matching formats are described at the top of `AWSSolutionsArchitect/quiz-data.js`.
Only add questions you have the rights to use.

## Sync backend (optional)

`backend/sync-stack.yaml` is a CloudFormation template for the user pool, the
API and the tables. After deploying it, put the `UserPoolClientId` and `ApiUrl`
outputs into `CFG` at the top of every `sync.js` and `mascot.js`. See
`backend/README.md`.

## Android app

`android-app/` builds an APK that bundles the site. You need the Android SDK,
Gradle and your own signing key in `~/.certprep/keystore.properties`. Set
`updateBase` in `android-app/app/build.gradle.kts` to where you host updates.
Run `android-app/build-apk.command`.

## Built with

Plain HTML/CSS/JavaScript, Java for the Android shell, AWS CloudFormation,
Amazon Cognito, Amazon API Gateway, AWS Lambda (Python), Amazon DynamoDB,
Amazon SNS and Amazon Bedrock. Built with help from Kiro.
