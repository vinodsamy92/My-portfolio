import { writeFileSync } from 'node:fs'

const lines = [
  'Vinoth Periyasamy',
  'PLACEHOLDER RESUME',
  'Replace public/resume.pdf with the real curriculum vitae.',
  'This file exists so /resume.pdf resolves. It is not a CV.',
]

function escapePdf(value) {
  return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

const commands = ['BT', '/F1 20 Tf', '72 720 Td', `(${escapePdf(lines[0])}) Tj`, '/F1 12 Tf']
for (const line of lines.slice(1)) {
  commands.push(`0 -24 Td (${escapePdf(line)}) Tj`)
}
commands.push('ET')
const stream = commands.join('\n')

const objects = [
  '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
  '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
  '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
  `4 0 obj\n<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream\nendobj\n`,
  '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
]

let body = '%PDF-1.4\n'
const offsets = [0]
for (const object of objects) {
  offsets.push(Buffer.byteLength(body))
  body += object
}
const xrefAt = Buffer.byteLength(body)
let xref = 'xref\n0 6\n0000000000 65535 f \n'
for (let index = 1; index <= 5; index += 1) {
  xref += `${String(offsets[index]).padStart(10, '0')} 00000 n \n`
}
const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`
writeFileSync(new URL('../public/resume.pdf', import.meta.url), body + xref + trailer)
