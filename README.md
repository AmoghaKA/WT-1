# Student Portfolio Website

A simple, responsive, multi-page website containing a **Resume** and **Bio-data**.
Built for a college programming assignment using only **HTML, CSS and basic JavaScript**
(no frameworks and no jQuery).

---

## 1. Files in this project

| File | What it does |
|------|----------------|
| `index.html` | Home page: name, introduction, photo placeholder, welcome message, quick facts and buttons. |
| `resume.html` | Resume page: career objective, education table, technical skills, projects, achievements and contact information. |
| `biodata.html` | Bio-data page: personal details and educational details shown in tables. |
| `style.css` | One stylesheet shared by all three pages. Contains the colour variables, layout, cards, tables, buttons, hover effects, dark mode colours and responsive rules. |
| `script.js` | One JavaScript file shared by all three pages. Shows the footer year, the "Say Hello" alert and the light/dark mode switch. |
| `README.md` | This instructions file. |

All links and file paths are **relative** (`style.css`, `resume.html`, etc.), so the site
works both on a computer and on GitHub Pages.

---

## 2. Placeholders to replace

Search the files for square brackets `[` and replace every placeholder with your own
information. The main ones are:

- `[Your Full Name]` (appears on all three pages and in the footer)
- `[your.email@example.com]`
- `[+91 00000 00000]`
- `[Your Gender]`, `[Your Nationality]`, `[DD Month YYYY]`
- `[House / Street, Area, City, State – PIN Code]`
- `[Language 1]`, `[Hobby 1]`, etc.
- `[University Name]`, `[College Name]`, `[Board Name]`, `[Year]`, `[CGPA]`, `[Percentage]`
- `[Programming Language]`, `[Tools]`, other skills
- `[Project 1 Title]`, `[Project 2 Title]` and their descriptions
- `[Achievement 1]`, `[Achievement 2]`, `[Achievement 3]`
- `[github.com/your-username]`
- `[Year of Joining]`, `[Year of Graduation]`, `[Your CGPA]`

### Adding a real photo (optional)

In `index.html`, replace this block inside `.hero-photo`:

```html
<div class="photo-frame">
  <span class="photo-initials">YN</span>
  <span class="photo-note">Photo placeholder</span>
</div>
```

with an image stored in the project folder:

```html
<img class="photo-frame" src="photo.jpg" alt="Photo of [Your Full Name]">
```

The `.photo-frame` class already gives the image a round shape. Add
`object-fit: cover;` to the `.photo-frame` rule in `style.css` if the photo looks stretched.

---

## 3. Run the website locally

**Easiest way:** double-click `index.html`. It opens in your default browser.

**Recommended way (Visual Studio Code):**

1. Open this folder in VS Code.
2. Install the free **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

**Alternative (Python installed):** open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

Note: the dark mode preference is stored with `localStorage`, so it stays the same
while you move between pages and after refreshing.

---

## 4. Host on GitHub Pages

1. Create a free account on [github.com](https://github.com) if you do not have one.
2. Click **New repository**. Name it something like `my-portfolio`.
   Keep it **Public** (GitHub Pages needs a public repository on free accounts).
3. Do **not** add a README from GitHub (you already have one). Click **Create repository**.
4. On the repository page click **uploading an existing file**, then drag in all the
   files: `index.html`, `resume.html`, `biodata.html`, `style.css`, `script.js`
   (and `README.md`). Click **Commit changes**.
   - If you use Git instead:
     ```bash
     git init
     git add .
     git commit -m "Add portfolio website"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
     git push -u origin main
     ```
5. In the repository open **Settings** → **Pages** (left sidebar).
6. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
7. Choose branch **main** and folder **/ (root)**, then click **Save**.
8. Wait one or two minutes. Refresh the page. GitHub shows your link:
   `https://YOUR-USERNAME.github.io/my-portfolio/`
9. Open the link and check that all three pages and the navigation links work.

If you update a file later, upload the new version again; the live site updates
automatically after a short wait.

---

## 5. What each part of the code does (for the evaluation)

### HTML (all pages)

- `<!DOCTYPE html>` tells the browser this is an HTML5 page.
- `<head>` holds the page title, the viewport tag (needed for mobile screens) and the
  link to `style.css`.
- `<header class="site-header">` is the navigation bar. It is repeated on every page
  so the user can move between pages. The current page link has `class="active"` so
  it is highlighted.
- `<main class="container">` holds the page content and keeps it centred with a
  maximum width.
- `<section class="card">` groups related information into a white rounded box.
- `<table>` is used for education and bio-data because the information fits naturally
  into rows and columns.
- `<footer>` is repeated at the bottom of every page.
- `<script src="script.js"></script>` is placed at the end of `<body>` so the HTML
  elements exist before JavaScript tries to use them.

### CSS (`style.css`)

- `:root { ... }` stores the light-mode colours in **CSS variables** such as
  `--primary` and `--bg`. Later rules use `var(--primary)`.
- `body.dark { ... }` redefines those same variables for dark mode. JavaScript only
  has to add or remove the class `dark` on `<body>`.
- **Flexbox** is used for the navigation bar, the home page hero, the two-card grid,
  the button rows and the footer. `flex-wrap: wrap` lets items move to the next line
  on small screens instead of overflowing.
- `.container { width: 92%; max-width: 1040px; margin: 0 auto; }` centres the content.
- `border-radius`, `padding`, `margin`, `border` and `box-shadow` create the simple
  card look.
- Hover effects use `:hover` to change background and text colours on links and buttons.
- The two `@media` blocks at the end are **media queries**. Below 760px and 430px they
  reduce padding, stack the home page, shrink the photo and make buttons full width.
  This is what makes the website responsive.
- `.table-wrap { overflow-x: auto; }` lets wide tables scroll sideways on a phone
  instead of breaking the layout.

### JavaScript (`script.js`)

1. **Footer year:** `new Date().getFullYear()` returns the current year and puts it
   into the `<span id="year">`. The `if (yearSpan)` check prevents errors on pages
   where the span does not exist.
2. **Welcome alert:** the "Say Hello" button has `id="helloButton"`. When clicked,
   its `onclick` function calls `alert(...)` to show a welcome message. This is a
   simple DOM event handler.
3. **Light / dark mode:**
   - `document.body.classList.toggle("dark")` adds the class if it is missing, or
     removes it if it is present. The CSS variables then switch colours instantly.
   - `classList.contains("dark")` checks which mode is active so the button text can
     change between "Dark Mode" and "Light Mode".
   - `localStorage.setItem("theme", ...)` saves the choice in the browser and
     `localStorage.getItem("theme")` reads it when a page loads. That is why the mode
     stays the same across the three pages.

No loops, arrays, APIs, databases or external libraries are used, so every line can
be explained easily.

### A short explanation you can say during the internal evaluation

> "This is a three-page static website made with HTML, CSS and JavaScript. Each page
> has the same navigation bar and footer. The Home page introduces me and has buttons
> linking to the Resume and Bio-data pages. The Resume page uses headings, lists and
> tables to show my objective, education, skills, projects and contact details. The
> Bio-data page presents my personal information in a table.
>
> All styling is in one external CSS file. I used CSS variables for the colours, so
> dark mode only changes a few values. Flexbox and media queries make the layout
> responsive on phones.
>
> The JavaScript file has three small features: it writes the current year in the
> footer, shows a welcome alert when the Say Hello button is clicked, and switches
> between light and dark mode by adding or removing a class on the body. It saves the
> choice in localStorage so the theme stays the same on all pages.
>
> The site has no backend and uses only relative paths, so it can be hosted directly
> on GitHub Pages."

---

## 6. Things to check before submitting

- [ ] All placeholders in square brackets are replaced.
- [ ] Your name and email are correct on all three pages and in the footer.
- [ ] Navigation links work in both directions between all three pages.
- [ ] The "Say Hello" button shows the alert.
- [ ] Dark mode switches correctly and stays on when you change pages.
- [ ] The layout looks fine in a narrow browser window (mobile view).
- [ ] The site is uploaded to GitHub and the GitHub Pages link opens.
