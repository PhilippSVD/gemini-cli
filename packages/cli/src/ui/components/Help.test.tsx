/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/** @vitest-environment jsdom */

import { render } from 'ink-testing-library';
import { describe, it, expect } from 'vitest';
import { Help } from './Help.js';
import type { SlashCommand } from '../commands/types.js';
import { CommandKind } from '../commands/types.js';

const mockCommands: readonly SlashCommand[] = [
  {
    name: 'test',
    description: 'A test command',
    kind: CommandKind.BUILT_IN,
  },
  {
    name: 'hidden',
    description: 'A hidden command',
    hidden: true,
    kind: CommandKind.BUILT_IN,
  },
  {
    name: 'parent',
    description: 'A parent command',
    kind: CommandKind.BUILT_IN,
    subCommands: [
      {
        name: 'visible-child',
        description: 'A visible child command',
        kind: CommandKind.BUILT_IN,
      },
      {
        name: 'hidden-child',
        description: 'A hidden child command',
        hidden: true,
        kind: CommandKind.BUILT_IN,
      },
    ],
  },
];

describe('Help Component', () => {
  it('should not render hidden commands', () => {
    const { lastFrame } = render(<Help commands={mockCommands} />);
    const output = lastFrame();

    expect(output).toContain('/test');
    expect(output).not.toContain('/hidden');
  });

  it('should not render hidden subcommands', () => {
    const { lastFrame } = render(<Help commands={mockCommands} />);
    const output = lastFrame();

    expect(output).toContain('visible-child');
    expect(output).not.toContain('hidden-child');
  });

  describe('Snapshots', () => {
    it('renders complete Help component correctly', () => {
      // Mock process.platform to ensure consistent snapshots across different CI environments
      const originalPlatform = process.platform;
      Object.defineProperty(process, 'platform', {
        value: 'linux',
        writable: true,
        configurable: true,
      });
      
      try {
        const { lastFrame } = render(<Help commands={mockCommands} />);
        expect(lastFrame()).toMatchSnapshot();
      } finally {
        // Restore original platform
        Object.defineProperty(process, 'platform', {
          value: originalPlatform,
          writable: true,
          configurable: true,
        });
      }
    });

    it('contains key help elements', () => {
      const { lastFrame } = render(<Help commands={mockCommands} />);
      const output = lastFrame();

      // Verify key sections are present (should show actual translated text)
      expect(output).toContain('Basics:');
      expect(output).toContain('Commands:');
      expect(output).toContain('Keyboard Shortcuts:');
      // Verify basic help content is present
      expect(output).toContain('Add context');
      expect(output).toContain('Shell mode');
    });

    it('renders platform-specific shortcuts correctly', () => {
      const { lastFrame } = render(<Help commands={mockCommands} />);
      const output = lastFrame();

      // Should contain platform-appropriate key combinations
      if (process.platform === 'win32') {
        expect(output).toContain('Ctrl+Enter');
      } else {
        expect(output).toContain('Ctrl+J');
      }
    });
  });
});
