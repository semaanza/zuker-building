# Spec Delta

## Purpose

Keeps the site quick to load on phones while still showing project photos clearly.

## ADDED Requirements

### Requirement: Photos sized for the screen
The published site SHALL deliver photos resized for the visitor's screen instead of the original uploads.

#### Scenario: Gallery thumbnail on a phone
- **WHEN** a visitor opens the gallery on a phone
- **THEN** no thumbnail image is wider than 1,000 pixels, or 1,400 pixels for a before-and-after image, which holds two photos

#### Scenario: Editor uploads a new photo
- **WHEN** an editor adds a photo through the CMS
- **THEN** the published site delivers it resized without further work

### Requirement: Photos do not shift the layout
Pages SHALL reserve space for photos before they load.

#### Scenario: Slow connection
- **WHEN** photos load after the text
- **THEN** the text does not move

### Requirement: Offscreen photos load later
Photos below the first screen SHALL load only as the visitor approaches them.

#### Scenario: Opening the gallery
- **WHEN** the gallery first opens
- **THEN** photos far below the visible area have not been requested
