import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveToolCategories } from '../src/js/config/tool-catalog.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGES_DIR = path.resolve(__dirname, '../src/pages');
const PARTIAL_PATH = path.resolve(
  __dirname,
  '../src/partials/tool-links-static.html'
);

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generate() {
  const categories = resolveToolCategories('/').map(({ name, tools }) => ({
    name,
    tools: tools.map((tool) => ({
      slug: tool.id,
      name: tool.name,
      subtitle: tool.subtitle,
    })),
  }));
  const existingPages = new Set(
    fs
      .readdirSync(PAGES_DIR)
      .filter((f) => f.endsWith('.html'))
      .map((f) => f.replace(/\.html$/, ''))
  );

  const seen = new Set();
  const lines = [];
  let toolCount = 0;
  for (const category of categories) {
    const tools = category.tools.filter(
      (t) => existingPages.has(t.slug) && !seen.has(t.slug)
    );
    if (tools.length === 0) continue;
    for (const t of tools) seen.add(t.slug);
    lines.push(
      `<div class="col-span-full mt-6 first:mt-0"><h2 class="text-lg font-semibold text-white">${escapeHtml(category.name)}</h2></div>`
    );
    for (const tool of tools) {
      toolCount++;
      lines.push(
        `<a href="/${tool.slug}" class="block bg-gray-800 p-4 rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors">` +
          `<h3 class="text-white font-semibold mb-1">${escapeHtml(tool.name)}</h3>` +
          `<p class="text-gray-400 text-sm">${escapeHtml(tool.subtitle)}</p>` +
          `</a>`
      );
    }
  }

  if (toolCount < 50) {
    console.error(
      `generate-static-tool-links: only ${toolCount} tools parsed from tools.ts — parser is likely out of sync with the config format`
    );
    process.exit(1);
  }

  fs.writeFileSync(PARTIAL_PATH, lines.join('\n') + '\n');
  console.log(
    `Static tool links: ${toolCount} tools in ${categories.length} categories -> src/partials/tool-links-static.html`
  );
}

generate();
