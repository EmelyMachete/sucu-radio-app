# SUCU Media Group advert - production guide

## Status

The six 1920 x 1080 scene cards and source assets are ready in this folder. No second MP4 was generated: this environment has no video-generation or video-editing/rendering tool installed. The website playlist is already configured to use `public/advertising/sucu-media-group-advert.mp4` when that file is rendered.

Advert 1 is the unchanged original file at `public/advertising/sucu-radio-advert.mp4`.

## Scene order and exact duration

Use the six numbered PNGs in `scenes/` in order. The listed holds total 25 seconds; if transitions overlap adjacent stills, extend the holds as needed so the final master remains approximately 25 seconds:

| Scene | Duration | Still | On-screen copy |
| --- | ---: | --- | --- |
| 1 - Introduction | 4 seconds | `scene-01-introduction.png` | MORE THAN RADIO... |
| 2 - SUCU Radio SA | 5 seconds | `scene-02-sucu-radio-sa.png` | SUCU RADIO SA / THE HOME OF DREAMERS |
| 3 - Hello Africa Tour | 4 seconds | `scene-03-hello-africa-tour.png` | HELLO AFRICA TOUR / DISCOVER. EXPLORE. EXPERIENCE. |
| 4 - SUCU AgriLink | 4 seconds | `scene-04-sucu-agrilink-illustration.png` | SUCU AGRILINK / GROWING OPPORTUNITIES. |
| 5 - SUCU Essence | 4 seconds | `scene-05-sucu-essence.png` | SUCU ESSENCE / A TOUCH OF EXCELLENCE. |
| 6 - Final brand message | 4 seconds | `scene-06-four-brands-one-vision.png` | FOUR BRANDS. ONE VISION. / POWERING VOICES. CONNECTING COMMUNITIES. CHANGING LIVES. / sucumediagroup.co.za |

## Edit and export

1. Create a 1920 x 1080, 25 fps timeline. Import the six PNG stills in the order above and set their durations to 4, 5, 4, 4, 4, and 4 seconds.
2. Use short 8-12 frame cross-dissolves between scenes. Add a restrained gold reveal to the group logo in Scene 1 and subtle text fades/slides where appropriate; keep the exact copy readable and within title-safe margins.
3. Use a black, gold, and yellow grade consistent with the supplied scene cards. Do not add unlicensed music or imply that the AgriLink illustration is a photograph.
4. Export H.264 video in an MP4 container, 1920 x 1080 at 25 fps, with no audio track (the website advert player is intentionally muted).
5. Save the finished file as `public/advertising/sucu-media-group-advert.mp4`. The playlist will start using it on the next page load; no code change is required.
6. Confirm the exported file is approximately 25 seconds, visually inspect all six transitions, and verify both video files play before publishing.

## Source asset notes

Files in `source-assets/` were downloaded from the official SUCU Media Group website and are retained as production sources. Scene 4 is an original vector-style digital illustration generated for this storyboard because no AgriLink farm photograph was identified on the inspected official pages; it is labelled `ILLUSTRATIVE ARTWORK`. The Hello Africa Tour and SUCU Essence stills use images hosted by the official site. The group logo and Radio studio image also come from the official site.

The `storyboard-contact-sheet.jpg` file is a visual overview of all six rendered scene cards. Rebuild the PNGs with:

```powershell
python .\advertising-production\create_storyboards.py
```
