"""Build one dimensioned crossing and a shuttle in Blender, then export faces.
Coordinates are in meters. The road runs along Y. Run offline with blender -b.
"""
import bpy, math
from mathutils import Vector
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
mesh=bpy.data.meshes.new('Crossing')
vertices=[]; faces=[]; materials=[]
def beam(a,b,w,h,paint,group=0):
    a,b=Vector(a),Vector(b)
    d=(b-a).normalized()
    u=d.cross(Vector((0,0,1)) if abs(d.z)<.99 else Vector((0,1,0))).normalized()
    v=d.cross(u)
    idx=len(vertices)
    for point in (a,b):
        for i,j in ((-1,-1),(1,-1),(1,1),(-1,1)):
            vertices.append(point+u*i*w*.5+v*j*h*.5)
    for face in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]:
        faces.append([idx+i for i in face])
        materials.append((paint,group))
def box(x,y,z,w,l,h,m,g=0):
    beam((x,y-l/2,z),(x,y+l/2,z),w,h,m,g)
for y in range(-240,252,4):
    box(0,y,-.65,13,4.01,1.3,1)
    box(0,y,.025,.13,2,.05,3)
    for x in (-1,1):
        box(x*5.45,y,.026,.12,4.01,.051,3)
        box(x*6.2,y,.25,.52,4.01,.52,2)
        box(x*6.2,y,1.15,.18,4.01,.18,3)
        box(x*6.2,y,.73,.15,.15,1,2)
        beam((x*6.37,y-2,-1.4),(x*6.37,y+2,-.06),.22,.22,2)
for y in (-42,42):
    for x in (-7,7):
        box(x,y,3.5,2,2.7,56,2)
        for k in (-.55,.55):
            box(x+k,y,3.5,.2,2.9,55.9,3)
        box(x,y,31.55,2.45,3,.75,3)
        box(x,y,-6,3.5,4,11,1)
    for z in (15,26,30,-3):
        box(0,y,z,14,1.95,1.45,2)
    for x in (-1,1):
        beam((x*6.7,y,10),(x*1.6,y,15),.7,.7,2)
        beam((x*6.7,y,21),(x*1.6,y,26),.7,.7,2)
def cable(y):
    return 5+26*(y/42)**2 if abs(y)<=42 else 1+30*((89-abs(y))/47)**2
for x in (-6.7,6.7):
    for y in range(-88,88,2):
        beam((x,y,cable(y)),(x,y+2,cable(y+2)),.32,.32,3)
        if y%4==0: beam((x,y,0),(x,y,cable(y)),.095,.095,2)
for g in range(1,5):
    x=-2.6 if g%2==0 else 2.6
    length=7.4 if g==1 else 4.2
    height=2.78 if g==1 else 1.5
    paint=[0,3,2,3,4][g]
    box(x,0,height*.4,2.22,length,height*.64,paint,g)
    box(x,0,height*.74,2.17,length*.90,height*.42,0,g)
    box(x,0,height*.98,2.2,length*.93,.15,paint,g)
    for side in (-1,1):
        for pos in (-.31,.31):
            box(x+side*1.025,length*pos,.36,.27,.8,.72,0,g)
        for pos in (-.42,-.15,.12,.33):
            box(x+side*1.09,length*pos,height*.76,.065,.10,height*.5,paint,g)
mesh.from_pydata(vertices,[],faces)
mesh.update()
with Path('prep/crossing.txt').open('w') as f:
    for p,(mat,g) in zip(mesh.polygons,materials):
        print(g,mat,*[round(v,5) for j in p.vertices for v in mesh.vertices[j].co],file=f)
