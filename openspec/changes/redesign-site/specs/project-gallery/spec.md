# Spec Delta

## Purpose

Presents finished projects in a striking way that invites homeowners to explore and look closely at the work.

## ADDED Requirements

### Requirement: Mosaic layout
The gallery SHALL show photos as tiles of mixed sizes that fill each row, in the order set by the editor.

#### Scenario: Any number of photos
- **WHEN** the gallery contains any number of photos from 1 upward
- **THEN** every photo appears once and no row has an empty space

### Requirement: Before-and-after sliders
Photos marked as before-and-after SHALL be shown as a slider that reveals one state over the other, with both sides labelled.

#### Scenario: Dragging the handle
- **WHEN** a visitor drags the slider by mouse or touch
- **THEN** more of one state and less of the other is shown

#### Scenario: Using the keyboard
- **WHEN** the slider has focus and the visitor presses an arrow key
- **THEN** the dividing line moves

### Requirement: Full-screen viewer
The gallery SHALL let visitors open any photo uncropped and move to the next or previous photo, using a mouse, touch or keyboard.

#### Scenario: Moving between photos
- **WHEN** a photo is open and the visitor presses the right arrow key, swipes left or activates the next button
- **THEN** the next photo is shown

#### Scenario: Closing with the keyboard
- **WHEN** a visitor opens a photo with Enter and then presses Escape
- **THEN** the photo closes and focus returns to its tile

### Requirement: Motion respects visitor preference
Decorative movement SHALL be turned off for visitors whose device asks for reduced motion, and photos SHALL be visible even if scripts do not run.

#### Scenario: Reduced motion
- **WHEN** a visitor with reduced motion turned on scrolls the gallery
- **THEN** photos appear without fading, sliding or zooming

### Requirement: Photo descriptions protect client privacy
Published photo descriptions SHALL describe the work and MUST NOT contain clients' names or placeholder text.

#### Scenario: Screen reader user browses the gallery
- **WHEN** a screen reader reads a photo's description
- **THEN** it hears what the photo shows, such as "White kitchen with marble-look island"
