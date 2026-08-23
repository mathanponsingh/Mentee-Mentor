# HTML4 vs HTML5 — Interactive Comparison Page

A beautifully designed, single-page website that visually explains the key differences between HTML 4.01 and HTML5. Built entirely with plain HTML and CSS — no frameworks, no dependencies.

---

## What This Project Is

This is an educational reference page that walks you through everything that changed when HTML5 arrived. Instead of reading a boring spec document, you get an interactive, animated page that breaks down the differences in a way that's actually easy to understand — whether you're a student, a developer brushing up on basics, or just someone curious about how the web evolved.

---

## How to Open It

No build steps, no install, no server needed.

1. Download or clone this project folder
2. Open `index.html` in any modern web browser
3. That's it — it works immediately

```
html4 vs html5/
└── index.html     ← open this
└── README.md      ← you're reading this
```

---

## What's on the Page

### Hero Section
The page opens with a bold title showing **HTML4 vs HTML5** and four key stats:
- HTML4 was released in **1997**
- HTML5 introduced **90+ new elements**
- HTML5 was officially finalized in **2014**
- HTML5 brought **30+ new browser APIs**

---

### Overview Cards
Two side-by-side cards summarize the core philosophy of each version at a glance.

**HTML 4.01** — The old way:
- Structure and presentation were mixed together
- Multimedia needed third-party plugins (Flash, Silverlight)
- No semantic meaning in the markup
- No offline storage or background capabilities
- Three different doctypes to choose from (Strict, Transitional, Frameset)

**HTML5** — The modern way:
- Clean separation of structure (HTML), style (CSS), and behaviour (JS)
- Native video, audio, and canvas — no plugins needed
- Semantic tags that give real meaning to page sections
- Built-in storage, offline support, and background processing
- One simple, universal doctype: `<!DOCTYPE html>`

---

### Capability Comparison Bars
Animated progress bars compare the two versions across six key areas:

| Area | HTML4 | HTML5 |
|---|---|---|
| Multimedia Support | 25% | 95% |
| Semantic Structure | 20% | 90% |
| Browser Compatibility | 40% | 98% |
| Offline & Storage | 10% | 88% |
| Form Capabilities | 30% | 92% |
| Accessibility & SEO | 15% | 95% |

The bars animate into view when you scroll down to them.

---

### Semantic Structure Visual
One of the biggest improvements in HTML5 was **semantic markup** — using tags that describe what they contain, not just how they look.

**HTML4 way (non-semantic):**
```html
<div id="header">
<div id="nav">
<div id="wrapper">
  <div id="content">
  <div id="sidebar">
<div id="footer">
```
Every section is a `<div>`. A search engine or screen reader has no idea what any of these blocks mean — it has to guess from the `id` names.

**HTML5 way (semantic):**
```html
<header>
<nav>
<main>
  <article>
  <aside>
<footer>
```
Now the tag itself tells you what it is. Search engines understand your page structure better, screen readers navigate more accurately, and your code is easier to read and maintain.

---

### Code Examples (Tabbed)
Four live code comparisons you can switch between:

#### 1. Doctype
HTML4 had three different, verbose doctypes. You had to copy a long URL from the W3C website.

```html
<!-- HTML 4.01 Strict -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd">
```

HTML5 simplified this to a single line that every developer has memorised:

```html
<!DOCTYPE html>
```

#### 2. Media (Video)
In HTML4, embedding a video meant using the `<object>` tag with a Flash `.swf` file. This required the Flash plugin to be installed, didn't work on mobile, and broke constantly.

HTML5 introduced the native `<video>` tag:

```html
<video src="movie.mp4" controls autoplay loop>
  Your browser does not support video.
</video>
```
No plugin. No Flash. Works everywhere.

#### 3. Forms
HTML4 only had a handful of input types (mostly just `text`, `checkbox`, `radio`, `submit`). Any validation had to be written manually in JavaScript.

HTML5 added 13+ new input types and built-in validation:

```html
<input type="email" placeholder="you@example.com" required>
<input type="number" min="0" max="120">
<input type="url" placeholder="https://...">
<input type="date">
<input type="color">
<input type="range">
```
The browser handles validation automatically — no JavaScript required for common cases.

#### 4. Storage
HTML4's only client-side storage option was **cookies**, which are clunky, limited to 4KB, and sent with every HTTP request.

HTML5 introduced proper client-side storage:

```js
// localStorage — persists forever, up to ~5-10 MB
localStorage.setItem("username", "Alice");
localStorage.getItem("username"); // "Alice"

// sessionStorage — cleared when the tab closes
sessionStorage.setItem("token", "abc123");
```

---

### Full Feature Matrix
A complete table showing which features exist in each version. Covers 23 features including Canvas, WebGL, Geolocation, Web Workers, WebSockets, Drag & Drop, Service Workers, and more.

---

### HTML5 New APIs
A card grid highlighting 9 major APIs that HTML5 introduced:

| API | What It Does |
|---|---|
| **Geolocation** | Gets the user's physical location (with permission) |
| **Canvas** | Draws 2D graphics, animations, and games in the browser |
| **Web Workers** | Runs JS in a background thread so the UI stays smooth |
| **WebSockets** | Enables real-time two-way communication (chat, live feeds) |
| **Web Storage** | Stores key-value data locally (localStorage, sessionStorage) |
| **IndexedDB** | A full client-side NoSQL database for large data sets |
| **Drag & Drop** | Native drag-and-drop without any JavaScript library |
| **Service Workers** | Powers offline apps and Progressive Web Apps (PWAs) |
| **Media Capture** | Access camera and microphone via `getUserMedia()` |

---

### History Timeline
An animated, alternating timeline that walks through the major milestones of HTML's history:

- **1991** — Tim Berners-Lee writes the first HTML spec at CERN (18 elements)
- **1995** — HTML 2.0 published by IETF (added forms, images, tables)
- **1997** — HTML 4.0 / 4.01 released by W3C (CSS support, scripting)
- **2004** — WHATWG founded by Apple, Mozilla, and Opera
- **2008** — First public working draft of HTML5 published
- **2014** — HTML5 officially finalized as a W3C Recommendation
- **2019+** — WHATWG's Living Standard becomes the single authoritative spec

---

## Key Differences — Quick Summary

| Topic | HTML 4.01 | HTML5 |
|---|---|---|
| Doctype | Long, version-specific | `<!DOCTYPE html>` |
| Multimedia | Flash / plugins required | Native `<video>`, `<audio>` |
| Page structure | All `<div>` tags | Semantic tags (`<header>`, `<nav>`, etc.) |
| Forms | Text inputs only, manual JS validation | 13+ input types, built-in validation |
| Storage | Cookies (4 KB) | localStorage, sessionStorage, IndexedDB |
| Background processing | Not possible | Web Workers |
| Real-time communication | Not possible | WebSockets |
| Offline support | Not possible | Service Workers, Cache API |
| Graphics | Images only | Canvas, SVG, WebGL |
| Mobile support | Poor | Designed for mobile from the ground up |

---

## Technologies Used

- **HTML5** — the whole point of the project
- **Vanilla CSS** — all styling, animations, and layout
- **Vanilla JavaScript** — tab switching and scroll-reveal animations
- **Google Fonts** — Outfit (body) and Fira Code (code blocks)
- No frameworks. No libraries. No build tools.

---

## Browser Support

Works in all modern browsers:
- Chrome / Edge (any recent version)
- Firefox (any recent version)
- Safari (any recent version)

Internet Explorer is not supported — fittingly, since IE was a big reason HTML5 had to be so robust in the first place.

---

## License

Free to use for personal and educational purposes.
