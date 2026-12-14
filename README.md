# Frontend Mentor - Single-page design portfolio solution

This is a solution to the [Single-page design portfolio challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/singlepage-design-portfolio-2MMhyhfKVo). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Navigate the slider using either their mouse/trackpad or keyboard

### Screenshot

![Desktop layout of the portfolio page at 1440px wide](./screenshot.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/jonghwascript/single-page-design-portfolio)
- Live Site URL: [GitHub Pages](https://jonghwascript.github.io/single-page-design-portfolio/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (color, spacing, radius and type presets)
- Flexbox
- CSS Grid with named template areas
- Mobile-first workflow (breakpoints at 48em and 64em)
- BEM class names (`block__element--modifier`)
- [Splide](https://splidejs.com/) 4.1.4 - carousel for the "My Work" slider
- GitHub Actions - deploys the site to GitHub Pages on every push to `main`

### What I learned

**Pick elements by meaning, not by looks.** The service names ("Graphic Design", "UI/UX", …) were `<h2>`s at first because they are big and bold. That added six fake headings to the page outline next to the real ones ("My Work", "Book a call with me"). They are labels inside a list, so they became paragraphs. The size comes from a class.

**`list-style: none` can remove list semantics.** Safari with VoiceOver stops announcing a list as a list when its bullets are removed. Because the number of services is useful information, I put the role back:

```html
<ul class="c-hero__service" role="list">
```

**Name regions with the heading that is already there.** The carousel root is a `<section>` linked to the visible "My Work" heading, so it is a named region even before JavaScript runs:

```html
<h2 class="c-my-work__title" id="my-work-title">My Work</h2>
<section class="splide" aria-labelledby="my-work-title">
```

**Let grid rows grow with their content.** Fixed row heights matched the design but cut off text when the browser font size was set to 200%. `minmax()` keeps the design height as a minimum, and `minmax(0, 1fr)` stops a long word from pushing a column wider than the screen:

```css
.c-hero__service {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows:
    minmax(364px, auto) minmax(182px, auto) minmax(162px, auto)
    minmax(182px, auto) minmax(182px, auto);
}
```

**`word-break: break-all` and `overflow-wrap: anywhere` are different.** `break-all` split words like "first" into "st / ep" even when there was room. `overflow-wrap: anywhere` only breaks a word when it cannot fit, which keeps service names inside their cards at large font sizes.

**One reusable component instead of shared selectors.** The "Free Consultation" button appears four times in two colors. Instead of `c-hero__button` and `c-cta__button` with the same styles, it is now `c-button` with a `c-button--red` modifier. Section classes such as `c-about__button` only set spacing.

**The browser hides broken markup.** A closing tag typed with the wrong keyboard layout (`</ㅔ>` instead of `</p>`) still rendered correctly, because the parser ignored it and `</li>` closed the paragraph. A page that looks right can still be invalid, so I now check markup with the W3C validator and look at the live DOM in DevTools. The same applies to `<script>` tags placed after `</body>`: they work only because the browser moves them.

### Continued development

- Decide whether "Free Consultation" should go somewhere (`<a href>`) or do something on the page (`<button>`, for example to open a `<dialog>`). It stays a `<button type="button">` until that is decided.
- Fix the horizontal scrollbar on wide screens. The full-bleed carousel uses `calc(50% - 50vw)`, and `100vw` includes the scrollbar width on Windows.
- Test the list and carousel announcements with Safari and VoiceOver. So far they are only checked in the Chrome accessibility tree.

### Useful resources

- [MDN: `minmax()`](https://developer.mozilla.org/en-US/docs/Web/CSS/minmax) - explains the minimum and maximum track sizes used in the services grid.
- [MDN: `overflow-wrap`](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap) - shows how `anywhere` differs from `break-word` when sizing content.
- [Splide accessibility guide](https://splidejs.com/guides/accessibility/) - which roles and labels Splide adds to the carousel.
- [W3C Markup Validation Service](https://validator.w3.org/) - catches markup errors the browser silently fixes.
- [Scott O'Hara: "Fixing" lists](https://www.scottohara.me/blog/2019/01/12/lists-and-safari.html) - why Safari drops list semantics and when `role="list"` is worth adding.

## Author

- Frontend Mentor - [@jonghwascript](https://www.frontendmentor.io/profile/jonghwascript)
- GitHub - [@jonghwascript](https://github.com/jonghwascript)
