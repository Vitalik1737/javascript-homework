from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
root=Path(__file__).resolve().parents[1]
src=root/'tmp-benchmark-output.txt'
text=src.read_text(errors='replace') if src.exists() else 'Benchmark output not found'
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',16)
lines=['$ npm run benchmark']+text.splitlines()
width=1400;height=max(320,80+len(lines)*25)
im=Image.new('RGB',(width,height),(25,29,38));d=ImageDraw.Draw(im)
d.rounded_rectangle((20,20,width-20,height-20),radius=12,fill=(13,17,23),outline=(75,85,100),width=2)
d.text((42,34),'Terminal — benchmark.js',font=font,fill=(115,190,255))
for i,line in enumerate(lines): d.text((42,75+i*25),line[:145],font=font,fill=(220,230,240))
out=root/'docs'/'screenshots'/'01-benchmark-terminal.png';out.parent.mkdir(parents=True,exist_ok=True);im.save(out)
