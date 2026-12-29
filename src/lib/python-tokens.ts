export type PythonTokenKind = "keyword" | "comment" | "text";

export interface PythonToken {
  kind: PythonTokenKind;
  text: string;
}

// In order: a comment, a keyword, or a name being defined or called.
const HIGHLIGHT =
  /(#.*$)|\b(?:def|return|if|elif|else|for|in|with|and|or|not|import|from|class)\b|\b[A-Za-z_]\w*(?=\()/g;

/**
 * Splits one line of Python into the three colours the code tiles use. It runs
 * on the server and only covers what the two tiles contain (no string literals).
 */
export function tokenizePython(line: string): PythonToken[] {
  const tokens: PythonToken[] = [];
  let end = 0;
  for (const match of line.matchAll(HIGHLIGHT)) {
    if (match.index > end) {
      tokens.push({ kind: "text", text: line.slice(end, match.index) });
    }
    tokens.push({ kind: match[1] ? "comment" : "keyword", text: match[0] });
    end = match.index + match[0].length;
  }
  if (end < line.length) tokens.push({ kind: "text", text: line.slice(end) });
  return tokens;
}
