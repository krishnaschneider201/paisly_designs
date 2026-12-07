# Paisly Designs website

The studio's architecture and interior design website. It is a single static page with no build step, so any static host works, including GitHub Pages, Netlify and Vercel. Open `index.html` in a browser to view it.

## What's on the page

- A dark editorial design: full-screen hero slideshow, oversized serif headings, a services marquee, a studio statement that lights up word by word as you scroll, service rows with a hover image preview, and a custom cursor on desktop
- **Finished homes:** the featured project scrolls sideways in a pinned gallery, and the other four projects have a large cover photo and a strip of every photo
- **Every image is labelled with its room** (Living, Kitchen, Pooja room and so on), and keeps its true shape: portrait photos stay tall, landscape ones stay wide
- **Browse by room:** 15 room types, each opening every matching site photo and 3D design
- **Project locations:** a map of India with a pin for each project whose city is known
- **Finished homes:** real site photos from five completed projects, with a full-screen photo viewer
- **Design phase:** 35 3D renders that visitors can filter by Elevations, Residences, Villas or Commercial
- **Style finder:** three quick questions that match the visitor to a style from the portfolio and add it to their consultation brief
- **From site to finished:** one pooja niche shown during installation and after handover
- **Process:** an interactive five-stage project timeline
- **Consultation form:** three steps that build a brief and send it to the studio on WhatsApp
- **Cinematic effects:** an opening logo sequence that plays once per visit, slow camera moves across the hero renders, a title that rises in word by word, images that wipe into view, parallax depth on scroll, a full-screen scene break and a soft film grain. Visitors whose devices ask for reduced motion get the page without these animations.
- **Image effects:** 3D tilt with a light glare and brass corner frames on hover, parallax inside each frame as you scroll, and 3D designs that wipe into view one by one
- **Image viewer:** the clicked picture grows into full screen over a blurred glow taken from the image itself, slides change with a soft blur, the current image drifts slowly, and there is a filmstrip, click-to-zoom, swiping, autoplay, and a panel showing the room, project, location and orientation
- A light/dark mode switch, a scroll progress bar, a floating WhatsApp button and animations as sections scroll into view

## Images

The `img/` folder holds every image. Each `name.webp` is the full-size image and `name-t.webp` is a smaller preview.

## Walkthrough video

The Meridian Park walkthrough video is not in this repository, because it was too large to copy here. To show it, upload the video as `vid/meridian-walkthrough.mp4`. The site finds it automatically and adds it to the Meridian Park project.

## Project locations

Pins on the India map come from the `LOC` list in `index.html`. Each line gives a project's name, then its city and state, latitude and longitude:

```js
const LOC={'Prestige City, Meridian Park':['Bengaluru, Karnataka',12.9716,77.5946]};
```

Add a line for each finished project whose city you know, and its pin, its place in the photo captions and its entry in the list beside the map appear automatically.

The map outline (`img/india.svg`) is from [@svg-maps/india](https://github.com/VictorCazanave/svg-maps) by Victor Cazanave, licensed CC BY 4.0.
