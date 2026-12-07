# Paisly Designs website

The studio's architecture and interior design website. It is a single static page with no build step, so any static host works, including GitHub Pages, Netlify and Vercel. Open `index.html` in a browser to view it.

## What's on the page

- **Opening film:** the page opens on a slow, looping film of finished homes photographed on site of Meridian Park and the duplex villa (`vid/hero.mp4`, where tall photos are paired side by side, and a vertical `vid/hero-v.mp4` for phones), with captions that follow each room. The page always opens at the top.
- **Real work first:** the finished homes and the 3D vs real comparison come straight after it
- A dark editorial design: full-screen hero slideshow, oversized serif headings, a services marquee, a studio statement that lights up word by word as you scroll, service rows with a hover image preview, and a custom cursor on desktop
- **Finished homes:** the featured project scrolls sideways in a pinned gallery, and the other four projects have a large cover photo and a strip of every photo
- **Every image is labelled with its room** (Living, Kitchen, Pooja room and so on), and keeps its true shape: portrait photos stay tall, landscape ones stay wide
- **Browse by room:** 15 room types, each opening every matching site photo and 3D design
- **3D vs real:** drag a line across one picture to compare a room's 3D design with the finished room (six rooms, also works with arrow keys and touch)
- **Stage by stage:** follow a room from the bare flat, through its 3D design, to handover day
- **Project locations:** a map of India with pins for Bengaluru, Hyderabad, Vijayawada, Rajahmundry, Kakinada, Amalapuram and Visakhapatnam
- **Finished homes:** 48 real site photos from five completed projects, with a full-screen photo viewer
- **Design phase:** 44 3D renders that visitors can filter by Meridian Park, Elevations, Residences, Villas or Commercial
- **Style finder:** three quick questions that match the visitor to a style from the portfolio and add it to their consultation brief
- **Process:** an interactive five-stage project timeline
- **Consultation form:** three steps that build a brief and send it to the studio on WhatsApp
- **Cinematic effects:** an opening logo sequence that plays once per visit, slow camera moves across the hero renders, a title that rises in word by word, images that wipe into view, parallax depth on scroll, a full-screen scene break and a soft film grain. Visitors whose devices ask for reduced motion get the page without these animations.
- **Image effects:** 3D tilt with a light glare and brass corner frames on hover, parallax inside each frame as you scroll, and 3D designs that wipe into view one by one
- **Image viewer:** the clicked picture grows into full screen over a blurred glow taken from the image itself, slides change with a soft blur, the current image drifts slowly, and there is a filmstrip, click-to-zoom, swiping, autoplay, and a panel showing the room, project, location and orientation
- A light/dark mode switch, a scroll progress bar, a floating WhatsApp button and animations as sections scroll into view

## Images

The `img/` folder holds every image. Each `name.webp` is the full-size image and `name-t.webp` is a smaller preview.

## Opening film

The opening film is made from the site photos with ffmpeg: each photo gets a slow camera move and a crossfade, 3.8 seconds per photo. The photo lists are `H` in `index.html`; if you change them, remake the film in the same order. Each film comes as WebM and MP4.

## Walkthrough video

The Meridian Park walkthrough video is not in this repository, because it was too large to copy here. To show it, upload the video as `vid/meridian-walkthrough.mp4`. The site finds it automatically and adds it to the Meridian Park project.

## Project locations

Cities on the India map come from the `CITIES` list in `index.html`: city, state, latitude, longitude, which side its label sits on, and its label row. To tie a finished project to a city, add it to the `LOC` list:

```js
const LOC={'Prestige City, Meridian Park':'Bengaluru'};
```

Its city then shows in the photo captions and in the list beside the map.

## 3D vs real

The rooms in the comparison come from the `PAIRS` list, and the stage-by-stage rooms from the `STORY` list, both in `index.html`. Each pair names the 3D image and the finished photo, so adding a room is one line.

The map outline (`img/india.svg`) is from [@svg-maps/india](https://github.com/VictorCazanave/svg-maps) by Victor Cazanave, licensed CC BY 4.0.
