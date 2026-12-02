# Thingyan Village · သင်္ကြန် စတုဒိသာ

A pixel-art Myanmar village game about running a satuditha feast during the Thingyan water festival. Burmese and English.

## Run it
Open `index.html` in a browser. It works straight from disk or from GitHub Pages; no build step, no server.

## Files
| File | What's in it |
|---|---|
| `index.html` | Page layout, HUD, dialogs. Loads the scripts below in order. |
| `css/style.css` | All styling. |
| `js/core.js` | Shared helpers, language switch, random numbers, tile map arrays. |
| `js/data.js` | **All game text and content**: items, dishes, characters, donor dialogue, shops, events. Edit wording here. |
| `js/world.js` | Builds the village: roads, pagoda, monastery, market, shop row, chicken yard, houses. |
| `js/sprites.js` | Every picture, drawn in code (no image files). |
| `js/people.js` | Villagers, the player, market queues, pilgrims, and how NPCs celebrate and splash each other. |
| `js/audio.js` | Synthesised sounds and music. |
| `js/ui.js` | Game state, HUD, toasts, dialog framework. |
| `js/feast.js` | Main storyline: donors, cooking, alms, guests, washing, gong, ending. |
| `js/shops.js` | Stalls, tray vendors, shophouses, queues, prices and discounts. |
| `js/festival.js` | Splashing and its rules, mandat stages, traffic, the 12 Thingyan events. |
| `js/quests.js` | The 8 side quests. |
| `js/fun.js` | Fun extras: chickens, fish, flowers, thanaka, chinlone, drum. |
| `js/render.js` | Drawing each frame, shadows, clouds, time-of-day lighting, minimap. |
| `js/main.js` | Input, zoom, game loop, start-up. |

The scripts are plain (non-module) files sharing one global scope, so **load order matters**. Keep the order in `index.html`.

## Splash rules
Never splash monks, thilashin nuns (pink robes), elders carrying offerings to the pagoda, or guests who are eating. NPCs follow the same rules.
