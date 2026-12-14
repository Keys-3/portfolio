# Journey artwork

Both WebP files are local, original illustrations generated for this portfolio.

- atlas.webp is the single 1536 × 1024 landscape. The paths and village markers in components/trail.tsx use native image coordinates, starting from the upper left.
- hiker.webp is the transparent 768 × 512 traveller sprite based on Prithvi’s portrait. Six 256px square frames run left to right across two rows. Frame three is the resting pose. CSS mirrors the sprite for travel to the left.

Changing the landscape requires retracing the SVG legs and repositioning the village markers. No external image service or API key is needed at runtime.
