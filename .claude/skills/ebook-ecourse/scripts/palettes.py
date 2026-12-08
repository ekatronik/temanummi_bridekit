P = {
 "A · Oat & Sage (usulan utama)": dict(bg="#f6f3ed", paper="#fffdf9", ink="#34332e", soft="#6b675e", line="#e6e0d4",
   pri="#7a9283", deep="#566e60", prisoft="#e6ede7", acc="#c99a7e", accsoft="#f5e9e0", gold="#c4a676", danger="#b4554a", dangersoft="#f8ebe8"),
 "B · Linen & Dusty Blue": dict(bg="#f5f4f1", paper="#fffefc", ink="#2f3338", soft="#646a70", line="#e3e3de",
   pri="#7b91a6", deep="#55697d", prisoft="#e6ecf2", acc="#cfb48d", accsoft="#f5eee3", gold="#c4a676", danger="#b4554a", dangersoft="#f8ebe8"),
 "C · Greige & Taupe": dict(bg="#f7f4f1", paper="#fffdfb", ink="#373230", soft="#6e6661", line="#e8e1dc",
   pri="#9a8679", deep="#76645a", prisoft="#efe8e3", acc="#9fb19c", accsoft="#e9efe7", gold="#c4a676", danger="#b4554a", dangersoft="#f8ebe8"),
 "Pembanding · Bride Kit": dict(bg="#fbf6f2", paper="#ffffff", ink="#3b2f33", soft="#6f5f64", line="#efe3df",
   pri="#c46f7e", deep="#a4505f", prisoft="#f6e3e5", acc="#7f9c86", accsoft="#e7efe8", gold="#c9a46a", danger="#9b3445", dangersoft="#fdf0f1"),
}
def lum(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    c=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):
    l1,l2=sorted([lum(a),lum(b)],reverse=True); return (l1+.05)/(l2+.05)
cards=""
for name,c in P.items():
    sw="".join(f'<div class="sw"><span style="background:{c[k]}"></span><small>{lbl}<br>{c[k]}</small></div>' for k,lbl in [("bg","Latar"),("pri","Utama"),("deep","Utama tua"),("prisoft","Utama muda"),("acc","Aksen"),("danger","Bahaya")])
    cards+=f'''<section class="card" style="--bg:{c['bg']};--paper:{c['paper']};--ink:{c['ink']};--soft:{c['soft']};--line:{c['line']};--pri:{c['pri']};--deep:{c['deep']};--prisoft:{c['prisoft']};--acc:{c['acc']};--accsoft:{c['accsoft']};--danger:{c['danger']};--dsoft:{c['dangersoft']}">
<h2>{name}</h2><div class="sws">{sw}</div>
<div class="hero"><div class="eb">BAGIAN 3 · SEMBILAN BULAN BERSAMA</div><div class="num">05</div><h3>Trimester Pertama</h3>
<div class="bar"><span></span></div></div>
<p class="txt"><b class="dc">P</b>ernah melewati toko yang sedang direnovasi, Bun? Dari luar hanya terlihat tirai besar menutupi kaca. <a>Bab 9</a></p>
<div class="cl"><span class="tag">Checklist</span><label><i class="on">✓</i> Buku KIA dan catatan HPHT</label><label><i></i> Daftar pertanyaan dari planner</label></div>
<div class="tip"><span class="tag2">Tips Ummi</span>Simpan buku KIA dalam map plastik.</div>
<div class="alarm"><span class="tag3">! Tanda bahaya</span><b>Segera ke IGD kalau kamu mengalami:</b> perdarahan, nyeri perut hebat.</div>
<div class="btns"><span class="btn">🖨 Cetak Checklist</span><span class="btn g">Data Saya</span></div>
<p class="cr">Kontras teks tautan: {cr(c['deep'],c['bg']):.1f} : 1 · Teks isi: {cr(c['ink'],c['bg']):.1f} : 1</p>
</section>'''
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet"><style>
body{{margin:0;padding:24px;background:#ddd;font:15px/1.6 "Plus Jakarta Sans",sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}}
.card{{background:var(--bg);color:var(--ink);border-radius:18px;padding:20px}}
h2{{font:600 17px "Fraunces",serif;margin:0 0 12px}}
.sws{{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:16px}}.sw span{{display:block;height:34px;border-radius:8px;border:1px solid rgba(0,0,0,.08)}}.sw small{{font-size:9.5px;color:var(--soft);line-height:1.3;display:block;margin-top:3px}}
.hero{{background:linear-gradient(160deg,var(--paper),var(--prisoft));border:1px solid var(--line);border-radius:16px;padding:16px}}
.eb{{font-size:10px;letter-spacing:.12em;font-weight:700;color:var(--deep)}}.num{{font:400 54px/1 "Fraunces",serif;color:transparent;-webkit-text-stroke:1.4px var(--pri)}}
h3{{font:600 24px/1.2 "Fraunces",serif;margin:4px 0 10px}}.bar{{height:6px;background:var(--line);border-radius:9px}}.bar span{{display:block;width:40%;height:100%;background:linear-gradient(90deg,var(--pri),var(--acc));border-radius:9px}}
.txt{{font-family:"Fraunces",serif;font-size:15px}}.dc{{float:left;font:600 46px/0.9 "Fraunces",serif;color:var(--deep);margin:4px 6px 0 0}}a{{color:var(--deep);text-decoration:underline}}
.cl{{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}}.cl label{{display:flex;gap:8px;align-items:center;font-size:14px;margin-top:6px}}
.cl i{{width:18px;height:18px;border:1.5px solid var(--pri);border-radius:5px;font-style:normal;font-size:12px;display:grid;place-items:center;color:#fff}}.cl i.on{{background:var(--pri)}}
.tag,.tag2,.tag3{{font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:2px 9px;border-radius:99px;margin-right:6px}}
.tag{{background:var(--prisoft);color:var(--deep)}}.tip{{background:var(--accsoft);border-radius:14px;padding:12px;margin:10px 0;font-size:14px}}.tag2{{background:var(--acc);color:#fff}}
.alarm{{background:var(--dsoft);border:1px solid color-mix(in srgb,var(--danger) 30%,white);border-radius:14px;padding:12px;font-size:14px}}.alarm b{{color:var(--danger)}}.tag3{{background:var(--danger);color:#fff}}
.btns{{display:flex;gap:8px;margin-top:12px}}.btn{{background:var(--pri);color:#fff;border-radius:99px;padding:8px 14px;font-weight:600;font-size:13px}}.btn.g{{background:none;color:var(--deep);border:1.5px solid var(--pri)}}
.cr{{font-size:11px;color:var(--soft)}}
</style></head><body>{cards}</body></html>'''
open("palet.html","w").write(html)
