# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Electron-based desktop clock application that displays the current time using custom pixel art digit images. The clock appears as an always-on-top, frameless, transparent window that can be dragged around the desktop.

## Architecture

The application follows a simple Electron renderer/main process architecture:

- **main.js**: Main Electron process that creates the BrowserWindow with specific properties (frameless, transparent, always-on-top, non-resizable)
- **renderer.js**: Renderer process that updates the clock display every second by swapping digit images and handles button interactions
- **index.html**: Simple HTML structure with 4 image elements for hours and minutes, plus minimize and close buttons
- **styles.css**: CSS for positioning digit images over a background clock widget image, with scalable positioning using CSS variables
- **assets/**: Contains the background clock widget image, individual digit images (number00.png through number09.png), and button images

## Key Features

- Frameless, transparent window that stays on top
- Draggable via CSS `app-region: drag`
- Uses pixel art assets with `image-rendering: pixelated` for crisp display
- 24-hour time format with zero-padded hours and minutes
- Updates every second via `setInterval`
- Minimize and close buttons with press states
- Scalable interface via SCALE constant

## Development Commands

```bash
# Start the application in development mode
npm start

# Package the application for distribution
npm run package

# Build distributables for all configured platforms
npm run make
```

## Build Configuration

The project uses Electron Forge with makers configured for:
- Windows (Squirrel)
- macOS (ZIP)
- Linux (DEB and RPM)

Security fuses are enabled in forge.config.js to harden the application.

## Asset Management

Digital assets are stored in the `assets/` directory:
- Clock widget background: `Clock widget-1.png` (31x23px)
- Digit images: `number00.png` through `number09.png` (4x5px)
- Button images: `button-close.png`, `button-close-pressed.png`, `button-min.png`, `button-min-pressed.png` (9x9px)

When modifying time display logic, ensure the digit image file naming convention (`number0X.png`) is maintained in renderer.js.

## Scaling System

The application uses a configurable scaling system:
- `SCALE` constant in main.js controls window dimensions (31 * SCALE x 25 * SCALE)
- CSS variables in styles.css automatically scale all positioning and sizes
- Original asset dimensions are multiplied by the scale factor
- Both main.js and styles.css scale values must match for proper display

## Button Functionality

The minimize and close buttons use IPC communication:
- Renderer process sends 'minimize-window' message to main process
- Main process handles the minimize action via ipcMain
- Buttons have visual press states (normal/pressed image swap)
- Buttons are excluded from drag region via `app-region: no-drag`