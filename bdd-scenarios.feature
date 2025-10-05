Feature: Activity Ranking API
  As a user planning activities
  I want to search for a city and get weather-based activity rankings
  So I can plan my activities based on weather conditions

  Background:
    Given the Activity Ranking API is available
    And the weather data service is operational

  @happy-path @priority-high
  Scenario: Search for London and receive 7-day activity rankings
    When I search for "London"
    And I select "London, United Kingdom" from the suggestions
    Then I should receive a 7-day activity ranking
    And each day should have 4 activities ranked from 1 to 10
    And each activity should have a weather-based reasoning

  @autocomplete @priority-high
  Scenario: Autocomplete shows suggestions while typing
    When I type "San" in the search box
    Then I should see suggestions including "San Francisco"
    And I should see suggestions including "San Diego"
    When I select "San Francisco" from the suggestions
    Then the activity ranking should be retrieved for San Francisco

  @autocomplete @priority-medium
  Scenario: No suggestions for invalid city name
    When I search for "XYZ123InvalidCity"
    Then I should see no autocomplete suggestions
    And I should see a message "No cities found matching your search"

  @error-handling @priority-high
  Scenario: Handle network timeout gracefully
    Given the API response is delayed by 5 seconds
    When I search for "Paris"
    Then I should see an error message "Request timeout. Please try again."
    And the search should be retryable

  @data-validation @priority-high
  Scenario: Skiing ranks high in cold, snowy conditions
    Given the weather data shows temperatures below 5°C and snowfall
    When I search for "Reykjavik" in winter
    Then skiing should have a ranking of at least 7 out of 10
    And the reasoning should mention "cold temperatures" and "snow conditions"

  @data-validation @priority-high  
  Scenario: Indoor activities rank high during poor weather
    Given the weather data shows heavy rain and storms
    When I search for "Seattle" in winter
    Then indoor sightseeing should have a ranking of at least 7 out of 10
    And outdoor activities should have rankings below 5

  @error-handling @priority-medium
  Scenario: Handle invalid API response gracefully
    Given the API returns malformed JSON
    When I search for "Berlin"
    Then I should see an error message "Unable to retrieve weather data"
    And the application should not crash

  @edge-case @priority-medium
  Scenario: Handle special characters in city names
    When I search for "São Paulo"
    Then I should see "São Paulo, Brazil" in the suggestions
    When I select it
    Then I should receive valid activity rankings

  @performance @priority-low
  Scenario: Search response time is acceptable
    When I search for "Tokyo"
    And I select "Tokyo, Japan" from suggestions
    Then the activity rankings should load within 3 seconds