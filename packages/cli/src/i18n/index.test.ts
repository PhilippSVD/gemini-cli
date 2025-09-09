/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from 'vitest';
import { t, i18nReady } from './index.js';

describe('Phase 1: i18n Foundation', () => {
  it('should indicate i18n is ready', () => {
    expect(i18nReady).toBe(true);
  });

  it('should provide stub t function that returns fallback or key', () => {
    expect(t('test.key', 'fallback')).toBe('fallback');
    expect(t('test.key')).toBe('test.key');
  });
});