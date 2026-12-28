// Prepares the HTML of a table for narrow screens, where every row becomes a
// block. Each cell needs the text of its column for that. The roles are there
// because browsers forget that it is a table when CSS changes its display.

const roles: Record<string, string> = {
    thead: 'rowgroup',
    tbody: 'rowgroup',
    tr: 'row',
    td: 'cell',
};

function plainText(html: string): string {
    return html
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .replace(/"/g, '&quot;')
        .trim();
}

export function labelCells(html: string): string {
    if (/\s(?:row|col)span=/.test(html)) {
        throw new Error('Tables with joined cells have no clear columns');
    }

    const head = html.match(/<thead[\s\S]*?<\/thead>/)?.[0] ?? '';
    const headers = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(
        match => plainText(match[1]),
    );
    let column = -1;

    return html.replace(
        /<(thead|tbody|tr|td|th)\b([^>]*)>/g,
        (_, tag: string, attributes: string) => {
            if (tag === 'tr') {
                column = -1;
            }

            if (tag === 'td' || tag === 'th') {
                column += 1;
            }

            const role =
                roles[tag] ??
                (attributes.includes('"row"') ? 'rowheader' : 'columnheader');
            const label =
                tag === 'td' && headers[column]
                    ? ` data-label="${headers[column]}"`
                    : '';

            return `<${tag}${attributes} role="${role}"${label}>`;
        },
    );
}
