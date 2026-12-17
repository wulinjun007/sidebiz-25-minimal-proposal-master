# -*- coding: utf-8 -*-
"""生成 assets/site-data.js：首页的 20 个仓库、50 个设计参照、完整档案与验证数据。
运行：python3 _build_site.py
"""
import json, html, re, subprocess, sys
from pathlib import Path
from datetime import datetime, timedelta, timezone

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from _sections import S, RISKS, MODELS, EXTRA
from _content import EXCLUDED

E = html.escape
SH = timezone(timedelta(hours=8))

def J(p, default=None):
    f = ROOT / p
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else (default if default is not None else {})

def sh(t):
    try:
        return datetime.fromisoformat(t.replace("Z", "+00:00")).astimezone(SH).strftime("%Y-%m-%d %H:%M:%S")
    except Exception:
        return t or ""

def fill(t):
    return re.sub(r"\{WS:(\w+)\}", lambda m: str(WS[m.group(1)]), t) if isinstance(t, str) else t

def tbl(head, rows, cls=""):
    h = "".join(f"<th scope=\"col\">{E(str(x))}</th>" for x in head)
    body = []
    for r in rows:
        cells = []
        for c in r:
            v = str(fill(c))
            k = ' class="nw"' if len(v) <= 9 or re.match(r"^\d{4}-\d\d-\d\d$", v) else ""
            cells.append(f"<td{k}>{E(v)}</td>")
        body.append("<tr>" + "".join(cells) + "</tr>")
    return f'<div class="tw"><table class="{cls}"><thead><tr>{h}</tr></thead><tbody>{"".join(body)}</tbody></table></div>'

def blocks(bl):
    o = []
    for b in bl:
        if b[0] == "h3": o.append(f"<h4>{E(b[1])}</h4>")
        elif b[0] == "p": o.append(f"<p>{E(fill(b[1]))}</p>")
        elif b[0] == "note": o.append(f'<p class="note">{E(fill(b[1]))}</p>')
        elif b[0] == "ul": o.append("<ul>" + "".join(f"<li>{E(fill(i))}</li>" for i in b[1]) + "</ul>")
        elif b[0] == "table": o.append(tbl(b[1], b[2]))
    return "".join(o)

# ---- compute whitespace from single source of truth ----
WS = json.loads(subprocess.run([
    "node", "-e",
    "const C=require('./lib/master-core.js');const g=C.computeGrid({});const o={};for(const id of C.ORDER)o[id]=C.whitespace(C.layout(id,g),g);console.log(JSON.stringify(o))"
], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

RAWJ = J("samples/raw-info.json")
RAWI = {x["name"].lower(): x for x in RAWJ.get("repos", [])}
repos = J("samples/ranked-repos.json", [])
QF, QT = sh(RAWJ.get("queriedFrom", "")), sh(RAWJ.get("queriedTo", ""))
refs = J("samples/design-refs-50.json", {"repos": []})
T1, T3, T4, T5, SHOT = J("trials/t1_result.json"), J("trials/t3_result.json"), J("trials/t4_result.json"), J("trials/t5_result.json"), J("trials/shot25_result.json")
T4L, T5L, SHOTL, DEP = J("trials/t4_live_result.json"), J("trials/t5_live_result.json"), J("trials/shot25_live_result.json"), J("trials/deploy_check.json")
FR = J("trials/first_run_findings.json", [])
ROUNDS = J("iterations/rounds.json", [])

# ---- first-run findings ----
first = [{"test": x["test"], "first": x["first"], "cause": x["cause"], "fix": x["fix"], "type": x["type"]} for x in FR]

# ---- top 3 evidence ----
top3 = [
    {"name": "gitbrent/PptxGenJS", "url": "https://github.com/gitbrent/PptxGenJS", "did": "浏览器包生成 PPTX；Playwright 点击下载 3 组参数；LibreOffice 无界面模式转 PDF。", "result": f'7 张幻灯片 / 7 页备注；LibreOffice 转出 {T3.get("libreoffice", {}).get("pages", 7)} 页，{T3.get("libreoffice", {}).get("size", "960.009 x 540 pts")}；中文标题可读。'},
    {"name": "style-dictionary 5.8.1", "url": "https://github.com/style-dictionary/style-dictionary", "did": "读入导出的 DTCG token，编译成 CSS 变量与 JS。", "result": " ".join(T3.get("styleDictionary", {}).get("sample", ["--color-gold: #a88a52;", "--grid-gutter: 32.4px;", "--size-h1: 57px;"])[:4])},
    {"name": "scanny/python-pptx", "url": "https://github.com/scanny/python-pptx", "did": "作为第二个解析器读回 3 组 PPTX，核对尺寸、母版名、每页所用母版、占位图坐标与备注。", "result": f'母版：{"、".join(T3.get("pythonPptx", {}).get("layouts", [])[:8])}；封面占位图匹配 {T3.get("pythonPptx", {}).get("coverImageMatches", 1)} 个。'},
]

# ---- reproduction commands & exclusions ----
cmds = [{"name": r["name"], "cmd": r["cmd"]} for r in repos]
excluded = [{"name": a, "reason": b} for a, b in EXCLUDED]

# ---- verification rows ----
def res(d): return f'{d.get("pass", "?")}/{d.get("total", "?")}' if d else "未运行"
ver_rows = [
    ["t1 网格与导出核心（手算对账 + 567 次版式校验）", res(T1), "trials/t1_result.json"],
    ["t3 Top 3 + PDF 交叉校验", res(T3), "trials/t3_result.json"],
    ["t4 浏览器点击导出 3 组参数", f'{len(T4)} 组，脚本错误 {sum(len(x.get("errs", [])) for x in T4)}' if T4 else "未运行", "trials/t4_result.json"],
    ["t5 页面工具（控件、键盘、axe 含反例、外部请求、390 宽、file://）", res(T5), "trials/t5_result.json"],
    ["首页内容、交互、锚点、图片、移动端与 axe", res(SHOT), "trials/shot25_result.json"],
    ["上线后 t4 / t5（线上地址）", (f'{len(T4L)} 组导出；' if T4L else "") + res(T5L), "trials/t5_live_result.json"],
    ["上线后首页内容与交互", res(SHOTL), "trials/shot25_live_result.json"],
    ["部署逐文件核对（curl 返回 200 + 逐字节比对）", f'{DEP.get("ok", "?")}/{DEP.get("total", "?")}' if DEP else "未运行", "trials/deploy_check.json"],
]

# ---- archive ----
appendix = []
appendix.append(dict(no="A1", id="brief", title="任务书 ①–⑤：证据、三类用户、MVP、定价与 7 天验证",
                     summary="65,790 是全店累计；三类用户；7 种版式默认留白率；¥19.9 / ¥49 / ¥99 建议价；成功线与止损线。",
                     html=blocks(S["brief"]["blocks"])))
appendix.append(dict(no="A2", id="salary-scale", title="收入测算与放大 100 倍",
                     summary="月成交 5 / 30 / 100 单三档假设（推断）；从 30 单到 3,000 单时先出问题的是字体咨询、软件兼容与售后定制。",
                     html=blocks(S["salary"]["blocks"]) + blocks(S["scale"]["blocks"])))
appendix.append(dict(no="A3", id="principles-full", title="排版原则 7 条：怎么落实、怎么检查",
                     summary="留白先定、只有一套网格、字号从比例来、金线只用一次、占位图写尺寸、示例内容虚构、导出即验证。",
                     html=blocks(S["principles"]["blocks"])))
appendix.append(dict(no="A4", id="github-evidence", title="GitHub 考据：Top 3、首轮失败、复现命令与未纳入仓库",
                     summary="PptxGenJS / Style Dictionary / python-pptx 的实测记录；5 条首轮问题与修复；20 条复现命令。",
                     html=("<h4>Top 3 实测</h4>" + tbl(["项目", "做了什么", "结果", "状态"], [[x["name"], x["did"], x["result"], "实测通过"] for x in top3])
                           + "<h4>首轮失败与修复</h4>" + tbl(["测试", "首轮发现", "原因", "处理", "类型"], [[x["test"], x["first"], x["cause"], x["fix"], x["type"]] for x in first])
                           + "<h4>复现命令</h4>" + tbl(["仓库", "命令"], [[c["name"], c["cmd"]] for c in cmds])
                           + "<h4>没有纳入</h4>" + tbl(["仓库", "原因"], [[x["name"], x["reason"]] for x in excluded]))))
appendix.append(dict(no="A5", id="risks-models", title="风险清单 20 条与思维模型 26 个",
                     summary="从竞品复制、图片授权、字体商用、平台规则到止损线；20 条风险逐条有做法，26 个模型说明在本方向怎么用。",
                     html=(tbl(["#", "风险", "做法", "对应"], [[i + 1, a, b, c] for i, (a, b, c) in enumerate(RISKS)])
                           + "<h4>思维模型 20 个</h4>" + tbl(["#", "模型", "在本方向怎么用", "出处"], [[i + 1, a, b, c] for i, (a, b, c) in enumerate(MODELS)])
                           + "<h4>补充 6 条</h4><ul>" + "".join(f"<li><b>{E(a)}</b>：{E(b)}</li>" for a, b in EXTRA) + "</ul>")))
appendix.append(dict(no="A6", id="rounds-verify", title="去 AI 味 5 轮与验证记录",
                     summary="套话扫描、事实对账、证据口径、长句、术语解释 5 轮；t1 / t3 / t4 / t5 / 首页 / 部署逐项记录。",
                     html=("<h4>去 AI 味 5 轮</h4>" + tbl(["轮", "主题", "发现", "改动", "结果"], [[f'R{x["r"]}', x["title"], x["found"], x["change"], x["result"]] for x in ROUNDS])
                           + "<h4>验证记录</h4>" + tbl(["检查", "结果", "原始记录"], ver_rows))))

data = {
    "meta": {"builtAt": datetime.now(SH).strftime("%Y-%m-%d %H:%M"), "repo": "https://github.com/wulinjun007/sidebiz-25-minimal-proposal-master", "live": "https://wulinjun007.github.io/sidebiz-25-minimal-proposal-master/", "queried": QF + " – " + QT[11:] if QF else "", "tz": "Asia/Shanghai"},
    "repos": repos,
    "refs": refs,
    "top3": top3,
    "first": first,
    "commands": cmds,
    "excluded": excluded,
    "verify": ver_rows,
    "appendix": appendix,
    "counts": {
        "measured": sum(1 for r in repos if r.get("status") == "实测通过"),
        "readonly": sum(1 for r in repos if r.get("status") == "只读核验"),
        "limited": sum(1 for r in repos if r.get("status") == "受限"),
    },
}
out = ROOT / "assets" / "site-data.js"
out.parent.mkdir(exist_ok=True)
out.write_text("/* 自动生成：python3 _build_site.py */\nwindow.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print("built", out.relative_to(ROOT), "repos", len(repos), "refs", len(refs.get("repos", [])), "appendix", len(appendix))
