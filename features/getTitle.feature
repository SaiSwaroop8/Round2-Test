Feature: Get title of web application 

  Scenario Outline: As a user, I open web application and capture the title

    Given I open the web application
    When I capture the title of the web application
    Then I print the title of the web application
    And I close the web application
   
   
