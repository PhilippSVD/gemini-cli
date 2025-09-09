/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import i18n, { t } from 'i18next';
import { initReactI18next } from 'react-i18next';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current directory in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamic resource loading
function loadTranslationFile(
  lang: string,
  namespace: string,
): Record<string, unknown> {
  try {
    const filePath = path.join(__dirname, 'locales', lang, `${namespace}.json`);
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content) as Record<string, unknown>;
  } catch (error) {
    console.warn(
      `Failed to load translation file for ${lang}/${namespace}:`,
      error,
    );
    return {};
  }
}

// Phase 1: Only English locale, core namespaces  
const languages = ['en'];
const namespaces = [
  'common',
  'help', 
  'dialogs',
];

const resources = languages.reduce(
  (acc, lang) => {
    acc[lang] = namespaces.reduce(
      (nsAcc, ns) => {
        nsAcc[ns] = loadTranslationFile(lang, ns);
        return nsAcc;
      },
      {} as Record<string, Record<string, unknown>>,
    );
    return acc;
  },
  {} as Record<string, Record<string, Record<string, unknown>>>,
);

// Initialize i18next
// eslint-disable-next-line import/no-named-as-default-member
i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',

  interpolation: {
    escapeValue: false, // React already escapes values
  },

  ns: namespaces,
  defaultNS: 'common',

  debug: !!process.env['DEBUG'],
});

console.debug('[i18n] Phase 1: i18next foundation initialized');

// Export t function for convenient usage
export { t };

// eslint-disable-next-line import/no-default-export
export default i18n;