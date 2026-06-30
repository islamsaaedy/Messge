document.addEventListener('DOMContentLoaded', () => {
    
    // --- Particle System ---
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            createParticle();
        }
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.background = Math.random() > 0.5 ? 'rgba(255, 77, 109, 0.4)' : 'rgba(255, 255, 255, 0.3)';
        particle.style.borderRadius = '50%';
        
        const size = Math.random() * 8 + 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        // Animation
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.animate([
            { transform: 'translate(0, 0)', opacity: 0 },
            { opacity: 1, offset: 0.1 },
            { opacity: 1, offset: 0.9 },
            { transform: `translate(${Math.random() * 100 - 50}px, -${Math.random() * 100 + 50}px)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            iterations: Infinity,
            easing: 'linear'
        });

        particlesContainer.appendChild(particle);
    }

    // --- Keypad Logic (Page 1) ---
    const TARGET_PASSWORD = '782024';
    let currentInput = '';
    let attemptsLeft = 3;
    
    const keys = document.querySelectorAll('.key');
    const dots = document.querySelectorAll('.dot');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalMsg = document.getElementById('modal-msg');
    
    if (keys.length > 0) {
        keys.forEach(key => {
            key.addEventListener('click', () => {
                const keyValue = key.getAttribute('data-key');
                
                if (keyValue === 'clear') {
                    currentInput = '';
                    updateDots();
                } else if (keyValue === 'backspace') {
                    currentInput = currentInput.slice(0, -1);
                    updateDots();
                } else {
                    if (currentInput.length < 6) {
                        currentInput += keyValue;
                        updateDots();
                        
                        if (currentInput.length === 6) {
                            checkPassword();
                        }
                    }
                }
            });
        });
    }
    
    function updateDots() {
        dots.forEach((dot, index) => {
            if (index < currentInput.length) {
                dot.classList.add('filled');
                dot.classList.remove('error');
            } else {
                dot.classList.remove('filled');
                dot.classList.remove('error');
            }
        });
    }

    function showErrorAnimation() {
        dots.forEach(dot => {
            dot.classList.add('error');
        });
        
        setTimeout(() => {
            currentInput = '';
            updateDots();
        }, 800);
    }

    function checkPassword() {
        if (currentInput === TARGET_PASSWORD) {
            // Success! Transition to next page
            document.body.style.transition = 'opacity 1s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = 'letter.html';
            }, 1000);
        } else {
            attemptsLeft--;
            showErrorAnimation();
            
            setTimeout(() => {
                showModal();
            }, 500);
        }
    }

    function showModal() {
        if (attemptsLeft > 0) {
            modalTitle.innerText = 'Oops!';
            modalMsg.innerHTML = `Incorrect password. You have <span>${attemptsLeft}</span> attempts left.`;
        } else {
            modalTitle.innerText = 'Hint 💡';
            modalMsg.innerHTML = `The date of the first day I saw you.<br><small>(Format: D/M/YYYY without slashes)</small>`;
            // Reset attempts so they can keep trying after the hint
            attemptsLeft = 3; 
        }
        
        modalOverlay.classList.add('active');
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    // --- Envelope Logic (Page 2) ---
    const envelope = document.getElementById('envelope');
    const letterOverlay = document.getElementById('letter-overlay');
    const bgMusic = document.getElementById('bg-music');
    if (envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.toggle('open');
            
            if (letterOverlay) {
                letterOverlay.classList.toggle('active');
            }

            // Play/pause music
            if (bgMusic) {
                if (envelope.classList.contains('open')) {
                    bgMusic.play();
                } else {
                    bgMusic.pause();
                }
            }
            
            const instruction = document.querySelector('.instruction');
            if (instruction) {
                instruction.style.opacity = envelope.classList.contains('open') ? '0' : '1';
                instruction.style.transition = 'opacity 0.3s ease';
            }
        });

        // Click overlay to close
        if (letterOverlay) {
            letterOverlay.addEventListener('click', () => {
                envelope.classList.remove('open');
                letterOverlay.classList.remove('active');
                if (bgMusic) {
                    bgMusic.pause();
                }
                const instruction = document.querySelector('.instruction');
                if (instruction) {
                    instruction.style.opacity = '1';
                    instruction.style.transition = 'opacity 0.3s ease';
                }
            });
        }
    }
});
