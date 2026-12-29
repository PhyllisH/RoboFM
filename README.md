# RoboRFM project page

A static site with no build step. **Draft: please keep this repository private while the paper is under review.**

## View it

1. Download or clone the repository.
2. In its folder, run `npx serve .` and open the address it prints.

Opening `index.html` directly also works for reading. Python's `http.server` cannot seek in video, so clicking a reasoning step will not jump to that moment with it.

## Edit it

- `index.html` holds all text and layout. Search for `AUTHORS`, `LINKS` and `CITATION` for the release details.
- Reported numbers sit in one block near the bottom of `index.html`, under "All reported numbers live here". Some are repeated in the text and in the film.
- `assets/traces.js` holds the reasoning captions and tool timings.

## Chinese and English

The button at the top right switches the language. To share one version directly, add `#zh` or `#en` to the end of the link.

- English lives in `index.html`. `assets/zh.js` maps each English text to its Chinese, and holds the Chinese reasoning captions.
- If you change an English sentence, change its line in `assets/zh.js` too. Until you do, that sentence shows in English on the Chinese page.
- The Chinese font files contain only the characters used today. A new character still shows, in the reader's own font.
- The overview film and the captions inside the robot videos are in English.

## Still to confirm

- RoboDojo 23.8%: 24 of 42 episodes evaluated, the other 18 counted as failures. The paper's abstract says 19.05%.
- RoboCasa mobile 19.2%: the paper's mixture table says 26.92%.
- RoboCasa mobile, base model: the paper gives both 17.3% and 23.1%.

## Before launch

Fill in the authors and links, remove the `noindex` line, and set `og:image` to a full https address.
