# Ramp CTF Challenge

A React application that solves Ramp's CTF challenge by extracting a hidden URL from HTML and presenting the flag with a typewriter effect.

## Features

- **Library-free**: Uses only React and browser APIs (no external dependencies)
- **Classic black & white UI**: Minimalist design with CSS Grid layout
- **DOM parsing**: Extracts hidden URL using the specified DOM pattern
- **Typewriter effect**: Reveals flag characters one by one with 500ms delays
- **Custom cursor**: Smooth cursor-follow animation with toggle
- **Accessibility**: Respects `prefers-reduced-motion` and includes ARIA labels
- **Error handling**: Robust error states with retry functionality
- **Responsive design**: Works on mobile and desktop

## How it works

1. **HTML Fetching**: Loads the challenge page HTML
2. **URL Extraction**: Parses the DOM to find hidden URL characters using the pattern:
   ```html
   <section data-id="92*">
     <article data-class="*45">
       <div data-tag="*78*">
         <b class="ref" value="CHARACTER"></b>
       </div>
     </article>
   </section>
   ```
3. **Flag Retrieval**: Fetches the flag from the discovered URL
4. **Presentation**: Displays the flag with a typewriter effect

## Technical Details

- **Pattern Matching**: Uses DOM traversal with attribute matching (startsWith, endsWith, includes)
- **Document Order**: Preserves the order of characters as they appear in the DOM
- **AbortController**: Proper cleanup of in-flight requests
- **State Management**: React hooks for all state and effects
- **CSS Grid**: Responsive layout with two-column design on larger screens

## Running the App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## CodeSandbox

This project is designed to run in CodeSandbox. Simply import the files and the app will automatically start solving the challenge.

## File Structure

```
src/
├── index.js              # React bootstrap
├── App.js                # Main app component and orchestration
├── components/
│   ├── ProcessStatus.js  # Step-by-step progress display
│   ├── TypewriterList.js # Flag display with typewriter effect
│   └── CursorFX.js       # Custom cursor animation
├── lib/
│   └── extractUrlFromHtml.js # Pure DOM parsing function
└── styles.css            # Black & white styling with CSS Grid
```

## Accessibility

- Respects `prefers-reduced-motion` media query
- ARIA live regions for status updates
- Keyboard navigation support
- Screen reader friendly
- Focus management with visible focus indicators 