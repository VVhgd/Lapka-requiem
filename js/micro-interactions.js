// Micro-interactions for more human-like feel

// 1. Randomly rotate small decorative elements on page
function addSubtleRotations() {
  const elements = document.querySelectorAll('.product-card, .animal-card, .donation-card');
  elements.forEach((el) => {
    const rotation = (Math.random() - 0.5) * 1; // -0.5 to 0.5 degrees
    el.style.setProperty('--rotation', rotation + 'deg');
  });
}

// 2. Add hover ripple effect to buttons
function addRippleEffect() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255,255,255,0.6)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s ease-out';
      ripple.style.pointerEvents = 'none';
      
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      
      button.style.position = 'relative';
      button.style.overflow = 'hidden';
      button.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// 3. Add slight scale animation on page load
function addLoadAnimation() {
  const sections = document.querySelectorAll('section');
  sections.forEach((section, index) => {
    section.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
  });
}

// 4. Add dynamic shadows that follow mouse
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// 5. Confetti effect on "adopt" button click
function addConfettiEffect() {
  const adoptButtons = document.querySelectorAll('.adopt-btn');
  adoptButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      createConfetti(e.clientX, e.clientY);
    });
  });
}

function createConfetti(x, y) {
  for (let i = 0; i < 15; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.left = x + 'px';
    confetti.style.top = y + 'px';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.background = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d96ff', '#c44569'][Math.floor(Math.random() * 5)];
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.animation = 'confetti-fall 3s ease-out forwards';
    
    const angle = (Math.random() * 2 * Math.PI);
    const velocity = 3 + Math.random() * 7;
    confetti.style.setProperty('--tx', Math.cos(angle) * velocity * 50 + 'px');
    confetti.style.setProperty('--ty', -Math.sin(angle) * velocity * 50 + 'px');
    
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
}

// Add CSS animations dynamically
function addDynamicCSS() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes confetti-fall {
      to {
        transform: translate(var(--tx), var(--ty)) rotate(720deg);
        opacity: 0;
      }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
  `;
  document.head.appendChild(style);
}

// Initialize all effects when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  addDynamicCSS();
  addSubtleRotations();
  addLoadAnimation();
  addRippleEffect();
  addConfettiEffect();
  
  // Re-apply rotations when window resizes
  window.addEventListener('resize', addSubtleRotations);
});

// Alternatively, if scripts load after DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    addDynamicCSS();
    addSubtleRotations();
    addLoadAnimation();
    addRippleEffect();
    addConfettiEffect();
  });
} else {
  addDynamicCSS();
  addSubtleRotations();
  addLoadAnimation();
  addRippleEffect();
  addConfettiEffect();
}
