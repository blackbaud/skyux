import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SkyCopyToClipboard } from '@skyux/forms';

import { SkyCodeResourcesModule } from '../shared/sky-code-resources.module';

import { SkyCodeBlockCopyButtonStyle } from './code-block-copy-button-style';
import { SkyCodeBlockLanguageType } from './code-block-language-type';
import { highlightCodeBlock } from './code-block-languages';
import { SkyCodeBlockOutput } from './code-block-output';

// highlight.js's own names are awkward (for example, "Batch file (DOS)"). As
// proper nouns these aren't localized; "Plain text" is a resource string.
const LANGUAGE_NAMES: Record<
  Exclude<SkyCodeBlockLanguageType, 'plaintext'>,
  string
> = {
  arduino: 'Arduino',
  asciidoc: 'AsciiDoc',
  bash: 'Bash',
  csharp: 'C#',
  css: 'CSS',
  dos: 'Batch',
  gherkin: 'Gherkin',
  html: 'HTML',
  http: 'HTTP',
  java: 'Java',
  javascript: 'JavaScript',
  json: 'JSON',
  markdown: 'Markdown',
  php: 'PHP',
  powershell: 'PowerShell',
  python: 'Python',
  sql: 'SQL',
  typescript: 'TypeScript',
  xml: 'XML',
  yaml: 'YAML',
};

// Removes surrounding blank lines and the shared indentation, keeping all other
// whitespace so displayed and copied code match the original.
function normalizeCode(code: string): string {
  const lines = code.split(/\r?\n/);
  const isBlank = (line: string): boolean => /^[ \t]*$/.test(line);

  while (lines.length && isBlank(lines[0])) {
    lines.shift();
  }

  while (lines.length && isBlank(lines[lines.length - 1])) {
    lines.pop();
  }

  const indents = lines
    .filter((line) => !isBlank(line))
    .map((line) => line.slice(0, line.search(/[^ \t]/)));

  // Compares characters, not widths, so mixed tabs and spaces dedent evenly.
  let indent = indents[0] ?? '';

  for (const lineIndent of indents) {
    while (!lineIndent.startsWith(indent)) {
      indent = indent.slice(0, -1);
    }
  }

  return lines.map((line) => line.slice(indent.length)).join('\n');
}

/**
 * Displays a block of formatted code with syntax highlighting, an optional
 * file name, and a button to copy the code.
 * @preview
 */
@Component({
  selector: 'sky-code-block',
  templateUrl: './code-block.html',
  styleUrl: './code-block.scss',
  imports: [SkyCodeBlockOutput, SkyCodeResourcesModule, SkyCopyToClipboard],
})
export class SkyCodeBlock {
  readonly #sanitizer = inject(DomSanitizer);

  /**
   * The code to display. Bind this input to a property in your component when
   * the code spans multiple lines or contains characters that Angular templates
   * treat specially.
   */
  public readonly code = input.required<string>();

  /**
   * Whether the button that copies the code is hidden.
   * @default false
   */
  public readonly copyButtonHidden = input(false, {
    transform: booleanAttribute,
  });

  /**
   * The display style of the button that copies the code. Use `default` for a
   * secondary button with a visible label when copying the code is essential to
   * completing the task, such as a command users must run or a snippet they must
   * add to their project. Use `icon-borderless` for an icon-only button when the
   * code is mainly for reference and copying it is only a convenience.
   * @default "default"
   */
  public readonly copyButtonStyle =
    input<SkyCodeBlockCopyButtonStyle>('default');

  /**
   * The name of the file that contains the code, displayed in the header.
   */
  public readonly fileName = input<string>();

  /**
   * Whether the header, which displays the file name, the language name, and
   * the button that copies the code, is hidden.
   * @default false
   */
  public readonly headerHidden = input(false, { transform: booleanAttribute });

  /**
   * The language of the code, which determines its syntax highlighting and the
   * language name in the header.
   */
  public readonly languageType = input.required<SkyCodeBlockLanguageType>();

  protected readonly source = computed(() => normalizeCode(this.code()));

  // highlight.js escapes the code before wrapping tokens in spans.
  protected readonly highlighted = computed(() =>
    this.#sanitizer.bypassSecurityTrustHtml(
      highlightCodeBlock(this.source(), this.languageType()),
    ),
  );

  protected readonly languageNames = LANGUAGE_NAMES;

  // The output's text is the normalized code, so copying it keeps the dedent.
  // Copy to clipboard trims the text, which only drops the first line's
  // indentation when a later line is indented less.
  protected readonly codeOutput = viewChild.required(SkyCodeBlockOutput, {
    read: ElementRef,
  });
}
