/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Phase 1: Minimal i18next foundation setup
// This is a simplified version that only sets up the infrastructure
// No actual string extraction in Phase 1 to ensure zero behavioral changes

console.debug('[i18n] Phase 1: i18next foundation loaded');

// Simple stub implementation for Phase 1
export const t = (key: string, fallback?: string) => fallback || key;

// Minimal export for future phases
export const i18nReady = true;