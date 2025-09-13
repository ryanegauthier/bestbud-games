class DropPopGame {
    constructor() {
        this.gameArea = document.getElementById('gameArea');
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.gameOverScreen = document.getElementById('gameOverScreen');
        this.startBtn = document.getElementById('startBtn');
        this.restartBtn = document.getElementById('restartBtn');
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.livesElement = document.getElementById('lives');
        this.finalScoreElement = document.getElementById('finalScore');
        
        this.gameState = 'welcome'; // welcome, playing, gameOver
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.buds = [];
        this.gameSpeed = 2000; // milliseconds between object spawns
        this.budSpeed = 1; // pixels per frame - balanced for gameplay
        this.gameLoop = null;
        this.budSpawnTimer = null;
        
        // Catcher properties
        /*
        this.catcher = null;
        this.catcherSpeed = 5; // pixels per frame
        this.keys = {
            left: false,
            right: false
        };
        */
        
        this.init();
    }
    
    init() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.gameArea.addEventListener('click', (e) => this.handleBudClick(e));
        
        // Keyboard event listeners
        /*
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
        */
    }
    
    startGame() {
        this.gameState = 'playing';
        this.welcomeScreen.style.display = 'none';
        this.gameOverScreen.style.display = 'none';
        this.resetGame();
        // this.createCatcher();
        this.startGameLoop();
        this.startBudSpawning();
    }
    
    restartGame() {
        // Clear any existing game loops and timers
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        if (this.budSpawnTimer) {
            clearInterval(this.budSpawnTimer);
            this.budSpawnTimer = null;
        }
        
        // Clear all buds from the screen
        this.clearBuds();
        
        // Start a fresh game
        this.startGame();
    }
    
    resetGame() {
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.buds = [];
        this.gameSpeed = 2000;
        this.budSpeed = 1; // balanced for gameplay
        this.updateUI();
        this.clearBuds();
    }
    
    startGameLoop() {
        this.gameLoop = setInterval(() => {
            if (this.gameState === 'playing') {
                this.updateBuds();
                // this.updateCatcher();
                // this.checkCollisions();
                this.checkGameOver();
            }
        }, 24); // ~60 FPS
    }
    
    startBudSpawning() {
        this.budSpawnTimer = setInterval(() => {
            if (this.gameState === 'playing') {
                this.spawnBud();
            }
        }, this.gameSpeed);
    }
    
    spawnBud() {
        const bud = document.createElement('div');
        bud.className = 'bud';
        
        // Position object at the top of the game area
        const randomX = Math.random() * (this.gameArea.offsetWidth - 40);
        bud.style.left = randomX + 'px';
        bud.style.top = '-40px'; // Start just above the visible area
        
        // Add random colors for variety
        const colors = [
            'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
            'linear-gradient(45deg, #4ecdc4, #45b7d1)',
            'linear-gradient(45deg, #45b7d1, #96ceb4)',
            'linear-gradient(45deg, #96ceb4, #feca57)',
            'linear-gradient(45deg, #feca57, #ff6b6b)'
        ];
        bud.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        this.gameArea.appendChild(bud);
        
        const budData = {
            element: bud,
            x: randomX,
            y: -40, // Start position
            speed: this.budSpeed, // Use consistent speed for all objects
            caught: false
        };
        
        this.buds.push(budData);
    }
    
    updateBuds() {
        // Simple: just move the object down
        for (let i = this.buds.length - 1; i >= 0; i--) {
            const bud = this.buds[i];
            if (bud.element) {
                bud.y += bud.speed;
                bud.element.style.top = bud.y + 'px';
                
                // Remove object if it reaches the bottom
                if (bud.y > this.gameArea.offsetHeight + 40) {
                    this.removeBud(i);
                    this.loseLife();
                }
            }
        }
    }
    
    handleBudClick(e) {
        if (this.gameState !== 'playing') return;
        
        const clickedBud = e.target.closest('.bud');
        if (clickedBud) {
            const budIndex = this.buds.findIndex(bud => bud.element === clickedBud);
            if (budIndex !== -1 && !this.buds[budIndex].caught) {
                e.preventDefault();
                e.stopPropagation();
                this.catchBud(budIndex);
            }
        }
    }
    
    catchBud(index) {
        const bud = this.buds[index];
        if (!bud || bud.caught) return; // Prevent double-catching
        
        bud.caught = true;
        bud.element.classList.add('caught');
        
        // Add consistent score - 20 points per object
        const points = 20;
        this.score += points;
        
        // Add visual feedback
        this.showScorePopup(bud.element, `+${points}`);
        
        // Remove object after animation
        setTimeout(() => {
            this.removeBud(index);
        }, 300);
        
        this.updateUI();
        this.checkLevelUp();
    }
    
    showScorePopup(element, text) {
        const popup = document.createElement('div');
        popup.textContent = text;
        popup.style.position = 'absolute';
        popup.style.left = element.style.left;
        popup.style.top = element.style.top;
        popup.style.color = '#4ecdc4';
        popup.style.fontWeight = 'bold';
        popup.style.fontSize = '1.2rem';
        popup.style.pointerEvents = 'none';
        popup.style.zIndex = '1000';
        popup.style.animation = 'scorePopup 1s ease-out forwards';
        
        this.gameArea.appendChild(popup);
        
        setTimeout(() => {
            popup.remove();
        }, 1000);
    }
    
    removeBud(index) {
        if (index >= 0 && index < this.buds.length && this.buds[index]) {
            this.buds[index].element.remove();
            this.buds.splice(index, 1);
        }
    }
    
    clearBuds() {
        // Remove all object elements from the DOM
        this.buds.forEach(bud => {
            if (bud.element && bud.element.parentNode) {
                bud.element.remove();
            }
        });
        
        // Clear the objects array
        this.buds = [];
        
        // Also remove any remaining object elements that might be orphaned
        const remainingBuds = this.gameArea.querySelectorAll('.bud');
        remainingBuds.forEach(bud => bud.remove());
        
        // Remove catcher if it exists
        /*
        if (this.catcher && this.catcher.parentNode) {
            this.catcher.remove();
            this.catcher = null;
        }
        */
    }
    
    loseLife() {
        this.lives--;
        this.updateUI();
        
        if (this.lives <= 0) {
            this.gameOver();
        }
    }
    
    checkLevelUp() {
        const newLevel = Math.floor(this.score / 100) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.increaseDifficulty();
            this.showLevelUpMessage();
        }
    }
    
    increaseDifficulty() {
        // Increase spawn rate and speed exponentially
        this.gameSpeed = Math.max(500, this.gameSpeed - 150); // Faster spawn rate
        this.budSpeed *= 1.25; // Exponential speed increase (25% faster each level)
        
        // Clear existing timer and start new one
        clearInterval(this.budSpawnTimer);
        this.startBudSpawning();
    }
    
    showLevelUpMessage() {
        const message = document.createElement('div');
        message.textContent = `LEVEL ${this.level}!`;
        message.style.position = 'absolute';
        message.style.top = '50%';
        message.style.left = '50%';
        message.style.transform = 'translate(-50%, -50%)';
        message.style.color = '#4ecdc4';
        message.style.fontSize = '2rem';
        message.style.fontWeight = 'bold';
        message.style.pointerEvents = 'none';
        message.style.zIndex = '1000';
        message.style.animation = 'levelUp 2s ease-out forwards';
        
        this.gameArea.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 2000);
    }
    
    checkGameOver() {
        if (this.lives <= 0) {
            this.gameOver();
        }
    }
    
    gameOver() {
        this.gameState = 'gameOver';
        
        // Clear all intervals
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        if (this.budSpawnTimer) {
            clearInterval(this.budSpawnTimer);
            this.budSpawnTimer = null;
        }
        
        // Update final score and show game over screen
        this.finalScoreElement.textContent = this.score;
        this.gameOverScreen.style.display = 'flex';
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
        this.livesElement.textContent = this.lives;
    }
    
    // Catcher methods
    /*
    createCatcher() {
        this.catcher = document.createElement('div');
        this.catcher.className = 'catcher';
        this.gameArea.appendChild(this.catcher);
    }
    
    updateCatcher() {
        if (!this.catcher) return;
        
        const currentLeft = parseInt(this.catcher.style.left) || (this.gameArea.offsetWidth / 2 - 40);
        let newLeft = currentLeft;
        
        if (this.keys.left) {
            newLeft = Math.max(0, currentLeft - this.catcherSpeed);
        }
        if (this.keys.right) {
            newLeft = Math.min(this.gameArea.offsetWidth - 80, currentLeft + this.catcherSpeed);
        }
        
        this.catcher.style.left = newLeft + 'px';
    }
    
    handleKeyDown(e) {
        if (this.gameState !== 'playing') return;
        
        switch(e.code) {
            case 'ArrowLeft':
                e.preventDefault();
                this.keys.left = true;
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.keys.right = true;
                break;
        }
    }
    
    handleKeyUp(e) {
        switch(e.code) {
            case 'ArrowLeft':
                this.keys.left = false;
                break;
            case 'ArrowRight':
                this.keys.right = false;
                break;
        }
    }
    
    checkCollisions() {
        if (!this.catcher) return;
        
        const catcherRect = this.catcher.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        // Adjust catcher position relative to game area
        const catcherLeft = catcherRect.left - gameAreaRect.left;
        const catcherRight = catcherLeft + 80; // catcher width
        const catcherTop = catcherRect.top - gameAreaRect.top;
        
        for (let i = this.buds.length - 1; i >= 0; i--) {
            const bud = this.buds[i];
            if (!bud.element || bud.caught) continue;
            
            const budRect = bud.element.getBoundingClientRect();
            const budLeft = budRect.left - gameAreaRect.left;
            const budRight = budLeft + 40; // bud width
            const budBottom = budRect.bottom - gameAreaRect.top;
            
            // Check if bud is near the bottom and colliding with catcher
            if (budBottom >= catcherTop - 10 && // bud is near catcher vertically
                budLeft < catcherRight && // bud left edge is left of catcher right edge
                budRight > catcherLeft) { // bud right edge is right of catcher left edge
                
                this.catchBud(i);
            }
        }
    }
    */
}

// Add CSS animations for score popup and level up
const style = document.createElement('style');
style.textContent = `
    @keyframes scorePopup {
        0% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
    
    @keyframes levelUp {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new DropPopGame();
});
