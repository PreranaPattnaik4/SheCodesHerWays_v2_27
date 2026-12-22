const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'h2',
  'h3',
  'ul',
  'ol',
  'li',
]);

const DROP_WITH_CONTENT_TAGS = new Set([
  'script',
  'style',
  'iframe',
  'object',
  'embed',
  'svg',
  'math',
  'noscript',
  'template',
  'head',
  'form',
  'input',
  'button',
  'textarea',
  'select',
]);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeBasicEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
    })
    .replace(/&amp;/gi, '&');
}

function closeUntil(output: string[], stack: string[], target: string): void {
  while (stack.length > 0) {
    const popped = stack.pop();
    if (!popped) break;
    output.push(`</${popped}>`);
    if (popped === target) break;
  }
}

export function sanitizeStoryHtml(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== 'string') return '';

  let cleaned = rawHtml.replace(/<!--[\s\S]*?-->/g, '');
  cleaned = cleaned
    .replace(/<\s*h1(\s[^>]*)?>/gi, '<h2>')
    .replace(/<\s*\/\s*h1\s*>/gi, '</h2>')
    .replace(/<\s*h[4-6](\s[^>]*)?>/gi, '<h3>')
    .replace(/<\s*\/\s*h[4-6]\s*>/gi, '</h3>')
    .replace(/<\s*div(\s[^>]*)?>/gi, '<p>')
    .replace(/<\s*\/\s*div\s*>/gi, '</p>');

  for (const tag of DROP_WITH_CONTENT_TAGS) {
    const regex = new RegExp(`<\\s*${tag}\\b[^>]*>[\\s\\S]*?<\\s*\\/\\s*${tag}\\s*>`, 'gi');
    cleaned = cleaned.replace(regex, '');
    const selfClosing = new RegExp(`<\\s*${tag}\\b[^>]*\\/?>`, 'gi');
    cleaned = cleaned.replace(selfClosing, '');
  }

  const output: string[] = [];
  const openStack: string[] = [];
  const tagRegex = /<\/?([a-zA-Z0-9]+)(?:\s[^>]*)?\/?>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(cleaned)) !== null) {
    if (match.index > lastIndex) {
      output.push(escapeHtml(decodeBasicEntities(cleaned.slice(lastIndex, match.index))));
    }

    const fullTag = match[0];
    const tagName = match[1].toLowerCase();
    const isClosing = fullTag.startsWith('</');

    if (ALLOWED_TAGS.has(tagName)) {
      if (tagName === 'br') {
        if (!isClosing) output.push('<br />');
      } else if (tagName === 'b') {
        if (!isClosing) {
          output.push('<strong>');
          openStack.push('strong');
        } else if (openStack.lastIndexOf('strong') !== -1) {
          closeUntil(output, openStack, 'strong');
        }
      } else if (tagName === 'i') {
        if (!isClosing) {
          output.push('<em>');
          openStack.push('em');
        } else if (openStack.lastIndexOf('em') !== -1) {
          closeUntil(output, openStack, 'em');
        }
      } else if (!isClosing) {
        output.push(`<${tagName}>`);
        openStack.push(tagName);
      } else if (openStack.lastIndexOf(tagName) !== -1) {
        closeUntil(output, openStack, tagName);
      }
    }

    lastIndex = tagRegex.lastIndex;
  }

  if (lastIndex < cleaned.length) {
    output.push(escapeHtml(decodeBasicEntities(cleaned.slice(lastIndex))));
  }

  while (openStack.length > 0) {
    const tag = openStack.pop();
    if (tag) output.push(`</${tag}>`);
  }

  let result = output.join('').trim();
  result = result.replace(/<p>(\s|<br \/>)*<\/p>/gi, '').trim();

  if (result && !/<(p|h2|h3|ul|ol)\b/i.test(result)) {
    result = result
      .split(/\n{2,}/)
      .map((block) => `<p>${block.replace(/\n/g, '<br />').trim()}</p>`)
      .filter((block) => block !== '<p></p>')
      .join('');
  }

  return result;
}

export function htmlToPlainText(html: string): string {
  if (!html) return '';
  const withSpaces = html
    .replace(/<\/(p|h2|h3|li)>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '');
  return decodeBasicEntities(withSpaces).replace(/\s+/g, ' ').trim();
}

export function countWords(htmlOrText: string): number {
  const plain = htmlToPlainText(htmlOrText);
  if (!plain) return 0;
  return plain.split(/\s+/).filter(Boolean).length;
}

export function buildStoryExcerpt(html: string, maxLength = 190): string {
  const plain = htmlToPlainText(html);
  if (plain.length <= maxLength) return plain;
  const trimmed = plain.slice(0, maxLength);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${(lastSpace > 80 ? trimmed.slice(0, lastSpace) : trimmed).trim()}...`;
}

export function sanitizePlainText(input: string, maxLen: number): string {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}
