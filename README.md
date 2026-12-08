# Upcoming Meeting Card UI Upgrade

Responsive, runnable HTML/CSS/JavaScript recreation of the uploaded 12.13-second video.

## Video-matched UI
- Title: UPCOMING MEETING CARD UI UPGRADE — HTML | CSS | JS
- Basic card: "Upcoming Meetings", 3 meetings, Thu, 11 Sep, September selector, six date tiles (8–13), next-meeting time and View all link.
- Premium card: dark purple sidebar, Upcoming Meetings summary, September selector, six date tiles, selected purple date, Project Discussion meeting row, 5 participants, Join Meeting button and footer.
- Two dark source panels (HTML and CSS) and blue follow-for-more footer.

## Interactions
- Select any of the six dates in either card; both cards stay synchronized.
- Meeting title, time, description and date label update with selection.
- Month dropdowns stay synchronized.
- Join Meeting shows an action confirmation (demo only).
- View all shows a status message (demo only).

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Source fidelity
The visible HTML/CSS snippets have been transcribed where legible, including `.premium-card`, `.premium-sidebar`, `.premium-date.active`, gradient colors, grid columns, border radius and shadow. The complete source is not legible in the small video code panels, so the rest is reconstructed as a complete working front-end demo. No real calendar service, meeting provider, video call or backend is connected.
