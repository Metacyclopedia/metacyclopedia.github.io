import { expect, test } from 'bun:test';
import { labelCells } from '../src/lib/table';

const head = '<thead><tr><th scope="col">Byte</th><th scope="col">What <b>is</b> "it"</th></tr></thead>';

test('every cell gets the text of its own column', () => {
    const html = labelCells(
        `${head}<tbody><tr id="a"><td>1</td><td class="b">x</td></tr><tr><td>2</td><td></td></tr></tbody>`,
    );
    expect(html).toContain(
        '<tr id="a" role="row"><td role="cell" data-label="Byte">1</td><td class="b" role="cell" data-label="What is &quot;it&quot;">x</td></tr>',
    );
    expect(html).toContain(
        '<td role="cell" data-label="Byte">2</td><td role="cell" data-label="What is &quot;it&quot;"></td>',
    );
});

test('the heading of a row counts as a column', () => {
    const html = labelCells(
        `${head}<tbody><tr><th scope="row">1</th><td>x</td></tr></tbody>`,
    );
    expect(html).toContain('<th scope="row" role="rowheader">1</th>');
    expect(html).toContain('data-label="What is &quot;it&quot;">x</td>');
});

test('a table without a head has no labels', () => {
    expect(labelCells('<tbody><tr><td>x</td></tr></tbody>')).toBe(
        '<tbody role="rowgroup"><tr role="row"><td role="cell">x</td></tr></tbody>',
    );
});

test('joined cells are refused, because the columns would shift', () => {
    expect(() => labelCells('<tr><td rowspan="2">x</td></tr>')).toThrow();
});
