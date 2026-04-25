# Reuven Katz — Technion Courses Site

A fully static academic website. No build tools, no server, no CMS.

---

## File structure

```
technion-courses-site/
├── index.html          ← Home page
├── about.html          ← About Me page
├── contact.html        ← Contact page
├── course.html         ← Shared template for all courses & the workshop
├── styles.css          ← All visual styling
├── data.js             ← ★ THE ONLY FILE YOU NEED TO EDIT ★
├── assets/
│   └── profile-placeholder.svg   ← Replace with your photo
└── README.md           ← This file
```

---

## How to edit content (`data.js`)

Open `data.js` in any text editor. All editable content is there.

### Courses & Workshop

Each entry in the `courses` array has these fields:

| Field | What to put |
|---|---|
| `englishName` | Course name in English |
| `hebrewName` | Course name in Hebrew |
| `courseNumber` | Official Technion course number |
| `credits` | Number of academic credits |
| `shortDescription` | 2–4 sentence description |
| `topicsToBeCovered` | Array of strings — one per topic/week |

**Example:**
```js
{
  id: "mechanical-design-1m",
  englishName: "Mechanical Design 1M",
  hebrewName: "תכן מכני 1מ",
  courseNumber: "034010",
  credits: "3.5",
  tileColor: "yellow",
  shortDescription: "Introduction to the principles of mechanical design...",
  topicsToBeCovered: [
    "Week 1: Introduction and overview",
    "Week 2: Stress and strain",
    // add more entries
  ]
}
```

Do **not** change the `id` or `tileColor` fields — the site uses them internally.

### About Me

Fill in the `aboutMe` object:

```js
aboutMe: {
  photoPath: "assets/my-photo.jpg",   // ← path to your photo
  name: "Reuven Katz",
  title: "Retired Prof. of Mechanical Engineering",
  institution: "Technion — Israel Institute of Technology",
  bioParagraphs: [
    "First paragraph of bio...",
    "Second paragraph..."
  ],
  credentials: [
    "PhD from ...",
    "Award: ...",
  ]
}
```

### Contact

Fill in the `contact` object:

```js
contact: {
  email: "reuven@technion.ac.il",
  phone: "+972-4-...",
  office: "Faculty of Mechanical Engineering, Room ...",
  links: [
    { label: "Technion Faculty Page", url: "https://..." },
    { label: "Google Scholar",        url: "https://..." }
  ]
}
```

---

## How to replace the profile photo

1. Add your photo file to the `assets/` folder (e.g., `assets/photo.jpg`).
2. In `data.js`, change `photoPath` in the `aboutMe` object:
   ```js
   photoPath: "assets/photo.jpg",
   ```
3. Save. Done.

---

## How to preview locally

Because the site uses `<script src="data.js">`, modern browsers block local
file loads for security. Use any of these simple options:

### Option A — VS Code Live Server (recommended)
1. Open the project folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

### Option B — Python (if Python is installed)
```bash
# In the project folder:
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

### Option C — Node.js
```bash
npx serve .
# Then open the URL it prints
```

---

## How to publish for free on GitHub Pages

1. Create a free account at [github.com](https://github.com) if you don't have one.

2. Create a new **public** repository (e.g., `technion-courses`).

3. Upload all files in this folder to the repository root (drag-and-drop in
   the GitHub web interface, or use `git`).

4. Go to **Settings → Pages** in your repository.

5. Under **Source**, select **Deploy from a branch**, branch `main`, folder `/` (root).

6. Click **Save**. GitHub will give you a URL like:
   ```
   https://YOUR-USERNAME.github.io/technion-courses/
   ```
   It usually goes live within a minute.

7. Every time you edit `data.js` and push/upload the file again, the site
   updates automatically.

> **Tip:** if you use Git, the only file you'll normally commit is `data.js`.
> All HTML and CSS files stay unchanged unless you want to redesign the site.
