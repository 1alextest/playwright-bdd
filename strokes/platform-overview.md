# Platform Overview

## Architecture

The Strokes platform consists of three main layers:

```
┌─────────────────────────────────────────────────────────┐
│                    Visual UI Layer                      │
│  • Drag & Drop Test Builder                            │
│  • Generator Marketplace                               │
│  • Results Dashboard                                   │
└─────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────┐
│                   Platform Engine                      │
│  • Pattern Registry                                    │
│  • Generator System                                    │
│  • Test Execution                                      │
└─────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────┐
│                 Playwright BDD Core                    │
│  • Test Runner                                         │
│  • Browser Automation                                  │
│  • Reporting                                           │
└─────────────────────────────────────────────────────────┘
```

## Key Concepts

### Test Scenarios
Visual representations of test flows that users build through drag-and-drop:
- **Steps**: Individual actions (navigate, click, fill, verify)
- **Data Patterns**: Placeholders for generated test data
- **Assertions**: Expected outcomes and validations

### Data Generators
Modular components that generate test data based on patterns:
- **Built-in Generators**: Names, phones, addresses, emails
- **Community Generators**: Domain-specific or country-specific data
- **Custom Generators**: User-created generators for specific needs

### Pattern System
Standardized way to specify data generation:
```
[@generatorType-component]           # Basic pattern
[@generatorType-component:/regex/]   # With regex override
[@country-generatorType-component]   # Country-specific
```

### Template System
Pre-built test scenarios for common use cases:
- **Domain Templates**: E-commerce, Banking, Healthcare
- **Feature Templates**: Registration, Login, Checkout
- **Country Templates**: Localized test scenarios

## User Workflows

### QA Tester Workflow
1. **Select Template** - Choose from pre-built scenarios or start blank
2. **Build Test** - Drag and drop components to create test flow
3. **Configure Data** - Select data patterns for form fields
4. **Preview** - See generated test data and flow
5. **Execute** - Run test and view results
6. **Maintain** - Update tests as application changes

### Developer Workflow
1. **Create Generator** - Build new data generation patterns
2. **Test Generator** - Validate generator output
3. **Package Generator** - Prepare for community sharing
4. **Publish** - Share with community through marketplace
5. **Maintain** - Update and improve based on feedback

## Integration Points

### Engine APIs
The platform engine exposes APIs for the visual UI:
- **Generator Discovery** - List available generators and patterns
- **Test Generation** - Convert visual scenarios to executable tests
- **Execution Control** - Run tests and manage execution
- **Results Processing** - Format and present test results

### Extension Points
The platform supports extensions through:
- **Generator Plugins** - Custom data generation logic
- **Step Definitions** - Custom test actions
- **Reporters** - Custom result formatting
- **Templates** - Pre-built test scenarios

## Technology Stack

### Core Technologies
- **Playwright** - Browser automation and testing
- **Playwright BDD** - Behavior-driven development framework
- **TypeScript** - Type-safe development
- **Node.js** - Runtime environment

### Future UI Technologies (Recommended)
- **React/Vue/Angular** - Frontend framework
- **Electron** - Desktop application wrapper
- **Web-based** - Browser-based interface
- **REST/GraphQL** - API communication

## Deployment Models

### Cloud-Based
- **SaaS Platform** - Hosted solution with multi-tenancy
- **Team Collaboration** - Shared generators and templates
- **Scalable Execution** - Cloud-based test execution

### On-Premise
- **Enterprise Installation** - Self-hosted solution
- **Security Compliance** - Meet enterprise security requirements
- **Custom Integration** - Integrate with existing tools

### Hybrid
- **Local Development** - Local test creation and debugging
- **Cloud Execution** - Scalable test execution in cloud
- **Synchronized Assets** - Shared generators and templates

## Success Metrics

### User Adoption
- **Test Creation Speed** - Time to create new tests
- **User Onboarding** - Time for new users to become productive
- **Test Maintenance** - Effort required to maintain existing tests

### Platform Health
- **Generator Usage** - Most popular data patterns
- **Community Contributions** - Rate of new generators and templates
- **Platform Stability** - Test execution reliability

### Business Impact
- **Testing Coverage** - Increase in automated test coverage
- **Bug Detection** - Earlier detection of issues
- **Release Velocity** - Faster release cycles through automation