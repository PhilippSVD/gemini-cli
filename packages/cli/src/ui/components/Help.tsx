/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type React from 'react';
import { Box, Text } from 'ink';
import { Colors } from '../colors.js';
import { type SlashCommand, CommandKind } from '../commands/types.js';
import { useTranslation } from '../../i18n/useTranslation.js';

interface Help {
  commands: readonly SlashCommand[];
}

export const Help: React.FC<Help> = ({ commands }) => {
  const { t } = useTranslation('help');

  return (
    <Box
      flexDirection="column"
      marginBottom={1}
      borderColor={Colors.Gray}
      borderStyle="round"
      padding={1}
    >
      {/* Basics */}
      <Text bold color={Colors.Foreground}>
        {t('sections.basics')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          {t('basics.addContext')}
        </Text>
        {t('basics.addContextPrefix')}{' '}
        <Text bold color={Colors.AccentPurple}>
          @
        </Text>{' '}
        {t('basics.addContextMiddle')}{' '}
        <Text bold color={Colors.AccentPurple}>
          {t('basics.addContextExample')}
        </Text>
        {t('basics.addContextSuffix')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          {t('basics.shellMode')}
        </Text>
        {t('basics.shellModePrefix')}{' '}
        <Text bold color={Colors.AccentPurple}>
          !
        </Text>{' '}
        {t('basics.shellModeMiddle1')}{' '}
        <Text bold color={Colors.AccentPurple}>
          {t('basics.shellCommandExample')}
        </Text>
        {t('basics.shellModeMiddle2')}{' '}
        <Text bold color={Colors.AccentPurple}>
          {t('basics.naturalLanguageExample')}
        </Text>
        {t('basics.shellModeSuffix')}
      </Text>

      <Box height={1} />

      {/* Commands */}
      <Text bold color={Colors.Foreground}>
        {t('sections.commands')}
      </Text>
      {commands
        .filter((command) => command.description && !command.hidden)
        .map((command: SlashCommand) => (
          <Box key={command.name} flexDirection="column">
            <Text color={Colors.Foreground}>
              <Text bold color={Colors.AccentPurple}>
                {' '}
                /{command.name}
              </Text>
              {command.kind === CommandKind.MCP_PROMPT && (
                <Text color={Colors.Gray}> [MCP]</Text>
              )}
              {command.description && ' - ' + command.description}
            </Text>
            {command.subCommands &&
              command.subCommands
                .filter((subCommand) => !subCommand.hidden)
                .map((subCommand) => (
                  <Text key={subCommand.name} color={Colors.Foreground}>
                    <Text bold color={Colors.AccentPurple}>
                      {'   '}
                      {subCommand.name}
                    </Text>
                    {subCommand.description && ' - ' + subCommand.description}
                  </Text>
                ))}
          </Box>
        ))}
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          {' '}
          !{' '}
        </Text>
        - {t('shellCommand')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text color={Colors.Gray}>[MCP]</Text> - {t('mcpCommand')}
      </Text>

      <Box height={1} />

      {/* Shortcuts */}
      <Text bold color={Colors.Foreground}>
        {t('sections.shortcuts')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Alt+Left/Right
        </Text>{' '}
        - {t('shortcuts.altLeftRight')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Ctrl+C
        </Text>{' '}
        - {t('shortcuts.ctrlC')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          {process.platform === 'win32' ? 'Ctrl+Enter' : 'Ctrl+J'}
        </Text>{' '}
        {process.platform === 'linux'
          ? `- ${t('shortcuts.ctrlJLinux')}`
          : `- ${t('shortcuts.ctrlJ')}`}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Ctrl+L
        </Text>{' '}
        - {t('shortcuts.ctrlL')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          {process.platform === 'darwin' ? 'Ctrl+X / Meta+Enter' : 'Ctrl+X'}
        </Text>{' '}
        - {t('shortcuts.ctrlX')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Ctrl+Y
        </Text>{' '}
        - {t('shortcuts.ctrlY')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Enter
        </Text>{' '}
        - {t('shortcuts.enter')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Esc
        </Text>{' '}
        - {t('shortcuts.esc')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Shift+Tab
        </Text>{' '}
        - {t('shortcuts.shiftTab')}
      </Text>
      <Text color={Colors.Foreground}>
        <Text bold color={Colors.AccentPurple}>
          Up/Down
        </Text>{' '}
        - {t('shortcuts.upDown')}
      </Text>
      <Box height={1} />
      <Text color={Colors.Foreground}>
        {t('fullShortcutsDocsPrefix')}{' '}
        <Text bold color={Colors.AccentPurple}>
          {t('shortcutsDocsPath')}
        </Text>
      </Text>
    </Box>
  );
};
