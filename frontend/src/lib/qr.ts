/** An SVG path drawing every dark module ("1") of the rows, one unit each. */
export function cheminQr(rows: string[]): string {
  let d = '';
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === '1') d += `M${x} ${y}h1v1h-1z`;
  });
  return d;
}

/** The server's answer is a square of "0" and "1" rows, or it is not drawn. */
export function estUneGrille(rows: unknown): rows is string[] {
  return (
    Array.isArray(rows) &&
    rows.length > 0 &&
    rows.every((row) => typeof row === 'string' && row.length === rows.length && /^[01]+$/.test(row))
  );
}
