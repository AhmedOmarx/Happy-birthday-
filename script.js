// ==============================================
// BIRTHDAY EXPERIENCE - UPDATED VERSION
// ==============================================

// State Management
const state = {
    currentSection: 'home',
    sections: ['home', 'poems', 'gallery', 'message', 'game', 'wishes'],
    isMusicPlaying: false,
    isLoading: true,
    currentImageIndex: 0,
    totalImages: 8,
    quizScore: 0,
    currentQuestion: 0,
    quizTimeLeft: 30,
    quizTimer: null,
    isScrolling: false,
    activeAudio: null,
    selectedNumbers: []
};

// Gallery Images Data - LOCAL IMAGES
const galleryImages = [
    { 
        src: "1.png",
        caption: "سحر لا ينتهي.. جمالك يخطف الأبصار ❤️"
    },
    { 
        src: "2.png",
        caption: "ابتسامتكِ شمس تضيء قلبي في أظلم الليالي 🌟"
    },
    { 
        src: "3.png",
        caption: "أنتِ اللوحة التي توقف الزمن أمامها ليتأمل جمالها 🎨"
    },
    { 
        src: "4.png",
        caption: "جمال الروح.. أنتِ أكثر من مجرد وجه جميل ✨"
    },
    { 
        src: "5.png",
        caption: "كل نظرة منكِ قصة حب جديدة تكتب في سجل قلبي 💖"
    },
    { 
        src: "6.png",
        caption: "ملكة الجمال.. أنتِ تتوجين كل معاني الأنوثة 👑"
    },
    { 
        src: "7.png",
        caption: "روعة وجمال.. كأنكِ قصيدة كتبها الله بيده 🌹"
    },
    { 
        src: "8.png",
        caption: "حب خالد.. ذكراكِ تبقى في قلبي إلى الأبد 💕"
    }
];

// Main profile image
const mainProfileImage = "1.png";

// Memory Messages for Home Section
const memoryMessages = {
    'love': '💘 كل لحظة معكِ هي قصة حب جديدة ترويها عيناكِ الجميلتان، قلبي ينبض باسمكِ',
    'smile': '😊 ضحكتكِ هي أجمل موسيقى تسمعها أذني وأعذبها لقلبي، تنسيني كل هموم الدنيا',
    'magic': '✨ سحركِ يجعل كل لحظة عادية تصبح سحرية لا تُنسى، أنتِ السحر الحقيقي',
    'special': '💝 كل لحظة معكِ هي لحظة خاصة تستحق أن تُحفر في ذاكرة القلب إلى الأبد'
};

// Quiz Questions Data
const quizQuestions = [
    {
        question: "ما هو الشيء الذي يجعلكِ سعيدة دائماً؟",
        options: [
            { text: "قضاء وقت مع الأحبة", correct: true, icon: "💕" },
            { text: "الطعام اللذيذ", correct: false, icon: "🍕" },
            { text: "النوم لساعات طويلة", correct: false, icon: "😴" },
            { text: "التسوق", correct: false, icon: "🛍️" }
        ],
        feedback: {
            correct: "🎉 صحيح! قلبكِ مليء بالحب والعاطفة",
            incorrect: "💖 الأهم هو مشاعر الحب والأحبة"
        }
    },
    {
        question: "ما هو لونكِ المفضل؟",
        options: [
            { text: "الوردي", correct: true, icon: "🌸" },
            { text: "الأزرق", correct: false, icon: "🔵" },
            { text: "الأحمر", correct: false, icon: "🔴" },
            { text: "الأصفر", correct: false, icon: "🟡" }
        ],
        feedback: {
            correct: "🌸 رائع! اللون الوردي يناسب جمالكِ وأنوثتكِ",
            incorrect: "🎨 اللون الوردي هو لون الحب والرومانسية"
        }
    },
    {
        question: "ما هو أحلامكِ للمستقبل؟",
        options: [
            { text: "حياة أسرية سعيدة", correct: true, icon: "👨‍👩‍👧‍👦" },
            { text: "نجاح مهني كبير", correct: false, icon: "💼" },
            { text: "السفر حول العالم", correct: false, icon: "✈️" },
            { text: "اتجوز احمد😂", correct: false, icon: "♥️" }
        ],
        feedback: {
            correct: "😂♥️ اتجوز احمد",
            incorrect: "💕 احمد هو كل احلامي"
        }
    },
    {
        question: "ما هو أكثر شيء تخافين منه؟",
        options: [
            { text: "فقدان الأحبة", correct: true, icon: "😢" },
            { text: "الفشل", correct: false, icon: "📉" },
            { text: "المرض", correct: false, icon: "🤒" },
            { text: "الوحدة", correct: false, icon: "😔" }
        ],
        feedback: {
            correct: "❤️ هذا دليل على قلبكِ الكبير وحبكِ للأخرين",
            incorrect: "💖 قلبكِ يخاف على من يحب، وهذه صفة جميلة"
        }
    },
    {
        question: "ما هو أجمل ذكرى في حياتكِ؟",
        options: [
            { text: "اللحظات مع العائلة", correct: true, icon: "👨‍👩‍👧‍👦" },
            { text: "الإنجازات الدراسية", correct: false, icon: "🎓" },
            { text: "الرحلات والسفر", correct: false, icon: "🧳" },
            { text: "المناسبات الخاصة", correct: false, icon: "🎉" }
        ],
        feedback: {
            correct: "🏡 العائلة هي مصدر الذكريات الجميلة",
            incorrect: "💕 الذكريات العائلية هي الأجمل والأبقى"
        }
    }
];

// DOM Elements Cache
const elements = {
    // Loading
    loadingScreen: document.getElementById('loading-screen'),
    loadingTitle: document.getElementById('loading-title'),
    loadingSubtitle: document.getElementById('loading-subtitle'),
    progressFill: document.getElementById('progress-fill'),
    progressText: document.getElementById('progress-text'),
    loadingMessage: document.getElementById('loading-message'),
    
    // Main App
    mainApp: document.getElementById('main-app'),
    
    // Navigation
    navItems: document.querySelectorAll('.nav-item'),
    pageIndicators: document.querySelectorAll('.page-indicator'),
    scrollTopBtn: document.getElementById('scroll-top'),
    
    // Audio Elements
    bgMusic: document.getElementById('bg-music'),
    voicePoem: document.getElementById('voice-poem'),
    specialMessage: document.getElementById('special-message'),
    sfxMagic: document.getElementById('sfx-magic'),
    sfxPop: document.getElementById('sfx-pop'),
    sfxExplosion: document.getElementById('sfx-explosion'),
    sfxCorrect: document.getElementById('sfx-correct'),
    sfxWrong: document.getElementById('sfx-wrong'),
    
    // Home Section
    startJourney: document.getElementById('start-journey'),
    toggleMusic: document.getElementById('toggle-music'),
    heroProfileImg: document.getElementById('hero-profile-img'),
    displayText: document.getElementById('display-text'),
    
    // Memory Grid Items
    memoryGridItems: document.querySelectorAll('.memory-grid-item'),
    
    // Poems Section
    playPoem: document.getElementById('play-poem'),
    playSpecialMessage: document.getElementById('play-special-message'),
    
    // Gallery Section
    mainImage: document.getElementById('main-image'),
    galleryMainImg: document.getElementById('gallery-main-img'),
    imageCaption: document.getElementById('image-caption'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    thumbnails: document.getElementById('thumbnails'),
    
    // Message Section
    loveEnvelope: document.getElementById('love-envelope'),
    envelopeSeal: document.getElementById('envelope-seal'),
    magicBtn: document.getElementById('magic-btn'),
    
    // Quiz Game Section
    quizQuestion: document.getElementById('quiz-question'),
    quizOptions: document.getElementById('quiz-options'),
    quizFeedback: document.getElementById('quiz-feedback'),
    scoreElement: document.getElementById('score'),
    questionCount: document.getElementById('question-count'),
    timeElement: document.getElementById('time'),
    quizProgress: document.getElementById('quiz-progress'),
    prevQuestionBtn: document.getElementById('prev-question'),
    nextQuestionBtn: document.getElementById('next-question'),
    restartQuizBtn: document.getElementById('restart-quiz'),
    quizResults: document.getElementById('quiz-results'),
    finalScore: document.getElementById('final-score'),
    resultsMessage: document.getElementById('results-message'),
    shareResultsBtn: document.getElementById('share-results'),
    
    // Wishes Section
    categoryButtons: document.querySelectorAll('.category-btn'),
    wishCategories: document.querySelectorAll('.wish-category'),
    totalWishes: document.getElementById('total-wishes')
};

// ==============================================
// FAST LOADING SEQUENCE - UPDATED FOR SPEED
// ==============================================

function startLoadingSequence() {
    let progress = 0;
    
    // Start super fast loading
    const progressInterval = setInterval(() => {
        progress += Math.random() * 30 + 20;
        if (progress > 100) progress = 100;
        
        if (elements.progressFill) {
            elements.progressFill.style.width = `${progress}%`;
        }
        if (elements.progressText) {
            elements.progressText.textContent = `${Math.round(progress)}%`;
        }
        
        // Change messages quickly
        const messages = [
            "🚀 تحميل سريع...",
            "✨ جاهز تقريباً...",
            "💖 شكراً لانتظارك...",
            "🎉 جاهز! اضغط للمتابعة"
        ];
        
        const messageIndex = Math.floor(progress / 25);
        if (elements.loadingMessage && messageIndex < messages.length) {
            elements.loadingMessage.textContent = messages[messageIndex];
        }
        
        // Create mini butterflies
        if (progress % 25 < 5) {
            createMiniButterfly();
        }
        
        // Complete in 2 seconds max
        if (progress >= 100) {
            clearInterval(progressInterval);
            
            // Complete loading immediately
            setTimeout(() => {
                if (elements.loadingScreen) {
                    elements.loadingScreen.style.opacity = '0';
                    setTimeout(() => {
                        elements.loadingScreen.classList.add('hidden');
                        if (elements.mainApp) {
                            elements.mainApp.classList.remove('hidden');
                            setTimeout(() => {
                                elements.mainApp.classList.add('visible');
                                
                                // Initialize everything
                                initComponents();
                                setupEventListeners();
                                
                                // Auto-start music after 2 seconds
                                setTimeout(() => {
                                    if (elements.bgMusic && !state.isMusicPlaying) {
                                        toggleMusic();
                                    }
                                }, 2000);
                            }, 100);
                        }
                    }, 300);
                }
            }, 500);
        }
    }, 50);
    
    // Allow click to skip loading
    if (elements.loadingScreen) {
        elements.loadingScreen.addEventListener('click', () => {
            clearInterval(progressInterval);
            if (elements.loadingScreen) {
                elements.loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    elements.loadingScreen.classList.add('hidden');
                    if (elements.mainApp) {
                        elements.mainApp.classList.remove('hidden');
                        setTimeout(() => {
                            elements.mainApp.classList.add('visible');
                            initComponents();
                            setupEventListeners();
                            
                            if (elements.bgMusic && !state.isMusicPlaying) {
                                toggleMusic();
                            }
                        }, 100);
                    }
                }, 300);
            }
        });
    }
}

function createMiniButterfly() {
    const butterfly = document.createElement('div');
    butterfly.className = 'mini-butterfly';
    butterfly.innerHTML = '🦋';
    
    const startX = Math.random() * 80 + 10;
    const startY = Math.random() * 60 + 20;
    
    butterfly.style.position = 'absolute';
    butterfly.style.left = `${startX}%`;
    butterfly.style.top = `${startY}%`;
    butterfly.style.fontSize = `${Math.random() * 15 + 15}px`;
    butterfly.style.opacity = '0';
    butterfly.style.zIndex = '100';
    butterfly.style.pointerEvents = 'none';
    
    if (elements.loadingScreen) {
        elements.loadingScreen.appendChild(butterfly);
    }
    
    // Animate butterfly
    setTimeout(() => {
        butterfly.style.opacity = '1';
        butterfly.style.transition = 'all 1.5s ease';
        butterfly.style.transform = `translate(${Math.random() * 100 - 50}px, -100px) rotate(${Math.random() * 180 - 90}deg)`;
        butterfly.style.opacity = '0';
        
        setTimeout(() => {
            butterfly.remove();
        }, 1500);
    }, 100);
}

// ==============================================
// INITIALIZATION
// ==============================================

document.addEventListener('DOMContentLoaded', () => {
    // Prevent horizontal scroll
    preventHorizontalScroll();
    
    // Set main profile image
    if (elements.heroProfileImg) {
        elements.heroProfileImg.src = mainProfileImage;
        elements.heroProfileImg.alt = "بسبوسة";
        
        // Add error handling
        elements.heroProfileImg.onerror = function() {
            console.log("تعذر تحميل صورة الملف الشخصي");
        };
    }
    
    // Start the loading sequence
    startLoadingSequence();
    
    // Initialize audio
    initAudio();
});

// ==============================================
// SCROLL PREVENTION
// ==============================================

function preventHorizontalScroll() {
    // Prevent horizontal scroll on wheel
    document.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();
        }
    }, { passive: false });
    
    // Reset scroll position when switching sections
    window.addEventListener('scroll', () => {
        if (window.scrollX !== 0) {
            window.scrollTo(0, window.scrollY);
        }
    });
}

// ==============================================
// AUDIO MANAGEMENT - FIXED
// ==============================================

function initAudio() {
    // Set initial volumes
    if (elements.bgMusic) {
        elements.bgMusic.volume = 0.3;
        elements.bgMusic.preload = 'auto';
        // Add error handling for music
        elements.bgMusic.addEventListener('error', function(e) {
            console.log("Error loading background music:", e);
        });
    }
    
    if (elements.voicePoem) {
        elements.voicePoem.volume = 0.7;
        elements.voicePoem.preload = 'auto';
    }
    
    if (elements.specialMessage) {
        elements.specialMessage.volume = 0.7;
        elements.specialMessage.preload = 'auto';
    }
    
    // Add audio context resume for mobile
    document.addEventListener('click', function initAudioContext() {
        if (elements.bgMusic && state.isMusicPlaying) {
            elements.bgMusic.play().catch(e => {
                console.log("Audio play failed, trying again...", e);
            });
        }
        
        // Remove event after first interaction
        document.removeEventListener('click', initAudioContext);
    }, { once: true });
}

function playAudio(audioElement) {
    if (!audioElement) return;
    
    // إيقاف أي صوت نشط حالياً
    if (state.activeAudio && state.activeAudio !== audioElement) {
        state.activeAudio.pause();
        state.activeAudio.currentTime = 0;
    }
    
    // إذا كان الصوت هو موسيقى الخلفية، قم بتحديث الحالة
    if (audioElement === elements.bgMusic) {
        state.isMusicPlaying = true;
        if (elements.toggleMusic) {
            elements.toggleMusic.innerHTML = '<i class="fas fa-volume-up"></i>';
            elements.toggleMusic.querySelector('span').textContent = 'إيقاف الموسيقى';
        }
    }
    
    // تشغيل الصوت الجديد
    audioElement.play().catch(e => {
        console.log(`Audio play failed:`, e);
    });
    
    state.activeAudio = audioElement;
}

function toggleMusic() {
    if (!elements.bgMusic) return;
    
    if (state.isMusicPlaying) {
        // إيقاف الموسيقى
        elements.bgMusic.pause();
        if (elements.toggleMusic) {
            elements.toggleMusic.innerHTML = '<i class="fas fa-volume-mute"></i>';
            elements.toggleMusic.querySelector('span').textContent = 'تشغيل الموسيقى';
        }
        state.isMusicPlaying = false;
        state.activeAudio = null;
    } else {
        // تشغيل الموسيقى مع إيقاف أي صوت آخر
        if (state.activeAudio && state.activeAudio !== elements.bgMusic) {
            state.activeAudio.pause();
            state.activeAudio.currentTime = 0;
        }
        
        // Try to play with error handling
        elements.bgMusic.play().then(() => {
            playAudio(elements.bgMusic);
            if (elements.toggleMusic) {
                elements.toggleMusic.innerHTML = '<i class="fas fa-volume-up"></i>';
                elements.toggleMusic.querySelector('span').textContent = 'إيقاف الموسيقى';
            }
        }).catch(e => {
            console.log("Failed to play music:", e);
            state.isMusicPlaying = false;
            if (elements.toggleMusic) {
                elements.toggleMusic.innerHTML = '<i class="fas fa-volume-mute"></i>';
                elements.toggleMusic.querySelector('span').textContent = 'تشغيل الموسيقى';
            }
        });
    }
    playSound('pop');
}

function playSound(soundName) {
    let sound;
    
    switch(soundName) {
        case 'magic':
            sound = elements.sfxMagic;
            break;
        case 'pop':
            sound = elements.sfxPop;
            break;
        case 'explosion':
            sound = elements.sfxExplosion;
            break;
        case 'correct':
            sound = elements.sfxCorrect;
            break;
        case 'wrong':
            sound = elements.sfxWrong;
            break;
        default:
            return;
    }
    
    if (sound) {
        sound.currentTime = 0;
        sound.volume = 0.5;
        sound.play().catch(e => console.log("Sound play failed:", e));
    }
}

// ==============================================
// TOAST MESSAGES
// ==============================================

function showToast(message, duration = 3000) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    // Remove toast after duration
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px) translateX(-50%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, duration);
}

// ==============================================
// VISUAL EFFECTS
// ==============================================

function createFloatingHearts(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.fontSize = '25px';
            heart.style.zIndex = '1000';
            heart.style.pointerEvents = 'none';
            
            const startX = Math.random() * 80 + 10;
            const startY = window.innerHeight + 20;
            
            heart.style.left = `${startX}%`;
            heart.style.top = `${startY}px`;
            
            document.body.appendChild(heart);
            
            const animation = heart.animate([
                { 
                    transform: 'translate(0, 0) rotate(0deg) scale(1)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.random() * 100 - 50}px, -200px) rotate(180deg) scale(0.5)`, 
                    opacity: 0 
                }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                fill: 'forwards'
            });
            
            animation.onfinish = () => heart.remove();
        }, i * 200);
    }
}

function createMagicParticles() {
    const particles = ['✨', '🌟', '💫', '⚡', '🎇', '🎆', '🌠'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'magic-particle';
            particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
            particle.style.position = 'fixed';
            particle.style.fontSize = `${Math.random() * 20 + 15}px`;
            particle.style.zIndex = '1000';
            particle.style.pointerEvents = 'none';
            
            const startX = Math.random() * window.innerWidth;
            const startY = Math.random() * window.innerHeight;
            
            particle.style.left = `${startX}px`;
            particle.style.top = `${startY}px`;
            
            document.body.appendChild(particle);
            
            const animation = particle.animate([
                { 
                    transform: 'translate(0, 0) rotate(0deg) scale(1)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(360deg) scale(0)`, 
                    opacity: 0 
                }
            ], {
                duration: 1500 + Math.random() * 1000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                fill: 'forwards'
            });
            
            animation.onfinish = () => particle.remove();
        }, i * 50);
    }
}

function createConfetti() {
    const confettiColors = ['#ff6b6b', '#4ecdc4', '#ffd166', '#06d6a0', '#118ab2', '#ef476f'];
    const confettiShapes = ['🎉', '🎊', '🎈', '🎁', '✨', '🌟', '💫', '🥳'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Randomly choose shape or colored square
            if (Math.random() > 0.5) {
                confetti.innerHTML = confettiShapes[Math.floor(Math.random() * confettiShapes.length)];
                confetti.style.fontSize = `${Math.random() * 20 + 15}px`;
            } else {
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
                confetti.style.borderRadius = '2px';
            }
            
            confetti.style.position = 'fixed';
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            confetti.style.top = '-50px';
            confetti.style.left = `${Math.random() * 100}%`;
            
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                { 
                    transform: 'translate(0, 0) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.random() * 200 - 100}px, ${window.innerHeight + 100}px) rotate(${Math.random() * 720 - 360}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                fill: 'forwards'
            });
            
            animation.onfinish = () => confetti.remove();
        }, i * 20);
    }
}

// ==============================================
// SMOOTH NAVIGATION
// ==============================================

function setupSmoothNavigation() {
    // Navigation buttons
    elements.navItems?.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            switchSection(section);
            playSound('pop');
        });
    });
    
    // Page indicators
    elements.pageIndicators?.forEach(indicator => {
        indicator.addEventListener('click', function() {
            const section = this.dataset.section;
            switchSection(section);
        });
    });
    
    // Start journey button
    if (elements.startJourney) {
        elements.startJourney.addEventListener('click', () => {
            switchSection('poems');
            playSound('magic');
            
            // Scroll to top of poems section
            setTimeout(() => {
                document.getElementById('poems').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 100);
        });
    }
    
    // Scroll to top button
    if (elements.scrollTopBtn) {
        elements.scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Show/hide scroll button
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                elements.scrollTopBtn.classList.add('visible');
            } else {
                elements.scrollTopBtn.classList.remove('visible');
            }
        });
    }
    
    // Handle envelope click
    if (elements.loveEnvelope) {
        elements.loveEnvelope.addEventListener('click', openEnvelope);
    }
    
    if (elements.envelopeSeal) {
        elements.envelopeSeal.addEventListener('click', openEnvelope);
    }
    
    if (elements.magicBtn) {
        elements.magicBtn.addEventListener('click', revealMagic);
    }
}

function switchSection(sectionId) {
    if (state.currentSection === sectionId) return;
    
    // Hide current section
    const currentSection = document.getElementById(state.currentSection);
    if (currentSection) {
        currentSection.classList.remove('active');
    }
    
    // Update navigation
    elements.navItems?.forEach(item => {
        if (item.dataset.section === sectionId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update indicators
    elements.pageIndicators?.forEach(indicator => {
        if (indicator.dataset.section === sectionId) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    // Show new section
    const newSection = document.getElementById(sectionId);
    if (newSection) {
        newSection.classList.add('active');
        state.currentSection = sectionId;
        
        // Scroll to top of section
        setTimeout(() => {
            newSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }, 100);
        
        // Special actions for specific sections
        if (sectionId === 'game') {
            startQuiz();
        }
    }
}

// ==============================================
// INITIALIZE COMPONENTS
// ==============================================

function initComponents() {
    // Initialize basic components immediately
    setupSmoothNavigation();
    
    // Initialize home memory grid
    initHomeMemoryGrid();
    
    // Initialize gallery with timeout
    setTimeout(() => {
        initGallery();
    }, 100);
    
    // Initialize poems
    setTimeout(() => {
        initPoems();
    }, 200);
    
    // Initialize quiz
    setTimeout(() => {
        initQuiz();
    }, 300);
    
    // Initialize wishes
    setTimeout(() => {
        initWishes();
    }, 400);
}

function setupEventListeners() {
    // Music toggle
    if (elements.toggleMusic) {
        elements.toggleMusic.addEventListener('click', toggleMusic);
    }
}

// ==============================================
// HOME MEMORY GRID - UPDATED
// ==============================================

function initHomeMemoryGrid() {
    elements.memoryGridItems?.forEach(item => {
        item.addEventListener('click', function() {
            const memoryType = this.dataset.memory;
            const message = memoryMessages[memoryType] || '💕 كل ذكرى معكِ هي جوهرة في قلبي';
            
            // Remove active class from all items
            elements.memoryGridItems?.forEach(item => {
                item.classList.remove('active');
                const messageDiv = item.querySelector('.memory-grid-message');
                if (messageDiv) {
                    messageDiv.classList.add('hidden');
                }
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            const messageDiv = this.querySelector('.memory-grid-message');
            if (messageDiv) {
                messageDiv.classList.remove('hidden');
            }
            
            // Update display text
            if (elements.displayText) {
                elements.displayText.textContent = message;
                elements.displayText.parentElement.parentElement.classList.add('active');
            }
            
            playSound('magic');
            createFloatingHearts(3);
            createSparkleEffect(this);
        });
    });
}

function createSparkleEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'magic-sparkle';
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = `${centerX}px`;
        sparkle.style.top = `${centerY}px`;
        sparkle.style.fontSize = '20px';
        sparkle.style.zIndex = '1000';
        sparkle.style.pointerEvents = 'none';
        
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 80 + Math.random() * 40;
        
        const keyframes = [
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0) rotate(180deg)`, opacity: 0 }
        ];
        
        sparkle.animate(keyframes, {
            duration: 1000 + Math.random() * 300,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'forwards'
        }).onfinish = () => sparkle.remove();
    }
}

// ==============================================
// GALLERY FUNCTIONS
// ==============================================

function initGallery() {
    // Set initial image
    updateGallery();
    
    // Create thumbnails with timeout
    setTimeout(() => {
        createThumbnails();
    }, 500);
    
    // Set up gallery controls
    if (elements.prevBtn) {
        elements.prevBtn.addEventListener('click', prevImage);
    }
    if (elements.nextBtn) {
        elements.nextBtn.addEventListener('click', nextImage);
    }
}

function createThumbnails() {
    if (!elements.thumbnails) return;
    
    elements.thumbnails.innerHTML = '';
    
    // Create all thumbnails
    for (let i = 0; i < galleryImages.length; i++) {
        createThumbnail(i);
    }
}

function createThumbnail(index) {
    if (!elements.thumbnails) return;
    
    const thumbnail = document.createElement('div');
    thumbnail.className = 'thumbnail';
    if (index === state.currentImageIndex) {
        thumbnail.classList.add('active');
    }
    
    // Create image with lazy loading
    const img = document.createElement('img');
    img.src = galleryImages[index].src;
    img.alt = `صورة ${index + 1}`;
    img.loading = "lazy";
    
    // Add error handling
    img.onerror = function() {
        this.style.display = 'none';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'thumbnail-error';
        errorDiv.textContent = `صورة ${index + 1}`;
        this.parentElement.appendChild(errorDiv);
    };
    
    thumbnail.appendChild(img);
    thumbnail.dataset.index = index;
    
    thumbnail.addEventListener('click', () => {
        state.currentImageIndex = parseInt(thumbnail.dataset.index);
        updateGallery();
        playSound('pop');
    });
    
    elements.thumbnails.appendChild(thumbnail);
}

function updateGallery() {
    const image = galleryImages[state.currentImageIndex];
    
    if (elements.galleryMainImg && image) {
        elements.galleryMainImg.src = image.src;
        elements.galleryMainImg.alt = image.caption;
        elements.galleryMainImg.style.display = 'block';
    }
    
    if (elements.imageCaption) {
        elements.imageCaption.textContent = image?.caption || "لحظة جميلة";
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
        if (index === state.currentImageIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
    
    // Update button states
    if (elements.prevBtn) {
        elements.prevBtn.disabled = state.currentImageIndex === 0;
    }
    if (elements.nextBtn) {
        elements.nextBtn.disabled = state.currentImageIndex === state.totalImages - 1;
    }
}

function prevImage() {
    if (state.currentImageIndex > 0) {
        state.currentImageIndex--;
        updateGallery();
        playSound('pop');
    }
}

function nextImage() {
    if (state.currentImageIndex < state.totalImages - 1) {
        state.currentImageIndex++;
        updateGallery();
        playSound('pop');
    }
}

// ==============================================
// POEMS FUNCTIONS
// ==============================================

function initPoems() {
    // Play poem button
    if (elements.playPoem) {
        elements.playPoem.addEventListener('click', readPoem);
    }
    
    // Play special message button
    if (elements.playSpecialMessage) {
        elements.playSpecialMessage.addEventListener('click', playSpecialMessage);
    }
}

function readPoem() {
    if (elements.playPoem && elements.voicePoem) {
    elements.playPoem.onclick = () => {

        // إيقاف موسيقى الخلفية
        if (elements.bgMusic && !elements.bgMusic.paused) {
            elements.bgMusic.pause();
            state.isMusicPlaying = false;
            state.activeAudio = null;
        }

        playAudio(elements.voicePoem);
    };

}
}
function playSpecialMessage() {
    if (elements.playSpecialMessage && elements.specialMessage) {
    elements.playSpecialMessage.onclick = () => {

        if (elements.bgMusic && !elements.bgMusic.paused) {
            elements.bgMusic.pause();
            state.isMusicPlaying = false;
            state.activeAudio = null;
        }

        playAudio(elements.specialMessage);
    };

}
}

// ==============================================
// MESSAGE SECTION FUNCTIONS
// ==============================================

function openEnvelope() {
    const envelope = elements.loveEnvelope;
    
    if (envelope.classList.contains('open')) {
        envelope.classList.remove('open');
    } else {
        envelope.classList.add('open');
        playSound('magic');
        createFloatingHearts(5);
    }
}

function revealMagic() {
    createMagicParticles();
    
    if (elements.magicBtn) {
        elements.magicBtn.innerHTML = '<i class="fas fa-sparkles"></i> السحر يحدث!';
        elements.magicBtn.classList.add('magic-active');
    }
    
    playSound('magic');
    
    setTimeout(() => {
        if (elements.magicBtn) {
            elements.magicBtn.innerHTML = '<i class="fas fa-wand-sparkles"></i> اكتشف السحر';
            elements.magicBtn.classList.remove('magic-active');
        }
    }, 3000);
}

// ==============================================
// QUIZ GAME FUNCTIONS - NEW
// ==============================================

function initQuiz() {
    // Initialize quiz buttons
    if (elements.prevQuestionBtn) {
        elements.prevQuestionBtn.addEventListener('click', prevQuizQuestion);
    }
    
    if (elements.nextQuestionBtn) {
        elements.nextQuestionBtn.addEventListener('click', nextQuizQuestion);
    }
    
    if (elements.restartQuizBtn) {
        elements.restartQuizBtn.addEventListener('click', restartQuiz);
    }
    
    if (elements.shareResultsBtn) {
        elements.shareResultsBtn.addEventListener('click', shareQuizResults);
    }
    
    // Load first question
    loadQuizQuestion(0);
}

function startQuiz() {
    // Reset quiz state
    state.quizScore = 0;
    state.currentQuestion = 0;
    state.quizTimeLeft = 30;
    
    // Update UI
    if (elements.scoreElement) {
        elements.scoreElement.textContent = state.quizScore;
    }
    
    if (elements.questionCount) {
        elements.questionCount.textContent = state.currentQuestion + 1;
    }
    
    if (elements.timeElement) {
        elements.timeElement.textContent = state.quizTimeLeft;
    }
    
    if (elements.quizProgress) {
        elements.quizProgress.style.width = '20%';
    }
    
    // Hide results
    if (elements.quizResults) {
        elements.quizResults.classList.add('hidden');
    }
    
    // Load first question
    loadQuizQuestion(0);
    
    // Start timer
    startQuizTimer();
}

function startQuizTimer() {
    // Clear existing timer
    if (state.quizTimer) {
        clearInterval(state.quizTimer);
    }
    
    // Start new timer
    state.quizTimer = setInterval(() => {
        state.quizTimeLeft--;
        
        if (elements.timeElement) {
            elements.timeElement.textContent = state.quizTimeLeft;
        }
        
        if (state.quizTimeLeft <= 0) {
            clearInterval(state.quizTimer);
            endQuiz();
        }
    }, 1000);
}

function loadQuizQuestion(questionIndex) {
    const question = quizQuestions[questionIndex];
    
    if (!question) return;
    
    // Update question
    if (elements.quizQuestion) {
        elements.quizQuestion.innerHTML = `<h3>${question.question}</h3>`;
    }
    
    // Update options
    if (elements.quizOptions) {
        elements.quizOptions.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.dataset.index = index;
            optionElement.dataset.correct = option.correct;
            
            optionElement.innerHTML = `
                <span class="option-text">${option.text}</span>
                <span class="option-icon">${option.icon}</span>
            `;
            
            optionElement.addEventListener('click', () => selectQuizOption(optionElement, option.correct));
            
            elements.quizOptions.appendChild(optionElement);
        });
    }
    
    // Update question count
    if (elements.questionCount) {
        elements.questionCount.textContent = questionIndex + 1;
    }
    
    // Update progress
    if (elements.quizProgress) {
        const progress = ((questionIndex + 1) / quizQuestions.length) * 100;
        elements.quizProgress.style.width = `${progress}%`;
    }
    
    // Reset feedback
    if (elements.quizFeedback) {
        elements.quizFeedback.innerHTML = `
            <div class="feedback-content">
                <div class="feedback-icon">💭</div>
                <p class="feedback-text">اختر إجابة للاستمرار</p>
            </div>
        `;
    }
    
    // Update button states
    updateQuizButtons();
}

function selectQuizOption(optionElement, isCorrect) {
    // Remove selected class from all options
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Add selected class to clicked option
    optionElement.classList.add('selected');
    
    if (isCorrect) {
        optionElement.classList.add('correct');
        state.quizScore += 10;
        
        if (elements.scoreElement) {
            elements.scoreElement.textContent = state.quizScore;
        }
        
        // Show correct feedback
        if (elements.quizFeedback) {
            elements.quizFeedback.innerHTML = `
                <div class="feedback-content">
                    <div class="feedback-icon">🎉</div>
                    <p class="feedback-text">${quizQuestions[state.currentQuestion].feedback.correct}</p>
                </div>
            `;
        }
        
        playSound('correct');
        createFloatingHearts(2);
    } else {
        optionElement.classList.add('incorrect');
        
        // Highlight correct answer
        document.querySelectorAll('.quiz-option').forEach(opt => {
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct');
            }
        });
        
        // Show incorrect feedback
        if (elements.quizFeedback) {
            elements.quizFeedback.innerHTML = `
                <div class="feedback-content">
                    <div class="feedback-icon">💖</div>
                    <p class="feedback-text">${quizQuestions[state.currentQuestion].feedback.incorrect}</p>
                </div>
            `;
        }
        
        playSound('wrong');
    }
    
    // Auto-advance after delay if correct
    if (isCorrect) {
        setTimeout(() => {
            if (state.currentQuestion < quizQuestions.length - 1) {
                nextQuizQuestion();
            } else {
                endQuiz();
            }
        }, 1500);
    }
}

function prevQuizQuestion() {
    if (state.currentQuestion > 0) {
        state.currentQuestion--;
        loadQuizQuestion(state.currentQuestion);
        playSound('pop');
    }
}

function nextQuizQuestion() {
    if (state.currentQuestion < quizQuestions.length - 1) {
        state.currentQuestion++;
        loadQuizQuestion(state.currentQuestion);
        playSound('pop');
    } else {
        endQuiz();
    }
}

function updateQuizButtons() {
    if (elements.prevQuestionBtn) {
        elements.prevQuestionBtn.disabled = state.currentQuestion === 0;
    }
    
    if (elements.nextQuestionBtn) {
        elements.nextQuestionBtn.disabled = state.currentQuestion === quizQuestions.length - 1;
    }
}

function endQuiz() {
    // Clear timer
    if (state.quizTimer) {
        clearInterval(state.quizTimer);
        state.quizTimer = null;
    }
    
    // Calculate final score
    const finalScore = state.quizScore;
    const maxScore = quizQuestions.length * 10;
    
    // Determine message based on score
    let message = '';
    if (finalScore === maxScore) {
        message = '🎊 مذهل! معرفتك بنفسكِ كاملة! أنتِ رائعة!';
    } else if (finalScore >= maxScore * 0.7) {
        message = '🌟 ممتاز! معرفتك بنفسكِ عالية جداً!';
    } else if (finalScore >= maxScore * 0.5) {
        message = '👍 جيد! تعرفين على نفسكِ بشكل لائق!';
    } else {
        message = '💖 جميل! كل يوم تتعرفين على نفسكِ أكثر!';
    }
    
    // Update results
    if (elements.finalScore) {
        elements.finalScore.textContent = finalScore;
    }
    
    if (elements.resultsMessage) {
        elements.resultsMessage.innerHTML = `<p>${message}</p>`;
    }
    
    // Show results
    if (elements.quizResults) {
        elements.quizResults.classList.remove('hidden');
    }
    
    // Scroll to results
    setTimeout(() => {
        if (elements.quizResults) {
            elements.quizResults.scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
        }
    }, 500);
    
    // Celebrate!
    createConfetti();
    playSound('explosion');
}

function restartQuiz() {
    startQuiz();
    playSound('pop');
}

function shareQuizResults() {
    const score = state.quizScore;
    const maxScore = quizQuestions.length * 10;
    
    const shareText = `🎂 حصلت على ${score}/${maxScore} في اختبار معرفة لبسنت! 🎉\n\nجرب الاختبار في موقع عيد ميلاد لبسنت!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة اختبار معرفة لبسبوستي',
            text: shareText,
            url: window.location.href
        }).then(() => {
            showToast('📤 تم مشاركة النتيجة بنجاح!');
        }).catch(error => {
            console.log('Error sharing:', error);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('📋 تم نسخ النتيجة إلى الحافظة!');
    }).catch(err => {
        console.log('Failed to copy:', err);
        showToast('❌ تعذر نسخ النتيجة');
    });
}

// ==============================================
// WISHES FUNCTIONS - UPDATED
// ==============================================

function initWishes() {
    // Category buttons
    elements.categoryButtons?.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active button
            elements.categoryButtons?.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter wishes by category
            filterWishes(category);
            
            playSound('pop');
        });
    });
    
    // Initialize wish count
    updateWishCount();
}

function filterWishes(category) {
    elements.wishCategories?.forEach(cat => {
        if (category === 'all' || cat.dataset.category === category) {
            cat.style.display = 'block';
            cat.style.animation = 'fadeIn 0.5s ease';
        } else {
            cat.style.display = 'none';
        }
    });
}

function updateWishCount() {
    if (elements.totalWishes) {
        // Count all wish cards
        const wishCards = document.querySelectorAll('.organized-wish-card');
        elements.totalWishes.textContent = wishCards.length;
        
        // Animate the count
        elements.totalWishes.style.animation = 'none';
        setTimeout(() => {
            elements.totalWishes.style.animation = 'countUp 2s ease-out';
        }, 10);
    }
}

// ==============================================
// UTILITY FUNCTIONS
// ==============================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
// رجوع موسيقى الخلفية بعد انتهاء أي صوت
if (elements.voicePoem) {
    elements.voicePoem.addEventListener('ended', () => {
        if (!state.isMusicPlaying) {
            toggleMusic();
        }
    });
}

if (elements.specialMessage) {
    elements.specialMessage.addEventListener('ended', () => {
        if (!state.isMusicPlaying) {
            toggleMusic();
        }
    });
}
// Initialize everything when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    console.log('🎂 موقع عيد ميلاد لبسنت جاهز!');
});