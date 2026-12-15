module.exports = function (c, gh, links, file, domain) {
  const PDF = require("pdfkit"),
    w = require("docx"),
    fs = require("fs"),
    pdf = new PDF({ size: "A4", margin: 48 });
  pdf.pipe(fs.createWriteStream(file + ".pdf"));
  const blocks = [],
    f = c.featured;
  function line(text, size = 11, url, space = 5) {
    const color = url ? "146499" : size === 16 ? "215D84" : "162B40";
    const bold = size > 11;
    const run = new w.TextRun({
      text,
      size: size * 2,
      font: "Calibri",
      bold,
      color,
      underline: url ? {} : undefined,
    });
    blocks.push(
      new w.Paragraph({
        heading:
          size === 16
            ? w.HeadingLevel.HEADING_1
            : size === 12
              ? w.HeadingLevel.HEADING_2
              : undefined,
        spacing: { before: space * 20, after: 40, line: 284 },
        children: url
          ? [new w.ExternalHyperlink({ link: url, children: [run] })]
          : [run],
      }),
    );
    pdf.y += space;
    pdf
      .fillColor("#" + color)
      .font(bold ? "Helvetica-Bold" : "Helvetica")
      .fontSize(size)
      .text(text, { lineGap: 2, link: url, underline: !!url });
  }
  function heading(t) {
    line(t, 16, null, 16);
  }
  line(c.name, 25);
  line(c.role, 12);
  for (const [t, u] of links)
    line(t === "GitHub" || t === "LinkedIn" ? u : t, 11, u);
  line(domain, 11, domain);
  heading("Profile");
  c.intro.forEach((t) => line(t));
  heading("Education");
  line(c.degree, 12);
  line(`${c.country}  /  Undergraduate, ${c.semester} semester`);
  heading("Skills and interests");
  for (const [t, s] of Object.entries(c.skills)) {
    line(t, 12);
    line(s);
  }
  pdf.addPage();
  blocks.push(new w.Paragraph({ children: [new w.PageBreak()] }));
  line("Featured project", 16);
  line(f.name + "  /  " + f.tag, 12, gh + "/" + f.name);
  line(f.description + " " + f.features);
  line("Project stack: " + f.stack);
  heading("Other projects");
  for (const [n, t, k, l, d] of c.projects) {
    line(t + (l ? "  /  " + l : ""), 12, gh + "/" + n);
    line(d);
  }
  heading("Experience and volunteering");
  for (const [t, d] of c.experience) {
    line(t, 12);
    line(d);
  }
  if (c.certificates.length) {
    heading("Certificates and recognition");
    for (const x of c.certificates)
      line(x.title, 11, new URL(x.file, domain).href);
  }
  pdf.end();
  const doc = new w.Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 860, bottom: 860, left: 960, right: 960 },
          },
        },
        children: blocks,
      },
    ],
  });
  w.Packer.toBuffer(doc).then((b) => fs.writeFileSync(file + ".docx", b));
};
