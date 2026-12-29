# Spec Delta

## Purpose

Lets homeowners ask Zuker Building for an estimate and know whether their request was sent.

## ADDED Requirements

### Requirement: Estimate form fields
The estimate form SHALL require a name, phone number, email address, city and project description.

#### Scenario: Missing information
- **WHEN** a visitor submits the form with a required field empty
- **THEN** nothing is sent and the visitor is shown which field needs attention

### Requirement: Common phone formats are accepted
The form SHALL accept a ten-digit US phone number with or without a leading 1, spaces, dots, dashes or parentheses.

#### Scenario: Formatted number
- **WHEN** a visitor enters "(248) 555-0123"
- **THEN** the phone number is accepted

#### Scenario: Too few digits
- **WHEN** a visitor enters "555-0123"
- **THEN** nothing is sent and the visitor is asked for a ten-digit number

### Requirement: Sending status is shown
The form SHALL tell the visitor when a request is being sent, has been sent, or has failed.

#### Scenario: Request sent
- **WHEN** the email service accepts the request
- **THEN** a confirmation message appears and stays visible, and the fields are cleared

#### Scenario: Request fails
- **WHEN** the email service rejects the request or cannot be reached
- **THEN** an error message stays visible until the next attempt and the visitor's entries are kept

#### Scenario: Repeated clicks
- **WHEN** the visitor activates the send button again while a request is being sent
- **THEN** only one request is sent
