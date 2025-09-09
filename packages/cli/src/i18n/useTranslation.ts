/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Phase 1: Stub useTranslation hook
// Returns a stub implementation for Phase 1 to ensure zero behavioral changes
export const useTranslation = (_namespace = 'common') => ({
  t: (key: string, fallback?: string) => fallback || key,
  i18n: { language: 'en' },
});