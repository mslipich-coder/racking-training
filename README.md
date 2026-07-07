# Racking Training Presentation

A static Speedrack West training presentation built with plain HTML, CSS, and JavaScript. The project has no build step or runtime dependencies and is served directly from the repository root.

## Project entry points

- `index.html` — presentation shell
- `styles.css` — screen and Letter-landscape print styles
- `script.js` — deck parser, navigation, media, and print-mode rendering
- `slides/deck.md` — slide source
- `assets/` — presentation images and video
- `brand/` — logo and brand references

## Local preview

### Live Server

Open the project folder in Visual Studio Code, install the Live Server extension if needed, then select **Go Live**. Open the URL shown by Live Server.

### Python

From the project root, run:

```powershell
python -m http.server 5500
```

Open:

- Presentation: [http://127.0.0.1:5500/](http://127.0.0.1:5500/)
- Print mode: [http://127.0.0.1:5500/?print=1](http://127.0.0.1:5500/?print=1)

The project must be served through HTTP; opening `index.html` directly may prevent the browser from fetching `slides/deck.md`.

## Deploy to Vercel from GitHub

1. Push this project to a GitHub repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Leave the framework preset as **Other**.
4. Leave the build command empty.
5. Keep the root directory at the repository root (`.`) and leave the output directory at its default/empty value.
6. Select **Deploy**.

Vercel will serve `index.html` and the relative `slides/`, `assets/`, and `brand/` paths directly from the project root. Future pushes to the connected production branch will trigger new deployments.

## Deploy with the Vercel CLI

With the Vercel CLI installed and authenticated, run these commands from the project root:

```powershell
vercel
```

Follow the prompts for the initial project link. To deploy to production:

```powershell
vercel --prod
```

No build command is required.

## Production URLs

Replace `https://your-project.vercel.app` with the production domain assigned by Vercel:

- Presentation: `https://your-project.vercel.app/`
- Print/export mode: `https://your-project.vercel.app/?print=1`

Print mode renders every slide and is configured for one 16:9 slide per US Letter landscape page. Speaker notes and browser navigation controls are hidden. See [EXPORT.md](EXPORT.md) for the recommended Chrome and Edge PDF settings.

## Presentation controls

- `ArrowRight` or `Space` — next slide
- `ArrowLeft` — previous slide
- `N` — toggle speaker notes

Speaker notes are hidden by default.

## Presenter mode

- Audience URL: `/`
- Presenter URL: `/?presenter=1`

Presenter mode is a private speaker control panel with the current slide title and number, speaker notes, a compact slide preview, the next slide title, and navigation controls.

To use it with Google Meet:

1. Open audience mode in one window.
2. Open presenter mode in another window.
3. Share only the audience window or tab in Google Meet.
4. Navigate from presenter mode with its buttons, `ArrowRight`, `ArrowLeft`, or `Space`.

Audience and presenter windows synchronize automatically when they are open on the same site origin. The app uses `BroadcastChannel` when available and falls back to browser `localStorage` events. Because there is no backend, synchronization does not cross devices or separate browser profiles.

For local testing, open both of these URLs from the same local server:

- `http://127.0.0.1:5500/`
- `http://127.0.0.1:5500/?presenter=1`

On Vercel, use the same production domain for both windows:

- `https://your-project.vercel.app/`
- `https://your-project.vercel.app/?presenter=1`
