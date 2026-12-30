# Editing the website text yourself

Almost all the words on the site live in small text files. You can change
them without touching any code.

## 1. Open the project in an editor

In **GitHub Desktop**, choose **Repository → Open in Visual Studio Code**, or
open it in any other text editor. Install
[VS Code](https://code.visualstudio.com) first if you don't have one; it's free.

## 2. Find what still needs checking

In VS Code, press **Cmd + Shift + F** (search all files) and search for:

- `DRAFT`: text I wrote from your CV and papers. Read it, fix it, then
  delete the `# DRAFT …` note at the top of the file.
- `PLACEHOLDER`: text that still needs to be filled in.

## 3. Which file controls what

| On the website | File(s) to edit |
|---|---|
| Lab name, vision statement, email, address, menu | `src/data/site.ts` |
| Home: "Conditions we study" cards | `src/content/conditions/*.md` (one per card) |
| Home: "Partner with us" | `src/data/partner.ts` |
| Home: "Research leadership" | `src/data/leadership.ts` |
| Home and Our research: the three research domains, themes, methods, key studies | `src/content/domains/*.md` (one per domain) |
| Our research: intro paragraphs | `src/pages/research.astro` (near the top, `const intro = [ … ]`) |
| Our research: VENTURE and GenoVision cards | `src/content/infrastructure/*.md` |
| VENTURE and GenoVision numbers | `src/data/headline-numbers.json` |
| VENTURE page | `src/data/venture.ts` (number of people: `src/data/headline-numbers.json`) |
| Our team: collaborator map ("Key collaboration networks") | `src/data/network.ts` |
| Our team: people, roles, bios | `src/content/people/*.md` (one per person) |
| Our team: group names and order | `src/data/team.ts` |
| Current studies | `src/content/studies/*.md` (one per study) |
| Current studies: student projects | `src/content/studies/*.md` with `type: student` (copy `open-project-template.md`) |
| Organisations that link to their website (e.g. CERA) | `src/data/org-links.ts` |
| Publication tags and filters | `src/data/research.ts` |

## 4. Rules for editing these files

Most content files look like this:

```yaml
---
# Lines starting with # are notes for you. They never appear on the site.
title: "Disease Characterisation"
description: "We study who is affected by inherited eye diseases…"
methods:
  - "Meta-analysis"
  - "Population databases"
---
```

- Only change the text **inside the quotes**. Keep the quotes and the `name:` part.
- To use quotation marks inside text, use curly quotes (“ ” or ‘ ’). Apostrophes (it's) are fine.
- Lists: each item is its own line starting with `- `, lined up with the others. Add or delete lines to add or remove items.
- Keep the spaces at the start of lines exactly as they are. The spacing tells the site what belongs to what.
- Keep the `---` lines at the top and bottom.
- A person's bio is the plain text **below** the second `---` in their file.
- Your profile page also shows `roles:` (the plum "Key leadership roles" section), `timeline:` (positions, fellowships, qualifications), `highlights:` (the
  lists below it) and `links:` (the buttons with icons), all in the same file. The Google Scholar
  numbers fill in by themselves once set up (see SETUP.md, step 5).

## 5. See your change

If the preview is running (`npm run dev`), save the file and refresh
http://localhost:4321/oculargenomics/ in your browser. If the page shows an
error, it usually means a missing quote or a wrongly spaced line. Undo with
**Cmd + Z** and try again, or ask Claude to fix it.

## 6. Save it to GitHub

Your changes appear in **GitHub Desktop**. Review them, write a short summary,
click **Commit to main**, then **Push origin**. The live site updates a few
minutes later.
