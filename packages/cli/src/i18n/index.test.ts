/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from 'vitest';
import { t } from './index.js';

describe('Phase 1: i18n Foundation', () => {
  it('should provide t function from i18next', () => {
    // Test that t function works with actual translations
    expect(t('sections.basics', { ns: 'help' })).toBe('Basics:');
    expect(t('buttons.ok', { ns: 'common' })).toBe('OK');
  });

  it('should fallback to key when translation missing', () => {
    expect(t('nonexistent.key')).toBe('nonexistent.key');
  });
});