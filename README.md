# Idiomatrix

**Idiomatrix** is a language-learning web app for studying **Dutch, Spanish, English, and German** side by side. It combines curated dictionaries (with a live Wiktionary fallback) for looking up noun articles, synonyms, antonyms, and verb conjugations in any of the four languages. Quizzes and flashcards turn that vocabulary into practice, with XP and a daily streak to keep you coming back. A set of Dutch-only grammar drills covers the pronoun and preposition rules that trip up learners, such as `hem`/`hen`/`hun` and `je`/`jij`/`jou`/`jouw`.

🔗 **Live app:** [idiomatrix.vercel.app](https://idiomatrix.vercel.app)

## What it does

Pick a language and work through a set of focused study tools, all backed by curated dictionaries with a live Wiktionary fallback for words that aren't in them yet:

- **Flashcards** — spaced-repetition vocabulary review
- **Articles** — practice **de/het** (Dutch) and other languages' noun genders/articles, with a quiz mode
- **Synonyms** & **Antonyms** — look up word relationships across all 4 languages
- **Verbs** — a conjugation reference covering present, past, future, and present-perfect tense across all persons
- **Prepositions** — fill-in-the-blank quizzes
- **Pronominal Adverbs & Prepositions** *(Dutch only)* — drills on Dutch's `er`/`hier`/`daar`/`waar` + preposition constructions (e.g. *"Ik denk er vaak aan"*), with a translated guide sentence in any of the 4 languages
- **Hem, Hen & Hun** *(Dutch only)* — when to use the singular `hem`, the plural direct-object/prepositional `hen`, and the plural indirect-object `hun`
- **Je, Jij, Jou & Jouw** *(Dutch only)* — the unstressed default `je` versus the stressed forms `jij`, `jou`, and `jouw`

Progress is tracked with **XP** and a **daily streak**, shown on a dashboard.

A standout feature: the search bar on Articles, Synonyms, Antonyms, and Verbs is **cross-language** — type a word in *any* of the 4 languages and jump straight to its equivalent in whichever language you're currently studying.

## Tech stack

- [React 19](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router v6](https://reactrouter.com/)

## Running locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.
