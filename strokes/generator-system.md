# Generator System

## Overview

The Generator System is the core engine that powers data generation in the Strokes platform. It provides a standardized way to create, manage, and execute data generators that produce realistic test data based on patterns.

## Generator Interface

All generators must implement the standard interface:

```typescript
interface IDataGenerator {
  // Metadata
  name: string;
  version: string;
  author: string;
  description: string;
  
  // Supported patterns
  patterns: string[];
  
  // Core functionality
  generate(pattern: string, options?: GeneratorOptions): string;
  supports(pattern: string): boolean;
  validate?(pattern: string): boolean;
  
  // Configuration
  configure?(config: GeneratorConfig): void;
  getMetadata(): GeneratorMetadata;
}
```

## Generator Categories

### Built-in Generators

#### Name Generator
- **Patterns**: `@firstName`, `@lastName`, `@middleName`, `@fullName`
- **Purpose**: Generate realistic personal names
- **Examples**: 
  - `@firstName` → "Marcus"
  - `@fullName` → "Sarah Johnson"

#### Phone Generator
- **Patterns**: `@{country}-phone`
- **Purpose**: Generate country-specific phone numbers
- **Examples**:
  - `@jamaica-phone` → "876-555-1234"
  - `@us-phone` → "+1-555-123-4567"
  - `@canada-phone` → "+1-416-555-1234"

#### Address Generator
- **Patterns**: `@{country}-address-{component}`
- **Purpose**: Generate country-specific address components
- **Examples**:
  - `@jamaica-address-street-name` → "Hope Road"
  - `@us-address-street-number` → "123"
  - `@canada-city` → "Toronto"

#### Email Generator
- **Patterns**: `@unique-email`, `@{domain}-email`
- **Purpose**: Generate unique email addresses
- **Examples**:
  - `@unique-email` → "user123@example.com"
  - `@gmail-email` → "testuser@gmail.com"

### Community Generators

#### Banking Generator
- **Patterns**: `@account-number`, `@routing-number`, `@swift-code`
- **Purpose**: Generate banking-related test data
- **Examples**:
  - `@account-number` → "1234567890"
  - `@swift-code` → "CHASUS33"

#### Healthcare Generator
- **Patterns**: `@patient-id`, `@insurance-number`, `@medical-record`
- **Purpose**: Generate healthcare-specific test data
- **Examples**:
  - `@patient-id` → "P123456789"
  - `@insurance-number` → "INS-987654321"

## Pattern Syntax

### Basic Patterns
```
[@generatorType]                    # Simple pattern
[@generatorType-component]          # Component-specific pattern
[@country-generatorType-component]  # Country-specific pattern
```

### Regex Override
```
[@pattern:/regex/]                  # Custom regex pattern
[@pattern:/regex/flags]             # Regex with flags
```

### Examples
```
[@firstName]                        # Basic name generation
[@jamaica-phone]                    # Country-specific phone
[@firstName:/^[A-Z][a-z]{4,8}$/]   # Custom regex for names
[@us-postal:/^\d{5}-\d{4}$/]       # Custom postal code format
```

## Generator Metadata

Each generator provides metadata for the UI:

```typescript
interface GeneratorMetadata {
  // Basic info
  name: string;
  displayName: string;
  description: string;
  version: string;
  author: string;
  
  // UI presentation
  category: 'personal' | 'contact' | 'address' | 'business' | 'custom';
  icon: string;
  tags: string[];
  
  // Patterns
  patterns: PatternInfo[];
  
  // Configuration
  configurable: boolean;
  configuration?: ConfigurationSchema;
  
  // Dependencies
  dependencies?: string[];
  countries?: string[];
}

interface PatternInfo {
  pattern: string;
  displayName: string;
  description: string;
  example: string;
  category: string;
  configurable: boolean;
  regex?: string;
}
```

## Generator Registry

The registry manages all available generators:

```typescript
class GeneratorRegistry {
  // Registration
  register(generator: IDataGenerator): void;
  unregister(name: string): void;
  
  // Discovery
  list(): GeneratorMetadata[];
  find(name: string): IDataGenerator | null;
  findByPattern(pattern: string): IDataGenerator | null;
  
  // Validation
  validate(generator: IDataGenerator): ValidationResult;
  validatePattern(pattern: string): boolean;
  
  // Configuration
  configure(name: string, config: GeneratorConfig): void;
  getConfiguration(name: string): GeneratorConfig;
}
```

## Configuration System

### Generator Configuration
```typescript
interface GeneratorConfig {
  enabled: boolean;
  version: string;
  settings: Record<string, any>;
  overrides?: Record<string, string>;
}
```

### Platform Configuration
```json
{
  "generators": {
    "name-generator": {
      "enabled": true,
      "version": "1.0.0",
      "settings": {
        "locale": "en",
        "style": "professional"
      }
    },
    "phone-generator": {
      "enabled": true,
      "version": "1.2.0",
      "settings": {
        "format": "international",
        "countries": ["jamaica", "us", "canada"]
      }
    }
  },
  "patterns": {
    "@firstName": "name-generator",
    "@jamaica-phone": "phone-generator"
  }
}
```

## Generator Development

### Creating a Generator

1. **Implement Interface**
```typescript
class CustomGenerator implements IDataGenerator {
  name = 'custom-generator';
  version = '1.0.0';
  author = 'developer-name';
  patterns = ['@custom-pattern'];
  
  generate(pattern: string): string {
    // Implementation logic
  }
  
  supports(pattern: string): boolean {
    return this.patterns.includes(pattern);
  }
  
  getMetadata(): GeneratorMetadata {
    // Return metadata
  }
}
```

2. **Register Generator**
```typescript
const registry = new GeneratorRegistry();
registry.register(new CustomGenerator());
```

3. **Test Generator**
```typescript
const generator = registry.find('custom-generator');
const result = generator.generate('@custom-pattern');
console.log(result); // Generated data
```

### Best Practices

#### Data Quality
- Generate realistic, diverse data
- Avoid patterns that could be offensive
- Ensure data meets format requirements
- Provide consistent output for same inputs

#### Performance
- Cache expensive operations
- Minimize external dependencies
- Optimize for repeated calls
- Handle large-scale generation efficiently

#### Maintainability
- Use clear, descriptive pattern names
- Provide comprehensive documentation
- Include usage examples
- Version generators appropriately

## Integration with UI

### Generator Discovery
The UI queries the registry to build its interface:

```typescript
// Get all available generators
const generators = registry.list();

// Build UI components for each generator
generators.forEach(generator => {
  generator.patterns.forEach(pattern => {
    // Create UI element for pattern
    createPatternSelector(pattern);
  });
});
```

### Pattern Selection
Users select patterns through visual interface:

```typescript
// User selects pattern in UI
const selectedPattern = '@jamaica-phone';

// UI validates pattern
const isValid = registry.validatePattern(selectedPattern);

// Generate preview data
const generator = registry.findByPattern(selectedPattern);
const preview = generator.generate(selectedPattern);
```

### Test Generation
Convert visual test to executable code:

```typescript
// User's visual test scenario
const scenario = {
  steps: [
    { type: 'fill', field: 'firstName', pattern: '@firstName' },
    { type: 'fill', field: 'phone', pattern: '@jamaica-phone' }
  ]
};

// Generate test data
const testData = {};
scenario.steps.forEach(step => {
  if (step.pattern) {
    const generator = registry.findByPattern(step.pattern);
    testData[step.field] = generator.generate(step.pattern);
  }
});
```

## Error Handling

### Generator Errors
- **Pattern Not Supported**: Clear error message with suggestions
- **Configuration Invalid**: Validation errors with specific details
- **Generation Failed**: Fallback to default values or retry logic

### Registry Errors
- **Generator Not Found**: List available alternatives
- **Version Conflicts**: Clear upgrade/downgrade paths
- **Dependency Missing**: Automatic dependency resolution

## Testing Generators

### Unit Testing
```typescript
describe('NameGenerator', () => {
  const generator = new NameGenerator();
  
  test('generates valid first names', () => {
    const name = generator.generate('@firstName');
    expect(name).toMatch(/^[A-Z][a-z]+$/);
  });
  
  test('supports expected patterns', () => {
    expect(generator.supports('@firstName')).toBe(true);
    expect(generator.supports('@invalid')).toBe(false);
  });
});
```

### Integration Testing
```typescript
describe('Generator Registry', () => {
  test('registers and finds generators', () => {
    const registry = new GeneratorRegistry();
    const generator = new NameGenerator();
    
    registry.register(generator);
    
    const found = registry.find('name-generator');
    expect(found).toBe(generator);
  });
});
```