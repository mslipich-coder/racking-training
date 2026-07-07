# Presentation and export

Start a local web server from the project folder using port 5500:

```powershell
python -m http.server 5500
```

## Normal presentation

Open [http://127.0.0.1:5500/index.html](http://127.0.0.1:5500/index.html).

Use **Arrow Left**, **Arrow Right**, or **Space** to navigate. Press **N** to toggle speaker notes; notes are hidden when the presentation loads.

## Print / export mode

Open [http://127.0.0.1:5500/index.html?print=1](http://127.0.0.1:5500/index.html?print=1). This renders all slides vertically and replaces playable videos with a print-safe placeholder showing the video filename.

Wait for the slide images to finish loading before opening the print dialog. The source images are intentionally unoptimized, so export mode can take a little time to become ready.

To save a PDF in Chrome or Edge, press **Ctrl+P** and use:

- Destination: **Save as PDF**
- Layout: **Landscape**
- Paper size: **Letter**
- Margins: **None**
- Scale: **Default** or **100**
- Background graphics: **ON**
- Headers and footers: **OFF**

Review the print preview before saving. Each slide is fixed at 11 × 6.1875 inches and centered on its Letter landscape page. The white space above and below the slide is intentional because Letter landscape is not 16:9.

For PNG review images, open print mode and use the browser or operating system screenshot tool on each 16:9 slide. Automated PNG export is not included and no external dependencies are required.
