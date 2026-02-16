const CONFIG = {
    valentineName: "Samir, My Handsome",
    pageTitle: "Will You Be My Valentine? 💖",
    floatingEmojis: {
        hearts: ['❤️', '💖', '🥰', '💗', '🌹'],
        bears: ['🧸', '🐻']
    },
    first: {
        text: "Do you like me?",
        yesBtn: "Yes!",
        noBtn: "No",
        secretAnswer: "I don't like you, I love you! ❤️"
    },
    second: {
        text: "Shall we make a bucket list for our reunion?",
        startText: "Yes! Let's plan it!",
        nextBtn: "Later..."
    },
    third: {
        text: "Will you be my Valentine on February 16th, 2026?",
        yesBtn: "Yes!",
        noBtn: "No"
    },
    colors: {
        backgroundStart: "#ffafbd",
        backgroundEnd: "#ffc3a0",
        buttonBackground: "#ff6b6b",
        buttonHover: "#ff8787",
        textColor: "#ff4757"
    },
    animations: {
        floatDuration: "15s",
        floatDistance: "50px",
        bounceSpeed: "0.5s",
        heartExplosionSize: 1.5
    },
    music: {
        enabled: true,
        autoplay: true,
        musicUrl: "https://cdn1.sefon.pro/download/c8B8ITtzhZwiR6DEm-K27w/1771281482/1/Jason%20Donovan%20-%20Sealed%20With%20A%20Kiss.mp3",
        startText: "🎵 Play Music",
        stopText: "🔇 Stop Music",
        volume: 0.5
    }
};

window.VALENTINE_CONFIG = CONFIG;
