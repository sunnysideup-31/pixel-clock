# Pixel Clock

A pixel-art digital clock widget built with Electron. The clock displays the current time using custom pixel art graphics and stays on top of other windows as a desktop widget.

## Features

- Always-on-top desktop widget
- Pixel art design with custom graphics
- Draggable window
- Minimize and close buttons
- Scalable interface

## Screenshots

*Screenshots will be added here*

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Start the application:
   ```
   npm start
   ```

## Packaging

To build the application for distribution:

```
npm run make
```

This will create installers in the `out/` directory.

## Assets

All graphics are stored in the `assets/` folder:
- Clock background: `Clock widget-1.png`
- Number graphics: `number00.png` through `number09.png`
- Button graphics: `button-close.png`, `button-close-pressed.png`, `button-min.png`, `button-min-pressed.png`

## Configuration

You can adjust the scale of the clock by modifying the `SCALE` constant in `main.js`.

## Future Enhancements

- System tray integration with right-click menu
- Multiple clock themes and skins
- Customizable time formats (12/24 hour)
- Date display options
- Multiple timezone support
- Alarm and timer functionality
- Window positioning memory
- Hotkey controls

## Git Setup

To set up this project in a new GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/pixel-clock.git
git push -u origin main
```