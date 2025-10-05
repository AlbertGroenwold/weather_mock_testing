# Manual Test Script: Activity Ranking API with City Search

## Test Overview
This manual test script validates the Activity Ranking API that provides weather-based activity recommendations for cities with autocomplete search functionality.

## Preconditions
- API endpoint is accessible and functional
- Open-Meteo API integration is configured
- Test environment has stable internet connectivity
- Browser/client application is loaded and ready
- Test data includes valid city names for verification

---

## Test Suite 1: Core Functionality - Activity Ranking

### Test Case 1.1: Valid City Search with Activity Rankings
**Objective**: Verify the API returns ranked activities for a valid city

**Test Steps**:
1. Navigate to the search interface
2. Enter a well-known city name (e.g., "London")
3. Select the city from autocomplete suggestions or press Enter
4. Wait for API response

**Expected Results**:
- API returns HTTP 200 status
- Response contains 7 days of data
- Each day includes all 4 activities: Skiing, Surfing, Outdoor Sightseeing, Indoor Sightseeing
- Each activity has:
  - Date (next 7 days from current date)
  - Activity name
  - Rank (1-10 scale)
  - Reasoning text explaining the rank
- Rankings reflect logical weather conditions (e.g., skiing ranked higher in cold/snowy conditions)

### Test Case 1.2: Multiple City Comparison
**Objective**: Verify different cities return different rankings based on their weather

**Test Steps**:
1. Search for a warm climate city (e.g., "Miami")
2. Note the activity rankings
3. Search for a cold climate city (e.g., "Reykjavik")
4. Compare rankings between the two cities

**Expected Results**:
- Miami shows higher rankings for Surfing and Outdoor Sightseeing
- Reykjavik shows higher rankings for Skiing and Indoor Sightseeing
- Rankings reflect realistic weather patterns for each location

### Test Case 1.3: Ranking Logic Validation
**Objective**: Verify ranking logic aligns with weather conditions

**Test Steps**:
1. Search for a city with known current weather conditions
2. Review the reasoning text for each activity ranking
3. Cross-reference with actual weather data if available

**Expected Results**:
- Skiing ranks high (7-10) when temperature < 5°C and snowfall expected
- Surfing ranks high (7-10) with moderate winds and warm temperatures
- Outdoor Sightseeing ranks high (7-10) with clear skies and 15-25°C
- Indoor Sightseeing ranks high (7-10) during poor weather conditions
- Reasoning text accurately describes weather conditions

---

## Test Suite 2: Autocomplete Search Functionality

### Test Case 2.1: Autocomplete Suggestions - Happy Path
**Objective**: Verify autocomplete provides relevant city suggestions

**Test Steps**:
1. Click in the search box
2. Type partial city name (e.g., "Lond")
3. Observe autocomplete dropdown
4. Select a suggestion from the list

**Expected Results**:
- Autocomplete dropdown appears after 2-3 characters
- Suggestions are relevant to the input text
- Suggestions include city and country/state information
- Selecting a suggestion populates the search box
- Activity ranking request is automatically triggered

### Test Case 2.2: Autocomplete with Multiple Matches
**Objective**: Verify handling of common city name prefixes

**Test Steps**:
1. Type a common prefix (e.g., "San")
2. Observe the number and variety of suggestions
3. Scroll through available options
4. Select different options to verify each works

**Expected Results**:
- Multiple relevant cities are shown (San Francisco, San Diego, Santiago, etc.)
- List is manageable (5-10 suggestions max)
- Each suggestion is selectable and functional

### Test Case 2.3: Autocomplete Performance
**Objective**: Verify autocomplete responds quickly to user input

**Test Steps**:
1. Type characters rapidly in the search box
2. Observe response time for suggestions
3. Test with slow and fast typing speeds

**Expected Results**:
- Suggestions appear within 300ms of typing
- No duplicate API calls for rapid typing
- Suggestions update appropriately as more characters are typed

---

## Test Suite 3: Edge Cases and Error Handling

### Test Case 3.1: Invalid City Names
**Objective**: Verify system handles invalid or non-existent cities

**Test Steps**:
1. Enter completely invalid text (e.g., "XYZ123")
2. Enter a valid-looking but non-existent city (e.g., "Faketown")
3. Enter special characters and symbols
4. Submit each search

**Expected Results**:
- Invalid entries show appropriate error messages
- No autocomplete suggestions for invalid text
- System doesn't crash or show generic error pages
- Error messages are user-friendly and actionable

### Test Case 3.2: Empty and Null Inputs
**Objective**: Verify handling of empty search inputs

**Test Steps**:
1. Submit search with empty input field
2. Enter only spaces and submit
3. Enter single character and submit

**Expected Results**:
- Empty submissions show validation message
- Space-only input is handled gracefully
- Single character input either shows error or limited suggestions

### Test Case 3.3: API Timeout and Network Issues
**Objective**: Verify system behavior during API failures

**Test Steps**:
1. Simulate slow network connection (if possible)
2. Search for a valid city during simulated network issues
3. Observe system behavior and user feedback

**Expected Results**:
- Loading indicators appear during API calls
- Timeout errors show user-friendly messages
- System suggests retry options
- Application remains responsive during API calls

### Test Case 3.4: Special Characters and International Cities
**Objective**: Verify handling of non-English city names

**Test Steps**:
1. Search for cities with accented characters (e.g., "São Paulo")
2. Search for cities with non-Latin characters (e.g., "москва" for Moscow)
3. Test various international characters and symbols

**Expected Results**:
- International characters are handled correctly
- Autocomplete works with accented characters
- Search results are accurate for international cities

---

## Test Suite 4: Data Validation and Consistency

### Test Case 4.1: Date Range Validation
**Objective**: Verify correct 7-day forecast period

**Test Steps**:
1. Search for any valid city
2. Check the dates in the response
3. Verify date sequence and format

**Expected Results**:
- Exactly 7 days of data returned
- Dates start from current date or next day
- Dates are in consecutive order
- Date format is consistent and readable

### Test Case 4.2: Ranking Scale Validation
**Objective**: Verify ranking values are within expected range

**Test Steps**:
1. Search multiple cities with varying weather conditions
2. Review all ranking values across all activities and dates
3. Verify ranking scale consistency

**Expected Results**:
- All rankings are integers between 1-10
- No null or undefined ranking values
- Rankings vary appropriately based on weather conditions

### Test Case 4.3: Response Time Validation
**Objective**: Verify API response times are acceptable

**Test Steps**:
1. Search for 5 different cities
2. Measure response time for each search
3. Test during different times of day if possible

**Expected Results**:
- Average response time under 3 seconds
- No response takes longer than 10 seconds
- Response times are consistent across different searches

---

## Test Suite 5: User Experience and Interface

### Test Case 5.1: Search Box Usability
**Objective**: Verify search interface is user-friendly

**Test Steps**:
1. Navigate to search interface
2. Test keyboard navigation in autocomplete
3. Test mouse interaction with suggestions
4. Test clearing search and starting over

**Expected Results**:
- Search box is clearly visible and accessible
- Keyboard arrows navigate autocomplete suggestions
- Enter key selects highlighted suggestion
- Escape key closes autocomplete dropdown
- Clear/X button empties search box

### Test Case 5.2: Results Display
**Objective**: Verify activity rankings are clearly presented

**Test Steps**:
1. Complete a successful search
2. Review the layout and presentation of results
3. Check readability and organization

**Expected Results**:
- Results are organized by date
- Activities are clearly labeled
- Rankings are prominently displayed
- Reasoning text is readable and informative
- Layout is responsive and well-formatted

---

## Test Execution Notes

### Prerequisites for Testing:
- Record test environment details (browser, OS, network)
- Note current date/time for date validation
- Prepare list of test cities from different climate zones
- Have backup cities ready in case primary choices fail

### Test Data Suggestions:
- **Warm Climate**: Miami, Los Angeles, Dubai, Sydney
- **Cold Climate**: Reykjavik, Helsinki, Anchorage, Moscow
- **International**: São Paulo, München, 东京 (Tokyo), København
- **Invalid**: XYZ123, "", "!!!", "Faketown"

### Pass/Fail Criteria:
- **PASS**: All expected results are met
- **FAIL**: Any expected result is not met
- **BLOCKED**: Cannot complete test due to environment issues
- **SKIP**: Test cannot be executed (document reason)

### Defect Reporting:
When documenting defects, include:
- Test case reference
- Steps to reproduce
- Expected vs actual results
- Screenshots/error messages
- Environment details
- Severity assessment

---

## Test Completion Checklist

- [ ] All core functionality tests executed
- [ ] Autocomplete features validated
- [ ] Edge cases and error scenarios tested
- [ ] Data validation completed
- [ ] User experience aspects reviewed
- [ ] Performance characteristics noted
- [ ] Defects documented and reported
- [ ] Test results summarized