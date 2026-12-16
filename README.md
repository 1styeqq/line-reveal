# line-reveal

line-by-line reveal for react. the text is split into lines and each line rises out of its own mask. good for long paragraphs and lead text. built on gsap, scrolltrigger and split-type.

## what you need

- react
- gsap (with the ScrollTrigger plugin)
- split-type

## use it

copy the `src/` folder into your project and install `split-type`, then:

```jsx
import LineReveal from "./LineReveal.jsx";

<LineReveal text="a few lines of text that arrive one by one." tagName="p" start="top 85%" />
```

## props

- `text`: the string to reveal. children work too when they are a plain string.
- `tagName`: element to render, default `p`.
- `stagger`, `duration`, `start`, `ease`: gsap timing. `ease` defaults to `"reveal"`, which `src/eases.js` registers.
- `playing`: when you pass a boolean, your component drives the reveal instead of scroll.

## notes

- with `prefers-reduced-motion`, the text shows at once.
- when the text changes, the split is rebuilt on the next render.

## license

mit
