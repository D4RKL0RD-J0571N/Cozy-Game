from PIL import Image, ImageDraw
from pathlib import Path
import sys
src=Path(sys.argv[1]); dest=Path(sys.argv[2]); transparent=sys.argv[3]=='true'; hollow=sys.argv[4]=='true'
im=Image.open(src).convert('RGBA')
if not transparent:
    im.convert('RGB').save(dest,format='PNG',optimize=True)
    raise SystemExit
# Remove only background-connected regions, preserving enclosed highlights and details.
for xy in [(0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1)]:
    ImageDraw.floodfill(im,xy,(0,0,0,0),thresh=20)
if hollow:
    ImageDraw.floodfill(im,(im.width//2,im.height//2),(0,0,0,0),thresh=20)
bbox=im.getchannel('A').getbbox()
if bbox: im=im.crop(bbox)
im=Image.new('RGBA',(im.width+32,im.height+32),(0,0,0,0)); im.alpha_composite(Image.open(src).convert('RGBA').crop(bbox), (16,16))
im.save(dest,format='PNG',optimize=True)
