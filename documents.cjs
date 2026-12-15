const fs = require("node:fs");
const PDF = require("pdfkit");
const w = require("docx");

// One set of paragraphs drives the native Word and PDF renderers.
module.exports = async function buildCV(c, gh, links, file, domain) {
  const cv = c.cv,
    ink = "152C42",
    text = "293F50",
    accent = "08655F",
    muted = "486073",
    rule = "B7CBD0";
  const margin = 48;
  const pdf = new PDF({
    size: "A4",
    margin,
    info: { Title: c.name + " | Curriculum Vitae", Author: c.name },
  });
  pdf.pipe(fs.createWriteStream(file + ".pdf"));
  const width = pdf.page.width - 2 * margin;
  const blocks = [];
  let page = 1;
  const link = (label, url) => ({ label, url });
  function paragraph(value, opts = {}) {
    const {
      size = 12,
      color = text,
      bold = false,
      serif = false,
      before = 0,
      after = 0,
      leading = 4,
      heading,
      separator = false,
      keep = false,
    } = opts;
    const chunks = (Array.isArray(value) ? value : [value]).map((v) =>
      typeof v === "string" ? { label: v } : v,
    );
    const font = serif ? "Times-Bold" : bold ? "Helvetica-Bold" : "Helvetica";
    pdf.font(font).fontSize(size);
    let y = pdf.y + before;
    if (separator) {
      pdf
        .strokeColor("#" + rule)
        .lineWidth(0.75)
        .moveTo(margin, y)
        .lineTo(margin + width, y)
        .stroke();
      y += 7;
    }
    const children = [];
    let x = margin;
    chunks.forEach(({ label, url }, i) => {
      const shade = url ? accent : color;
      const run = new w.TextRun({
        text: label,
        font: serif ? "Georgia" : "Calibri",
        bold,
        size: size * 2,
        color: shade,
        underline: url ? { type: w.UnderlineType.SINGLE } : undefined,
      });
      children.push(
        url ? new w.ExternalHyperlink({ link: url, children: [run] }) : run,
      );
      const inline = chunks.length > 1;
      pdf.fillColor("#" + shade).text(label, x, y, {
        width: width,
        lineBreak: !inline,
        lineGap: leading,
        link: url,
        underline: !!url,
      });
      if (inline) {
        x += pdf.widthOfString(label);
        if (x > margin + width + 1)
          throw Error("CV line exceeds page width: " + label);
      }
    });
    pdf.x = margin;
    pdf.y =
      (chunks.length > 1 ? y + pdf.currentLineHeight() + leading : pdf.y) +
      after;
    blocks.push(
      new w.Paragraph({
        heading,
        keepNext: keep || !!heading,
        keepLines: true,
        spacing: {
          before: (before + (separator ? 5 : 0)) * 20,
          after: after * 20,
          line: Math.round((size * 1.12 + leading + 0.8) * 20),
          lineRule: w.LineRuleType.EXACT,
        },
        border: separator
          ? {
              top: {
                style: w.BorderStyle.SINGLE,
                size: 6,
                color: rule,
                space: 5,
              },
            }
          : undefined,
        children,
      }),
    );
  }
  function section(name) {
    paragraph(name.toUpperCase(), {
      size: 10,
      bold: true,
      color: accent,
      before: 23,
      after: 3,
      separator: true,
      heading: w.HeadingLevel.HEADING_1,
    });
  }
  function entry(name, detail) {
    paragraph(name, {
      bold: true,
      size: 12,
      color: ink,
      before: 13,
      after: 2,
      heading: w.HeadingLevel.HEADING_2,
    });
    paragraph(detail, { leading: 5, after: 4 });
  }
  function header(title, subtitle) {
    paragraph(title, {
      size: 27,
      serif: true,
      color: ink,
      leading: 6,
      heading: w.HeadingLevel.TITLE,
    });
    paragraph(subtitle, {
      size: 12,
      bold: true,
      color: accent,
      before: 2,
      after: 5,
    });
  }
  function check() {
    if (pdf.bufferedPageRange().start + 1 !== page || pdf.y > 785)
      throw Error("Check CV page " + page + " for overflow at " + pdf.y);
    console.log("CV page", page, "ends at", Math.round(pdf.y), "pt");
    pdf.save();
    pdf
      .strokeColor("#" + rule)
      .lineWidth(0.7)
      .moveTo(margin, 795)
      .lineTo(margin + width, 795)
      .stroke();
    pdf.page.margins.bottom = 0;
    pdf
      .font("Helvetica")
      .fontSize(9)
      .fillColor("#" + muted)
      .text(c.name, margin, 805, { lineBreak: false });
    pdf.text(page + "   /   2", margin, 805, { width, align: "right" });
    pdf.restore();
  }
  header(c.name, cv.focus + "   /   " + c.country);
  const contact = links.map(([t, u]) => link(t, u));
  contact.push(link(new URL(domain).hostname, domain));
  paragraph(
    contact.flatMap((item, i) => (i ? ["     |     ", item] : [item])),
    { size: 10.5, color: muted },
  );
  section("Profile");
  paragraph(cv.profile, { before: 4 });
  section("Education");
  entry(
    c.degree,
    "BSc CSIT   /   " +
      c.semester +
      " semester   /   Primary interest in artificial intelligence",
  );
  section("Skills");
  for (const [label, detail] of cv.skills) entry(label, detail);
  check();
  pdf.addPage();
  page++;
  blocks.push(
    new w.Paragraph({
      spacing: {
        before: 0,
        after: 0,
        line: 20,
        lineRule: w.LineRuleType.EXACT,
      },
      children: [new w.PageBreak()],
    }),
  );
  header("My Projects", c.name + "   /   " + c.country);
  for (const project of cv.projects) {
    const { title, repo, overview } = project;
    paragraph(title, {
      size: 16,
      bold: true,
      color: ink,
      before: 23,
      separator: true,
      after: 2,
      heading: w.HeadingLevel.HEADING_1,
    });
    paragraph(overview, { before: 3, after: 5, keep: true });
    const refs = [link("Source code", gh + "/" + repo)];
    if (repo === "My-Portfolio")
      refs.push("    /    ", link("Live website", domain));
    paragraph(refs, {
      size: 10.5,
      color: muted,
      bold: true,
      after: 6,
    });
  }
  section("Volunteering and activities");
  for (const [label, year, detail] of cv.activities)
    entry(label + (year ? "   /   " + year : ""), detail);
  if (c.certificates.length) {
    section("Certificates and recognition");
    for (const x of c.certificates)
      paragraph(link(x.title, new URL(x.file, domain).href));
  }
  check();
  pdf.end();
  const footer = new w.Footer({
    children: [
      new w.Paragraph({
        alignment: w.AlignmentType.RIGHT,
        children: [
          new w.TextRun({
            font: "Calibri",
            size: 18,
            color: muted,
            children: [
              c.name + "     /     ",
              w.PageNumber.CURRENT,
              " of ",
              w.PageNumber.TOTAL_PAGES,
            ],
          }),
        ],
      }),
    ],
  });
  const doc = new w.Document({
    creator: c.name,
    title: c.name + " | Curriculum Vitae",
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: {
              top: 940,
              bottom: 920,
              left: 960,
              right: 960,
              footer: 460,
            },
          },
        },
        footers: { default: footer },
        children: blocks,
      },
    ],
  });
  fs.writeFileSync(file + ".docx", await w.Packer.toBuffer(doc));
};
