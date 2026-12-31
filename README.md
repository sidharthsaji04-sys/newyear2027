# Hello, Tomorrow

## Stage 1: landing page
1. Install the current LTS version of Node.js from https://nodejs.org (this includes npm).
2. Open a terminal in this folder.
3. `npm install` downloads the tools listed in package.json into `node_modules`.
4. `npm run dev` starts a local server. Open the address it prints.

Vite is the development server. It will later let the browser use the Supabase package.

## How the three parts work together
- **HTML** says what is on the page. `id="discover"` names an element.
- **CSS** says how it looks. `.year` targets a class, `#stars` an id.
- **JavaScript** says what happens. It finds elements by id and changes them.

## Test before stage 2
- [ ] Stars twinkle
- [ ] The button opens the gift screen, and "Go back" returns
- [ ] It looks right on a narrow window (F12, then the device toolbar)

## Stages
1. Landing page (done)
2. 50+ predictions, reveal, share card
3. Supabase setup, security rules, message wall
4. Homepage message, "One Last Thing", counters, footer
5. Deployment
