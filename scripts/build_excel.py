import json
import csv
import zipfile
import html
import os

# Load extracted keywords data
with open("scripts/keywords_data.json", "r", encoding="utf-8") as f:
    data = json.load(f)

pages = data["pages"]
unique_keywords = data["uniqueKeywords"]

print(f"Loaded {len(pages)} pages and {len(unique_keywords)} unique keywords.")

# Organize clusters
clusters = {}
for k in unique_keywords:
    c = k["cluster"]
    if c not in clusters:
        clusters[c] = []
    clusters[c].append(k["keyword"])

# 1. Export Master CSV (UTF-8 BOM for immediate perfect opening in Excel)
csv_file_pages = "MHA_Website_Pages_and_Keywords.csv"
with open(csv_file_pages, "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f)
    writer.writerow([
        "URL / Route",
        "Full Canonical URL",
        "Page Category",
        "Page Title",
        "Meta Description",
        "Primary Keyword",
        "Secondary Keywords",
        "Total Target Keywords"
    ])
    for p in pages:
        writer.writerow([
            p["route"],
            p["fullUrl"],
            p["category"],
            p["title"],
            p["description"],
            p["primaryKeyword"],
            p["secondaryKeywords"],
            p["totalKeywords"]
        ])

csv_file_keywords = "MHA_Website_Master_Keywords.csv"
with open(csv_file_keywords, "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f)
    writer.writerow([
        "Keyword / Search Phrase",
        "Thematic Strategic Cluster",
        "Frequency / Page Count",
        "Targeted Pages / Routes"
    ])
    for k in unique_keywords:
        writer.writerow([
            k["keyword"],
            k["cluster"],
            k["pageCount"],
            k["pagesList"]
        ])

print("Generated CSV files successfully.")

# 2. Build multi-sheet native .XLSX using Python zipfile + OpenXML format
# Excel structure:
# [Content_Types].xml
# _rels/.rels
# xl/_rels/workbook.xml.rels
# xl/workbook.xml
# xl/styles.xml
# xl/worksheets/sheet1.xml (Pages & SEO)
# xl/worksheets/sheet2.xml (All Keywords Directory)
# xl/worksheets/sheet3.xml (Keyword Clusters & Stats)

def escape_xml(s):
    if s is None:
        return ""
    return html.escape(str(s), quote=False).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")

def col_letter(n):
    # n is 1-based index
    result = ""
    while n > 0:
        n, remainder = divmod(n - 1, 26)
        result = chr(65 + remainder) + result
    return result

def generate_sheet_xml(headers, rows, sheet_name="Sheet1"):
    xml_parts = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        '<sheetViews><sheetView tabSelected="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>',
        '<sheetFormatPr defaultRowHeight="20"/>',
        '<sheetData>'
    ]
    
    # Header row (Row 1)
    xml_parts.append('<row r="1" spans="1:{}" customHeight="1" ht="26">'.format(len(headers)))
    for c_idx, h in enumerate(headers, start=1):
        c_ref = f"{col_letter(c_idx)}1"
        xml_parts.append(f'<c r="{c_ref}" t="inlineStr" s="1"><is><t>{escape_xml(h)}</t></is></c>')
    xml_parts.append('</row>')
    
    # Data rows
    for r_idx, row in enumerate(rows, start=2):
        xml_parts.append(f'<row r="{r_idx}" spans="1:{len(headers)}">')
        for c_idx, val in enumerate(row, start=1):
            c_ref = f"{col_letter(c_idx)}{r_idx}"
            if isinstance(val, (int, float)):
                xml_parts.append(f'<c r="{c_ref}" s="0"><v>{val}</v></c>')
            else:
                xml_parts.append(f'<c r="{c_ref}" t="inlineStr" s="0"><is><t>{escape_xml(val)}</t></is></c>')
        xml_parts.append('</row>')
        
    xml_parts.append('</sheetData>')
    xml_parts.append('</worksheet>')
    return "".join(xml_parts)

# Sheet 1: All Pages & Target Keywords
sheet1_headers = [
    "URL / Route", "Full Canonical URL", "Page Category", "Page Title", "Meta Description", "Primary Keyword", "Secondary Keywords", "Total Keywords"
]
sheet1_rows = [
    [
        p["route"],
        p["fullUrl"],
        p["category"],
        p["title"],
        p["description"],
        p["primaryKeyword"],
        p["secondaryKeywords"],
        p["totalKeywords"]
    ]
    for p in pages
]

# Sheet 2: Master Keywords Directory
sheet2_headers = [
    "Keyword / Search Phrase", "Thematic Cluster", "Page Count / Frequency", "Targeted Routes / Pages"
]
sheet2_rows = [
    [
        k["keyword"],
        k["cluster"],
        k["pageCount"],
        k["pagesList"]
    ]
    for k in unique_keywords
]

# Sheet 3: Thematic Clusters
sheet3_headers = [
    "Thematic Strategic Cluster", "Total Unique Keywords", "Top Sample Keywords"
]
sheet3_rows = [
    [
        cluster_name,
        len(kw_list),
        ", ".join(kw_list[:8])
    ]
    for cluster_name, kw_list in clusters.items()
]

sheet1_xml = generate_sheet_xml(sheet1_headers, sheet1_rows, "Pages & SEO")
sheet2_xml = generate_sheet_xml(sheet2_headers, sheet2_rows, "Master Keywords")
sheet3_xml = generate_sheet_xml(sheet3_headers, sheet3_rows, "Clusters Summary")

content_types_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>'''

rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>'''

workbook_rels_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>'''

workbook_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="All Pages &amp; Metadata" sheetId="1" r:id="rId1"/>
    <sheet name="Master Keywords Directory" sheetId="2" r:id="rId2"/>
    <sheet name="Keyword Clusters Summary" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>'''

# Styling: Header style with navy background, bold white text
styles_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><name val="Calibri"/><sz val="11"/></font>
    <font><b/><name val="Calibri"/><sz val="11"/><color rgb="FFFFFFFF"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E293B"/></patternFill></fill>
  </fills>
  <borders count="1">
    <border><left/><right/><top/><bottom/></border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
  </cellXfs>
</styleSheet>'''

xlsx_filename = "MHA_Industry_Website_Keywords_Master.xlsx"
with zipfile.ZipFile(xlsx_filename, "w", zipfile.ZIP_DEFLATED) as zf:
    zf.writestr("[Content_Types].xml", content_types_xml)
    zf.writestr("_rels/.rels", rels_xml)
    zf.writestr("xl/_rels/workbook.xml.rels", workbook_rels_xml)
    zf.writestr("xl/workbook.xml", workbook_xml)
    zf.writestr("xl/styles.xml", styles_xml)
    zf.writestr("xl/worksheets/sheet1.xml", sheet1_xml)
    zf.writestr("xl/worksheets/sheet2.xml", sheet2_xml)
    zf.writestr("xl/worksheets/sheet3.xml", sheet3_xml)

print(f"Excel workbook created: {xlsx_filename} ({os.path.getsize(xlsx_filename)} bytes)")
