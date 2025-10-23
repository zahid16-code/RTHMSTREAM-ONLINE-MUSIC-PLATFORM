// --- DATA ---
const MOCK_DATA = {
    playlists: [
        { 
            id: 1, 
            name: "Bollywood Hits", 
            cover: "images/bollywood.png",
            songs: [
                { id: 101, title: "Tum Hi Ho", artist: "Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/tum_hi_ho_alizeh.mp3" },
                { id: 102, title: "Chaiyya Chaiyya", artist: "Sukhwinder Singh", albumArt: "images/anirudh.png", url: "music/chaiyya-chaiyya.mp3" },
                { id: 103, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/kesariya.jpg", url: "music/kesariya.mp3" },
                { id: 104, title: "Ghungroo", artist: "Vishal-Shekhar", albumArt: "images/ghungroo.jpg", url: "music/ghungroo.mp3" },
                { id: 105, title: "Jai Ho", artist: "A.R. Rahman", albumArt: "images/jai-ho.jpg", url: "music/jai_ho.mp3" },
            ]
        },
        { 
            id: 2, 
            name: "Tamil Party", 
            cover: "images/tamilsongs.png",
                songs: [
                    { id: 901, title: "Why This Kolaveri Di", artist: "Dhanush, Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/why_this_kolaveri_di.mp3" },
                    { id: 902, title: "Arabic Kuthu", artist: "Anirudh Ravichander, Jonita Gandhi", albumArt: "images/anirudh.png", url: "music/arabic-kuthu.mp3" },
                    { id: 903, title: "Vaathi Coming", artist: "Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/vaathi_coming_master.mp3" },
                    { id: 904, title: "Naa Ready", artist: "Anirudh Ravichander, Vijay", albumArt: "images/anirudh.png", url: "music/naa-ready.mp3" },
                    { id: 905, title: "Hukum", artist: "Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/hukum.mp3" }
                ]
        },
        { 
            id: 3, 
            name: "Kannada Soul", 
            cover: "images/kannada.png",
            songs: [
                { id: 703, title: "Anisuthide", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/anisuthide-video-song-mungaru-male-sonu-nigam-ganesh-pooja-gandhi-manomurthy-yogaraj-bhat-128-ytshorts.savetube.me.mp3" },
                { id: 704, title: "Mungaru Male", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/mungaru.mp3" },
    ]},
    ],
    explore: {
        genres: [
            { name: 'Bollywood', image: 'images/bollywood.png', songs: [
                { id: 101, title: "Tum Hi Ho", artist: "Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/tum_hi_ho_alizeh.mp3" },
                { id: 103, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/kesariya.jpg", url: "music/kesariya.mp3" },
                { id: 105, title: "Jai Ho", artist: "A.R. Rahman", albumArt: "images/ar.png", url: "music/jai_ho.mp3" },
            ]},
            { name: 'Bhangra', image: 'images/bangra.png', songs: [
                 { id: 101, title: "Tum Hi Ho", artist: "Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/tum-hi-ho.mp3" },
                { id: 102, title: "Chaiyya Chaiyya", artist: "Anirudh Ravichander,Sukhwinder Singh", albumArt: "images/anirudh.png", url: "music/chaiyya-chaiyya.mp3" },
            ]},
            { name: 'Synthwave', image: 'images/synthwave.png', songs: [
                 { id: 401, title: "On & On", artist: "Cartoon", albumArt: "images/onandon.jpg", url: "music/on-and-on.mp3" },
                 { id: 402, title: "Good For You", artist: "THBD", albumArt: "images/good.jpg", url: "music/good-for-you.mp3" },
            ]},
            { name: 'Lo-Fi', image: 'images/lo-fi.png', songs: [
                 { id: 103, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/kesariya.jpg", url: "music/kesariya.mp3" },
                 { id: 901, title: "Why This Kolaveri Di", artist: "Dhanush, Anirudh Ravichander", albumArt: "music/why_this_kolaveri_di.mp3", url: "music/why-this-kolaveri-di.mp3" },
            ]},
            { name: 'Indian Classical', image: 'images/classical.png', songs: [
                { id: 301, title: "Kun Faya Kun", artist: "A.R. Rahman, Javed Ali", albumArt: "images/ar.png", url: "music/kun-faya-kun.mp3" },
                { id: 801, title: "Lag Ja Gale", artist: "Lata Mangeshkar", albumArt: "images/art-lagjagale.jpg", url: "music/lag-ja-gale.mp3" },
                { id: 802, title: "Tere Bina Zindagi Se", artist: "Lata Mangeshkar, Kishore Kumar", albumArt: "images/art-terebina.jpg", url: "music/tere-bina-zindagi-se.mp3" },
            ]},
            { name: 'Indian Pop', image: 'images/indianpop.png', songs: [
                    { id: 902, title: "Arabic Kuthu", artist: "Anirudh Ravichander, Jonita Gandhi", albumArt: "images/anirudh.png", url: "music/arabic-kuthu.mp3" },
                    { id: 903, title: "Vaathi Coming", artist: "Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/vaathi_coming_master.mp3" },
                    { id: 904, title: "Naa Ready", artist: "Anirudh Ravichander, Vijay", albumArt: "images/anirudh.png", url: "music/naa-ready.mp3" },
            ]},
        ],
        artists: [
            { name: 'Arijit Singh', image: 'images/arjithsingh.png', songs: [
                { id: 101, title: "Tum Hi Ho", artist: "Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/tum-hi-ho.mp3" },
                { id: 103, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/kesariya.mp3" },
                { id: 104, title: "Ghungroo", artist: "Vishal-Shekhar", albumArt: "images/arjithsingh.png", url: "music/ghungroo.mp3" },
            ]},
            { name: 'Shreya Ghoshal', image: 'images/shreyaghoshal.png', songs: [
                { id: 601, title: "Deewani Mastani", artist: "Shreya Ghoshal", albumArt: "images/shreyaghoshal.png", url: "music/deewani-mastani.mp3" },
            ]},
            { name: 'A.R. Rahman', image: 'images/ar.png', songs: [
                { id: 105, title: "Jai Ho", artist: "A.R. Rahman", albumArt: "images/ar.png", url: "music/jai_ho.mp3" },
                { id: 301, title: "Kun Faya Kun", artist: "A.R. Rahman, Javed Ali", albumArt: "images/ar.png", url: "music/kun-faya-kun.mp3" },
                { id: 302, title: "Khwaja Mere Khwaja", artist: "A.R. Rahman", albumArt: "images/ar.png", url: "music/khwaja-mere-khwaja.mp3" },
            ]},
             { name: 'Sonu Nigam', image: 'images/sonunigam.png', songs: [
                { id: 701, title: "Kal Ho Naa Ho", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/kal-ho-naa-ho.mp3" },
                { id: 702, title: "Abhi Mujh Mein Kahin", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/abhi-mujh-mein-kahin.mp3" },
                { id: 703, title: "Anisuthide", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/anisuthide-video-song-mungaru-male-sonu-nigam-ganesh-pooja-gandhi-manomurthy-yogaraj-bhat-128-ytshorts.savetube.me.mp3" },
                { id: 704, title: "Mungaru Male", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/mungaru.mp3" },
            ]},
            { name: 'Lata Mangeshkar', image: 'images/latha.png', songs: [
                { id: 801, title: "Lag Ja Gale", artist: "Lata Mangeshkar", albumArt: "images/latha.png", url: "music/lag-ja-gale.mp3" },
                { id: 802, title: "Tere Bina Zindagi Se", artist: "Lata Mangeshkar, Kishore Kumar", albumArt: "images/latha.png", url: "music/tere-bina-zindagi-se.mp3" },
            ]},
             { name: 'Anirudh Ravichandran', image: 'images/anirudh.png', 
                        songs: [
                    { id: 901, title: "Why This Kolaveri Di", artist: "Dhanush, Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/why_this_kolaveri_di.mp3" },
                    { id: 902, title: "Arabic Kuthu", artist: "Anirudh Ravichander, Jonita Gandhi", albumArt: "images/anirudh.png", url: "music/arabic-kuthu.mp3" },
                    { id: 903, title: "Vaathi Coming", artist: "Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/vaathi_coming_master.mp3" },
                    { id: 904, title: "Naa Ready", artist: "Anirudh Ravichander, Vijay", albumArt: "images/anirudh.png", url: "music/naa-ready.mp3" },
                    { id: 905, title: "Hukum", artist: "Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/hukum.mp3" }
                ]},
        ],
    },
    newReleases: [
         { id: 4, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/kesariya.jpg", songs: [
            { id: 103, title: "Kesariya", artist: "Pritam, Arijit Singh", albumArt: "images/kesariya.jpg", url: "music/kesariya.mp3" },
         ]},
         { id: 5, title: "Maan Meri Jaan", artist: "King", albumArt: "images/man.jpg", songs: [
            { id: 203, title: "Maan Meri Jaan", artist: "King", albumArt: "images/man.jpg", url: "music/maan-meri-jaan.mp3" },
         ]},
         { id: 6, title: "Ghungroo", artist: "Vishal-Shekhar, Arijit Singh", albumArt: "images/ghungroo.jpg", songs: [
            { id: 104, title: "Ghungroo", artist: "Vishal-Shekhar", albumArt: "images/ghungroo.jpg", url: "music/ghungroo.mp3" },
         ]},
    ],
    mainSongList: [
        { id: 105, title: "Jai Ho", artist: "A.R. Rahman", albumArt: "images/ar.png", url: "music/jai-ho.mp3" },
        { id: 703, title: "Anisuthide", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/anisuthide-video-song-mungaru-male-sonu-nigam-ganesh-pooja-gandhi-manomurthy-yogaraj-bhat-128-ytshorts.savetube.me.mp3" },
        { id: 704, title: "Mungaru Male", artist: "Sonu Nigam", albumArt: "images/sonunigam.png", url: "music/mungaru.mp3" },
        { id: 101, title: "Tum Hi Ho", artist: "Arijit Singh", albumArt: "images/arjithsingh.png", url: "music/tum_hi_ho_alizeh.mp3" },
        { id: 901, title: "Why This Kolaveri Di", artist: "Dhanush, Anirudh Ravichander", albumArt: "images/anirudh.png", url: "music/why_this_kolaveri_di.mp3" },
        { id: 902, title: "Arabic Kuthu", artist: "Anirudh Ravichander, Jonita Gandhi", albumArt: "images/anirudh.png", url: "music/arabic-kuthu.mp3" },
    ],
};
// --- GLOBAL STATE ---
let audioPlayer;
let isPlaying = false;
let currentPlaylist = MOCK_DATA.mainSongList;
let currentSongIndex = 0;
let deferredInstallPrompt = null;
let playerBarVisible = false;

// --- AUTHENTICATION ---
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    window.location.reload(); // Reload the page to update UI
}

function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginLink = document.getElementById('login-link');
    const userProfile = document.getElementById('user-profile');
    const navExploreLink = document.getElementById('nav-explore-link');
    const heroExploreLink = document.getElementById('hero-explore-link');
    const mobileLoginLink = document.getElementById('mobile-login-link');
    const mobileUserProfile = document.getElementById('mobile-user-profile');
    const mobileNavExploreLink = document.getElementById('mobile-nav-explore-link');

    if (isLoggedIn) {
        const userName = localStorage.getItem('userName');
        if (loginLink) loginLink.classList.add('hidden');
        if (userProfile) userProfile.classList.remove('hidden');
        if(document.getElementById('user-name')) document.getElementById('user-name').textContent = userName;
        if (mobileLoginLink) mobileLoginLink.classList.add('hidden');
        if (mobileUserProfile) mobileUserProfile.classList.remove('hidden');
        if(document.getElementById('mobile-user-name')) document.getElementById('mobile-user-name').textContent = userName;
        
        // --- THIS IS THE LOGIC YOU REQUESTED ---
        // User is logged in, so "Explore" links go to the #explore section
        if (navExploreLink) navExploreLink.href = '#explore';
        if (heroExploreLink) heroExploreLink.href = '#explore';
        if (mobileNavExploreLink) mobileNavExploreLink.href = '#explore';
        
        if(document.getElementById('logout-btn')) document.getElementById('logout-btn').addEventListener('click', logout);
        if(document.getElementById('mobile-logout-btn')) document.getElementById('mobile-logout-btn').addEventListener('click', logout);
    } else {
        if (loginLink) loginLink.classList.remove('hidden');
        if (userProfile) userProfile.classList.add('hidden');
        if (mobileLoginLink) mobileLoginLink.classList.remove('hidden');
        if (mobileUserProfile) mobileUserProfile.classList.add('hidden');
        
        // --- THIS IS THE LOGIC YOU REQUESTED ---
        // User is NOT logged in, so "Explore" links go to login.html
        if (navExploreLink) navExploreLink.href = 'login.html';
        if (heroExploreLink) heroExploreLink.href = 'login.html';
        if (mobileNavExploreLink) mobileNavExploreLink.href = 'login.html';
    }
}

// --- PAGE NAVIGATION & LIST VIEW ---
function renderListPage(title, subtitle, songs) {
    document.getElementById('list-view-title').textContent = title;
    document.getElementById('list-view-subtitle').textContent = subtitle;
    const songListContainer = document.getElementById('list-view-songs');
    songListContainer.innerHTML = ''; // Clear previous songs
    
    songs.forEach((song, index) => {
        const songEl = document.createElement('div');
        songEl.className = 'flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200 cursor-pointer';
        songEl.innerHTML = `
            <img src="${song.albumArt}" class="w-12 h-12 rounded-md object-cover">
            <div class="flex-grow">
                <p class="font-bold">${song.title}</p>
                <p class="text-sm text-gray-400">${song.artist}</p>
            </div>
            <button class="play-song-btn text-2xl text-gray-400 hover:text-white" data-index="${index}">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
        `;
        songEl.querySelector('.play-song-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            currentPlaylist = songs;
            playSong(index);
        });
        songListContainer.appendChild(songEl);
    });
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);

    // If we are showing the music player, clear the search and filter
    if (pageId === 'music-player') {
        const searchInput = document.getElementById('music-player-search-input');
        if (searchInput) {
            searchInput.value = '';
        }
        // Call filter to reset the view (show all songs)
        filterMusicPlayer(); 
    }
}

function goBack() {
    // This function will now always go back to the explore page.
    showPage('explore');
}

// --- DYNAMIC CONTENT POPULATION ---
function populateHomePage() {
    const container = document.getElementById('featured-playlists');
    container.innerHTML = ''; // Clear existing
    MOCK_DATA.playlists.forEach(p => {
        const card = document.createElement('div');
        card.className = 'solid-card rounded-lg p-4 flex items-center gap-4 hover:bg-white/5 transition-all duration-300 cursor-pointer';
        card.innerHTML = `
            <img src="${p.cover}" alt="${p.name}" class="w-20 h-20 rounded-md object-cover">
            <h3 class="font-bold text-lg">${p.name}</h3>
        `;
        card.addEventListener('click', () => {
            renderListPage(p.name, "Playlist", p.songs);
            showPage('list-view');
        });
        container.appendChild(card);
    });
}

function populateExplorePage() {
    const genresContainer = document.getElementById('genres-grid');
    const artistsContainer = document.getElementById('artists-grid');
    const releasesContainer = document.getElementById('releases-grid');
    
    genresContainer.innerHTML = '';
    MOCK_DATA.explore.genres.forEach(g => {
        const card = document.createElement('div');
        card.className = 'relative rounded-lg group cursor-pointer aspect-square flex items-end justify-start p-4 bg-cover bg-center text-white transition-transform duration-300 hover:-translate-y-2';
        card.style.backgroundImage = `url('${g.image}')`;
        card.innerHTML = `
            <div class="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-colors duration-300 rounded-lg"></div>
            <h3 class="relative z-10 font-black text-xl md:text-2xl text-white" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.8)">${g.name}</h3>
        `;
        card.addEventListener('click', () => {
            renderListPage(g.name, "Genre", g.songs);
            showPage('list-view');
        });
        genresContainer.appendChild(card);
    });

    artistsContainer.innerHTML = '';
    MOCK_DATA.explore.artists.forEach(a => {
        const card = document.createElement('div');
        card.className = 'text-center cursor-pointer';
        card.innerHTML = `
            <img src="${a.image}" alt="${a.name}" class="w-full rounded-full object-cover aspect-square mb-2">
            <p class="font-bold">${a.name}</p>
        `;
        card.addEventListener('click', () => {
            renderListPage(a.name, "Artist", a.songs);
            showPage('list-view');
        });
        artistsContainer.appendChild(card);
    });
    
    releasesContainer.innerHTML = '';
    MOCK_DATA.newReleases.forEach(r => {
        const card = document.createElement('div');
        card.className = 'solid-card rounded-lg p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer';
        card.innerHTML = `
            <img src="${r.albumArt}" alt="${r.title}" class="w-full rounded-md object-cover aspect-square mb-3">
            <h4 class="font-bold">${r.title}</h4>
            <p class="text-sm text-gray-400">${r.artist}</p>
        `;
        card.addEventListener('click', () => {
            renderListPage(r.title, "New Release", r.songs);
            showPage('list-view');
        });
        releasesContainer.appendChild(card);
    });
}

// NEW: Function to populate the "All Music" page
function populateMusicPlayerPage() {
    const songListContainer = document.getElementById('all-songs-container');
    if (!songListContainer) return; // Exit if element doesn't exist
    
    songListContainer.innerHTML = ''; // Clear previous songs
    const songs = MOCK_DATA.mainSongList;
    
    songs.forEach((song, index) => {
        const songEl = document.createElement('div');
        songEl.className = 'flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200 cursor-pointer';
        // Use song.id for a unique identifier
        songEl.setAttribute('data-song-id', song.id); 
        // ADDED: data-attributes for searching
        songEl.setAttribute('data-title', song.title.toLowerCase());
        songEl.setAttribute('data-artist', song.artist.toLowerCase());
        songEl.innerHTML = `
            <img src="${song.albumArt}" class="w-12 h-12 rounded-md object-cover">
            <div class="flex-grow">
                <p class="font-bold">${song.title}</p>
                <p class="text-sm text-gray-400">${song.artist}</p>
            </div>
            <button class="play-song-btn text-2xl text-gray-400 hover:text-white" data-index="${index}">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
        `;
        songEl.querySelector('.play-song-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            currentPlaylist = songs; // Set the global playlist to mainSongList
            playSong(index);
        });
        songListContainer.appendChild(songEl);
    });
}

// NEW: Function to filter songs on the music player page
function filterMusicPlayer() {
    const searchInput = document.getElementById('music-player-search-input');
    // Ensure searchInput exists before trying to read its value
    if (!searchInput) return; 

    const searchTerm = searchInput.value.toLowerCase();
    const songs = document.querySelectorAll('#all-songs-container > div');
    
    songs.forEach(songEl => {
        const title = songEl.dataset.title;
        const artist = songEl.dataset.artist;
        
        if (title.includes(searchTerm) || artist.includes(searchTerm)) {
            songEl.style.display = 'flex'; // Show matching songs
        } else {
            songEl.style.display = 'none'; // Hide non-matching songs
        }
    });
}


// --- HTML5 AUDIO PLAYER LOGIC ---
function playSong(index) {
    if (!audioPlayer) return;
    currentSongIndex = index;
    const song = currentPlaylist[currentSongIndex];
    if (!song) return; 

    audioPlayer.src = song.url;
    const playPromise = audioPlayer.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.error(`Audio playback failed for ${song.url}:`, error);
            // You could show a small error message to the user on the UI
        });
    }
    
    if (!playerBarVisible) {
        document.getElementById('player-footer').classList.remove('hidden');
        playerBarVisible = true;
    }
    // Update player UI immediately on song change
    updatePlayerUI();
}

function togglePlayPause() {
    if (!audioPlayer) return;
    if (audioPlayer.paused) {
        audioPlayer.play();
    } else {
        audioPlayer.pause();
    }
}

function updatePlayerUI() {
    if (!document.getElementById('player-album-art')) return;
    
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');

    if (audioPlayer.paused) {
        isPlaying = false;
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
    } else {
        isPlaying = true;
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
    }
    
    if (currentSongIndex < 0 || currentSongIndex >= currentPlaylist.length) {
        currentSongIndex = 0;
    }
    const song = currentPlaylist[currentSongIndex];
    if (!song) { 
        // Default state if no song is loaded
        document.getElementById('main-album-art').src = "images/music_icon.webp";
        document.getElementById('player-album-art').src = "images/music_icon.webp";
        document.getElementById('player-song-title').textContent = "Select a song";
        document.getElementById('player-song-artist').textContent = "to begin";
        return;
    };

    document.getElementById('player-album-art').src = song.albumArt;
    document.getElementById('main-album-art').src = song.albumArt;
    document.getElementById('player-song-title').textContent = song.title;
    document.getElementById('player-song-artist').textContent = song.artist;
}

function nextSong() {
    playSong((currentSongIndex + 1) % currentPlaylist.length);
}

function prevSong() {
    playSong((currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length);
}

function updateProgress() {
    if (audioPlayer && audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        const progressBar = document.getElementById('player-progress');
        if (progressBar) progressBar.style.width = `${progress}%`;
    }
}

function seek(e) {
    const progressContainer = document.getElementById('player-progress-container');
    if (audioPlayer && audioPlayer.duration) {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        audioPlayer.currentTime = (clickX / width) * audioPlayer.duration;
    }
}

// --- PWA INSTALL ---
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const installBtn = document.getElementById('install-app-btn');
    if (installBtn) installBtn.style.display = 'block';
});

// --- CORE INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Logic for Main App (index.html) ---
    if (document.getElementById('home')) {
        audioPlayer = document.getElementById('audio-player');
        
        // This function handles the "Explore" link logic
        checkAuth(); 
        
        populateHomePage();
        populateExplorePage();
        populateMusicPlayerPage(); // <-- ADDED: Populate the new music page
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = e.currentTarget.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    
                    // Check auth before showing page
                    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
                    const pageId = href.substring(1);

                    if ((pageId === 'explore' || pageId === 'music-player' || pageId === 'subscription') && !isLoggedIn) {
                        window.location.href = 'login.html'; // Redirect if not logged in
                    } else {
                        showPage(pageId);
                    }
                    
                    const mobileMenu = document.getElementById('mobile-menu');
                    if (mobileMenu) mobileMenu.classList.add('hidden');
                }
            });
        });

        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        
        document.getElementById('hero-explore-link').addEventListener('click', (e) => {
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (isLoggedIn) {
                e.preventDefault();
                showPage('explore');
            }
            // If not logged in, the <a> tag's default href="login.html" will work
        });
        
        document.getElementById('back-btn').addEventListener('click', goBack);

        // Player controls
        document.getElementById('play-pause-btn').addEventListener('click', togglePlayPause);
        document.getElementById('hero-play-btn').addEventListener('click', () => {
            currentPlaylist = MOCK_DATA.mainSongList;
            playSong(0);
        });
        document.getElementById('next-btn').addEventListener('click', nextSong);
        document.getElementById('prev-btn').addEventListener('click', prevSong);
        
        // Audio Player events
        audioPlayer.addEventListener('play', updatePlayerUI);
        audioPlayer.addEventListener('pause', updatePlayerUI);
        audioPlayer.addEventListener('ended', nextSong);
        audioPlayer.addEventListener('timeupdate', updateProgress);
        
        // ADDED: Listener for the new search bar
        const musicSearchInput = document.getElementById('music-player-search-input');
        if (musicSearchInput) {
            musicSearchInput.addEventListener('input', filterMusicPlayer);
        }

        document.getElementById('player-progress-container').addEventListener('click', seek);

        const installBtn = document.getElementById('install-app-btn');
        if (installBtn) {
            installBtn.addEventListener('click', async () => {
                if (deferredInstallPrompt) {
                    deferredInstallPrompt.prompt();
                    await deferredInstallPrompt.userChoice;
                    deferredInstallPrompt = null;
                    installBtn.style.display = 'none';
                }
            });
        }

        // Handle initial page load based on hash
        const initialPage = window.location.hash.substring(1);
        if (initialPage) {
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            if (document.getElementById(initialPage)) {
                 if ((initialPage === 'explore' || initialPage === 'music-player' || initialPage === 'subscription') && !isLoggedIn) {
                    window.location.href = 'login.html'; // Redirect if not logged in
                } else {
                    showPage(initialPage);
                }
            } else {
                showPage('home');
            }
        } else {
            showPage('home');
        }

    }

    // --- Logic for Login Page (login.html) is in that file itself ---
});

