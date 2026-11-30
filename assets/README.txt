PARTH & TANVI — MEDIA GUIDE
===========================

The files in this folder are web-optimised copies GENERATED from your
originals in /images and /video. Your originals are never modified.

To regenerate after replacing an original (needs ffmpeg):
    powershell -ExecutionPolicy Bypass -File tools\optimize-media.ps1

ORIGINAL                      -> GENERATED FILE           WHERE IT APPEARS
----------------------------  ------------------------  ------------------------------------
video/opening.mp4             -> opening-gate.mp4        Entrance film (plays with its sound)
                              -> gate-poster.webp        Entrance still: closed gate & ribbon
                              -> hero-resort.webp        Hero: the film's final aerial frame
                              -> resort-loop.mp4         Destination section, silent loop
images/ganpati.png            -> ganpati.webp            Blessing section
images/card_farewell.png      -> terrace.webp            Save-the-date window (clear view)
                              -> terrace-mist.webp       Save-the-date window (misted glass)
images/haldi_mobile.png       -> day-one.webp            "Day One" title page
images/card_haldi.png         -> haldi.webp              Haldi Carnival chapter
images/card_sangeet.png       -> sangeet.webp            Sangeet Night chapter
images/.cover.png             -> door-left.webp          Day Two palace doors (left leaf)
                              -> door-right.webp         Day Two palace doors (right leaf)
images/card_baarat.png        -> baraat.webp             The Baraat chapter
images/card_varmala.png       -> varmala.webp            The Varmala chapter
images/marriage_mobile.png    -> wedding-mandap.webp     The Wedding (text inside the mandap)
images/.haldi.png             -> look-haldi.webp         Wardrobe Notes · Haldi
images/.sangeet.jpg           -> look-sangeet.webp       Wardrobe Notes · Sangeet
images/marriage.png           -> look-wedding.webp       Wardrobe Notes · Wedding Day
images/.cover_desktop.png     -> backdrop-desktop.webp   Desktop backdrop around the column

music.mp3 (added directly here, not generated) — background song. It fades in
after the entrance film and crossfades softly at each loop.

The Sangeet "Starry Nights" sky is drawn in code (no image needed).

NOTES
-----
- Filenames are case-sensitive on most static hosts.
- No personal phone numbers belong anywhere in this project.
