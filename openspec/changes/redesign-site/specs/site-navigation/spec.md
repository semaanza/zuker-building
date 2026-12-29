# Spec Delta

## Purpose

Helps visitors move around the site and reach the estimate form from anywhere, on any device.

## ADDED Requirements

### Requirement: Estimate link in the header
Every page SHALL show a link to the estimate form in its header without opening a menu.

#### Scenario: From the gallery on a phone
- **WHEN** a visitor on the gallery page activates the header's estimate link
- **THEN** the home page opens at the estimate form

### Requirement: Accessible mobile menu
On small screens, the site SHALL offer a menu that works with touch and keyboard and reports whether it is open.

#### Scenario: Closing with the keyboard
- **WHEN** the menu is open and the visitor presses Escape
- **THEN** the menu closes and focus returns to the menu button

#### Scenario: Choosing a link
- **WHEN** the visitor chooses a link in the menu
- **THEN** the menu closes and the chosen section or page is shown

### Requirement: Only real social profiles are linked
The footer SHALL link to a social network only when a specific profile address has been entered.

#### Scenario: No profile entered
- **WHEN** the saved address is only a network's home page, such as "instagram.com"
- **THEN** no link to that network appears

### Requirement: Not-found page
The site SHALL respond to unknown addresses with a 404 status and a page that says the page was not found and links to the home page.

#### Scenario: Mistyped address
- **WHEN** a visitor opens an address that does not exist
- **THEN** they see the not-found message and a link to the home page
