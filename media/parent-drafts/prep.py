"""Convert the repository's local web fonts for the offline renderer."""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from shutil import copyfile
import os
root=Path(os.environ.get("PARENT_SITE","../.."))
for name in ("fonts","prep","proof","render","review","checks","testing"):
 Path(name).mkdir(exist_ok=True)
for dest,f in [('serif','roman'),('italic','italic'),('sans',460),('bold',670)]:
 if isinstance(f,str):
  face=TTFont(root/'public/design-media'/('serif-'+f+'.woff2'))
 else:
  face=instantiateVariableFont(TTFont(root/'node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2'),{'wght':f})
 face.flavor=None;face.save('fonts/'+dest+'.ttf')
copyfile(root/'public/media/outlooks/december-2026/cover.webp','prep/edition.webp')
