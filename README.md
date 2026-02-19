# Ramadan Celebration Website

This is a single-page, mobile-responsive website designed with a "Modern Ramadan Night" theme using HTML, CSS, and JavaScript.

## Features
- **Hero Section**: "Ramadan Mubarak to My dear Zarif" with glowing effects.
- **Visuals**: Cute vector animations (SVG) replacing the requested GIFs (due to generation service unavailability) for a clean, scalable look.
  - *Note*: If you have specific GIFs you'd prefer, you can replace the `<svg>` tags in `index.html` with `<img>` tags.
- **Falling Stars/Lanterns**: A custom HTML5 Canvas animation that creates a peaceful background effect.
- **Glassmorphism Message**: A frosted glass card for your heartfelt message.
- **Interactive**:
  - **Iftar Countdown**: Counts down to 6:00 PM (demo time).
  - **Dua Button**: Reveals a new prayer or note on each click.

## How to Run
Simply open `index.html` in any modern web browser.

## Customization
- **Images**: To use real GIFs instead of the SVG icons, replace the `.icon-wrapper` content in `index.html`.
- **Iftar Time**: Edit `script.js` line 67 to set the accurate Iftar time for your location.
