# Animation studio (Remotion + three.js)

3D animated videos for the shop, made in code. Used by the OwensDev animation team
(anim-storyboarder -> anim-3d-animator -> anim-video-reviewer); the Director routes video requests to them.

- `src/Root.tsx`: list of videos (compositions). `src/scenes/Turntable.tsx`: working STL turntable template.
- `public/models/`: models used in videos. `props/`: settings per render. `storyboards/`: plans and reviews. `out/`: MP4s.

Commands (from the 3d-print-team folder):
- Live preview in the browser: `npm --prefix animation-studio run studio`
- Check the code: `npm --prefix animation-studio run check`
- One frame: `npm --prefix animation-studio run still -- Turntable out/x.png --frame=60 --props=props/example-turntable.json`
- Video: `npm --prefix animation-studio run render -- Turntable out/x.mp4 --props=props/example-turntable.json`

Installed 2026-11-06: remotion 4.0.541, three 0.187, @react-three/fiber 9, drei 10, React 19.
Remotion license: free for individuals and companies of up to 3 people.
