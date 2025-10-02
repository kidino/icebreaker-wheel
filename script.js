class WheelOfFortune {
    constructor() {
        this.wheel = document.getElementById('wheel');
        this.spinButton = document.getElementById('spinButton');
        this.resultText = document.getElementById('resultText');
        this.resultBox = document.getElementById('resultBox');
        
        this.options = ['Hobby', 'Travel', 'Childhood', 'Food'];
        this.isSpinning = false;
        this.currentRotation = 0; // Total cumulative rotation (can be > 360)
        this.normalizedRotation = 0; // 0-360 for result calculation
        
        // Initialize Audio Context for sound effects
        this.audioContext = null;
        this.tickInterval = null;
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.spinButton.addEventListener('click', () => this.spinWheel());
    }
    
    spinWheel() {
        if (this.isSpinning) return;
        
        this.isSpinning = true;
        this.spinButton.disabled = true;
        this.spinButton.textContent = 'SPINNING...';
        this.resultText.textContent = 'Spinning...';
        
        // Reset result box to default styling while spinning
        this.resultText.style.background = '#f8f9fa';
        this.resultText.style.color = '#333';
        this.resultText.style.borderLeftColor = '#007bff';
        
        // Generate random rotation with minimum 3 full clockwise rotations
        const minSpins = 3; // Minimum number of full rotations (3 complete turns)
        const maxSpins = 6; // Maximum number of full rotations
        const randomSpins = minSpins + Math.random() * (maxSpins - minSpins);
        const randomDegrees = Math.random() * 360; // Random stop position
        
        // Calculate total CLOCKWISE rotation (positive degrees = clockwise)
        // ALWAYS add to the cumulative rotation to ensure we keep spinning forward
        const additionalRotation = (randomSpins * 360) + randomDegrees;
        const totalRotation = this.currentRotation + additionalRotation;
        
        // Apply clockwise rotation
        this.wheel.style.transform = `rotate(${totalRotation}deg)`;
        
        // Store the total cumulative rotation (not modulo)
        this.currentRotation = totalRotation;
        
        // Store normalized rotation (0-360) for result calculation
        this.normalizedRotation = totalRotation % 360;
        
        // Play spinning sound effect
        this.playSpinSound();
        
        // Wait for animation to complete
        setTimeout(() => {
            this.handleSpinComplete();
        }, 4000); // Match the CSS transition duration (4 seconds)
    }
    
    handleSpinComplete() {
        this.isSpinning = false;
        this.spinButton.disabled = false;
        this.spinButton.textContent = 'SPIN AGAIN!';
        
        // Calculate which segment the pointer is pointing to
        const selectedOption = this.getSelectedOption();
        
        // Display result with animation
        this.displayResult(selectedOption);
    }
    
    getSelectedOption() {
        // Use the normalized rotation (0-360 degrees)
        let normalizedRotation = this.normalizedRotation;
        if (normalizedRotation < 0) {
            normalizedRotation += 360;
        }
        
        // The pointer is at the top (0 degrees / 12 o'clock position)
        // Our conic-gradient segments in the CSS are:
        // Red (Option 1): 0° to 90° 
        // Teal (Option 2): 90° to 180°
        // Blue (Option 3): 180° to 270°
        // Yellow (Option 4): 270° to 360°
        
        // When the wheel rotates, we need to determine which segment is under the pointer
        // The wheel rotates clockwise, so we reverse the calculation
        // Then adjust by -90 degrees to align with the visual segments
        const segmentAngle = (360 - normalizedRotation - 90 + 360) % 360;
        
        // Match the exact boundaries from the conic-gradient
        if (segmentAngle >= 270) {
            // Yellow segment: 270° to 360°
            return this.options[3]; // Option 4 - Yellow
        } else if (segmentAngle >= 180) {
            // Blue segment: 180° to 270°
            return this.options[2]; // Option 3 - Blue
        } else if (segmentAngle >= 90) {
            // Teal segment: 90° to 180°
            return this.options[1]; // Option 2 - Teal
        } else {
            // Red segment: 0° to 90°
            return this.options[0]; // Option 1 - Red
        }
    }
    
    displayResult(selectedOption) {
        // Add celebration animation to result box
        this.resultBox.classList.add('celebrate');
        
        // Update result text
        this.resultText.textContent = selectedOption;
        
        // Change result text color based on the selected option
        this.updateResultColor(selectedOption);
        
        // Remove celebration animation after it completes
        setTimeout(() => {
            this.resultBox.classList.remove('celebrate');
        }, 600);
    }
    
    updateResultColor(selectedOption) {
        // Reset any previous color classes
        this.resultText.className = 'result-text';
        
        // Set background and text color based on selected option
        switch(selectedOption) {
            case 'Food':
                this.resultText.style.background = '#ff6b6b';
                this.resultText.style.color = 'white';
                this.resultText.style.borderLeftColor = '#ff6b6b';
                break;
            case 'Hobby':
                this.resultText.style.background = '#4ecdc4';
                this.resultText.style.color = 'white';
                this.resultText.style.borderLeftColor = '#4ecdc4';
                break;
            case 'Travel':
                this.resultText.style.background = '#45b7d1';
                this.resultText.style.color = 'white';
                this.resultText.style.borderLeftColor = '#45b7d1';
                break;
            case 'Childhood':
                this.resultText.style.background = '#f9ca24';
                this.resultText.style.color = 'white';
                this.resultText.style.borderLeftColor = '#f9ca24';
                break;
            default:
                this.resultText.style.background = '#f8f9fa';
                this.resultText.style.color = '#555';
                this.resultText.style.borderLeftColor = '#007bff';
        }
    }
    
    playSpinSound() {
        try {
            // Initialize Audio Context if not already created
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            // Stop any existing ticks
            if (this.tickInterval) {
                clearInterval(this.tickInterval);
            }
            
            const totalDuration = 4000; // 4 seconds total
            const startTime = Date.now();
            
            const scheduleNextTick = () => {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / totalDuration;
                
                // Stop when we reach the end
                if (progress >= 1) {
                    return;
                }
                
                // Create a short click/tick sound
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                // Use a very short burst of noise-like sound for click
                oscillator.frequency.value = 100;
                oscillator.type = 'sawtooth';
                
                // Very quick attack and decay for sharp click
                const now = this.audioContext.currentTime;
                gainNode.gain.setValueAtTime(0.2, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.02);
                
                oscillator.start(now);
                oscillator.stop(now + 0.02);
                
                // Calculate delay for next tick (slows down exponentially)
                // Start at 40ms, end at 300ms
                const minDelay = 40;
                const maxDelay = 300;
                const nextDelay = minDelay + (maxDelay - minDelay) * Math.pow(progress, 2.5);
                
                // Schedule next tick
                this.tickInterval = setTimeout(scheduleNextTick, nextDelay);
            };
            
            // Start the tick sequence
            scheduleNextTick();
            
        } catch (error) {
            console.log('Audio not supported or blocked:', error);
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WheelOfFortune();
});