/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Text } from 'ink';

/**
 * Renders text with styled interpolations for i18n.
 *
 * This implements the "Semantic Interpolation Pattern" for React Ink environments:
 * - Provides complete semantic context for translators
 * - Avoids fragmented translation keys
 * - Supports complex styling in terminal environments
 * - Compatible with React Ink's Text component limitations
 *
 * @param text - The translated text with {key} placeholders
 * @param styleMap - Map of keys to their styled React components
 * @param defaultColor - Default text color for the container
 *
 * @example
 * // Translation: "Shell mode: Execute commands via {symbol} (e.g., {example})"
 * renderStyledText(t('shellMode'), {
 *   symbol: <Text bold color="purple">!</Text>,
 *   example: <Text bold color="purple">!npm start</Text>
 * }, 'white')
 */
export function renderStyledText(
  text: string,
  styleMap: Record<string, React.ReactNode>,
  defaultColor?: string,
): React.ReactElement {
  const parts = text.split(/(\{[^}]+\})/);

  return (
    <Text color={defaultColor}>
      {parts
        .map((part, _index) => {
          const match = part.match(/^\{([^}]+)\}$/);
          if (match) {
            const key = match[1];
            return styleMap[key] || part;
          }
          return part;
        })
        .map((element, idx) => (
          <React.Fragment key={idx}>{element}</React.Fragment>
        ))}
    </Text>
  );
}
