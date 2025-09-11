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

  describe('Platform-specific behavior', () => {
    it('renders correct shortcuts for each platform', () => {
      const platforms = [
        { platform: 'linux', expectCtrlJ: true, expectMetaEnter: false },
        { platform: 'darwin', expectCtrlJ: true, expectMetaEnter: true },
        { platform: 'win32', expectCtrlJ: false, expectMetaEnter: false },
      ];

      platforms.forEach(({ platform, expectCtrlJ, expectMetaEnter }) => {
        const originalPlatform = process.platform;
        Object.defineProperty(process, 'platform', {
          value: platform,
          writable: true,
          configurable: true,
        });

        try {
          const { lastFrame } = render(<Help commands={mockCommands} />);
          const output = lastFrame();

          if (expectCtrlJ) {
            expect(output).toContain('Ctrl+J');
          } else {
            expect(output).toContain('Ctrl+Enter');
          }

          if (expectMetaEnter) {
            expect(output).toContain('Meta+Enter');
          } else {
            expect(output).not.toContain('Meta+Enter');
          }
        } finally {
          Object.defineProperty(process, 'platform', {
            value: originalPlatform,
            writable: true,
            configurable: true,
          });
        }
      });
    });

    it('contains key help sections and content', () => {
      const { lastFrame } = render(<Help commands={mockCommands} />);
      const output = lastFrame();

      // Verify key sections are present
      expect(output).toContain('Basics:');
      expect(output).toContain('Commands:');
      expect(output).toContain('Keyboard Shortcuts:');
      
      // Verify basic help content is present
      expect(output).toContain('Add context');
      expect(output).toContain('Shell mode');
      expect(output).toContain('@');
      expect(output).toContain('!');
      
      // Verify keyboard shortcuts section
      expect(output).toContain('Alt+Left/Right');
      expect(output).toContain('Ctrl+C');
      expect(output).toContain('Ctrl+L');
      expect(output).toContain('Enter');
      expect(output).toContain('Esc');
    });

    it('renders all visible commands correctly', () => {
      const { lastFrame } = render(<Help commands={mockCommands} />);
      const output = lastFrame();

      // Should show visible commands
      expect(output).toContain('/test');
      expect(output).toContain('A test command');
      expect(output).toContain('/parent');
      expect(output).toContain('A parent command');
      
      // Should show visible subcommands
      expect(output).toContain('visible-child');
      expect(output).toContain('A visible child command');
      
      // Should show shell command info
      expect(output).toContain('shell command');
      expect(output).toContain('[MCP]');
      expect(output).toContain('Model Context Protocol');
    });
  });
});
