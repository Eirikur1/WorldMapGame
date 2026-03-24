# World Map Game

A geography guessing game (Globle-style) built with React and TypeScript. Guess the country of the day using distance-based feedback.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** – fast dev server and builds
- **SVG map** – GeoJSON from Natural Earth, no Google Maps/Mapbox
- **REST Countries** – country metadata (names, coords)
- **FlagCDN** – flag images

## Project Structure

```
src/
├── components/     # React components
│   ├── Game.tsx       # Main game logic
│   ├── GuessInput.tsx # Country search/autocomplete
│   ├── GuessList.tsx  # Previous guesses + feedback
│   └── WorldMap.tsx   # SVG world map
├── lib/            # Utilities
│   ├── countries.ts  # Fetch & normalize country data
│   ├── haversine.ts  # Distance calculation
│   ├── direction.ts  # N/NE/E/SE/etc.
│   └── distanceToColor.ts
├── types/          # TypeScript types
└── App.tsx
```

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build
npm run preview  # preview production build
```

## Next Steps (from spec)

1. ✅ Load country dataset (GeoJSON + metadata)
2. ✅ Render SVG map
3. ✅ Implement guessing input
4. ✅ Add distance calculation
5. ✅ Add color feedback
6. Add daily challenge (Supabase)
7. Polish UI + animations
