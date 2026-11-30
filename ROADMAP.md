# Roadmap (adjust to match your book and course order)

Do one at a time. Don't start the next until the README is filled in.

| #   | Project                | Concepts                                                              | Build                      |
| --- | ---------------------- | --------------------------------------------------------------------- | -------------------------- |
| 01  | hello-cube             | scene, camera, renderer, mesh, render loop                            | A spinning cube            |
| 02  | transforms-and-time    | position/rotation/scale, delta time, resize, scene graph (groups)     | A tiny solar system        |
| 03  | geometry-and-materials | built-in geometries, material types, wireframe, BufferGeometry basics | Material showcase          |
| 04  | lights-and-shadows     | light types, shadow maps, helpers                                     | A lit diorama              |
| 05  | textures               | UVs, color space, repeat/wrap, PBR maps                               | Textured floor and objects |
| 06  | models                 | glTF loading, scale/centering, animation mixer                        | A viewer for a character   |
| 07  | interaction            | OrbitControls, pointer events, raycasting                             | Click-to-select objects    |
| 08  | mini-game              | game loop, input, state, collisions (simple)                          | Collect-the-coins          |

After 08: shaders, performance, physics, post-processing, then your own game.

## When to extract to `shared/`

Expected candidates (extract only when you repeat them): renderer + resize setup, render loop with delta time, debug GUI, asset loading helpers.
