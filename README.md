# InsightFlow Blog

InsightFlow is a static blog website that loads article data from `articles.json` and displays it with vanilla HTML, CSS, and JavaScript.

## HTML4 and HTML5 Differences

HTML5 is the modern version of HTML. It keeps the basic structure of HTML4 while adding clearer semantics, native media support, improved forms, and browser APIs.

| Feature | HTML4 | HTML5 |
| --- | --- | --- |
| Doctype | Long and difficult to remember: `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">` | Short and simple: `<!DOCTYPE html>` |
| Page structure | Mostly uses generic `<div>` elements with IDs or classes | Provides semantic elements such as `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, and `<footer>` |
| Audio and video | Usually requires browser plug-ins such as Flash | Supports native `<audio>` and `<video>` elements |
| Graphics | Does not provide a standard canvas API | Supports `<canvas>` and improved SVG use |
| Forms | Has a small number of input types and limited built-in validation | Adds `email`, `date`, `number`, `url`, and other input types, plus `required`, `placeholder`, and `pattern` |
| Storage | Often depends on cookies or external solutions | Provides Web Storage through `localStorage` and `sessionStorage` |
| Offline support | Requires additional techniques | Supports browser features such as application caching concepts and service workers |
| APIs | Relies more heavily on plug-ins and custom scripts | Adds APIs for features such as geolocation, drag and drop, Web Workers, and graphics |
| Accessibility and meaning | Structure is harder to understand when everything is a `<div>` | Semantic elements give browsers and assistive technologies more meaningful structure |
| Mobile support | Not designed with modern mobile applications in mind | Designed for responsive, multimedia-rich web applications |

## Example: Structure

### HTML4

```html
<div id="header">Website header</div>
<div id="content">Article content</div>
<div id="footer">Website footer</div>
```

### HTML5

```html
<header>Website header</header>
<main>
  <article>Article content</article>
</main>
<footer>Website footer</footer>
```

The HTML5 version communicates the purpose of each area more clearly.

## Example: Multimedia

HTML4 commonly needed a plug-in for video:

```html
<object data="lesson.swf" type="application/x-shockwave-flash">
  Your browser does not support this video.
</object>
```

HTML5 can embed video directly:

```html
<video controls width="640">
  <source src="lesson.mp4" type="video/mp4">
  Your browser does not support video.
</video>
```

## Example: Improved Forms

HTML5 provides useful input types and browser validation:

```html
<label for="email">Email address</label>
<input id="email" type="email" placeholder="you@example.com" required>
```

## Which Version Should Be Used?

Use HTML5 for new projects because it is the current standard and is supported by modern browsers. When updating an HTML4 project, begin by changing the doctype and gradually replace generic containers with semantic elements. Always continue to use accessible labels, alternative text, keyboard-friendly controls, and valid heading structure.

## Project Files

- `index.html` - Main blog page
- `style.css` - Visual styles and responsive layout
- `app.js` - Search, sorting, theme switching, and article rendering
- `articles.json` - Article data loaded by the blog
- `Day 2/` - Additional project materials
