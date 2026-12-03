import { describe, expect, it } from 'vitest';
import { searchTools } from '../acro/catalog';
import { categories } from '../js/config/tools';
import { resolveToolCategories } from '../js/config/tool-catalog.mjs';

describe('canonical tool catalog', () => {
  it('preserves the seven category layouts and all 118 unique tools', () => {
    const resolved = resolveToolCategories('/');
    expect(resolved.map((category) => [category.name, category.tools.length])).toEqual([["Popular Tools",13],["Edit & Annotate",21],["Convert to PDF",33],["Convert from PDF",16],["Organize & Manage",28],["Optimize & Repair",10],["Secure PDF",9]]);
    expect(new Set(resolved.flatMap((category) => category.tools.map((tool) => tool.id))).size).toBe(118);
    expect(resolved.flatMap((category) => category.tools).length).toBe(130);
  });

  it('preserves repeated placements and intentional category copy overrides', () => {
    const resolved = resolveToolCategories('/');
    const popular = resolved[0].tools;
    const organize = resolved.find((category) => category.name === 'Organize & Manage')!;
    expect(popular.find((tool) => tool.id === 'organize-pdf')?.name).toBe('Duplicate & Organize');
    expect(organize.tools.find((tool) => tool.id === 'organize-pdf')?.name).toBe('Organize & Duplicate');
    expect(popular.find((tool) => tool.id === 'merge-pdf')?.subtitle).toBe('Combine multiple PDFs into one file. Preserves Bookmarks.');
    expect(organize.tools.find((tool) => tool.id === 'merge-pdf')?.subtitle).toBe('Combine multiple PDFs into one file.');
  });

  it('resolves runtime and deployment paths from the same authority', () => {
    expect(categories).toEqual(resolveToolCategories(import.meta.env.BASE_URL));
    const nested = resolveToolCategories('/nested/')[0].tools[0];
    expect(nested.href).toBe('/nested/edit-pdf-text.html');
    expect(nested.id).toBe('edit-pdf-text');
  });
});

describe('workspace catalogue search', () => {
  it('preserves unique tool identities and preferred order', () => {
    const all = searchTools('');
    expect(all[0].id).toBe('edit-pdf-text');
    expect(new Set(all.map((tool) => tool.id)).size).toBe(all.length);
    expect(searchTools('   ')).toEqual(all);
  });

  it('matches aliases and descriptions without case or whitespace sensitivity', () => {
    expect(searchTools('  EDIT A PDF  ')[0]?.id).toBe('edit-pdf-text');
    expect(searchTools('combine multiple pdfs').some((tool) => tool.id === 'merge-pdf')).toBe(true);
    expect(searchTools('no-such-tool-xyz')).toEqual([]);
  });
});
