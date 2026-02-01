document.addEventListener('DOMContentLoaded', () => {
  const SOUND_FOLDER = 'sound/';
  const FALLBACK = 'oplata.mp3';
  const bgMusic = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-btn');

  // Restore music state from localStorage
  const savedMusicState = localStorage.getItem('musicPlaying') === 'true';
  const savedMusicTime = parseFloat(localStorage.getItem('musicTime')) || 0;

  // Music button behaviour (centralized)
  if (musicBtn && bgMusic) {
    // Initialize icon and state based on saved state
    const setIcon = () => {
      if (bgMusic.paused) {
        musicBtn.textContent = '🔇';
        musicBtn.classList.add('off');
      } else {
        musicBtn.textContent = '🔊';
        musicBtn.classList.remove('off');
      }
    };

    bgMusic.volume = 0.4;
    
    // Restore position if music was playing
    bgMusic.currentTime = savedMusicTime;
    
    // Auto-play if it was playing before
    if (savedMusicState) {
      bgMusic.muted = false;
      bgMusic.play().catch(() => {});
    }
    
    setIcon();
    
    musicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.muted = false;
        bgMusic.play().catch(() => {});
        localStorage.setItem('musicPlaying', 'true');
      } else {
        bgMusic.pause();
        localStorage.setItem('musicPlaying', 'false');
      }
      setIcon();
    });
    
    // Save music time periodically
    bgMusic.addEventListener('timeupdate', () => {
      localStorage.setItem('musicTime', bgMusic.currentTime);
    });
    
    // Keep music state updated
    bgMusic.addEventListener('play', () => {
      localStorage.setItem('musicPlaying', 'true');
    });
    bgMusic.addEventListener('pause', () => {
      localStorage.setItem('musicPlaying', 'false');
    });
  }

  function tryPlay(src, fallback){
    try {
      const audio = new Audio(src);
      audio.volume = 0.5;
      const p = audio.play();
      if (p !== undefined) {
        p.catch(() => {
          if (fallback) {
            try { 
              const fbAudio = new Audio(fallback);
              fbAudio.volume = 0.5;
              fbAudio.play().catch(()=>{}); 
            } catch(e){}
          }
        });
      }
      audio.onerror = () => {
        if (fallback) try { 
          const fbAudio = new Audio(fallback);
          fbAudio.volume = 0.5;
          fbAudio.play().catch(()=>{}); 
        } catch(e){}
      };
    } catch (e) {
      if (fallback) try { 
        const fbAudio = new Audio(fallback);
        fbAudio.volume = 0.5;
        fbAudio.play().catch(()=>{}); 
      } catch(err){}
    }
  }

  // No longer add animals to cart - animals are only for adoption, not purchase
  // This was removed as it conflicted with the adoption process
});

// Global playSound function for HTML onclick handlers
function playSound(name) {
  const SOUND_FOLDER = 'sound/';
  const FALLBACK = 'sound/oplata.mp3';
  
  const soundMap = {
    'ghab': 'sound/Ghab.mp3',
    'meow': 'sound/meow.mp3',
    'pochalko': 'sound/Pochalko.mp3',
    'oplata': 'sound/oplata.mp3'
  };
  
  const src = soundMap[name.toLowerCase()] || (SOUND_FOLDER + name + '.mp3');
  
  try {
    const audio = new Audio(src);
    audio.volume = 0.5;
    const p = audio.play();
    if (p !== undefined) {
      p.catch(() => {
        try { 
          const fbAudio = new Audio(FALLBACK);
          fbAudio.volume = 0.5;
          fbAudio.play().catch(()=>{}); 
        } catch(e){}
      });
    }
  } catch (e) {
    try { 
      const fbAudio = new Audio(FALLBACK);
      fbAudio.volume = 0.5;
      fbAudio.play().catch(()=>{}); 
    } catch(err){}
  }
}
