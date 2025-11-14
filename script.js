// Open card
function openCard() {
    const frontCard = document.querySelector('.front-card');
    const insideCard = document.querySelector('.inside-card');
    
    frontCard.classList.add('hidden');
    insideCard.classList.remove('hidden');
}

// Close card
function closeCard() {
    const frontCard = document.querySelector('.front-card');
    const insideCard = document.querySelector('.inside-card');
    
    insideCard.classList.add('hidden');
    frontCard.classList.remove('hidden');
}

// Show love message
function showLove() {
    const messages = [
        '💕 I love you so much!',
        '✨ You make my heart so happy',
        '🌸 You\'re my favorite person',
        '💖 Forever and always',
        '🎀 You\'re absolutely perfect'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById('messageDisplay').textContent = randomMessage;
    
    setTimeout(() => {
        document.getElementById('messageDisplay').textContent = '';
    }, 3000);
}

// Confetti animation
function playConfetti() {
    const confettiContainer = document.getElementById('confetti');
    
    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        const colors = ['#ff6b9d', '#ff1493', '#ffc8dd', '#ffb3d9', '#ff69b4'];
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        
        const duration = Math.random() * 2 + 2.5;
        confetti.style.animation = `confettiFall ${duration}s ease-out forwards`;
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }

    document.getElementById('messageDisplay').textContent = '🎉 Celebrating you! 🎉';
    setTimeout(() => {
        document.getElementById('messageDisplay').textContent = '';
    }, 2500);
}

// Play birthday song (using Web Audio API)
function playMusic() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Happy Birthday melody notes (frequencies in Hz)
    const notes = [
        { freq: 262, duration: 0.5 },  // C
        { freq: 262, duration: 0.5 },  // C
        { freq: 294, duration: 1 },    // D
        { freq: 262, duration: 1 },    // C
        { freq: 349, duration: 1 },    // F
        { freq: 330, duration: 2 },    // E
        { freq: 262, duration: 0.5 },  // C
        { freq: 262, duration: 0.5 },  // C
        { freq: 294, duration: 1 },    // D
        { freq: 262, duration: 1 },    // C
        { freq: 392, duration: 1 },    // G
        { freq: 349, duration: 2 },    // F
    ];
    
    let currentTime = audioContext.currentTime;
    
    notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
        
        oscillator.start(currentTime);
        oscillator.stop(currentTime + note.duration);
        
        currentTime += note.duration;
    });

    document.getElementById('messageDisplay').textContent = '🎵 Happy Birthday to you! 🎵';
    setTimeout(() => {
        document.getElementById('messageDisplay').textContent = '';
    }, 3000);
}

// Gift data
const gifts = {
    1: {
        title: '🏨 Gift 1',
        content: `
            <p><strong>A night together in a luxury hotel in Seoul</strong></p>
            <p>I can't wait to spend a night together with you at Fairmont Ambassador Hotel, Seoul! 🌃</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Fairmont%20Ambassador%20Seoul+108%20Yeoui%20Daero%20Yeongdeungpo%20Gu,%20Seoul%20KR%2007335+Seoul+South%20Korea" target="_blank">View on Maps 📍</a>
        `
    },
    2: {
        title: '🎮 Gift 2',
        content: `
            <p><strong>I canceled my Gaming PC!</strong></p>
            <p>Because spending time with you is worth more than playing league of legends. 💕</p>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==" alt="Dell PC" class="gift-image" style="display:none;">
        `
    },
    3: {
        title: '🍽️ Gift 3',
        content: `
            <p><strong>A nice dinner out</strong></p>
            <p>A special night treating you to an amazing dinner in beautiful Santa Barbara. 🌊</p>
        `
    },
    4: {
        title: '🚂 Gift 4',
        content: `
            <p><strong>A date in Kyoto!</strong></p>
            <p><a href="https://www.teamlab.art/e/kyoto/" target="_blank">Team Labs Kyoto</a>, <a href="https://www.sagano-kanko.co.jp/en/?" target="_blank">Kyoto Romantic Train</a>, & <a href="https://www.hozugawakudari.jp/" target="_blank">Hozugawa River Boat</a> tickets secured. 😊</p>
        `
    }
};

// Open gift modal
function openGift(giftNumber) {
    const modal = document.getElementById('giftModal');
    const content = document.getElementById('giftContent');
    const gift = gifts[giftNumber];
    
    content.innerHTML = `
        <h3>${gift.title}</h3>
        ${gift.content}
    `;
    
    modal.classList.add('show');
}

// Close gift modal
function closeGift(event) {
    if (event && event.target.id !== 'giftModal') return;
    
    const modal = document.getElementById('giftModal');
    modal.classList.remove('show');
}

// Close modal when pressing Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeGift();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎉 Happy 25th Birthday, Iris! 💕');
});
