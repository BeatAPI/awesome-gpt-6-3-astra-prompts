<!-- Generated case -->

# A cruiser reference render across three Blender runs

Verbatim prompt · u/Timisageek · Blender & Three.js cinematics

<a href="https://www.reddit.com/r/OpenAI/comments/1yioji0/gpt63_astra_is_a_beast_at_3d_and_costs_nothing_o/">u/Timisageek</a>

Source date: 2026-12-11

<a href="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/img/reference.jpg"><img src="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/img/reference.jpg" alt="Source-hosted static preview" width="640"></a>

<a href="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/">Open the project or evaluation page</a>

<a href="https://ohmyunicorn.com/labs/dream-loop/blender-cruiser-astra63/">Supporting source</a>

## Disclosed prompt

~~~~text
Recreate the warship in the reference image as a 3D model in Blender.
The reference is reference.jpeg in this directory: look at it with your image tool first.
Blender 5.2 is headless on another machine (it has an NVIDIA GPU; Cycles can use OPTIX). Write bpy scripts here, run them with:
  ssh gex44 /root/blender-spike/blender-5.2.0-linux-x64/blender -b --python-exit-code 1 --python {remote}/<script>.py
(scp your script to gex44:{remote}/ first, scp renders back here, then LOOK at them with your image tool.)
Iterate until the render matches the reference: hull shape and bow, superstructure blocks and radar panels, mast, stack, deck gun, missile cells, flight deck and hangar, haze-grey paint.
Real-world scale in metres, separate named objects for the main parts.
Deliver in this directory: final.png (1920x1080 Cycles, similar 3/4 view) and cruiser.glb. Stop when you judge it matches.
~~~~

SHA-256 · `a514faf808c29235340402e50086073e9a51b1b8e86ed63b268ff2794d14939c`

The prompt asks for a Blender render of a reference image and a GLB export. The linked evaluation compares outputs at three effort settings.

[Back to the gallery](../README.md) · [Model reference](https://beatapi.io/gpt-6-3-astra-api?utm_source=github&utm_medium=detail&utm_campaign=awesome-gpt-6-3-astra-prompts)
