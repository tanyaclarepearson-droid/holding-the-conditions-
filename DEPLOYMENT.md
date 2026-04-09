# Deployment Notes

## Recommended repository name
`holding-the-conditions`

## Files that matter
- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `assets/`
- `icons/`

## Netlify settings
Because this is a static site, use:

- Build command: leave blank
- Publish directory: `.`
- Functions directory: leave blank

## Custom domain
If you add one later, this project is already structured to support it.

## Updating content
Replace images inside `assets/` with revised versions using the same filenames.

## Page order in the current site
1. `00_silent_entry.jpg`
2. `01_cover.jpg`
3. `02_orientation.jpg`
4. `03_classrooms.jpg`
5. `04_systems.jpg`
6. `05_communities.jpg`
7. `06_leadership.jpg`
8. `07_integration.jpg`
9. `08_silent_exit.jpg`

## Notes
- The current build uses contain scaling with soft edge fade to avoid text cropping on phones.
- The site is designed to feel like a quiet, scrollable gallery rather than a conventional presentation.
