document.addEventListener('DOMContentLoaded', () => {
    // --- Data: Memories & Stars ---
    const memories = [
        { id: 1, title: 'Şefkatli Kollar', message: 'Hayata attığım ilk adımlarda şefkatle sardığın gibi, her zorlukta yanımda oldun.', image: 'images/Baba-1.jpg', size: 18, color: 'var(--star-white)', x: 20, y: 30 },
        { id: 2, title: 'Akşam Gezmeleri', message: 'Şehrin ışıkları altında seninle yürümek, bana her zaman güven verdi.', image: 'images/Baba-2.jpg', size: 22, color: 'var(--star-yellow)', x: 75, y: 25 },
        { id: 3, title: 'Eğlenceli Geziler', message: 'Seninle gittiğimiz her yer, keşfedilmeyi bekleyen bir masal diyarı gibiydi.', image: 'images/Baba-3.jpg', size: 16, color: 'var(--star-blue)', x: 15, y: 70 },
        { id: 4, title: 'Özel Günler', message: 'En mutlu anlarımda, o gururlu bakışını görmek dünyalara bedeldi.', image: 'images/Baba-4.jpg', size: 25, color: 'var(--star-white)', x: 85, y: 65 },
        { id: 5, title: 'Keyifli Anlar', message: 'Birlikte içtiğimiz bir çay, paylaştığımız bir gülüş; işte gerçek mutluluk bu.', image: 'images/Baba-5.jpg', size: 19, color: 'var(--star-yellow)', x: 45, y: 15 },
        { id: 6, title: 'Aile Sıcaklığı', message: 'Evimizin neşesi, senin sevginle paylaşılan anlarda ve gülümsemende saklı.', image: 'images/Baba-6.jpg', size: 20, color: 'var(--star-blue)', x: 30, y: 85 },
        { id: 7, title: 'Birlikte Keşfetmek', message: 'Hayatın köprülerinden geçerken, senin kucağında olmak en büyük şansımdı.', image: 'images/Baba-7.jpg', size: 24, color: 'var(--star-white)', x: 65, y: 80 },
        { id: 8, title: 'Huzur Sığınağım', message: 'Yanında hissettiğim o sonsuz güven ve huzur, kalbimdeki en değerli hazinedir.', image: 'images/Baba-8.jpg', size: 21, color: 'var(--star-yellow)', x: 50, y: 50 }
    ];

    // --- DOM Elements ---
    const introScreen = document.getElementById('intro-screen');
    const enterBtn = document.getElementById('enter-btn');
    const starMap = document.getElementById('star-map');
    const bgCanvas = document.getElementById('bg-stars');
    const starsContainer = document.getElementById('stars-container');
    const constellationSvg = document.getElementById('constellation-svg');
    const modal = document.getElementById('memory-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const musicToggle = document.getElementById('music-toggle');

    let isMusicPlaying = false;
    let ytPlayer;

    window.onYouTubeIframeAPIReady = function() {
        ytPlayer = new YT.Player('youtube-player', {
            height: '0',
            width: '0',
            videoId: 'DvIB2caNEwE',
            playerVars: {
                'autoplay': 0,
                'loop': 1,
                'playlist': 'DvIB2caNEwE'
            },
            events: {
                'onStateChange': function(event) {
                    if (event.data === YT.PlayerState.PLAYING) {
                        isMusicPlaying = true;
                        musicToggle.classList.remove('paused');
                    } else {
                        isMusicPlaying = false;
                        musicToggle.classList.add('paused');
                    }
                }
            }
        });
    };

    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0] || document.head.appendChild(document.createElement('script'));
    if(firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    } else {
        document.head.appendChild(tag);
    }

    // --- Initialize ---
    initBackgroundStars();
    createMemoryStars();

    // --- Event Listeners ---
    enterBtn.addEventListener('click', startExperience);
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    musicToggle.addEventListener('click', toggleMusic);

    // Resize handler for canvas
    window.addEventListener('resize', () => {
        initBackgroundStars();
        drawConstellations(); // Redraw lines on resize
    });

    // --- Functions ---
    function startExperience() {
        introScreen.classList.add('fade-out');
        setTimeout(() => {
            introScreen.style.display = 'none';
            starMap.classList.add('visible');
            setTimeout(drawConstellations, 1000); // Draw lines after map is visible
            
            // Try to play music if user interacted
            if(ytPlayer && typeof ytPlayer.playVideo === 'function' && !isMusicPlaying) {
                 ytPlayer.playVideo();
            }
        }, 1500);
    }

    function initBackgroundStars() {
        const ctx = bgCanvas.getContext('2d');
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;

        const numStars = Math.floor(window.innerWidth * window.innerHeight / 2000); // Density

        ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        
        for (let i = 0; i < numStars; i++) {
            const x = Math.random() * bgCanvas.width;
            const y = Math.random() * bgCanvas.height;
            const size = Math.random() * 1.5;
            const opacity = Math.random() * 0.8 + 0.1;
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
            ctx.fill();
        }
    }

    function createMemoryStars() {
        memories.forEach((mem, index) => {
            const star = document.createElement('div');
            star.className = 'memory-star';
            star.style.left = `${mem.x}%`;
            star.style.top = `${mem.y}%`;
            star.style.width = `${mem.size + 20}px`; // hitbox bigger than visual star
            star.style.height = `${mem.size + 20}px`;
            star.style.color = mem.color;
            star.dataset.id = index;

            const core = document.createElement('div');
            core.className = 'star-core';
            core.style.width = `${mem.size}px`;
            core.style.height = `${mem.size}px`;
            core.style.animationDelay = `${Math.random() * 5}s`;

            const label = document.createElement('div');
            label.className = 'star-label';
            label.textContent = mem.title;

            star.appendChild(core);
            star.appendChild(label);
            
            star.addEventListener('click', (e) => openModal(index, star));
            
            starsContainer.appendChild(star);
        });
    }

    function drawConstellations() {
        // Clear previous lines
        constellationSvg.innerHTML = '';
        
        const starElements = document.querySelectorAll('.memory-star');
        if(starElements.length < 2) return;

        // Connect stars based on their order in the array to form a "journey" constellation
        for(let i = 0; i < starElements.length - 1; i++) {
            const star1 = starElements[i];
            const star2 = starElements[i+1];
            
            const rect1 = star1.getBoundingClientRect();
            const rect2 = star2.getBoundingClientRect();
            
            const x1 = rect1.left + rect1.width / 2;
            const y1 = rect1.top + rect1.height / 2;
            const x2 = rect2.left + rect2.width / 2;
            const y2 = rect2.top + rect2.height / 2;
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            line.setAttribute('stroke', 'rgba(255, 255, 255, 0.15)');
            line.setAttribute('stroke-width', '1');
            line.setAttribute('stroke-dasharray', '5,5');
            
            // Initial animation setup (CSS stroke-dashoffset would be better, but simpler here)
            line.style.opacity = '0';
            line.style.transition = `opacity 1s ease ${i * 0.5}s`;
            
            constellationSvg.appendChild(line);
            
            // Trigger animation
            setTimeout(() => {
                line.style.opacity = '1';
            }, 100);
        }
    }

    function openModal(index, starElement) {
        const mem = memories[index];
        
        modalImage.src = mem.image;
        modalTitle.textContent = mem.title;
        modalMessage.textContent = mem.message;
        
        modal.classList.add('active');
        starElement.classList.add('star-visited');
    }

    function closeModal() {
        modal.classList.remove('active');
        setTimeout(() => {
            modalImage.src = ''; // Clear image to prevent flash on next open
        }, 400);
    }

    function toggleMusic() {
        if (!ytPlayer || typeof ytPlayer.playVideo !== 'function') return;

        if (isMusicPlaying) {
            ytPlayer.pauseVideo();
        } else {
            ytPlayer.playVideo();
        }
    }
});
