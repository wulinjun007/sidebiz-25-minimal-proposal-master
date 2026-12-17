# 5 轮去 AI 味：每轮先查出问题，再改，再用脚本检查。运行一次即可（重复运行会因找不到原句而停止）。
import re, json, subprocess, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
R = []
def sub(f, old, new, cnt=1):
    s = open(f, encoding='utf-8').read(); assert old in s, (f, old[:60]); open(f, 'w', encoding='utf-8').write(s.replace(old, new, cnt))
def gen(): subprocess.run(['python3', '_gen_site.py'], check=True, capture_output=True)
def text():
    h = open('index.html', encoding='utf-8').read(); h = re.sub(r'<section id="rounds".*?</section>', '', h, flags=re.S)
    h = re.sub(r'<script.*?</script>', '', h, flags=re.S); return re.sub(r'<[^>]+>', '', h)
CL = '赋能 闭环 抓手 颠覆 极致 一站式 全方位 无缝 助力 打造 引领 重新定义 不仅仅是 不只是 而是 而不是 正好 恰好 本身也是 不靠 值得一提 总而言之 众所周知 毋庸置疑'.split()
gen()

# R1 套话和口头禅
t = text(); b_hits = [w for w in CL if w in t]; b_js = t.count('就是'); b_zj = t.count('直接')
sub('trials/first_run_findings.json', '断言页面恰好 960×540pt 失败', '断言页面等于 960×540pt 失败')
sub('trials/first_run_findings.json', 'python-pptx 读回正好 960pt', 'python-pptx 读回是 960pt')
gen(); t = text()
R.append(dict(r=1, title='套话和口头禅', found=f'套话词扫描命中 {b_hits}，都在“首轮失败与修复”表里我写的 LibreOffice 那一条；「就是」{b_js} 次、「直接」{b_zj} 次。', change='「恰好 960×540pt」改成「等于 960×540pt」，「读回正好 960pt」改成「读回是 960pt」。', result=f'套话词命中 {[w for w in CL if w in t]}'))

# R2 事实对账
t1 = open('trials/t1_result.json', encoding='utf-8').read(); m = re.search(r'3 比例 × 3 列数 × 3 留白 × 3 栏距 × 7 版式 = (\d+)', t1)
t5 = json.load(open('trials/t5_result.json', encoding='utf-8'))
ws = json.loads(subprocess.run(['node', '-e', "const C=require('./lib/master-core.js');const g=C.computeGrid({});const c=C.layout('cover',g)[0];console.log(JSON.stringify([Math.round(c.w),Math.round(c.h)]))"], capture_output=True, text=True).stdout)
t = text(); wrong567 = t.count('567 种参数组合'); n23 = '23 项通过' in t
sub('_sections.py', '"t1：567 种参数组合 × 7 版式全部通过校验"', '"t1：81 组参数（3 比例 × 3 列数 × 3 留白 × 3 栏距）× 7 版式 = 567 次校验全部通过"')
sub('_gen_site.py', '"t1 网格与导出核心（手算对账 + 567 组合）"', '"t1 网格与导出核心（手算对账 + 567 次版式校验）"')
sub('_sections.py', '（Keynote 未实测，已在详情页写明）', '（Keynote 未实测，上架草稿里要写明）')
assert ws == [830, 234], ws
gen(); t = text()
R.append(dict(r=2, title='事实对账', found=f't1 实际是 81 组参数 × 7 版式 = {m.group(1)} 次校验，正文写成了「567 种参数组合」（{wrong567} 处）；「已在详情页写明」不成立，详情页还没写；t5 共 {t5["total"]} 项，正文「23 项通过」{"对上" if n23 and t5["total"] == 23 else "没对上"}；封面占位图实算 {ws[0]}×{ws[1]}pt，和正文一致。', change='改成「81 组参数 × 7 版式 = 567 次校验」；「已在详情页写明」改成「上架草稿里要写明」。', result=f'「567 种参数组合」剩 {t.count("567 种参数组合")} 处'))

# R3 证据口径
t = text(); before = t.count('需求真实')
sub('_sections.py', '闲鱼上已有专做建筑 PPT 模板的店铺长期成交，需求真实；', '闲鱼上有专做建筑 PPT 模板的店铺一年全店累计卖出 65,790 件，说明有人为这类模板付费（单品销量未知）；')
gen(); t = text()
R.append(dict(r=3, title='证据口径', found=f'开头结论写「店铺长期成交，需求真实」{before} 处：「长期」只有 1 年数据，「需求真实」是判断，没写口径。', change='改成「一年全店累计卖出 65,790 件，说明有人为这类模板付费（单品销量未知）」。', result=f'「需求真实」剩 {t.count("需求真实")} 处；“全店累计”出现 {t.count("全店累计")} 次'))

# R4 长句
def longest():
    sys.path.insert(0, '.'); import importlib, _sections; importlib.reload(_sections); out = []
    def walk(x):
        if isinstance(x, str): out.extend(s for s in re.split(r'[。；]', x) if len(s) > 60)
        elif isinstance(x, (list, tuple)): [walk(i) for i in x]
        elif isinstance(x, dict): [walk(v) for v in x.values()]
    walk(_sections.S); return out
b = longest()
sub('_sections.py', '"交付清单：3 个比例的 PPTX（各含 7 个母版 + 7 张示例页）、网格规格 PDF（8 页）、Figma token JSON、字体说明（官方下载链接）、使用说明 PDF。"', '"交付清单：3 个比例的 PPTX，每个含 7 个母版和 7 张示例页。另附网格规格 PDF（8 页）、Figma token JSON、字体下载说明、使用说明 PDF。"')
sub('_sections.py', '"先做 1 套母版、3 种比例（16:9 / 4:3 / A3 横向），不先铺 2,000 个宝贝：数量拼不过「Lin素材」，靠网格质量和可调参数区分。"', '"先做 1 套母版、3 种比例（16:9 / 4:3 / A3 横向），不铺几千个宝贝。数量拼不过「Lin素材」，要拼网格质量和可调参数。"')
sub('_sections.py', '"占位图替换：选中灰色块 → 右键「更改图片」（PowerPoint）或删除后插入图片 → 按住 Shift 等比缩放 → 用「裁剪 → 填充」铺满。每张示例页的备注里都写了这段说明。"', '"占位图替换：在 PowerPoint 里选中灰色块，右键「更改图片」；或删掉灰色块再插入图片。按住 Shift 等比缩放，再用「裁剪 → 填充」铺满。每张示例页的备注里都有这段说明。"')
a = longest()
R.append(dict(r=4, title='长句', found=f'正文里超过 60 字没有句号或分号的句子 {len(b)} 句，最长 {max(map(len, b))} 字（交付清单一句）。', change='交付清单、第 1 个决定、占位图替换 3 句拆短，箭头串改成完整句子。', result=f'超过 60 字的句子剩 {len(a)} 句' + (f'，最长 {max(map(len, a))} 字' if a else '')))

# R5 术语
t = text(); j1 = t.count('DTCG'); first_tok = t.find('token')
sub('_sections.py', 'Figma 交付 token JSON，不交付 .fig 文件。', 'Figma 交付 token JSON（记录边距、栏距、字号、颜色的数据文件，用插件可导入成 Figma 变量），不交付 .fig 文件。')
sub('_gen_site.py', '"DTCG 格式 JSON：颜色', '"DTCG 格式（W3C 社区组的设计 token 规范）JSON：颜色')
sub('_gen_site.py', '"页面里用浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice headless 转 PDF"', '"页面里用浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice 无界面模式（headless）转 PDF"')
sub('_gen_site.py', '"; ".join(T3.get("styleDictionary", {}).get("sample", [])[:4])', '" ".join(T3.get("styleDictionary", {}).get("sample", [])[:4])')
gen(); t = text()
R.append(dict(r=5, title='术语和读者', found=f'第一次出现「token」时没有解释（任务书第 2 个决定）；「DTCG」出现 {j1} 次都没说是什么；Top 3 表里 headless 没翻译；Style Dictionary 样例用「; 」拼接，变成「;;」。', change='token、DTCG、headless 第一次出现处加一句解释；样例改用空格拼接。', result=f'「;;」剩 {t.count(";;")} 处；token 首次出现处带解释：{"是" if "记录边距" in t else "否"}'))
json.dump(R, open('iterations/rounds.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open('iterations/ROUND_LOG.md', 'w', encoding='utf-8').write('# 去 AI 味 5 轮记录\n\n' + ''.join(f"## R{x['r']} {x['title']}\n\n- 发现：{x['found']}\n- 改动：{x['change']}\n- 复查：{x['result']}\n\n" for x in R))
gen()
for x in R: print(x['r'], x['result'])
