# UI Components

## Overview

The Strokes platform UI is built around intuitive, drag-and-drop components that enable QA testers to create comprehensive test scenarios without writing code. This document outlines the key UI components and their interactions.

## Core Layout

### Main Application Shell
```
┌─────────────────────────────────────────────────────────────┐
│                    Header Navigation                        │
├─────────────────┬───────────────────────┬───────────────────┤
│   Generator     │                       │    Properties    │
│   Palette       │     Canvas Area       │    Panel         │
│                 │                       │                  │
│   📝 Names      │   ┌─────────────────┐ │  🔧 Step Config  │
│   📞 Phones     │   │                 │ │                  │
│   🏠 Address    │   │   Test Flow     │ │  📊 Data Preview │
│   ✉️  Email     │   │                 │ │                  │
│   🏢 Business   │   └─────────────────┘ │  ⚙️  Settings    │
│                 │                       │                  │
├─────────────────┼───────────────────────┼───────────────────┤
│                    Footer Status Bar                       │
└─────────────────────────────────────────────────────────────┘
```

## Generator Palette

### Generator Categories
```typescript
interface GeneratorCategory {
  name: string;
  icon: string;
  color: string;
  generators: GeneratorCard[];
  expanded: boolean;
}

const categories = [
  {
    name: 'Personal',
    icon: '👤',
    color: '#3B82F6',
    generators: [
      { pattern: '@firstName', name: 'First Name', example: 'Marcus' },
      { pattern: '@lastName', name: 'Last Name', example: 'Johnson' },
      { pattern: '@fullName', name: 'Full Name', example: 'Sarah Johnson' }
    ]
  },
  {
    name: 'Contact',
    icon: '📞',
    color: '#10B981',
    generators: [
      { pattern: '@jamaica-phone', name: 'Jamaica Phone', example: '876-555-1234' },
      { pattern: '@us-phone', name: 'US Phone', example: '+1-555-123-4567' },
      { pattern: '@unique-email', name: 'Email', example: 'user@example.com' }
    ]
  }
];
```

### Generator Card Component
```typescript
interface GeneratorCard {
  pattern: string;
  displayName: string;
  description: string;
  example: string;
  icon: string;
  category: string;
  draggable: boolean;
  configurable: boolean;
}

// Visual representation
┌─────────────────────────────┐
│ 📞  Jamaica Phone           │
│ Generates Jamaica phone     │
│ numbers in standard format  │
│                             │
│ Example: 876-555-1234       │
│                             │
│ [🔧 Configure] [📋 Copy]    │
└─────────────────────────────┘
```

### Search and Filter
```typescript
interface PaletteFilters {
  searchTerm: string;
  categories: string[];
  countries: string[];
  tags: string[];
}

// Search component
┌─────────────────────────────┐
│ 🔍 Search generators...     │
├─────────────────────────────┤
│ 📂 Categories               │
│ ☑️ Personal                 │
│ ☑️ Contact                  │
│ ☐ Address                   │
│ ☐ Business                  │
├─────────────────────────────┤
│ 🌍 Countries                │
│ ☑️ Jamaica                  │
│ ☐ United States             │
│ ☐ Canada                    │
└─────────────────────────────┘
```

## Canvas Area

### Test Flow Builder
```typescript
interface TestFlow {
  steps: TestStep[];
  connections: Connection[];
  layout: 'vertical' | 'horizontal';
}

interface TestStep {
  id: string;
  type: StepType;
  position: { x: number; y: number };
  data: StepData;
  validation: ValidationState;
}

// Visual flow representation
┌─────────────────┐
│   🏠 Navigate   │
│   to /register  │
└─────────┬───────┘
          │
┌─────────▼───────┐
│   📝 Fill Form  │
│   First Name:   │
│   [@firstName]  │
└─────────┬───────┘
          │
┌─────────▼───────┐
│   🖱️ Click      │
│   Submit Button │
└─────────┬───────┘
          │
┌─────────▼───────┐
│   ✅ Verify     │
│   Success Page  │
└─────────────────┘
```

### Step Types

#### Navigation Step
```typescript
interface NavigationStep {
  type: 'navigate';
  url: string;
  waitFor?: string;
  timeout?: number;
}

// Visual component
┌─────────────────────────────┐
│ 🏠 Navigate                 │
├─────────────────────────────┤
│ URL: [/register        ] 📝 │
│ Wait for: [page-load   ] ▼  │
│ Timeout: [5000ms       ] ⏱️ │
└─────────────────────────────┘
```

#### Form Fill Step
```typescript
interface FillStep {
  type: 'fill';
  selector: string;
  pattern?: string;
  value?: string;
  validation?: ValidationRule[];
}

// Visual component
┌─────────────────────────────┐
│ 📝 Fill Field               │
├─────────────────────────────┤
│ Field: [#firstName     ] 🎯 │
│ Data:  [@firstName     ] 📊 │
│ Preview: Marcus             │
│                             │
│ [🔧 Configure Pattern]      │
└─────────────────────────────┘
```

#### Click Step
```typescript
interface ClickStep {
  type: 'click';
  selector: string;
  waitFor?: string;
  doubleClick?: boolean;
}

// Visual component
┌─────────────────────────────┐
│ 🖱️ Click Element            │
├─────────────────────────────┤
│ Target: [#submit-btn   ] 🎯 │
│ Type: [Single Click    ] ▼  │
│ Wait: [navigation      ] ⏳ │
└─────────────────────────────┘
```

#### Verification Step
```typescript
interface VerifyStep {
  type: 'verify';
  assertion: Assertion;
  timeout?: number;
}

// Visual component
┌─────────────────────────────┐
│ ✅ Verify                   │
├─────────────────────────────┤
│ Check: [Text exists    ] ▼  │
│ Target: [.success-msg  ] 🎯 │
│ Value: [Registration   ] 📝 │
│        [successful     ]    │
└─────────────────────────────┘
```

### Drag and Drop Interactions

#### Drop Zones
```typescript
interface DropZone {
  id: string;
  accepts: string[];
  position: 'before' | 'after' | 'inside';
  highlight: boolean;
}

// Visual feedback
┌─────────────────────────────┐
│ 📝 Fill Form                │ ← Existing step
├─────────────────────────────┤
│ ┌─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐ │ ← Drop zone (highlighted)
│ │   Drop step here        │ │
│ └─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘ │
└─────────────────────────────┘
```

#### Pattern Assignment
```typescript
// Drag pattern onto form field
┌─────────────────┐     ┌─────────────────┐
│ 📞 Jamaica Phone│ ──▶ │ Phone: [____]   │
│ 876-555-1234    │     │ [@jamaica-phone]│
└─────────────────┘     └─────────────────┘
```

## Properties Panel

### Step Configuration
```typescript
interface StepProperties {
  basic: BasicProperties;
  advanced: AdvancedProperties;
  validation: ValidationProperties;
  data: DataProperties;
}

// Visual panel
┌─────────────────────────────┐
│ 🔧 Step Properties          │
├─────────────────────────────┤
│ Name: [Fill First Name ] 📝 │
│ Description: [Enter user's  │
│              first name]    │
├─────────────────────────────┤
│ 📊 Data Configuration       │
│ Pattern: [@firstName    ] ▼ │
│ Preview: Marcus             │
│ [🎲 Generate New]           │
├─────────────────────────────┤
│ ⚙️ Advanced Options         │
│ Timeout: [5000ms       ] ⏱️ │
│ Retry: [3 times        ] 🔄 │
│ Wait: [element visible ] ⏳ │
└─────────────────────────────┘
```

### Data Preview
```typescript
interface DataPreview {
  pattern: string;
  samples: string[];
  count: number;
  refreshable: boolean;
}

// Visual component
┌─────────────────────────────┐
│ 📊 Data Preview             │
├─────────────────────────────┤
│ Pattern: @firstName         │
│                             │
│ Samples:                    │
│ • Marcus                    │
│ • Sarah                     │
│ • David                     │
│ • Jennifer                  │
│ • Michael                   │
│                             │
│ [🎲 Generate More] [📋 Copy]│
└─────────────────────────────┘
```

### Pattern Configuration
```typescript
interface PatternConfig {
  pattern: string;
  customRegex?: string;
  options: GeneratorOptions;
  validation: ValidationRule[];
}

// Visual configuration
┌─────────────────────────────┐
│ 🔧 Pattern Configuration    │
├─────────────────────────────┤
│ Base Pattern:               │
│ [@jamaica-phone]            │
│                             │
│ ☐ Use Custom Regex          │
│ Regex: [                 ]  │
│                             │
│ Options:                    │
│ Format: [International  ] ▼ │
│ Include +: [Yes         ] ▼ │
│                             │
│ [💾 Save] [🔄 Reset]        │
└─────────────────────────────┘
```

## Test Execution

### Execution Controls
```typescript
interface ExecutionControls {
  status: ExecutionStatus;
  progress: number;
  controls: ControlButton[];
}

// Visual controls
┌─────────────────────────────┐
│ ▶️ Execute Test              │
├─────────────────────────────┤
│ Status: Running             │
│ Progress: ████████░░ 80%    │
│ Step: Filling form fields   │
│                             │
│ [⏸️ Pause] [⏹️ Stop] [🔄 Restart] │
└─────────────────────────────┘
```

### Live Execution View
```typescript
interface LiveExecution {
  currentStep: TestStep;
  screenshot?: string;
  logs: LogEntry[];
  metrics: ExecutionMetrics;
}

// Visual execution monitor
┌─────────────────────────────┐
│ 🎬 Live Execution           │
├─────────────────────────────┤
│ Current Step:               │
│ 📝 Fill First Name          │
│                             │
│ ┌─────────────────────────┐ │
│ │                         │ │
│ │    Browser Screenshot   │ │
│ │                         │ │
│ └─────────────────────────┘ │
│                             │
│ Duration: 00:02:15          │
│ Steps: 3/5 completed        │
└─────────────────────────────┘
```

## Results Dashboard

### Test Results Summary
```typescript
interface TestResults {
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  steps: StepResult[];
  artifacts: TestArtifact[];
}

// Visual results
┌─────────────────────────────┐
│ 📊 Test Results             │
├─────────────────────────────┤
│ Status: ✅ PASSED           │
│ Duration: 00:02:45          │
│ Steps: 5/5 completed        │
│                             │
│ Step Results:               │
│ ✅ Navigate to /register    │
│ ✅ Fill first name          │
│ ✅ Fill phone number        │
│ ✅ Click submit             │
│ ✅ Verify success           │
│                             │
│ [📸 Screenshots] [🎥 Video] │
│ [📄 Report] [🔄 Re-run]     │
└─────────────────────────────┘
```

### Artifacts Viewer
```typescript
interface ArtifactViewer {
  screenshots: Screenshot[];
  videos: Video[];
  logs: LogEntry[];
  reports: Report[];
}

// Visual artifacts
┌─────────────────────────────┐
│ 📁 Test Artifacts           │
├─────────────────────────────┤
│ 📸 Screenshots (5)          │
│ ┌─────┐ ┌─────┐ ┌─────┐     │
│ │ 1   │ │ 2   │ │ 3   │     │
│ └─────┘ └─────┘ └─────┘     │
│                             │
│ 🎥 Video Recording          │
│ ▶️ test-execution.mp4        │
│                             │
│ 📄 Reports                  │
│ • HTML Report               │
│ • JSON Results              │
│ • JUnit XML                 │
└─────────────────────────────┘
```

## Responsive Design

### Mobile Layout
```
┌─────────────────┐
│ ☰ Menu          │
├─────────────────┤
│                 │
│   Test Canvas   │
│                 │
├─────────────────┤
│ 🔧 Properties   │
│ (Collapsible)   │
└─────────────────┘
```

### Tablet Layout
```
┌─────────────────────────────┐
│        Header               │
├─────────┬───────────────────┤
│ Palette │                   │
│         │   Canvas Area     │
│ (Slide) │                   │
├─────────┼───────────────────┤
│         │   Properties      │
│         │   (Bottom Panel)  │
└─────────┴───────────────────┘
```

## Accessibility Features

### Keyboard Navigation
- Tab through all interactive elements
- Arrow keys for canvas navigation
- Space/Enter for activation
- Escape for cancellation

### Screen Reader Support
- ARIA labels for all components
- Role definitions for custom elements
- Live regions for status updates
- Descriptive text for visual elements

### Visual Accessibility
- High contrast mode support
- Scalable fonts and UI elements
- Color-blind friendly palette
- Focus indicators

## Theming and Customization

### Theme Configuration
```typescript
interface Theme {
  colors: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  components: ComponentStyles;
}

const lightTheme = {
  colors: {
    primary: '#3B82F6',
    secondary: '#10B981',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: '#1F2937'
  }
};
```

### Custom Branding
- Logo replacement
- Color scheme customization
- Font family selection
- Custom CSS injection

## Performance Considerations

### Virtual Scrolling
- Large generator lists
- Extensive test histories
- Long execution logs

### Lazy Loading
- Generator metadata
- Test artifacts
- Historical data

### Caching Strategy
- Generator definitions
- User preferences
- Recent test data

### Optimization
- Debounced search
- Memoized components
- Efficient re-rendering