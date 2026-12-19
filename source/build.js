const fs = require('fs');
const path = require('path');
const D = require('docx');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, LevelFormat, ImageRun, PageBreak, Footer, PageNumber, HeadingLevel } = D;
const B = require('./content.js');
const AS = path.join(__dirname, 'assets');

function imgSize(f) { const b = fs.readFileSync(f); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; }

const REFS = [
  'STMicroelectronics — VL53L1X Time-of-Flight ranging sensor: https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x',
  'Espressif — ESP32-S3 SoC: https://www.espressif.com/en/products/socs/esp32s3',
  'U.S. FDA — Important Information for Laser Pointer Manufacturers: https://www.fda.gov/radiation-emitting-products/laser-products-and-instruments/important-information-laser-pointer-manufacturers',
  'Allegro MicroSystems — A3141/A3142/A3143/A3144 Hall-effect switch datasheet: https://manualmachine.com/datasheet/a3142eu/4007420-datasheetallegro',
  'TowerPro — MG996R servo datasheet (Cornell ECE 4760): https://people.ece.cornell.edu/land/courses/ece4760/FinalProjects/f2017/kmv48_rp625/kmv48_rp625/kmv48_rp625/MG996RTowerPro.pdf',
  'XLSEMI — XL4015 5A buck converter (LCSC): https://www.lcsc.com/product-detail/DC-DC-Converters_XLSEMIXL4015E1_C51661.html',
  'EVE Energy — INR18650-33V specification: https://www.imrbatteries.com/content/eve_33V.pdf',
  'NKON — EVE INR18650-33V 3100mAh 10A: https://nkon.nl/en/eve-inr18650-33v-3100mah-10a.html',
];

function build(lang) {
  const AR = lang === 'ar';
  const FONT_LAT = AR ? 'Arial' : 'Arial';
  const FONT_CS = 'Noto Naskh Arabic';
  const font = AR ? { ascii: 'Arial', hAnsi: 'Arial', cs: FONT_CS } : 'Arial';
  const SZ = AR ? 24 : 22;
  const numRefs = [];
  let listCount = 0;

  function runs(text, o = {}) {
    // parse **bold**
    const parts = String(text).split('**');
    return parts.map((s, i) => new TextRun({ text: s, bold: o.bold || i % 2 === 1, size: o.size || SZ, color: o.color, font, rightToLeft: AR, italics: o.italics }))
      .filter(r => true);
  }
  const bidi = AR ? { bidirectional: true } : {};
  function para(text, o = {}) {
    return new Paragraph({ ...bidi, children: runs(text, o), spacing: { after: o.after ?? 120, line: AR ? 340 : 288 }, alignment: o.align, keepNext: o.keepNext });
  }
  function h(text, level) {
    const size = level === 1 ? (AR ? 34 : 32) : (AR ? 28 : 26);
    return new Paragraph({ ...bidi, heading: level === 1 ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
      children: [new TextRun({ text, bold: true, size, font, rightToLeft: AR, color: level === 1 ? '1F3A5F' : '2B2B2B' })],
      spacing: { before: level === 1 ? 360 : 240, after: 120 }, keepNext: true,
      border: level === 1 ? { bottom: { style: BorderStyle.SINGLE, size: 6, color: '1F3A5F', space: 2 } } : undefined });
  }
  function list(items, ordered) {
    const ref = 'L' + (listCount++);
    numRefs.push({ reference: ref, levels: [{ level: 0, format: ordered ? LevelFormat.DECIMAL : LevelFormat.BULLET, text: ordered ? '%1.' : '•', alignment: AlignmentType.START,
      style: { paragraph: { indent: { left: 540, hanging: 300 } }, run: { font } } }] });
    return items.map(t => new Paragraph({ ...bidi, numbering: { reference: ref, level: 0 }, children: runs(t), spacing: { after: 80, line: AR ? 330 : 280 } }));
  }
  function table(spec) {
    const border = { style: BorderStyle.SINGLE, size: 4, color: '9AA3AD' };
    const borders = { top: border, bottom: border, left: border, right: border };
    const total = spec.w.reduce((a, b) => a + b, 0);
    const mk = (txt, head, wi) => new TableCell({
      width: { size: spec.w[wi], type: WidthType.DXA }, borders,
      shading: head ? { fill: 'E4EAF1', type: ShadingType.CLEAR, color: 'auto' } : undefined,
      margins: { top: 60, bottom: 60, left: 100, right: 100 },
      children: [new Paragraph({ ...bidi, children: runs(txt, { bold: head, size: AR ? 21 : 19 }), spacing: { after: 0, line: AR ? 300 : 252 } })],
    });
    const rows = [new TableRow({ tableHeader: true, cantSplit: true, children: spec.head.map((t, i) => mk(t, true, i)) })]
      .concat(spec.rows.map(r => new TableRow({ cantSplit: true, children: r.map((t, i) => mk(t, false, i)) })));
    return [new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: spec.w, rows, visuallyRightToLeft: AR }),
      new Paragraph({ children: [], spacing: { after: 120 } })];
  }
  function image(file, wpx, align) {
    const s = imgSize(file); const w = wpx, hgt = Math.round(wpx * s.h / s.w);
    return new Paragraph({ alignment: align || AlignmentType.CENTER, spacing: { before: 60, after: 120 },
      children: [new ImageRun({ type: 'png', data: fs.readFileSync(file), transformation: { width: w, height: hgt }, altText: { title: 'img', description: 'img', name: 'img' } })] });
  }
  function eqImg(name) {
    const f = path.join(AS, name + '.png'); const s = imgSize(f);
    const w = Math.min(Math.round(s.w * 0.24), 560);
    return image(f, w);
  }

  const kids = [];
  // Title block
  const title = AR ? 'بحث مشروع البرجين اللاسلكيين' : 'Research on the Two Wireless Towers Project';
  const sub = AR ? 'رادار مسافة وبرج ليزر لرصد الدرون وتتبعه' : 'A distance radar tower and a laser tower for detecting and tracking a drone';
  const by = AR ? 'إعداد: مقتدى الصدر' : 'Prepared by: Muqtada Al-Sadr';
  const date = AR ? 'كانون الأول 2026' : 'December 2026';
  for (let i = 0; i < 7; i++) kids.push(new Paragraph({ children: [] }));
  kids.push(new Paragraph({ ...bidi, alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: title, bold: true, size: 52, font, rightToLeft: AR, color: '1F3A5F' })] }));
  kids.push(new Paragraph({ ...bidi, alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: sub, size: 28, font, rightToLeft: AR, color: '444444' })] }));
  kids.push(new Paragraph({ ...bidi, alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: by, size: 26, font, rightToLeft: AR })] }));
  kids.push(new Paragraph({ ...bidi, alignment: AlignmentType.CENTER, children: [new TextRun({ text: date, size: 24, font, rightToLeft: AR, color: '555555' })] }));
  kids.push(new Paragraph({ children: [new PageBreak()] }));

  for (const b of B) {
    if (b.t === 'h1') kids.push(h(b[lang], 1));
    else if (b.t === 'h2') kids.push(h(b[lang], 2));
    else if (b.t === 'p') kids.push(para(b[lang]));
    else if (b.t === 'ul') kids.push(...list(b[lang], false));
    else if (b.t === 'ol') kids.push(...list(b[lang], true));
    else if (b.t === 'tbl') kids.push(...table(b[lang]));
    else if (b.t === 'eq') b.n.forEach(n => kids.push(eqImg(n)));
    else if (b.t === 'fig') {
      kids.push(image(path.join(AS, AR ? 'figar-000.png' : 'fig_en.png'), 520));
      kids.push(para(AR ? 'الشكل 1: معمارية المنظومة — ثلاث عقد وثلاث طبقات تربطها شبكة Wi-Fi' : 'Figure 1: System architecture — three nodes and three layers linked by a Wi-Fi network', { align: AlignmentType.CENTER, bold: true, size: AR ? 21 : 19 }));
    } else if (b.t === 'pb') kids.push(new Paragraph({ children: [new PageBreak()] }));
    else if (b.t === 'refs') {
      REFS.forEach((r, i) => kids.push(new Paragraph({ children: [new TextRun({ text: `${i + 1}. ${r}`, size: 19, font: 'Arial' })], spacing: { after: 80 }, indent: { left: 360, hanging: 360 } })));
      kids.push(para(AR ? 'ملفات المشروع الداخلية: ملف مولّد التصميم البارامتري gen.py (V3.2)، وسكربت التحقق verify.py، وحزم الطباعة لكل برج، وصفحة الفريق التفاعلية.' : 'Internal project files: the parametric design generator gen.py (V3.2), the verification script verify.py, the print packages for each tower, and the interactive team page.'));
    }
  }

  const doc = new Document({
    creator: 'Muqtada', title,
    styles: { default: { document: { run: { font, size: SZ } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font, size: 34, bold: true }, paragraph: { spacing: { before: 360, after: 120 }, keepNext: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font, size: 28, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
      ] },
    numbering: { config: numRefs },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1300, left: 1440, right: 1440 } }, bidi: AR },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 20, font: 'Arial' })] })] }) },
      children: kids,
    }],
  });
  return doc;
}

(async () => {
  fs.mkdirSync('/home/claude/rb/out', { recursive: true });
  for (const lang of ['ar', 'en']) {
    const buf = await Packer.toBuffer(build(lang));
    fs.writeFileSync(`/home/claude/rb/out/Wireless-Towers-Research-${lang.toUpperCase()}.docx`, buf);
  }
  console.log('ok');
})();
