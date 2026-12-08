#!/usr/bin/env python3
"""Kalkulator HPL (Google Sheets) — Mom To Be Kit · Teman Ummi
Pakai: python3 bonus/kalkulator_hpl.py → bonus/sheets/MomToBeKit-Kalkulator-HPL.xlsx
Unggah ke Google Drive → Buka dengan Google Spreadsheet → File > Simpan sebagai Google Spreadsheet.
Bagikan tautan dengan akhiran /copy supaya pembeli mendapat salinan sendiri (lihat PANDUAN-BONUS.md).
Rumus dari Bab 4.2 (Naegele): HPHT + 7 hari, bulan − 3, tahun + 1 — sama dengan kalkulator di dalam ebook.
"""
from datetime import date
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent / "sheets" / "MomToBeKit-Kalkulator-HPL.xlsx"
SAGE, SAGE_D, SOFT, INPUT, LINE = "7A9283", "566E60", "E6EDE7", "FFF4E5", "E6E0D4"
DATE = 'd mmmm yyyy'
thin = Side(style="thin", color=LINE)
box = Border(left=thin, right=thin, top=thin, bottom=thin)

wb = Workbook()
ws = wb.active
ws.title = "Kalkulator HPL"
ws.sheet_view.showGridLines = False
ws.column_dimensions["A"].width = 3
ws.column_dimensions["B"].width = 40
ws.column_dimensions["C"].width = 30
ws.column_dimensions["D"].width = 46

ws["B2"] = "Kalkulator HPL · Mom To Be Kit"
ws["B2"].font = Font(name="Arial", size=18, bold=True, color=SAGE_D)
ws["B3"] = "Isi kotak oranye dengan tanggal hari pertama haid terakhir (HPHT). Sisanya terhitung otomatis."
ws["B3"].font = Font(name="Arial", size=10, color="66625A")

def label(r, text, bold=False):
    c = ws.cell(row=r, column=2, value=text)
    c.font = Font(name="Arial", size=11, bold=bold, color="34332E")
    c.border = box
    c.alignment = Alignment(vertical="center", wrap_text=True)

def val(r, formula, fmt=None, big=False, note=""):
    c = ws.cell(row=r, column=3, value=formula)
    c.font = Font(name="Arial", size=14 if big else 11, bold=big, color=SAGE_D if big else "34332E")
    c.border = box
    c.alignment = Alignment(vertical="center")
    if fmt:
        c.number_format = fmt
    if note:
        n = ws.cell(row=r, column=4, value=note)
        n.font = Font(name="Arial", size=9, color="8F8A80")
        n.alignment = Alignment(vertical="center", wrap_text=True)
    ws.row_dimensions[r].height = 26

label(5, "HPHT (hari pertama haid terakhir)", True)
c = ws["C5"]
c.value = date(2026, 8, 20)
c.number_format = DATE
c.fill = PatternFill("solid", fgColor=INPUT)
c.font = Font(name="Arial", size=14, bold=True)
c.border = Border(left=Side(style="medium", color="C29274"), right=Side(style="medium", color="C29274"), top=Side(style="medium", color="C29274"), bottom=Side(style="medium", color="C29274"))
ws["D5"] = "Ganti contoh ini dengan HPHT-mu."
ws["D5"].font = Font(name="Arial", size=9, color="8F8A80")
ws.row_dimensions[5].height = 30
dv = DataValidation(type="date", operator="between", formula1="DATE(2000,1,1)", formula2="DATE(2100,12,31)", showErrorMessage=True, errorTitle="Tanggal belum benar", error="Isi dengan tanggal, misalnya 20/08/2026.")
ws.add_data_validation(dv)
dv.add("C5")

label(7, "HPL (hari perkiraan lahir)", True)
val(7, '=IF(C5="","",DATE(YEAR(C5)+1,MONTH(C5)-3,DAY(C5)+7))', DATE, True, "Rumus Naegele (Bab 4.2): tanggal + 7 hari, bulan − 3, tahun + 1.")
label(8, "Hari ini")
val(8, "=TODAY()", DATE)
label(9, "Usia kehamilan hari ini")
val(9, '=IF(C5="","",IF(C8<C5,"HPHT belum terlewati",INT((280-(C7-C8))/7)&" minggu "&MOD(280-(C7-C8),7)&" hari"))', None, True)
label(10, "Trimester")
val(10, '=IF(C5="","",IF(C8<C5,"",IF((C8-C5)/7<14,"Pertama (minggu 1–13)",IF((C8-C5)/7<28,"Kedua (minggu 14–27)",IF((C8-C5)/7<=42,"Ketiga (minggu 28–40)","Lewat 42 minggu: cek ulang HPHT")))))')
label(11, "Sisa hari menuju HPL")
val(11, '=IF(C5="","",IF(C7-C8>=0,C7-C8&" hari lagi","HPL sudah lewat "&C8-C7&" hari"))')

ws["B13"] = "Tonggak penting"
ws["B13"].font = Font(name="Arial", size=13, bold=True, color=SAGE_D)
for col, h in zip("BCD", ["Tonggak", "Tanggal", "Keterangan (dari ebook)"]):
    c = ws[f"{col}14"]
    c.value = h
    c.font = Font(name="Arial", size=10, bold=True, color=SAGE_D)
    c.fill = PatternFill("solid", fgColor=SOFT)
    c.border = box
MILES = [
    ("Akhir trimester pertama (minggu 13)", 13 * 7 + 6, "Setidaknya 1 kali kontrol di trimester pertama, oleh dokter dengan USG (Bab 4.4)."),
    ("Awal trimester kedua (minggu 14)", 14 * 7, "Minimal 2 kali kontrol di trimester kedua."),
    ("Sekitar minggu 20", 20 * 7, "Si kecil kira-kira seukuran pisang (Bab 6)."),
    ("Mulai hitung gerakan janin (minggu 28)", 28 * 7, "Minimal 10 gerakan dalam 2 jam (Bab 7.2). Minimal 3 kali kontrol di trimester ketiga."),
    ("Tas rumah sakit siap (minggu 36)", 36 * 7, "Siapkan sebelum minggu ke-36 (Bab 10.3)."),
    ("Cukup bulan (minggu 37)", 37 * 7, "Kehamilan sudah dianggap cukup bulan (Bab 7)."),
    ("HPL (minggu 40)", None, "Hanya perkiraan: sebagian besar bayi lahir di sekitar tanggal ini, bukan tepat di hari ini."),
]
for i, (name, days, ket) in enumerate(MILES):
    r = 15 + i
    ws.cell(row=r, column=2, value=name).border = box
    c = ws.cell(row=r, column=3, value='=$C$7' if days is None else f'=IF($C$5="","",$C$5+{days})')
    c.number_format = DATE
    c.border = box
    n = ws.cell(row=r, column=4, value=ket)
    n.border = box
    n.alignment = Alignment(wrap_text=True, vertical="center")
    for col in (2, 3, 4):
        ws.cell(row=r, column=col).font = Font(name="Arial", size=10, color="34332E")
    ws.row_dimensions[r].height = 30

r = 15 + len(MILES) + 1
ws.cell(row=r, column=2, value="Usia kehamilan dan HPL dari bidan atau dokter (dari hasil USG) tetap menjadi patokan. Kalkulator ini hanya membantu menghitung.").font = Font(name="Arial", size=9, italic=True, color="8F8A80")
ws.cell(row=r + 1, column=2, value="Mom To Be Kit · Teman Ummi — hanya untuk pembeli, mohon tidak disebarluaskan.").font = Font(name="Arial", size=9, color="8F8A80")

OUT.parent.mkdir(exist_ok=True)
wb.save(OUT)
print(f"✓ {OUT.name}")
