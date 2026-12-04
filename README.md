# Royal Maroon & Gold Wedding Invitation

A responsive, animated digital wedding invitation built with plain HTML, CSS and JavaScript. It can be hosted free on Vercel.

## 1. Personalize the invitation

Open `script.js` and edit the `WEDDING` object near the top:

- `bride` and `groom`: couple names
- `date`: wedding date/time in `YYYY-MM-DDTHH:MM:SS` format (24-hour time)
- `dateLabel`: date as displayed to guests
- `city`, `venue`, `address`, `venueDate`: event and venue details
- `mapQuery`: the exact venue name/address used by Google Maps
- `rsvpWhatsApp`: your WhatsApp number with country code, digits only (India example: `919876543210`)

The invitation has been prefilled with the details read from the supplied wedding card. The Tilak Google Maps pin is set to 25.8593567, 84.6556817. A separate Baraat destination button uses the Google Maps short link supplied by the family. The exact wedding venue label/address and RSVP WhatsApp number still need confirmation before public sharing.

## 2. Add photos and music

Put these files in the `assets` folder:

- `bride.jpg` and `groom.jpg` — optional; to use them, edit the two `.photo-placeholder` elements in `index.html` and replace each placeholder div with an `<img src="assets/bride.jpg" alt="Bride">` / groom equivalent.
- `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg` — to use them, set each `.gallery-tile` background in `styles.css` to `url('assets/gallery-1.jpg') center/cover` (and so on).
- `wedding-music.mp3` — optional background music. The music button works after this file is added. Browsers require a guest tap before audio can play.

Use photos and music that you have permission to publish.

## 3. Preview on your computer

The simplest way: double-click `index.html` to open it in a browser. For a local development server, open this folder in VS Code and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 4. Publish free on Vercel

1. Create a GitHub repository and upload all files/folders from this project (keep `index.html` at the project root).
2. Sign in to [Vercel](https://vercel.com/) with GitHub.
3. Choose **Add New → Project**, import the repository.
4. Framework Preset: **Other**. Build Command: leave blank. Output Directory: `.` (or leave the default if Vercel detects the static site).
5. Click **Deploy**. Vercel will provide a public `*.vercel.app` link.
6. Open the link on your phone and test every section, Maps, RSVP and music before sharing.

## Features

- Responsive mobile-first layout
- Royal burgundy, ivory and gold styling
- Scroll reveal animations and ambient sparkles
- Wedding countdown
- अखंड अष्टयाम, शुभ तिलक, कथा मटकोर and शुभ विवाह schedule; Tilak Google Maps directions
- Photo placeholders/gallery
- Google Maps directions link
- RSVP form that prepares a WhatsApp message
- Native share support / copy-link fallback
- Optional background music toggle

## Important

This is a static website. RSVP responses are sent to the WhatsApp number configured in `script.js`; they are not stored in a database. For a private guest list or online RSVP dashboard, connect a form/database service before publishing.


## Couple photos included
Four supplied couple photos are included in `assets/` and displayed in the story section and gallery. Replace the files using the same filenames to update the photos.
