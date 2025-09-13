# Drop Pop Fun Game

A single-player web game built for https://bestbud.fun/

## Game Description

Drop Pop is a fun, engaging click-to-catch game where players click on falling colorful buds to earn points. The game features:

- **Progressive Difficulty**: Game speed increases as you level up
- **Score System**: Earn points by catching buds (10 points × current level)
- **Lives System**: Lose a life when buds hit the ground
- **Level Progression**: Advance levels every 100 points
- **Modern UI**: Beautiful gradient design with smooth animations

## How to Play

1. Click "START GAME" to begin
2. Click on falling buds to catch them and earn points
3. Don't let buds hit the ground or you'll lose a life
4. Try to achieve the highest score possible!

## Game Features

- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: CSS animations for catching buds and level ups
- **Visual Feedback**: Score popups and level-up messages
- **Progressive Challenge**: Game gets faster and more challenging as you advance

## Files Structure

- `index.html` - Main HTML structure
- `style.css` - Modern CSS styling with gradients and animations
- `script.js` - Game logic and interactions
- `README.md` - This documentation

## Technical Details

- Pure HTML, CSS, and JavaScript (no external dependencies)
- Uses CSS animations and transitions for smooth gameplay
- Responsive design with mobile-first approach
- Modern ES6+ JavaScript features

## Advanced Features (Commented Out)

The game includes commented-out catcher box functionality that can be enabled by uncommenting the relevant code sections:

- **Catcher Box**: A controllable box at the bottom of the game area
- **Keyboard Controls**: Left/right arrow keys to move the catcher
- **Automatic Catching**: Objects are automatically caught when they touch the catcher box
- **Dual Control System**: Players can use both clicking and catcher methods

To enable the catcher functionality, uncomment the marked sections in:
- `script.js`: Catcher properties, keyboard event listeners, and catcher methods
- `style.css`: Catcher styling
- `index.html`: Updated instruction text

## Deployment

Simply upload all files to your web server. The game runs entirely in the browser and requires no server-side processing.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

Enjoy playing Drop Pop! 🌸
