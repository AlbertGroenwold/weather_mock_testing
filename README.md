# Activity Ranking API - Test Suite

## Overview

This repository contains comprehensive testing materials for the **Activity Ranking API** - a weather-based activity recommendation system that provides ranked lists of activities (Skiing, Surfing, Outdoor Sightseeing, Indoor Sightseeing) for cities based on 7-day weather forecasts.

## Project Structure

```
weather_app/
├── manual-test-script.md               # Manual testing procedures
├── bdd-scenarios.feature               # Gherkin BDD scenarios
├── tests/                              # Automated test suite
│   ├── step-definitions/               # Cucumber step implementations
│   │   ├── core.steps.ts               # Primary search and API tests
│   │   └── validations.steps.ts        # Activity ranking validations
│   └── support/                        # Test infrastructure
│       ├── world.ts                    # Simplified test context
│       └── hooks.ts                    # Basic test lifecycle
├── cucumber.config.ts                  # Cucumber test runner configuration
├── package.json                        # Dependencies and scripts
├── tsconfig.json                       # TypeScript configuration
└── README.md                           # This file
```

## Testing Approach

### 1. Manual Testing
- **Comprehensive test script** covering functional, edge case, and usability scenarios
- **Step-by-step procedures** with expected results and validation criteria
- **Real-world test cases** using cities from different climate zones
- **Edge case coverage** including invalid inputs, network issues, and performance validation

### 2. BDD (Behavior-Driven Development)
- **Gherkin scenarios** written from user perspective
- **Complete coverage** of acceptance criteria and user journeys
- **Edge cases and error handling** scenarios for robust testing
- **Data validation** scenarios ensuring ranking logic accuracy

### 3. Automated Testing
- **TypeScript implementation** using Cucumber.js and Chai
- **Mock API responses** for consistent and controlled testing
- **Comprehensive assertions** validating data structure and business logic
- **Performance testing** ensuring response time requirements

## Key Features Tested

### Core Functionality
- ✅ City search with autocomplete suggestions
- ✅ 7-day weather forecast integration
- ✅ Activity ranking based on weather conditions
- ✅ Proper data structure and validation

### Search & Autocomplete
- ✅ Real-time search suggestions
- ✅ Keyboard navigation support
- ✅ International city name handling
- ✅ No results and error state handling

### Weather Logic Validation
- ✅ **Skiing**: High ranks for cold temperatures and snowfall
- ✅ **Surfing**: High ranks for warm coastal conditions
- ✅ **Outdoor Sightseeing**: High ranks for pleasant weather
- ✅ **Indoor Sightseeing**: High ranks during poor weather

### Error Handling
- ✅ Network connectivity issues
- ✅ API timeout scenarios
- ✅ Invalid city inputs
- ✅ Malformed API responses

## How to Run Tests

### Prerequisites
```bash
npm install
```

### Manual Testing
1. Follow the procedures in `manual-test-script.md`
2. Use the provided test data and validation criteria
3. Document results using the included checklist

### Automated BDD Tests
```bash
# Run all tests
npm test

# Generate test reports
npm test
# Report generated as cucumber-report.json in root folder
```

### Test Scripts
- `npm test` - Run complete test suite with JSON report
- `npm run build` - Compile TypeScript

## Test Categories

### Happy Path Tests (`@happy-path`)
- Successful city searches and activity rankings
- Proper autocomplete functionality
- Valid data structure responses

### Autocomplete Tests (`@autocomplete`)
- Search suggestion accuracy
- Keyboard navigation
- Multiple results handling

### Error Handling Tests (`@error-handling`)
- Network failures and timeouts
- Invalid input validation
- API error responses

### Data Validation Tests (`@data-validation`)
- Ranking logic verification
- Weather condition correlation
- Response structure validation

### Performance Tests (`@performance`)
- Response time validation
- Concurrent request handling
- Search suggestion speed

## How AI Assisted Development

### Development Process
- **Initial Setup**: Used AI to generate TypeScript/Cucumber boilerplate configuration
- **Test Scenarios**: Collaborated with AI to brainstorm edge cases, then selected the most critical 9
- **Code Acceleration**: AI helped with syntax and assertion patterns while I focused on test logic
- **My Focus**: Test strategy, scenario prioritization, and business logic validation

### Time Allocation (2-3 hours)
- **30 min**: Test strategy and manual test script design
- **45 min**: Writing and refining 9 BDD scenarios
- **60 min**: Implementing core automation (happy path + critical edge cases)
- **30 min**: Documentation and code cleanup
- **15 min**: Final review and validation

## Trade-offs and Omissions

### Intentional Simplifications
- **Focused scenario set**: 9 critical scenarios instead of exhaustive coverage
- **Basic mocking**: Simple mock responses rather than complex fixture system
- **Core validations**: Essential assertions without extensive data validation
- **Pragmatic structure**: 2 step definition files instead of complex separation

### What I Would Add with More Time
- Additional edge cases for international cities
- More comprehensive performance testing
- Integration with real Open-Meteo API
- Enhanced error recovery scenarios

## Quality Assurance Highlights

### Test Design Strengths
- **User-centric scenarios**: All tests written from user perspective
- **Realistic data**: Test cases use actual city names and weather patterns
- **Edge case coverage**: Comprehensive validation of error conditions
- **Maintainable structure**: Clear separation between test logic and test data

### Reliability Features
- **Deterministic mocking**: Consistent test results across environments
- **Error isolation**: Each test scenario is independent and self-contained
- **Clear assertions**: Specific validation criteria for each expectation
- **Debugging support**: Comprehensive logging and error reporting

### Scalability Considerations
- **Modular architecture**: Easy to add new test scenarios and validation rules
- **Configurable endpoints**: Simple switch between mock and real API testing
- **Extensible data fixtures**: Easy to add new cities and weather conditions
- **Tag-based organization**: Flexible test execution and CI/CD integration

## Development Notes
- Started with 3 core scenarios (happy path, no results, error handling)
- Expanded to 9 scenarios after identifying critical edge cases
- Kept automation simple and focused on demonstrating BDD understanding
- Prioritized maintainability over comprehensive coverage given time constraints

---