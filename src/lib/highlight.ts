const KEYWORDS = [
  "func", "return", "if", "for", "defer", "go", "var", "type", "struct", "string", "float32", "map", "nil",
  "true", "false", "break", "CREATE", "TABLE", "IF", "NOT", "EXISTS", "NULL", "DEFAULT", "PRIMARY", "KEY",
  "INDEX", "ENGINE", "ON", "UPDATE", "AUTO_INCREMENT", "INSERT", "INTO", "VALUES", "CHARSET", "BIGINT",
  "VARCHAR", "DATETIME",
];

const TOKEN = new RegExp(
  [
    "(\\/\\/[^\\n]*|--[^\\n]*)", // comments
    '("(?:[^"\\\\\\n]|\\\\.)*"|`[^`]*`)', // strings
    `\\b(${KEYWORDS.join("|")})\\b`, // keywords
    "\\b(\\d+(?:\\.\\d+)?)\\b", // numbers
  ].join("|"),
  "g",
);

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Tiny, dependency-free highlighter for the static code excerpts in case studies. */
export function highlight(source: string): string {
  let out = "";
  let last = 0;
  for (const m of source.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    out += escape(source.slice(last, i));
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : "n";
    out += `<span class="${cls}">${escape(m[0])}</span>`;
    last = i + m[0].length;
  }
  return out + escape(source.slice(last));
}
