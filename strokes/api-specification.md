# API Specification

## Overview

The Strokes Platform API provides the interface between the visual UI and the underlying test execution engine. This API enables the UI to discover generators, build tests, execute scenarios, and retrieve results without requiring users to write code.

## Core API Endpoints

### Generator Management

#### List Available Generators
```typescript
GET /api/generators

Response: {
  generators: GeneratorMetadata[]
}

interface GeneratorMetadata {
  name: string;
  displayName: string;
  version: string;
  author: string;
  description: string;
  category: 'personal' | 'contact' | 'address' | 'business' | 'custom';
  icon: string;
  tags: string[];
  patterns: PatternInfo[];
  configurable: boolean;
  dependencies?: string[];
  countries?: string[];
}
```

#### Get Generator Details
```typescript
GET /api/generators/{generatorName}

Response: {
  generator: GeneratorMetadata;
  configuration: ConfigurationSchema;
  examples: GeneratorExample[];
}
```

#### Get Patterns by Category
```typescript
GET /api/patterns?category={category}&country={country}

Response: {
  patterns: PatternInfo[];
  total: number;
}

interface PatternInfo {
  pattern: string;
  displayName: string;
  description: string;
  example: string;
  category: string;
  generator: string;
  configurable: boolean;
  regex?: string;
}
```

### Test Building

#### Validate Test Scenario
```typescript
POST /api/test/validate

Request: {
  scenario: TestScenario;
}

Response: {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

interface TestScenario {
  name: string;
  description?: string;
  tags?: string[];
  steps: TestStep[];
  data: DataMapping;
  configuration?: TestConfiguration;
}
```

#### Generate Test Preview
```typescript
POST /api/test/preview

Request: {
  scenario: TestScenario;
  sampleSize?: number;
}

Response: {
  preview: TestPreview;
  generatedData: Record<string, string[]>;
}

interface TestPreview {
  steps: PreviewStep[];
  estimatedDuration: number;
  dataPatterns: string[];
}
```

#### Generate Executable Test
```typescript
POST /api/test/generate

Request: {
  scenario: TestScenario;
  format: 'playwright' | 'cucumber' | 'jest';
  options?: GenerationOptions;
}

Response: {
  testCode: string;
  files: TestFile[];
  dependencies: string[];
}
```

### Test Execution

#### Execute Test
```typescript
POST /api/test/execute

Request: {
  testCode: string;
  configuration: ExecutionConfiguration;
}

Response: {
  executionId: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  startTime: string;
}
```

#### Get Execution Status
```typescript
GET /api/test/execution/{executionId}

Response: {
  executionId: string;
  status: 'queued' | 'running' | 'completed' | 'failed';
  progress: number;
  currentStep?: string;
  startTime: string;
  endTime?: string;
  results?: TestResults;
}
```

#### Get Test Results
```typescript
GET /api/test/results/{executionId}

Response: {
  results: TestResults;
  artifacts: TestArtifact[];
}

interface TestResults {
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  steps: StepResult[];
  screenshots: string[];
  videos: string[];
  logs: LogEntry[];
  metrics: TestMetrics;
}
```

### Data Generation

#### Generate Sample Data
```typescript
POST /api/data/generate

Request: {
  patterns: string[];
  count?: number;
  options?: GenerationOptions;
}

Response: {
  data: Record<string, string[]>;
  metadata: GenerationMetadata;
}
```

#### Validate Pattern
```typescript
POST /api/data/validate

Request: {
  pattern: string;
  customRegex?: string;
}

Response: {
  valid: boolean;
  supported: boolean;
  generator?: string;
  example?: string;
  error?: string;
}
```

## Data Models

### Test Scenario Structure
```typescript
interface TestScenario {
  // Basic info
  name: string;
  description?: string;
  tags?: string[];
  
  // Test structure
  steps: TestStep[];
  data: DataMapping;
  
  // Configuration
  configuration?: TestConfiguration;
  
  // Metadata
  createdBy?: string;
  createdAt?: string;
  version?: string;
}

interface TestStep {
  id: string;
  type: StepType;
  description: string;
  target?: ElementSelector;
  value?: string;
  pattern?: string;
  assertion?: Assertion;
  options?: StepOptions;
}

enum StepType {
  NAVIGATE = 'navigate',
  CLICK = 'click',
  FILL = 'fill',
  SELECT = 'select',
  VERIFY = 'verify',
  WAIT = 'wait',
  CUSTOM = 'custom'
}
```

### Data Mapping
```typescript
interface DataMapping {
  fields: Record<string, FieldMapping>;
  global?: Record<string, string>;
}

interface FieldMapping {
  pattern: string;
  customRegex?: string;
  options?: GenerationOptions;
  validation?: ValidationRule[];
}
```

### Configuration
```typescript
interface TestConfiguration {
  browser?: 'chromium' | 'firefox' | 'webkit';
  viewport?: { width: number; height: number };
  timeout?: number;
  retries?: number;
  parallel?: boolean;
  headless?: boolean;
  baseUrl?: string;
  environment?: string;
}

interface ExecutionConfiguration extends TestConfiguration {
  workers?: number;
  reporter?: string;
  outputDir?: string;
  artifacts?: ArtifactConfig;
}
```

## WebSocket Events

### Real-time Test Execution
```typescript
// Connect to execution updates
WebSocket: /ws/execution/{executionId}

// Events
interface ExecutionEvent {
  type: 'status' | 'progress' | 'step' | 'error' | 'complete';
  timestamp: string;
  data: any;
}

// Status updates
{
  type: 'status',
  data: {
    status: 'running',
    currentStep: 'Fill registration form'
  }
}

// Progress updates
{
  type: 'progress',
  data: {
    completed: 3,
    total: 10,
    percentage: 30
  }
}

// Step completion
{
  type: 'step',
  data: {
    stepId: 'step-1',
    status: 'passed',
    duration: 1500,
    screenshot?: 'base64-image-data'
  }
}
```

### Live Data Generation
```typescript
// Connect to data generation updates
WebSocket: /ws/data/generate

// Generate data in real-time
{
  type: 'generate',
  patterns: ['@firstName', '@lastName'],
  count: 10
}

// Receive generated data
{
  type: 'data',
  data: {
    '@firstName': ['John', 'Sarah', 'Michael'],
    '@lastName': ['Smith', 'Johnson', 'Brown']
  }
}
```

## Authentication & Authorization

### API Key Authentication
```typescript
Headers: {
  'Authorization': 'Bearer {api-key}',
  'Content-Type': 'application/json'
}
```

### User Permissions
```typescript
interface UserPermissions {
  generators: {
    read: boolean;
    create: boolean;
    update: boolean;
    delete: boolean;
  };
  tests: {
    read: boolean;
    create: boolean;
    execute: boolean;
    delete: boolean;
  };
  results: {
    read: boolean;
    export: boolean;
  };
}
```

## Error Handling

### Standard Error Response
```typescript
interface ApiError {
  error: {
    code: string;
    message: string;
    details?: any;
    timestamp: string;
    requestId: string;
  };
}

// Common error codes
enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  GENERATOR_NOT_FOUND = 'GENERATOR_NOT_FOUND',
  PATTERN_NOT_SUPPORTED = 'PATTERN_NOT_SUPPORTED',
  EXECUTION_FAILED = 'EXECUTION_FAILED',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  UNAUTHORIZED = 'UNAUTHORIZED',
  INTERNAL_ERROR = 'INTERNAL_ERROR'
}
```

### Error Examples
```typescript
// Validation error
{
  error: {
    code: 'VALIDATION_ERROR',
    message: 'Invalid test scenario',
    details: {
      field: 'steps[0].pattern',
      issue: 'Pattern @invalid-pattern is not supported',
      suggestions: ['@firstName', '@lastName']
    }
  }
}

// Generator not found
{
  error: {
    code: 'GENERATOR_NOT_FOUND',
    message: 'Generator custom-generator not found',
    details: {
      available: ['name-generator', 'phone-generator', 'address-generator']
    }
  }
}
```

## Rate Limiting

### Limits
```typescript
// Rate limits per endpoint
const rateLimits = {
  '/api/generators': '100/minute',
  '/api/test/execute': '10/minute',
  '/api/data/generate': '50/minute'
};

// Headers in response
Headers: {
  'X-RateLimit-Limit': '100',
  'X-RateLimit-Remaining': '95',
  'X-RateLimit-Reset': '1640995200'
}
```

## Pagination

### Paginated Responses
```typescript
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Query parameters
GET /api/generators?page=1&limit=20&sort=name&order=asc
```

## Caching

### Cache Headers
```typescript
// Generator metadata (cache for 1 hour)
Headers: {
  'Cache-Control': 'public, max-age=3600',
  'ETag': '"generator-metadata-v1.2.3"'
}

// Test results (cache for 24 hours)
Headers: {
  'Cache-Control': 'private, max-age=86400',
  'ETag': '"test-results-abc123"'
}
```

## SDK Examples

### JavaScript/TypeScript SDK
```typescript
import { StrokesAPI } from '@strokes/sdk';

const api = new StrokesAPI({
  baseUrl: 'https://api.strokes.dev',
  apiKey: 'your-api-key'
});

// List generators
const generators = await api.generators.list();

// Create test scenario
const scenario = {
  name: 'User Registration Test',
  steps: [
    { type: 'navigate', target: '/register' },
    { type: 'fill', target: '#firstName', pattern: '@firstName' },
    { type: 'fill', target: '#phone', pattern: '@jamaica-phone' },
    { type: 'click', target: '#submit' }
  ]
};

// Execute test
const execution = await api.tests.execute(scenario);
const results = await api.tests.waitForResults(execution.id);
```

### Python SDK
```python
from strokes_sdk import StrokesAPI

api = StrokesAPI(
    base_url='https://api.strokes.dev',
    api_key='your-api-key'
)

# Generate sample data
data = api.data.generate([
    '@firstName',
    '@jamaica-phone',
    '@unique-email'
], count=10)

print(data)
```

## Integration Examples

### React Component
```typescript
import { useStrokes } from '@strokes/react';

function TestBuilder() {
  const { generators, createTest, executeTest } = useStrokes();
  
  const handleExecute = async (scenario) => {
    const execution = await executeTest(scenario);
    // Handle execution...
  };
  
  return (
    <div>
      {generators.map(gen => (
        <GeneratorCard key={gen.name} generator={gen} />
      ))}
    </div>
  );
}
```

### CLI Integration
```bash
# Install CLI
npm install -g @strokes/cli

# Execute test
strokes test run --scenario ./test-scenario.json

# Generate data
strokes data generate --patterns "@firstName,@jamaica-phone" --count 100
```