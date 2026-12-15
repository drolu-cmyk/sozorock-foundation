import bpy, json, math, pathlib
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.object.camera_add()
camera = bpy.context.object
poses = []
for frame in range(120):
    phase = math.tau*frame/120
    camera.location = (2.38*math.sin(phase), -2.38*math.cos(phase), 2.25+.51*math.sin(phase*2))
    target = Vector((camera.location.x*.42, camera.location.y*.42, 1.06))
    camera.rotation_euler = (target-camera.location).to_track_quat('-Z','Y').to_euler()
    camera.keyframe_insert('location', frame=frame)
    camera.keyframe_insert('rotation_euler', frame=frame)
    poses.append(list(camera.location))
pathlib.Path(__file__).with_name('poses.json').write_text(json.dumps(poses))
