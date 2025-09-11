# Internationalization (i18n) in Gemini CLI

## Overview

Gemini CLI supports internationalization (i18n) to provide a localized experience for users worldwide. This document provides guidance for developers on adding new translatable strings and managing i18n coverage.

## Architecture

### Framework

- **i18next**: Core i18n framework for translation management
- **react-i18next**: React integration for components
- **Dynamic loading**: Translation files are loaded on-demand

### File Structure

```
packages/cli/src/i18n/
├── index.ts                 # i18n configuration and initialization
├── index.test.ts           # i18n tests and coverage validation
└── locales/
    ├── en/
    │   ├── common.json     # Common UI elements (buttons, labels)
    │   ├── commands.json   # Command descriptions and help text
    │   ├── auth.json       # Authentication dialogs
    │   ├── help.json       # Help system content
    │   └── settings.json   # Settings dialogs
    └── [future languages]/
```

## Developer Guide

### Translation Approach Standards

#### Use `t()` function when:
1. **Pure text**: No embedded styles or components
2. **Single semantic unit**: Complete concept that doesn't need splitting
3. **Simple interpolation**: Only variable replacement, no styling needs

Examples:
```tsx
// Section titles
<Text bold>{t('sections.basics')}</Text>

// Simple error messages
<Text color="red">{t('errors.fileNotFound')}</Text>

// Variable interpolation
<Text>{t('userCount', { count: users.length })}</Text>
```

#### Use `Trans` component when:
1. **Rich text**: Contains styling, colors, fonts, or formatting
2. **Component nesting**: Includes buttons, links, icons, or other components
3. **Complex structure**: Multiple styled elements combined
4. **Avoiding fragmentation**: Currently using multiple small translation keys

Examples:
```tsx
// Rich text with styling
<Trans 
  i18nKey="basics.addContext"
  components={{
    highlight: <Text bold color={Colors.AccentPurple} />
  }}
/>

// Multiple styled components
<Trans 
  i18nKey="shortcuts.combination"
  components={{
    key: <Text bold color={Colors.AccentPurple} />,
    desc: <Text color={Colors.Gray} />
  }}
  values={{ keyName: 'Ctrl+C' }}
/>
```

#### Avoid translating:
- Pure styling content (symbols like `!`, `@`, punctuation)
- Single-character elements with no semantic meaning
- Technical syntax that's universal across languages

### Adding New Translatable Strings

#### 1. Add Translation Keys to JSON Files

Choose the appropriate namespace and add your strings:

```json
// packages/cli/src/i18n/locales/en/common.json
{
  "button": {
    "save": "Save",
    "cancel": "Cancel",
    "confirm": "Confirm"
  },
  "message": {
    "success": "Operation completed successfully",
    "error": "An error occurred: {{details}}"
  }
}
```

#### 2. Use in React Components

**For simple text strings:**
```typescript
// packages/cli/src/ui/components/Help.tsx
import { useTranslation } from '../../i18n/useTranslation.js';

export const Help: React.FC<Help> = ({ commands }) => {
  const { t } = useTranslation('help');

  return (
    <Box>
      {/* Simple section titles - use t() function */}
      <Text bold color={Colors.Foreground}>
        {t('sections.basics')}      {/* "Basics:" */}
      </Text>
      <Text bold color={Colors.Foreground}>
        {t('sections.commands')}    {/* "Commands:" */}
      </Text>
      <Text bold color={Colors.Foreground}>
        {t('sections.shortcuts')}   {/* "Keyboard Shortcuts:" */}
      </Text>
    </Box>
  );
};
```

**For rich text with styling:**

Help.tsx contains text with interspersed styling changes (such as highlighted `@` symbols and example filenames), so it's not recommended to use `t()` function with multiple fragmented translation keys. Instead, use the `Trans` component to maintain semantic integrity, as shown below:

```typescript
// packages/cli/src/ui/components/Help.tsx
import { Trans } from 'react-i18next';

export const Help: React.FC<Help> = ({ commands }) => {
  return (
    <Box>
      {/* ❌ Avoid fragmented translations like this */}
      {/* <Text bold>{t('basics.addContext')}</Text>
          {t('basics.addContextPrefix')} 
          <Text bold>@</Text> 
          {t('basics.addContextMiddle')} */}

      {/* ✅ Use Trans component to maintain semantic integrity */}
      <Text color={Colors.Foreground}>
        <Trans 
          i18nKey="basics.addContextFull"
          components={{
            highlight: <Text bold color={Colors.AccentPurple} />,
            example: <Text bold color={Colors.AccentPurple} />
          }}
          values={{
            exampleFile: "@src/myFile.ts"
          }}
        />
        {/* Renders: "Add context: Use @ to specify files for context (e.g., @src/myFile.ts)" */}
        {/* Highlighted parts: "Add context", "@", "@src/myFile.ts" */}
      </Text>
    </Box>
  );
};
```

**Why use Trans instead of t()?**
- **Avoid semantic fragmentation**: Translators can see complete sentence context
- **Separate styling from content**: Style logic in components, translation content in JSON
- **Multi-language friendly**: Different languages can rearrange component positions
- **Fewer translation keys**: Consolidate from 5-6 fragmented keys into 1 complete key

#### 3. Use in Non-React Code

```typescript
import { t } from '../i18n/index.js';

function processCommand() {
  const errorMessage = t('common:message.error', {
    details: 'Invalid command syntax',
  });
  console.error(errorMessage);
}
```

### Namespace Guidelines

- **`common`**: Buttons, labels, generic UI elements, common messages
- **`commands`**: Command descriptions, usage text, help strings
- **`auth`**: Authentication flow text, login dialogs, credential prompts
- **`help`**: Help system content, documentation text
- **`settings`**: Settings dialog text, configuration options

### Key Naming Conventions

Use hierarchical, semantic keys:

```json
{
  "dialog": {
    "auth": {
      "title": "Authentication Required",
      "subtitle": "Please select your authentication method"
    }
  },
  "button": {
    "primary": {
      "continue": "Continue",
      "login": "Sign In"
    }
  }
}
```

### String Interpolation

For dynamic content, use interpolation:

```json
{
  "welcome": "Welcome back, {{username}}!",
  "progress": "Processing {{current}} of {{total}} items..."
}
```

```typescript
const message = t('welcome', { username: 'Alice' });
const progress = t('progress', { current: 5, total: 10 });
```

## Testing and Coverage

### Running i18n Tests

```bash
# Run all i18n tests
npm test src/i18n/index.test.ts

# Run with coverage
npm test -- --coverage src/i18n/
```

### Coverage Report

The i18n system includes comprehensive coverage validation:

```bash
# Generate detailed coverage report
npm test src/i18n/index.test.ts -- --reporter=verbose

# Check translation key coverage
npm test src/i18n/index.test.ts -- --grep "translation keys"
```

#### What the Coverage Report Includes:

1. **Translation Key Coverage**: Validates all defined keys have translations
2. **Missing Translation Detection**: Identifies keys used in code but missing in JSON
3. **Unused Key Detection**: Finds translation keys that aren't referenced in code
4. **Interpolation Testing**: Verifies variable substitution works correctly
5. **Namespace Loading**: Ensures all namespaces load properly

#### Example Coverage Output:

```
✓ All translation keys have English translations
✓ No missing translations detected
✓ All used keys are defined in translation files
✓ Interpolation works for dynamic content
✓ All namespaces load correctly
⚠ 3 unused translation keys found (see warnings)
```

### Adding Coverage for New Strings

When adding new translatable strings, update the test file:

```typescript
// packages/cli/src/i18n/index.test.ts
const EXPECTED_KEYS = {
  common: [
    'button.save',
    'button.cancel',
    'message.success',
    'message.error',
    // Add your new keys here
  ],
  commands: [
    'help.description',
    'clear.description',
    // Add command-related keys here
  ],
};
```

## Best Practices

### 1. String Extraction Guidelines

- Extract user-facing strings immediately when writing components
- Don't extract debug messages or internal logs
- Use descriptive, hierarchical keys: `dialog.auth.title` not `authTitle`
- Group related strings in appropriate namespaces

### 2. Translation-Friendly Strings

- Write complete sentences instead of concatenating fragments
- Avoid hardcoded formatting - use interpolation instead
- Consider different languages may need different sentence structures
- Provide context in key names when the same word could have different meanings

### 3. Code Organization

- Import translations at the component level, not globally
- Use the correct namespace for your content type
- Handle missing translations gracefully with fallbacks
- Test your components with longer translated text

### 4. Performance Considerations

- Namespaces are loaded on-demand - organize by usage patterns
- Avoid loading all translations upfront
- Use translation keys that are likely to be stable over time


## Troubleshooting

### Common Issues

1. **Missing Translation Warning**

   ```
   i18next: key "button.new" returned an object instead of string.
   ```

   Solution: Check that the key path is correct and points to a string value.

2. **Namespace Not Found**

   ```
   i18next: namespace "commands" was not yet loaded
   ```

   Solution: Ensure the namespace is properly imported and initialized.

3. **Interpolation Not Working**
   ```
   Expected: "Hello, Alice!"
   Actual: "Hello, {{name}}!"
   ```
   Solution: Verify the interpolation object contains the correct key names.

### Debugging Tips

- Use browser dev tools to inspect `i18next` object
- Check console for i18next warnings and errors
- Verify translation files are properly formatted JSON
- Test with `lng` parameter to simulate different languages

## Related Documentation

- [Commands](./commands.md) - Command-specific string extraction
- [Configuration](./configuration.md) - Language settings configuration
- [Themes](./themes.md) - UI theme considerations for different languages

## External Resources

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)
- [Internationalization Best Practices](https://developer.mozilla.org/en-US/docs/Web/Localization)
