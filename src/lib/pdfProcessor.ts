import * as pdfjsLib from 'pdfjs-dist';

// Use locally bundled PDF.js worker so extraction works offline on Android
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

export interface ExtractedPage {
  pageNumber: number;
  text: string;
  charCount: number;
}

export interface PlannedChunk {
  chunkIndex: number;
  startPage: number;
  endPage: number;
  totalChars: number;
}

export async function computeFileSha256(file: File | Blob): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function extractPdfTextByPage(
  file: File | Blob,
  onProgress?: (current: number, total: number) => void,
): Promise<{ pageCount: number; pages: ExtractedPage[]; lowTextWarning: boolean }> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    useSystemFonts: true,
  });

  const pdfDoc = await loadingTask.promise;
  const pageCount = pdfDoc.numPages;
  const pages: ExtractedPage[] = [];
  let totalChars = 0;

  for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const content = await page.getTextContent();

    let lastY: number | null = null;
    const lines: string[] = [];
    let currentLine = '';

    for (const item of content.items) {
      if (!('str' in item)) continue;
      const textItem = item as { str: string; transform?: number[]; hasEOL?: boolean };
      const y = textItem.transform ? Math.round(textItem.transform[5]) : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 6) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = textItem.str;
      } else {
        currentLine += (currentLine && textItem.str && !currentLine.endsWith(' ') ? ' ' : '') + textItem.str;
      }
      if (textItem.hasEOL) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = '';
      }
      lastY = y;
    }
    if (currentLine.trim()) lines.push(currentLine.trim());

    const rawText = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    const safeText = rawText.slice(0, 44000);
    totalChars += safeText.length;

    pages.push({
      pageNumber: pageNum,
      text: safeText,
      charCount: safeText.length,
    });

    page.cleanup();
    onProgress?.(pageNum, pageCount);
  }

  await loadingTask.destroy();
  const avgCharsPerPage = pageCount > 0 ? totalChars / pageCount : 0;
  return {
    pageCount,
    pages,
    lowTextWarning: avgCharsPerPage < 60,
  };
}

/**
 * Groups extracted PDF pages into manageable sections for reliable Gemini processing
 * (max ~4 pages or ~9000 chars per chunk).
 */
export function buildManageableChunks(
  pages: ExtractedPage[],
  maxPagesPerChunk = 4,
  maxCharsPerChunk = 9000,
): PlannedChunk[] {
  const nonEmpty = pages.filter((p) => p.charCount > 15);
  const sourcePages = nonEmpty.length > 0 ? nonEmpty : pages;
  const chunks: PlannedChunk[] = [];

  let start = 0;
  while (start < sourcePages.length) {
    const startPage = sourcePages[start].pageNumber;
    let endPage = startPage;
    let charSum = 0;
    let count = 0;

    while (start + count < sourcePages.length) {
      const p = sourcePages[start + count];
      if (count > 0 && (count >= maxPagesPerChunk || charSum + p.charCount > maxCharsPerChunk)) {
        break;
      }
      // Also avoid spanning a huge gap of blank pages
      if (count > 0 && p.pageNumber - endPage > 2) {
        break;
      }
      charSum += p.charCount;
      endPage = p.pageNumber;
      count++;
    }

    chunks.push({
      chunkIndex: chunks.length,
      startPage,
      endPage,
      totalChars: charSum,
    });
    start += Math.max(1, count);
  }

  return chunks;
}
