# t3_pptx.py — 用 python-pptx 读回浏览器导出的 PPTX，核对页数、母版名称、占位图位置和示例文字
import json, sys, subprocess
from pptx import Presentation
from pptx.util import Emu
f = sys.argv[1]; exp = json.loads(sys.argv[2])
prs = Presentation(f)
EMU_PT = 12700
res = {'slides': len(prs.slides), 'slideW_pt': prs.slide_width / EMU_PT, 'slideH_pt': prs.slide_height / EMU_PT}
res['layouts'] = [l.name for l in prs.slide_layouts]
res['slideLayouts'] = [s.slide_layout.name for s in prs.slides]
# 封面母版里的灰色占位矩形位置
cover = [l for l in prs.slide_layouts if l.name == '封面'][0]
rects = [sh for sh in cover.shapes if sh.shape_type is not None and sh.has_text_frame is False] if False else list(cover.shapes)
geo = []
for sh in cover.shapes:
    geo.append({'name': sh.name, 'x': round(sh.left / EMU_PT, 2), 'y': round(sh.top / EMU_PT, 2), 'w': round(sh.width / EMU_PT, 2), 'h': round(sh.height / EMU_PT, 2), 'ph': sh.is_placeholder})
res['coverLayoutShapes'] = geo
texts = []
for sh in prs.slides[0].shapes:
    if sh.has_text_frame: texts.append(sh.text_frame.text)
res['slide1Texts'] = texts
res['notes1'] = prs.slides[0].notes_slide.notes_text_frame.text if prs.slides[0].has_notes_slide else ''
e = exp['coverImage']
img = [g for g in geo if abs(g['x'] - e['x']) < 0.05 and abs(g['y'] - e['y']) < 0.05 and abs(g['w'] - e['w']) < 0.05 and abs(g['h'] - e['h']) < 0.05]
res['coverImageMatches'] = len(img)
print(json.dumps(res, ensure_ascii=False))
