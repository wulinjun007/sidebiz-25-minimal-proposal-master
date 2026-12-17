# -*- coding: utf-8 -*-
# 方向 25 站点生成：index.html、report.md、项目展签 SVG、图表、排序 JSON。运行：python3 _gen_site.py
import json, html, sys, re, subprocess
from pathlib import Path
from datetime import datetime, timedelta, timezone
ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from _content import R as RAW_REPOS, EXCLUDED
from _sections import S, RISKS, MODELS, EXTRA
E = html.escape
BT = chr(96)
PAPER, INK, GREY, LINE, GOLD, IMG = "#f7f5f0", "#26231f", "#6f6a62", "#d9d4ca", "#a88a52", "#e7e3da"
SANS = "Source Han Sans SC,Noto Sans CJK SC,PingFang SC,Microsoft YaHei,sans-serif"
SERIF = "Source Han Serif SC,Noto Serif CJK SC,Songti SC,serif"
LIVE = "https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/"
REPO = "https://github.com/wulinjun007/sidebiz-25-minimal-proposal-master"
def J(p):
    f = ROOT / p
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}
SH = timezone(timedelta(hours=8))
def sh(t):
    try: return datetime.fromisoformat(t.replace("Z", "+00:00")).astimezone(SH).strftime("%Y-%m-%d %H:%M:%S")
    except Exception: return t or ""
RAWJ = J("samples/raw-info.json"); RAWI = {x["name"].lower(): x for x in RAWJ["repos"]}
T1, T3, T4, T5, SHOT = J("trials/t1_result.json"), J("trials/t3_result.json"), J("trials/t4_result.json"), J("trials/t5_result.json"), J("trials/shot25_result.json")
T4L, T5L, SHOTL, DEP = J("trials/t4_live_result.json"), J("trials/t5_live_result.json"), J("trials/shot25_live_result.json"), J("trials/deploy_check.json")
FR = J("trials/first_run_findings.json") or []
ROUNDS = J("iterations/rounds.json") or []
WS = json.loads(subprocess.run(["node", "-e", "const C=require('./lib/master-core.js');const g=C.computeGrid({});const o={};for(const id of C.ORDER)o[id]=C.whitespace(C.layout(id,g),g);o.coverImg=C.layout('cover',g)[0];console.log(JSON.stringify(o))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
def fill(t): return re.sub(r"\{WS:(\w+)\}", lambda m: str(WS[m.group(1)]), t) if isinstance(t, str) else t

repos = []
for r in RAW_REPOS:
    name, fit, deliv, verif, maint, status, mech, borrow, where, ev, cmd, ctrl, lic = r
    ri = RAWI[name.lower()]; info = ri["info"]; cm = ri["commit"]
    repos.append(dict(name=info.get("full") or name, url=info.get("url") or "https://github.com/" + name, sha=cm["sha"][:7], date=sh(cm["date"])[:10], stars=info["stars"], lic=lic, fit=fit, deliv=deliv, verif=verif, maint=maint,
                      score=fit + deliv + verif + maint, status=status, mech=mech, borrow=borrow, where=where, ev=ev, cmd=cmd, ctrl=ctrl, msg=cm.get("msg", "")))
repos.sort(key=lambda x: (-x["score"], -x["stars"]))
for i, r in enumerate(repos, 1): r["rank"] = i
TOP3 = repos[:3]
QF, QT = sh(RAWJ.get("queriedFrom", "")), sh(RAWJ.get("queriedTo", ""))
(ROOT / "samples/ranked-repos.json").write_text(json.dumps(repos, ensure_ascii=False, indent=1), encoding="utf-8")
(ROOT / "samples/verified-repos.json").write_text(json.dumps({"queried": QF + " – " + QT[11:], "tz": "Asia/Shanghai", "via": RAWJ.get("via"), "included": [{k: r[k] for k in ("rank", "name", "stars", "lic", "sha", "date", "score", "status")} for r in repos], "excluded": [{"name": a, "reason": b} for a, b in EXCLUDED]}, ensure_ascii=False, indent=1), encoding="utf-8")

def wrap(t, n):
    toks = re.findall(r'[A-Za-z0-9_.\-/+:()=×@#%]+ ?|.', t); out, cur, w = [], "", 0.0
    for tk in toks:
        tw_ = sum(0.56 if ord(c) < 128 else 1 for c in tk)
        if w + tw_ > n and cur: out.append(cur.rstrip()); cur, w = "", 0.0
        cur += tk; w += tw_
    if cur: out.append(cur.rstrip())
    return out
def svg_open(W, H, label):
    return [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{SANS}" role="img" aria-label="{E(label)}"><rect width="{W}" height="{H}" fill="{PAPER}"/>']

def repo_svg(r):
    W, H = 640, 420; o = svg_open(W, H, f'项目展签 #{r["rank"]} {r["name"]}，总分 {r["score"]}')
    o.append(f'<rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" fill="none" stroke="{LINE}"/>')
    o.append(f'<text x="36" y="48" font-size="12" letter-spacing="2" fill="{GREY}">No. {r["rank"]:02d}　·　{E(r["status"])}</text>')
    nm = r["name"] if len(r["name"]) <= 40 else r["name"][:39] + "…"
    o.append(f'<text x="36" y="84" font-family="{SERIF}" font-size="{22 if len(nm) <= 30 else 18}" fill="{INK}">{E(nm)}</text>')
    o.append(f'<line x1="36" x2="140" y1="102" y2="102" stroke="{GOLD}" stroke-width="1"/>')
    o.append(f'<text x="{W - 36}" y="84" text-anchor="end" font-family="{SERIF}" font-size="34" fill="{INK}">{r["score"]}</text><text x="{W - 36}" y="48" text-anchor="end" font-size="11" fill="{GREY}">总分 / 100</text>')
    o.append(f'<text x="36" y="128" font-size="12" fill="{GREY}">{E(r["date"])}　commit {E(r["sha"])}　★ {r["stars"]:,}　{E(r["lic"])}</text>')
    y = 166
    for lab, txt in (("机制", r["mech"]), ("借用", r["borrow"]), ("注意", r["ctrl"])):
        L = wrap(txt, 36); more = len(L) > 2; L = L[:2]
        if more: L[1] = L[1][:-1] + "…"
        o.append(f'<text x="36" y="{y}" font-size="12" letter-spacing="1" fill="{GREY}">{lab}</text>')
        for i, ln in enumerate(L): o.append(f'<text x="96" y="{y + i * 21}" font-size="14" fill="{INK}">{E(ln)}</text>')
        y += 21 * len(L) + 16
    bars = [("适配", r["fit"], 40), ("可交付", r["deliv"], 25), ("可验证", r["verif"], 25), ("维护许可", r["maint"], 10)]
    for i, (lab, v, m) in enumerate(bars):
        bx = 36 + (i % 2) * 290; yy = 340 + (i // 2) * 30
        o.append(f'<text x="{bx}" y="{yy + 9}" font-size="12" fill="{GREY}">{lab}</text><line x1="{bx + 64}" x2="{bx + 224}" y1="{yy + 5}" y2="{yy + 5}" stroke="{LINE}" stroke-width="1"/><line x1="{bx + 64}" x2="{bx + 64 + 160 * v / m:.1f}" y1="{yy + 5}" y2="{yy + 5}" stroke="{INK}" stroke-width="3"/><text x="{bx + 234}" y="{yy + 9}" font-size="12" fill="{INK}">{v}/{m}</text>')
    o.append("</svg>"); return "".join(o)
(ROOT / "diagrams").mkdir(exist_ok=True)
for r in repos: (ROOT / f"diagrams/repo-{r['rank']:02d}.svg").write_text(repo_svg(r), encoding="utf-8")

def scores_svg():
    W, H = 980, 50 + 26 * len(repos) + 30; o = svg_open(W, H, "20 个仓库总分条形图")
    for r in repos:
        y = 30 + (r["rank"] - 1) * 26; x0 = 360
        o.append(f'<text x="20" y="{y + 12}" font-size="13" fill="{INK}">{r["rank"]:02d}　{E(r["name"][:40])}</text>')
        x = x0
        for v, c in ((r["fit"], INK), (r["deliv"], GREY), (r["verif"], "#b9b2a5"), (r["maint"], GOLD)):
            o.append(f'<rect x="{x:.1f}" y="{y + 2}" width="{v * 5.4:.1f}" height="12" fill="{c}"/>'); x += v * 5.4
        o.append(f'<text x="{x + 10:.1f}" y="{y + 12}" font-size="13" fill="{INK}">{r["score"]}</text>')
    ly = H - 14
    for i, (lab, c) in enumerate([("适配 40", INK), ("可交付 25", GREY), ("可验证 25", "#b9b2a5"), ("维护许可 10", GOLD)]):
        o.append(f'<rect x="{360 + i * 140}" y="{ly - 10}" width="12" height="12" fill="{c}"/><text x="{378 + i * 140}" y="{ly}" font-size="12" fill="{GREY}">{lab}</text>')
    o.append("</svg>"); return "".join(o)
def flow_svg():
    W, H = 980, 250; o = svg_open(W, H, "母版工具流程：调参数、网格计算、预览、三种导出、第三方打开验证")
    steps = [("调参数", "比例 / 留白 / 列 / 字号"), ("网格计算", "master-core.js"), ("实时预览", "7 种版式 + 留白率"), ("导出", "PPTX / PDF / token"), ("第三方打开", "LibreOffice / python-pptx / pdf-lib / SD")]
    w = 168
    for i, (a, b) in enumerate(steps):
        x = 20 + i * 192
        o.append(f'<rect x="{x}" y="70" width="{w}" height="90" fill="none" stroke="{INK}" stroke-width="1"/><text x="{x + 16}" y="104" font-family="{SERIF}" font-size="18" fill="{INK}">{E(a)}</text><text x="{x + 16}" y="132" font-size="12" fill="{GREY}">{E(b)}</text>')
        if i < len(steps) - 1: o.append(f'<line x1="{x + w + 4}" x2="{x + 188}" y1="115" y2="115" stroke="{GOLD}" stroke-width="1"/>')
    o.append(f'<text x="20" y="40" font-size="12" letter-spacing="2" fill="{GREY}">全部在浏览器本地完成，不联网</text></svg>'); return "".join(o)
def tests_svg():
    rows = [("t1 核心", T1), ("t3 Top 3", T3), ("t5 页面", T5), ("t5 线上", T5L), ("文案/截图", SHOT), ("文案/截图 线上", SHOTL)]
    rows = [(a, b) for a, b in rows if b]
    W, H = 980, 40 + 34 * max(1, len(rows)); o = svg_open(W, H, "测试通过数")
    for i, (a, b) in enumerate(rows):
        y = 26 + i * 34; p, t = b.get("pass", 0), b.get("total", 0)
        o.append(f'<text x="20" y="{y + 12}" font-size="13" fill="{INK}">{E(a)}</text><line x1="200" x2="860" y1="{y + 7}" y2="{y + 7}" stroke="{LINE}"/><line x1="200" x2="{200 + 660 * (p / t if t else 0):.1f}" y1="{y + 7}" y2="{y + 7}" stroke="{INK}" stroke-width="4"/><text x="880" y="{y + 12}" font-size="13" fill="{INK}">{p}/{t}</text>')
    o.append("</svg>"); return "".join(o)
(ROOT / "media").mkdir(exist_ok=True)
(ROOT / "media/scores.svg").write_text(scores_svg(), encoding="utf-8")
(ROOT / "media/flow.svg").write_text(flow_svg(), encoding="utf-8")
(ROOT / "media/tests.svg").write_text(tests_svg(), encoding="utf-8")

def tbl(head, rows, cls=""):
    h = "".join(f'<th scope="col">{E(str(x))}</th>' for x in head)
    b = "".join("<tr>" + "".join((f'<td class="nw">' if len(str(fill(c))) <= 8 or re.match(r"^\d{4}-\d\d-\d\d$", str(c)) else "<td>") + f"{E(str(fill(c)))}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tw"><table class="{cls}"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def blocks(bl):
    o = []
    for b in bl:
        if b[0] == "h3": o.append(f"<h3>{E(b[1])}</h3>")
        elif b[0] == "p": o.append(f"<p>{E(fill(b[1]))}</p>")
        elif b[0] == "note": o.append(f'<p class="note">{E(fill(b[1]))}</p>')
        elif b[0] == "ul": o.append("<ul>" + "".join(f"<li>{E(fill(i))}</li>" for i in b[1]) + "</ul>")
        elif b[0] == "table": o.append(tbl(b[1], b[2]))
    return "".join(o)
def section(sid, no, title, lead, body, wide=False):
    return f'<section id="{sid}" class="sec{' wide' if wide else ''}"><header class="sh"><p class="no">No. {no}</p><h2>{E(title)}</h2>' + (f'<p class="lead">{E(lead)}</p>' if lead else "") + f'</header><div class="sb">{body}</div></section>'
def sec_from(k): s = S[k]; return section(s["id"], s["no"], s["title"], fill(s["lead"]), blocks(s["blocks"]))
def fig(src, alt, cap):
    return f'<figure class="fig"><img src="{src}" alt="{E(alt)}" loading="lazy"><figcaption>{E(cap)}</figcaption></figure>'
def aimg(key, alt, cap):
    return f'<figure class="fig"><img data-img="{key}" alt="{E(alt)}"><figcaption>{E(cap)}　<span class="tag">AI 生成</span></figcaption></figure>'

top3_rows = [
 ["gitbrent/PptxGenJS", "页面里用浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice 无界面模式（headless）转 PDF", f'7 张幻灯片 / 7 页备注；LibreOffice 转出 {T3.get("libreoffice", {}).get("pages", "?")} 页，{T3.get("libreoffice", {}).get("size", "?")}；中文标题可读', "实测通过"],
 ["style-dictionary 5.8.1", "读入导出的 DTCG token，编译成 CSS 变量和 JS", " ".join(T3.get("styleDictionary", {}).get("sample", [])[:4]), "实测通过"],
 ["scanny/python-pptx", "读回 3 组 PPTX，核对尺寸、母版名、每页所用母版、封面占位图坐标、备注", f'母版：{"、".join(T3.get("pythonPptx", {}).get("layouts", [])[:8])}；封面占位图匹配 {T3.get("pythonPptx", {}).get("coverImageMatches", "?")} 个', "实测通过"],
]
first_rows = [[x["test"], x["first"], x["cause"], x["fix"], x["type"]] for x in FR]
cards = "".join(f'<figure class="card"><img src="diagrams/repo-{r["rank"]:02d}.svg" alt="项目展签 {E(r["name"])}，总分 {r["score"]}，{E(r["status"])}" loading="lazy"><figcaption><a href="{E(r["url"])}">{E(r["name"])}</a>　<code>{E(r["cmd"][:90])}</code></figcaption></figure>' for r in repos)
gh_table = tbl(["#", "仓库", "最新 commit", "日期", "★", "许可", "分", "状态", "用在", "证据"], [[r["rank"], r["name"], r["sha"], r["date"], f'{r["stars"]:,}', r["lic"], r["score"], r["status"], r["where"], r["ev"]] for r in repos], "gh")
github = (f'<p>核验时间 {E(QF)} – {E(QT[11:])}（上海时间），通过 GitHub API 读取每个仓库的默认分支最新 commit。评分：适配 40 + 可交付 25 + 可验证 25 + 维护许可 10。</p>'
  + fig("media/scores.svg", "20 个仓库的总分条形图", "总分构成") + gh_table
  + "<h3>Top 3 实测</h3>" + tbl(["项目", "做了什么", "结果", "状态"], top3_rows)
  + "<h3>首轮失败与修复</h3><p>每个测试第一次跑出来的问题都留在这里，没有删掉重跑。</p>" + tbl(["测试", "首轮发现", "原因", "处理", "类型"], first_rows)
  + "<h3>受限项目的复现方式</h3>" + tbl(["项目", "为什么受限", "可复制的步骤"], [[r["name"], r["ev"], r["cmd"]] for r in repos if r["status"] == "受限"] + [["Keynote", "本机没有 macOS，无法打开 Keynote", "在 Mac 上：Keynote → 打开 → 选 proposal-master-16x9-12col.pptx → 检查“版式”菜单里 7 个母版"], ["Microsoft PowerPoint / WPS", "本机没有 PowerPoint / WPS", "双击 PPTX 打开 → 视图 → 幻灯片母版 → 检查 7 个中文母版名和灰色占位图位置"]])
  + "<h3>最值得搬过来的机制</h3><p>PptxGenJS 的 defineSlideMaster：母版里放占位符，示例页按占位符名填字。买家在 PowerPoint 里新建幻灯片时，从“版式”菜单选“图纸页”，就能得到带网格位置的空白页，这是“母版”和“几页好看的 PPT”的区别。</p>"
  + f'<h3>20 张项目展签</h3><div class="cards">{cards}</div>'
  + "<h3>没有纳入</h3>" + tbl(["仓库", "原因"], EXCLUDED))
tool = ('<p>下方嵌入的是完整工具（也可<a href="app.html">单独打开</a>）。拖动留白和栏距、换列数和字号比例，7 种版式和规格表实时更新；参数会写进链接，复制链接即可分享当前设置。三个导出按钮生成的文件都经过第三方工具打开验证（见第 03、10 节）。</p>'
  + '<div class="frame"><iframe id="tool-frame" src="app.html" title="排版母版工具"></iframe></div>'
  + fig("media/flow.svg", "工具流程：调参数、网格计算、实时预览、导出、第三方打开验证", "工具流程")
  + tbl(["导出", "内容", "打开验证"], [["PPTX", "7 个母版（含占位符、灰色占位图、金线）+ 7 张虚构示例页 + 备注里的替换说明", "LibreOffice 转 PDF、python-pptx 读回"], ["PDF 网格规格", "8 页：第 1 页字号阶梯和网格，后 7 页每个版式的线框和尺寸；矢量，英文标注（标准字体不含中文）", "pdf-lib 解析、poppler 渲染"], ["Figma token", "DTCG 格式（W3C 社区组的设计 token 规范）JSON：颜色、网格（按 1920 宽画板换算）、字体栈、字号、行高", "Style Dictionary 编译成 CSS 变量；Figma 导入标受限"]]))
risks = tbl(["#", "风险", "做法", "对应"], [[i + 1, a, b, c] for i, (a, b, c) in enumerate(RISKS)])
models = tbl(["#", "模型", "在本方向怎么用", "出处"], [[i + 1, a, b, c] for i, (a, b, c) in enumerate(MODELS)]) + "<h3>补充</h3><ul>" + "".join(f"<li><b>{E(a)}</b>：{E(b)}</li>" for a, b in EXTRA) + "</ul>"
rounds = (tbl(["轮", "主题", "发现", "改动", "结果"], [[f'R{x["r"]}', x["title"], x["found"], x["change"], x["result"]] for x in ROUNDS]) if ROUNDS else "<p>待执行。</p>")
def res(d): return f'{d.get("pass", "?")}/{d.get("total", "?")}' if d else "未运行"
ver_rows = [
 ["t1 网格与导出核心（手算对账 + 567 次版式校验）", res(T1), "trials/t1_result.json"],
 ["t3 Top 3 + PDF 交叉校验", res(T3), "trials/t3_result.json"],
 ["t4 浏览器点击导出 3 组参数", f'{len(T4)} 组，脚本错误 {sum(len(x.get("errs", [])) for x in T4)}' if T4 else "未运行", "trials/t4_result.json"],
 ["t5 页面工具（控件、键盘、axe 含反例、外部请求、390 宽、file://）", res(T5), "trials/t5_result.json"],
 ["文案扫描 + 截图 + 锚点 + 图片 alt", res(SHOT), "trials/shot25_result.json"],
 ["上线后 t4 / t5（线上地址）", (f'{len(T4L)} 组导出；' if T4L else "") + res(T5L), "trials/t5_live_result.json"],
 ["上线后文案与截图", res(SHOTL), "trials/shot25_live_result.json"],
 ["部署逐文件核对（curl HEAD 200 + 字节比对）", f'{DEP.get("ok", "?")}/{DEP.get("total", "?")}' if DEP else "未运行", "trials/deploy_check.json"],
]
verify = tbl(["检查", "结果", "原始记录"], ver_rows) + fig("media/tests.svg", "各项测试通过数", "测试通过数")
hero = f'''<header class="hero"><div class="hl"><p class="no">副业方向 25　·　提案排版</p><h1>高留白极简提案母版</h1><p class="lead">给建筑、工业、产品提案用的 PPT 母版系统：7 种版式、3 种比例、一套 12 列网格。页面里的工具可以调参数并导出 PPTX、PDF 网格规格和 Figma token。</p>
<p class="meta">完成于 2026-12-17（上海时间）　·　<a href="{REPO}">GitHub 仓库</a>　·　<a href="report.md">完整报告</a>　·　价格均为建议值，判断标“推断”</p></div>
{aimg("gallery-wall", "美术馆白墙上并排挂着三块提案展板，下方一条金色细线", "示意：提案像展品一样挂在墙上")}</header>'''
nav = '<nav class="nav" aria-label="目录">' + "".join(f'<a href="#{a}">{b}</a>' for a, b in [("tool", "05 工具"), ("brief", "01 任务书"), ("salary", "02 收入"), ("github", "03 GitHub"), ("principles", "04 原则"), ("scale", "06 放大"), ("risks", "07 风险"), ("models", "08 模型"), ("rounds", "09 去 AI 味"), ("verify", "10 验证")]) + "</nav>"
gallery = '<div class="g3">' + aimg("desk-proofs", "桌面上按网格排开的打样稿，留白很大，一张上有金色细线", "示意：打样稿按网格排开") + aimg("grid-study", "叠放的半透明硫酸纸，印着 12 列网格，一条金线斜穿过", "示意：网格研究") + "</div>"
body = (hero + nav + section("tool", "05", "排版母版工具", "调留白、网格和字号，实时预览，导出三种文件。", tool, True)
  + sec_from("brief") + gallery + sec_from("salary") + section("github", "03", "GitHub 项目 20 个", "", github, True)
  + sec_from("principles") + sec_from("scale") + section("risks", "07", "风险清单 20 条", "", risks)
  + section("models", "08", "思维模型 20 个", "", models) + section("rounds", "09", "去 AI 味 5 轮", "每轮先查出问题，再改，再用脚本复查。", rounds)
  + section("verify", "10", "验证", "", verify))
page = f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>方向 25｜高留白极简提案母版</title>
<meta name="description" content="建筑、工业、产品提案的高留白极简 PPT 母版：7 种版式、3 种比例、可调网格工具，导出 PPTX / PDF / Figma token。"><link rel="stylesheet" href="styles.css"></head>
<body><a class="skip" href="#tool">跳到工具</a><main class="wrap">{body}</main><footer class="foot wrap"><p>示例项目为虚构；插图为 AI 生成；代码 MIT 许可，内含 PptxGenJS（MIT）。没有发帖、上架或联系任何人。</p></footer>
<script src="assets/img-data.js"></script><script>(function(){{var f=document.getElementById('tool-frame');function fit(){{try{{var d=f.contentDocument;if(d&&d.body)f.style.height=(d.documentElement.scrollHeight+4)+'px';}}catch(e){{}}}}f.addEventListener('load',function(){{fit();try{{new ResizeObserver(fit).observe(f.contentDocument.body);}}catch(e){{}}}});addEventListener('resize',fit);}})();document.querySelectorAll('img[data-img]').forEach(function(i){{var s=window.IMG&&window.IMG[i.getAttribute('data-img')];if(s)i.src=s;}});</script></body></html>'''
(ROOT / "index.html").write_text(page, encoding="utf-8")

def md_table(h, rows): return "| " + " | ".join(map(str, h)) + " |\n|" + "---|" * len(h) + "\n" + "".join("| " + " | ".join(str(fill(c)).replace("|", "/").replace("\n", " ") for c in r) + " |\n" for r in rows) + "\n"
def md_sec(s):
    o = [f'## {s["no"]} {s["title"]}\n\n{fill(s["lead"])}\n']
    for b in s["blocks"]:
        if b[0] == "h3": o.append(f"### {b[1]}\n")
        elif b[0] in ("p", "note"): o.append(fill(b[1]) + "\n")
        elif b[0] == "ul": o.append("".join(f"- {fill(i)}\n" for i in b[1]))
        elif b[0] == "table": o.append(md_table(b[1], b[2]))
    return "\n".join(o)
md = [f"# 方向 25｜高留白极简提案母版 — 完整报告\n\n在线页面：{LIVE}\n母版工具：{LIVE}app.html\n仓库：{REPO}\n\n> 价格为建议值，判断标推断；「Lin素材」数据为全店累计。时间均为上海时间。\n"]
md.append(md_sec(S["brief"])); md.append(md_sec(S["salary"]))
md.append(f"## 03 GitHub 项目（20 个）\n\n核验时间 {QF} – {QT[11:]}。\n\n" + md_table(["#", "仓库", "commit", "日期", "★", "许可", "分", "状态", "核心机制"], [[r["rank"], r["name"], r["sha"], r["date"], r["stars"], r["lic"], r["score"], r["status"], r["mech"]] for r in repos]))
md.append("### Top 3 实测\n\n" + md_table(["项目", "做了什么", "结果", "状态"], top3_rows))
md.append("### 首轮失败与修复\n\n" + md_table(["测试", "首轮发现", "原因", "处理", "类型"], first_rows))
md.append("### 复现命令\n\n" + "".join("- " + r["name"] + "：" + BT + r["cmd"] + BT + "\n" for r in repos) + "\n")
md.append("### 没有纳入\n\n" + md_table(["仓库", "原因"], EXCLUDED))
md.append(md_sec(S["principles"])); md.append(md_sec(S["scale"]))
md.append("## 07 风险\n\n" + md_table(["#", "风险", "做法", "对应"], [[i + 1, a, b, c] for i, (a, b, c) in enumerate(RISKS)]))
md.append("## 08 思维模型\n\n" + "".join(f"- **{a}**：{b}（{c}）\n" for a, b, c in MODELS) + "".join(f"- 补充 · **{a}**：{b}\n" for a, b in EXTRA))
md.append("## 09 去 AI 味\n\n" + "".join(f"- R{x['r']} {x['title']}：{x['found']} → {x['change']}（{x['result']}）\n" for x in ROUNDS))
md.append("## 10 验证\n\n" + md_table(["检查", "结果", "原始记录"], ver_rows))
(ROOT / "report.md").write_text("\n".join(md), encoding="utf-8")
print("built", len(repos), "top3", [r["name"] for r in TOP3], len(page), "ws", WS)
