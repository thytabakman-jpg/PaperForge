// Canonical tool metadata and ordered category placements.
// Category-specific copy is an explicit override rather than a second definition.
/** @typedef {{name: string, icon: string, subtitle: string}} ToolMetadata */
/** @typedef {string | ({slug: string} & Partial<ToolMetadata>)} Placement */

/** @type {Record<string, ToolMetadata>} */
const toolDefinitions = {
  "edit-pdf-text": {
    "name": "Edit PDF Text",
    "icon": "ph-cursor-text",
    "subtitle": "Click any paragraph and edit it in place with live reflow, fonts, and styling."
  },
  "pdf-workflow": {
    "name": "PDF Workflow Builder",
    "icon": "ph-tree-structure",
    "subtitle": "Build custom PDF processing pipelines with a visual node editor."
  },
  "pdf-multi-tool": {
    "name": "PDF Multi Tool",
    "icon": "ph-pencil-ruler",
    "subtitle": "Full-featured PDF editor with page management."
  },
  "merge-pdf": {
    "name": "Merge PDF",
    "icon": "ph-browsers",
    "subtitle": "Combine multiple PDFs into one file."
  },
  "split-pdf": {
    "name": "Split PDF",
    "icon": "ph-scissors",
    "subtitle": "Extract a range of pages into a new PDF."
  },
  "compress-pdf": {
    "name": "Compress PDF",
    "icon": "ph-lightning",
    "subtitle": "Reduce the file size of your PDF."
  },
  "edit-pdf": {
    "name": "PDF Editor",
    "icon": "ph-pencil-simple",
    "subtitle": "Annotate, highlight, redact, comment, add shapes/images, search, and view PDFs."
  },
  "jpg-to-pdf": {
    "name": "JPG to PDF",
    "icon": "ph-file-jpg",
    "subtitle": "Create a PDF from one or more JPG images."
  },
  "sign-pdf": {
    "name": "Sign PDF",
    "icon": "ph-pen-nib",
    "subtitle": "Draw, type, or upload your signature."
  },
  "crop-pdf": {
    "name": "Crop PDF",
    "icon": "ph-crop",
    "subtitle": "Trim the margins of every page in your PDF."
  },
  "extract-pages": {
    "name": "Extract Pages",
    "icon": "ph-squares-four",
    "subtitle": "Save a selection of pages as new files."
  },
  "organize-pdf": {
    "name": "Organize & Duplicate",
    "icon": "ph-files",
    "subtitle": "Duplicate, reorder, and delete pages."
  },
  "delete-pages": {
    "name": "Delete Pages",
    "icon": "ph-trash",
    "subtitle": "Remove specific pages from your document."
  },
  "bookmark": {
    "name": "Edit Bookmarks",
    "icon": "ph-bookmark",
    "subtitle": "Add, edit, import, delete and extract PDF bookmarks."
  },
  "table-of-contents": {
    "name": "Table of Contents",
    "icon": "ph-list",
    "subtitle": "Generate a table of contents page from PDF bookmarks."
  },
  "page-numbers": {
    "name": "Page Numbers",
    "icon": "ph-list-numbers",
    "subtitle": "Insert page numbers into your document."
  },
  "add-page-labels": {
    "name": "Add Page Labels",
    "icon": "ph-text-aa",
    "subtitle": "Apply PDF page labels with Roman numerals, prefixes, and custom starts."
  },
  "bates-numbering": {
    "name": "Bates Numbering",
    "icon": "ph-hash",
    "subtitle": "Add sequential Bates numbers across one or more PDF files."
  },
  "add-watermark": {
    "name": "Add Watermark",
    "icon": "ph-drop",
    "subtitle": "Stamp text or an image over your PDF pages."
  },
  "header-footer": {
    "name": "Header & Footer",
    "icon": "ph-paragraph",
    "subtitle": "Add text to the top and bottom of pages."
  },
  "invert-colors": {
    "name": "Invert Colors",
    "icon": "ph-circle-half",
    "subtitle": "Create a \"dark mode\" version of your PDF."
  },
  "scanner-effect": {
    "name": "Scanner Effect",
    "icon": "ph-scan",
    "subtitle": "Make your PDF look like a scanned document."
  },
  "adjust-colors": {
    "name": "Adjust Colors",
    "icon": "ph-sliders-horizontal",
    "subtitle": "Fine-tune brightness, contrast, saturation and more."
  },
  "background-color": {
    "name": "Background Color",
    "icon": "ph-palette",
    "subtitle": "Change the background color of your PDF."
  },
  "text-color": {
    "name": "Change Text Color",
    "icon": "ph-eyedropper",
    "subtitle": "Change the color of text in your PDF."
  },
  "add-stamps": {
    "name": "Add Stamps",
    "icon": "ph-stamp",
    "subtitle": "Add image stamps to your PDF using the annotation toolbar."
  },
  "remove-annotations": {
    "name": "Remove Annotations",
    "icon": "ph-eraser",
    "subtitle": "Strip comments, highlights, and links."
  },
  "form-filler": {
    "name": "PDF Form Filler",
    "icon": "ph-pencil-line",
    "subtitle": "Fill in forms directly in the browser. Also supports XFA forms."
  },
  "form-creator": {
    "name": "Create PDF Form",
    "icon": "ph-file-plus",
    "subtitle": "Create fillable PDF forms with drag-and-drop text fields."
  },
  "remove-blank-pages": {
    "name": "Remove Blank Pages",
    "icon": "ph-file-minus",
    "subtitle": "Automatically detect and delete blank pages."
  },
  "image-to-pdf": {
    "name": "Images to PDF",
    "icon": "ph-images",
    "subtitle": "Convert JPG, PNG, BMP, GIF, TIFF, PNM, PGM, PBM, PPM, PAM, JXR, JPX, JP2, PSD, SVG, HEIC, WebP to PDF."
  },
  "png-to-pdf": {
    "name": "PNG to PDF",
    "icon": "ph-file-png",
    "subtitle": "Create a PDF from one or more PNG images."
  },
  "webp-to-pdf": {
    "name": "WebP to PDF",
    "icon": "ph-image",
    "subtitle": "Create a PDF from one or more WebP images."
  },
  "svg-to-pdf": {
    "name": "SVG to PDF",
    "icon": "ph-file-svg",
    "subtitle": "Create a PDF from one or more SVG images."
  },
  "bmp-to-pdf": {
    "name": "BMP to PDF",
    "icon": "ph-image",
    "subtitle": "Create a PDF from one or more BMP images."
  },
  "heic-to-pdf": {
    "name": "HEIC to PDF",
    "icon": "ph-device-mobile",
    "subtitle": "Create a PDF from one or more HEIC images."
  },
  "tiff-to-pdf": {
    "name": "TIFF to PDF",
    "icon": "ph-image",
    "subtitle": "Create a PDF from one or more TIFF images."
  },
  "txt-to-pdf": {
    "name": "Text to PDF",
    "icon": "ph-text-t",
    "subtitle": "Convert a plain text file into a PDF."
  },
  "markdown-to-pdf": {
    "name": "Markdown to PDF",
    "icon": "ph-markdown-logo",
    "subtitle": "Convert Markdown to PDF with live preview and syntax highlighting."
  },
  "json-to-pdf": {
    "name": "JSON to PDF",
    "icon": "ph-file-code",
    "subtitle": "Convert JSON files to PDF format."
  },
  "odt-to-pdf": {
    "name": "ODT to PDF",
    "icon": "ph-file",
    "subtitle": "Convert ODT (OpenDocument Text) files to PDF."
  },
  "csv-to-pdf": {
    "name": "CSV to PDF",
    "icon": "ph-file-csv",
    "subtitle": "Convert CSV (Comma-Separated Values) spreadsheets to PDF."
  },
  "rtf-to-pdf": {
    "name": "RTF to PDF",
    "icon": "ph-file-text",
    "subtitle": "Convert RTF (Rich Text Format) documents to PDF."
  },
  "word-to-pdf": {
    "name": "Word to PDF",
    "icon": "ph-microsoft-word-logo",
    "subtitle": "Convert Word documents (DOCX, DOC, ODT) to PDF."
  },
  "excel-to-pdf": {
    "name": "Excel to PDF",
    "icon": "ph-microsoft-excel-logo",
    "subtitle": "Convert Excel spreadsheets (XLSX, XLS, ODS) to PDF."
  },
  "powerpoint-to-pdf": {
    "name": "PowerPoint to PDF",
    "icon": "ph-microsoft-powerpoint-logo",
    "subtitle": "Convert PowerPoint presentations (PPTX, PPT, ODP) to PDF."
  },
  "xps-to-pdf": {
    "name": "XPS to PDF",
    "icon": "ph-scan",
    "subtitle": "Convert XPS/OXPS documents to PDF."
  },
  "mobi-to-pdf": {
    "name": "MOBI to PDF",
    "icon": "ph-book-open-text",
    "subtitle": "Convert MOBI e-books to PDF."
  },
  "epub-to-pdf": {
    "name": "EPUB to PDF",
    "icon": "ph-book-open-text",
    "subtitle": "Convert EPUB e-books to PDF."
  },
  "fb2-to-pdf": {
    "name": "FB2 to PDF",
    "icon": "ph-book-bookmark",
    "subtitle": "Convert FictionBook (FB2) e-books to PDF."
  },
  "cbz-to-pdf": {
    "name": "CBZ to PDF",
    "icon": "ph-book-open",
    "subtitle": "Convert comic book archives (CBZ/CBR) to PDF."
  },
  "wpd-to-pdf": {
    "name": "WPD to PDF",
    "icon": "ph-file-text",
    "subtitle": "Convert WordPerfect documents (WPD) to PDF."
  },
  "wps-to-pdf": {
    "name": "WPS to PDF",
    "icon": "ph-file-text",
    "subtitle": "Convert WPS Office documents to PDF."
  },
  "xml-to-pdf": {
    "name": "XML to PDF",
    "icon": "ph-file-code",
    "subtitle": "Convert XML documents to PDF."
  },
  "pages-to-pdf": {
    "name": "Pages to PDF",
    "icon": "ph-file-text",
    "subtitle": "Convert Apple Pages documents to PDF."
  },
  "odg-to-pdf": {
    "name": "ODG to PDF",
    "icon": "ph-image",
    "subtitle": "Convert OpenDocument Graphics (ODG) to PDF."
  },
  "ods-to-pdf": {
    "name": "ODS to PDF",
    "icon": "ph-table",
    "subtitle": "Convert OpenDocument Spreadsheet (ODS) to PDF."
  },
  "odp-to-pdf": {
    "name": "ODP to PDF",
    "icon": "ph-presentation",
    "subtitle": "Convert OpenDocument Presentation (ODP) to PDF."
  },
  "pub-to-pdf": {
    "name": "PUB to PDF",
    "icon": "ph-book-open",
    "subtitle": "Convert Microsoft Publisher (PUB) to PDF."
  },
  "vsd-to-pdf": {
    "name": "VSD to PDF",
    "icon": "ph-git-branch",
    "subtitle": "Convert Microsoft Visio (VSD, VSDX) to PDF."
  },
  "psd-to-pdf": {
    "name": "PSD to PDF",
    "icon": "ph-image",
    "subtitle": "Convert Adobe Photoshop (PSD) files to PDF. Multiple files supported."
  },
  "email-to-pdf": {
    "name": "Email to PDF",
    "icon": "ph-envelope",
    "subtitle": "Convert email files (EML, MSG) to PDF format."
  },
  "pdf-to-jpg": {
    "name": "PDF to JPG",
    "icon": "ph-file-image",
    "subtitle": "Convert each PDF page into a JPG image."
  },
  "pdf-to-png": {
    "name": "PDF to PNG",
    "icon": "ph-file-image",
    "subtitle": "Convert each PDF page into a PNG image."
  },
  "pdf-to-webp": {
    "name": "PDF to WebP",
    "icon": "ph-file-image",
    "subtitle": "Convert each PDF page into a WebP image."
  },
  "pdf-to-bmp": {
    "name": "PDF to BMP",
    "icon": "ph-file-image",
    "subtitle": "Convert each PDF page into a BMP image."
  },
  "pdf-to-tiff": {
    "name": "PDF to TIFF",
    "icon": "ph-file-image",
    "subtitle": "Convert each PDF page into a TIFF image."
  },
  "pdf-to-cbz": {
    "name": "PDF to CBZ",
    "icon": "ph-book-open",
    "subtitle": "Convert a PDF into a CBZ (Comic Book Archive) file for comic readers."
  },
  "pdf-to-svg": {
    "name": "PDF to SVG",
    "icon": "ph-file-code",
    "subtitle": "Convert each PDF page into a scalable vector graphic."
  },
  "pdf-to-csv": {
    "name": "PDF to CSV",
    "icon": "ph-file-csv",
    "subtitle": "Extract tables from PDF and convert to CSV format."
  },
  "pdf-to-excel": {
    "name": "PDF to Excel",
    "icon": "ph-microsoft-excel-logo",
    "subtitle": "Extract tables from PDF and convert to Excel (XLSX)."
  },
  "pdf-to-greyscale": {
    "name": "PDF to Greyscale",
    "icon": "ph-palette",
    "subtitle": "Convert all colors to black and white."
  },
  "pdf-to-json": {
    "name": "PDF to JSON",
    "icon": "ph-file-code",
    "subtitle": "Convert PDF files to JSON format."
  },
  "pdf-to-word": {
    "name": "PDF to Word",
    "icon": "ph-microsoft-word-logo",
    "subtitle": "Convert PDF files to editable Word documents."
  },
  "extract-images": {
    "name": "Extract Images",
    "icon": "ph-download-simple",
    "subtitle": "Extract all embedded images from your PDF files."
  },
  "pdf-to-markdown": {
    "name": "PDF to Markdown",
    "icon": "ph-markdown-logo",
    "subtitle": "Convert PDF text and tables to Markdown format."
  },
  "prepare-pdf-for-ai": {
    "name": "Prepare PDF for AI",
    "icon": "ph-sparkle",
    "subtitle": "Extract PDF content as LlamaIndex JSON for RAG/LLM pipelines."
  },
  "pdf-to-text": {
    "name": "PDF to Text",
    "icon": "ph-text-aa",
    "subtitle": "Extract text from PDF files and save as plain text (.txt)."
  },
  "ocr-pdf": {
    "name": "OCR PDF",
    "icon": "ph-barcode",
    "subtitle": "Make a PDF searchable and copyable."
  },
  "alternate-merge": {
    "name": "Alternate & Mix Pages",
    "icon": "ph-shuffle",
    "subtitle": "Merge PDFs by alternating pages from each PDF. Preserves Bookmarks."
  },
  "duplex-collate": {
    "name": "Duplex Collate",
    "icon": "ph-arrows-vertical",
    "subtitle": "Reorder front/back scan blocks into collated page order in one PDF."
  },
  "overlay-pdf": {
    "name": "PDF Overlay",
    "icon": "ph-stack-simple",
    "subtitle": "Overlay or underlay pages from one PDF onto another."
  },
  "add-attachments": {
    "name": "Add Attachments",
    "icon": "ph-paperclip",
    "subtitle": "Embed one or more files into your PDF."
  },
  "extract-attachments": {
    "name": "Extract Attachments",
    "icon": "ph-download",
    "subtitle": "Extract all embedded files from PDF(s) as a ZIP."
  },
  "edit-attachments": {
    "name": "Edit Attachments",
    "icon": "ph-paperclip-horizontal",
    "subtitle": "View or remove attachments in your PDF."
  },
  "pdf-layers": {
    "name": "PDF OCG",
    "icon": "ph-stack-simple",
    "subtitle": "View, toggle, add, and delete OCG layers in your PDF."
  },
  "extract-tables": {
    "name": "Extract Tables",
    "icon": "ph-table",
    "subtitle": "Extract tables from PDFs as CSV, JSON, or Markdown."
  },
  "divide-pages": {
    "name": "Divide Pages",
    "icon": "ph-columns",
    "subtitle": "Divide pages horizontally or vertically."
  },
  "add-blank-page": {
    "name": "Add Blank Page",
    "icon": "ph-file-plus",
    "subtitle": "Insert an empty page anywhere in your PDF."
  },
  "reverse-pages": {
    "name": "Reverse Pages",
    "icon": "ph-sort-descending",
    "subtitle": "Flip the order of all pages in your document."
  },
  "rotate-pdf": {
    "name": "Rotate PDF",
    "icon": "ph-arrow-clockwise",
    "subtitle": "Turn pages in 90-degree increments."
  },
  "rotate-custom": {
    "name": "Rotate by Custom Degrees",
    "icon": "ph-arrows-clockwise",
    "subtitle": "Rotate pages by any custom angle."
  },
  "n-up-pdf": {
    "name": "N-Up PDF",
    "icon": "ph-squares-four",
    "subtitle": "Arrange multiple pages onto a single sheet."
  },
  "pdf-booklet": {
    "name": "PDF Booklet",
    "icon": "ph-book-open",
    "subtitle": "Rearrange pages for double-sided booklet printing."
  },
  "combine-single-page": {
    "name": "Combine to Single Page",
    "icon": "ph-arrows-out-line-vertical",
    "subtitle": "Stitch all pages into one continuous scroll."
  },
  "view-metadata": {
    "name": "View Metadata",
    "icon": "ph-info",
    "subtitle": "Inspect the hidden properties of your PDF."
  },
  "edit-metadata": {
    "name": "Edit Metadata",
    "icon": "ph-file-code",
    "subtitle": "Change the author, title, and other properties."
  },
  "pdf-to-zip": {
    "name": "PDFs to ZIP",
    "icon": "ph-file-zip",
    "subtitle": "Package multiple PDF files into a ZIP archive."
  },
  "compare-pdfs": {
    "name": "Compare PDFs",
    "icon": "ph-git-diff",
    "subtitle": "Compare two PDFs side by side."
  },
  "posterize-pdf": {
    "name": "Posterize PDF",
    "icon": "ph-notepad",
    "subtitle": "Split a large page into multiple smaller pages."
  },
  "pdf-to-pdfa": {
    "name": "PDF to PDF/A",
    "icon": "ph-archive",
    "subtitle": "Convert PDF to PDF/A for long-term archiving."
  },
  "fix-page-size": {
    "name": "Fix Page Size",
    "icon": "ph-ruler",
    "subtitle": "Standardize all pages to a uniform size."
  },
  "linearize-pdf": {
    "name": "Linearize PDF",
    "icon": "ph-gauge",
    "subtitle": "Optimize PDF for fast web viewing."
  },
  "page-dimensions": {
    "name": "Page Dimensions",
    "icon": "ph-ruler",
    "subtitle": "Analyze page size, orientation, and units."
  },
  "remove-restrictions": {
    "name": "Remove Restrictions",
    "icon": "ph-link-break",
    "subtitle": "Remove password protection and security restrictions associated with digitally signed PDF files."
  },
  "repair-pdf": {
    "name": "Repair PDF",
    "icon": "ph-wrench",
    "subtitle": "Recover data from corrupted or damaged PDF files."
  },
  "rasterize-pdf": {
    "name": "Rasterize PDF",
    "icon": "ph-image",
    "subtitle": "Convert PDF to image-based PDF. Flatten layers and remove selectable text."
  },
  "deskew-pdf": {
    "name": "Deskew PDF",
    "icon": "ph-perspective",
    "subtitle": "Automatically straighten tilted scanned pages using OpenCV."
  },
  "font-to-outline": {
    "name": "Font to Outline",
    "icon": "ph-text-outdent",
    "subtitle": "Convert all fonts to vector outlines for consistent rendering."
  },
  "protect-pdf": {
    "name": "Protect PDF",
    "icon": "ph-lock",
    "subtitle": "Password protect a PDF with strong AES encryption."
  },
  "sanitize-pdf": {
    "name": "Sanitize PDF",
    "icon": "ph-broom",
    "subtitle": "Remove metadata, annotations, scripts, and more."
  },
  "unlock-pdf": {
    "name": "Unlock PDF",
    "icon": "ph-lock-open",
    "subtitle": "Remove the password from a PDF so it opens freely."
  },
  "flatten-pdf": {
    "name": "Flatten PDF",
    "icon": "ph-stack",
    "subtitle": "Make form fields and annotations non-editable."
  },
  "remove-metadata": {
    "name": "Remove Metadata",
    "icon": "ph-file-x",
    "subtitle": "Strip hidden data from your PDF."
  },
  "change-permissions": {
    "name": "Change Permissions",
    "icon": "ph-shield-check",
    "subtitle": "Set or change user permissions on a PDF."
  },
  "digital-sign-pdf": {
    "name": "Digital Signature",
    "icon": "ph-certificate",
    "subtitle": "Add a cryptographic digital signature using X.509 certificates."
  },
  "validate-signature-pdf": {
    "name": "Validate Signature",
    "icon": "ph-seal-check",
    "subtitle": "Verify digital signatures and view certificate details."
  },
  "timestamp-pdf": {
    "name": "Timestamp PDF",
    "icon": "ph-clock",
    "subtitle": "Add an RFC 3161 document timestamp using a trusted TSA server."
  }
};

/** @type {{name: string, tools: Placement[]}[]} */
const categoryLayout = [
  {
    "name": "Popular Tools",
    "tools": [
      "edit-pdf-text",
      "pdf-workflow",
      {
        "slug": "pdf-multi-tool",
        "subtitle": "Merge, Split, Organize, Delete, Rotate, Add Blank Pages, Extract and Duplicate in a unified interface."
      },
      {
        "slug": "merge-pdf",
        "subtitle": "Combine multiple PDFs into one file. Preserves Bookmarks."
      },
      "split-pdf",
      "compress-pdf",
      "edit-pdf",
      "jpg-to-pdf",
      "sign-pdf",
      "crop-pdf",
      "extract-pages",
      {
        "slug": "organize-pdf",
        "name": "Duplicate & Organize"
      },
      "delete-pages"
    ]
  },
  {
    "name": "Edit & Annotate",
    "tools": [
      "edit-pdf",
      "edit-pdf-text",
      "bookmark",
      "table-of-contents",
      "page-numbers",
      "add-page-labels",
      "bates-numbering",
      "add-watermark",
      "header-footer",
      "invert-colors",
      "scanner-effect",
      "adjust-colors",
      "background-color",
      "text-color",
      "sign-pdf",
      "add-stamps",
      "remove-annotations",
      "crop-pdf",
      "form-filler",
      "form-creator",
      "remove-blank-pages"
    ]
  },
  {
    "name": "Convert to PDF",
    "tools": [
      "image-to-pdf",
      "jpg-to-pdf",
      "png-to-pdf",
      "webp-to-pdf",
      "svg-to-pdf",
      "bmp-to-pdf",
      "heic-to-pdf",
      "tiff-to-pdf",
      "txt-to-pdf",
      "markdown-to-pdf",
      "json-to-pdf",
      "odt-to-pdf",
      "csv-to-pdf",
      "rtf-to-pdf",
      "word-to-pdf",
      "excel-to-pdf",
      "powerpoint-to-pdf",
      "xps-to-pdf",
      "mobi-to-pdf",
      "epub-to-pdf",
      "fb2-to-pdf",
      "cbz-to-pdf",
      "wpd-to-pdf",
      "wps-to-pdf",
      "xml-to-pdf",
      "pages-to-pdf",
      "odg-to-pdf",
      "ods-to-pdf",
      "odp-to-pdf",
      "pub-to-pdf",
      "vsd-to-pdf",
      "psd-to-pdf",
      "email-to-pdf"
    ]
  },
  {
    "name": "Convert from PDF",
    "tools": [
      "pdf-to-jpg",
      "pdf-to-png",
      "pdf-to-webp",
      "pdf-to-bmp",
      "pdf-to-tiff",
      "pdf-to-cbz",
      "pdf-to-svg",
      "pdf-to-csv",
      "pdf-to-excel",
      "pdf-to-greyscale",
      "pdf-to-json",
      "pdf-to-word",
      "extract-images",
      "pdf-to-markdown",
      "prepare-pdf-for-ai",
      "pdf-to-text"
    ]
  },
  {
    "name": "Organize & Manage",
    "tools": [
      "ocr-pdf",
      "merge-pdf",
      "alternate-merge",
      "duplex-collate",
      "organize-pdf",
      "overlay-pdf",
      "add-attachments",
      "extract-attachments",
      "edit-attachments",
      "pdf-multi-tool",
      "pdf-layers",
      "extract-tables",
      "split-pdf",
      "divide-pages",
      "extract-pages",
      "delete-pages",
      "add-blank-page",
      "reverse-pages",
      "rotate-pdf",
      "rotate-custom",
      "n-up-pdf",
      "pdf-booklet",
      "combine-single-page",
      "view-metadata",
      "edit-metadata",
      "pdf-to-zip",
      "compare-pdfs",
      "posterize-pdf"
    ]
  },
  {
    "name": "Optimize & Repair",
    "tools": [
      "compress-pdf",
      "pdf-to-pdfa",
      "fix-page-size",
      "linearize-pdf",
      "page-dimensions",
      "remove-restrictions",
      "repair-pdf",
      "rasterize-pdf",
      "deskew-pdf",
      "font-to-outline"
    ]
  },
  {
    "name": "Secure PDF",
    "tools": [
      "protect-pdf",
      "sanitize-pdf",
      "unlock-pdf",
      "flatten-pdf",
      "remove-metadata",
      "change-permissions",
      "digital-sign-pdf",
      "validate-signature-pdf",
      "timestamp-pdf"
    ]
  }
];

/**
 * Resolve the same catalog for the application and static link generation.
 * @param {string} baseUrl
 */
export function resolveToolCategories(baseUrl) {
  return categoryLayout.map(({name, tools}) => ({
    name,
    tools: tools.map((placement) => {
      const {slug, ...overrides} =
        typeof placement === 'string' ? {slug: placement} : placement;
      const meta = {...toolDefinitions[slug], ...overrides};
      const href = baseUrl + slug + '.html';
      return {
        href,
        name: meta.name,
        icon: meta.icon,
        subtitle: meta.subtitle,
        id: href.match(/\/([^/]+)\.html$/)?.[1] ?? href,
      };
    }),
  }));
}
