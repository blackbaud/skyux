// cspell:ignore asciidoc gherkin
import type { HLJSApi, LanguageFn } from 'highlight.js';
import hljs from 'highlight.js/lib/core';
import arduino from 'highlight.js/lib/languages/arduino';
import asciidoc from 'highlight.js/lib/languages/asciidoc';
import bash from 'highlight.js/lib/languages/bash';
import csharp from 'highlight.js/lib/languages/csharp';
import css from 'highlight.js/lib/languages/css';
import dos from 'highlight.js/lib/languages/dos';
import gherkin from 'highlight.js/lib/languages/gherkin';
import http from 'highlight.js/lib/languages/http';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import markdown from 'highlight.js/lib/languages/markdown';
import php from 'highlight.js/lib/languages/php';
import plaintext from 'highlight.js/lib/languages/plaintext';
import powershell from 'highlight.js/lib/languages/powershell';
import python from 'highlight.js/lib/languages/python';
import sql from 'highlight.js/lib/languages/sql';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import yaml from 'highlight.js/lib/languages/yaml';

import { SkyCodeBlockLanguageType } from './code-block-language-type';

// The languages found in existing Stache code blocks across Blackbaud's GitHub
// and Azure DevOps repositories.
const LANGUAGES: Record<SkyCodeBlockLanguageType, LanguageFn> = {
  arduino,
  asciidoc,
  bash,
  csharp,
  css,
  dos,
  gherkin,
  html: xml,
  http,
  java,
  javascript,
  json,
  markdown,
  php,
  plaintext,
  powershell,
  python,
  sql,
  typescript,
  xml,
  yaml,
};

let highlighter: HLJSApi | undefined;

// A separate instance keeps these registrations from affecting other
// highlight.js users in the app.
function getHighlighter(): HLJSApi {
  if (!highlighter) {
    highlighter = hljs.newInstance();

    for (const [name, grammar] of Object.entries(LANGUAGES)) {
      highlighter.registerLanguage(name, grammar);
    }
  }

  return highlighter;
}

export function highlightCodeBlock(
  code: string,
  languageType: SkyCodeBlockLanguageType,
): string {
  return getHighlighter().highlight(code, { language: languageType }).value;
}
