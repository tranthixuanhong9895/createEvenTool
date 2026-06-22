#!/usr/bin/env node
/**
 * office2md — Convert Office files to Markdown (pure Node, no Python).
 *
 * Usage:
 *   node office2md.js <input-file> [output.md]
 *
 * Supported: .docx (Word), .xlsx/.xls (Excel), .pptx (PowerPoint).
 * If output is omitted, writes <input>.md next to the source and prints the path.
 * Always prints the resulting Markdown to stdout as well.
 */
const fs = require("fs");
const path = require("path");

async function docxToMd(file) {
  const mammoth = require("mammoth");
  const TurndownService = require("turndown");
  const { value: html } = await mammoth.convertToHtml({ path: file });
  const td = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
  return td.turndown(html);
}

function xlsxToMd(file) {
  const XLSX = require("xlsx");
  const wb = XLSX.readFile(file);
  const out = [];
  for (const name of wb.SheetNames) {
    const ws = wb.Sheets[name];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, blankrows: false, defval: "" });
    out.push(`## ${name}\n`);
    if (!rows.length) {
      out.push("_(sheet trống)_\n");
      continue;
    }
    const width = Math.max(...rows.map((r) => r.length));
    const norm = rows.map((r) => {
      const cells = [];
      for (let i = 0; i < width; i++) cells.push(String(r[i] ?? "").replace(/\|/g, "\\|").replace(/\n/g, " "));
      return cells;
    });
    const [head, ...body] = norm;
    out.push(`| ${head.join(" | ")} |`);
    out.push(`| ${head.map(() => "---").join(" | ")} |`);
    for (const r of body) out.push(`| ${r.join(" | ")} |`);
    out.push("");
  }
  return out.join("\n");
}

async function pptxToMd(file) {
  const officeParser = require("officeparser");
  const text = await officeParser.parseOfficeAsync(file);
  return String(text || "").trim();
}

async function main() {
  const [, , input, output] = process.argv;
  if (!input) {
    console.error("Usage: node office2md.js <input-file> [output.md]");
    process.exit(2);
  }
  if (!fs.existsSync(input)) {
    console.error(`File không tồn tại: ${input}`);
    process.exit(1);
  }
  const ext = path.extname(input).toLowerCase();
  let md;
  if (ext === ".docx") md = await docxToMd(input);
  else if (ext === ".xlsx" || ext === ".xls") md = xlsxToMd(input);
  else if (ext === ".pptx") md = await pptxToMd(input);
  else {
    console.error(`Định dạng chưa hỗ trợ: ${ext} (chỉ .docx/.xlsx/.xls/.pptx)`);
    process.exit(1);
  }

  const title = `# ${path.basename(input)}\n\n`;
  const content = title + md.trim() + "\n";
  const outPath = output || input.replace(new RegExp(`${ext.replace(".", "\\.")}$`, "i"), ".md");
  fs.writeFileSync(outPath, content, "utf8");
  console.error(`✓ Đã ghi: ${outPath}`);
  process.stdout.write(content);
}

main().catch((e) => {
  console.error(e && e.stack ? e.stack : String(e));
  process.exit(1);
});
