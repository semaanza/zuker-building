# Spec Delta

## Purpose

Shows homeowners the quality of Zuker Building's work and what the company does, and leads them to request an estimate.

## ADDED Requirements

### Requirement: Opening section leads with finished work
The home page SHALL open with a headline, the service area, a photo of a finished project, and a button to request an estimate.

#### Scenario: Visitor arrives on a phone
- **WHEN** a visitor opens the home page on a 390 by 844 pixel screen
- **THEN** the headline and the estimate button are visible without scrolling

#### Scenario: Visitor chooses to request an estimate
- **WHEN** the visitor activates the opening section's estimate button
- **THEN** the page moves to the estimate form

### Requirement: Home page section order
The home page SHALL present, in order: opening section, services, before-and-after projects, process, testimonials, about, estimate form.

#### Scenario: Reading down the page
- **WHEN** a visitor scrolls from top to bottom
- **THEN** the sections appear in that order

#### Scenario: Section has no content
- **WHEN** an editor has removed all content for a section other than the estimate form
- **THEN** that section, including its heading, does not appear and the rest of the page still works

### Requirement: Before-and-after photos are identified
The home page SHALL label before-and-after photos so that visitors can tell which side is which.

#### Scenario: Viewing a combined photo
- **WHEN** a visitor uses a before-and-after slider
- **THEN** the "before" and "after" sides are labelled

### Requirement: Home page content is editable
Editors SHALL be able to change the text and photos of every home page section except the estimate form in the CMS.

#### Scenario: Changing the headline
- **WHEN** an editor saves a new opening headline
- **THEN** the home page shows the new headline

### Requirement: Review stars reflect real ratings
The home page SHALL show stars on a customer review only when a rating from 1 to 5 has been saved for that review.

#### Scenario: Rating saved
- **WHEN** a review has a saved rating of 4
- **THEN** it shows four filled stars out of five

#### Scenario: Rating unknown
- **WHEN** a review has no saved rating
- **THEN** the review appears without stars
