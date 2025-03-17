const loadButton = () => {
    const vocabContainer = document.getElementById('vocab-container');
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => {           
            vocabContainer.innerHTML = '';  
            showButton(data.data);
            InitialWarning();
        });
};
const loadVocab = () => {
    fetch('https://openapi.programming-hero.com/api/level/5')
        .then(response => response.json())
        .then(vocabData => {         
            cardContainer.innerHTML = '';
            showVocab(vocabData.data);
        });
};
const loadCategoryVocab = (level_no) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = '<div class="loading-container "><span class="loading loading-dots loading-md ml-[700px] text-blue-700"></span></div>';
    const url = `https://openapi.programming-hero.com/api/level/${level_no}`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            cardContainer.innerHTML = '';
            if (level_no === 4 || level_no === 7) {
                showWarning(level_no);
                setActiveButton(level_no);
            } else if (data.data && data.data.length > 0) {
                showVocab(data.data);
                setActiveButton(level_no);
            } else {
                showWarning(level_no);
                setActiveButton(level_no);
            }
        });
};

const fetchVocabDetails = (wordId) => {
    const url = `https://openapi.programming-hero.com/api/word/${wordId}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.status) {
                showModal(data.data);
            }
        });
};


const showModal = (vocabData) => {
    const modal = document.getElementById('vocab_modal');
    const word = vocabData.word || 'পাওয়া যায় নাই';
    const pronunciation = vocabData.pronunciation || 'উচ্চারণ পাওয়া যায় নাই';
    const meaning = vocabData.meaning || 'অর্থ পাওয়া যায় নাই';
    const sentence = vocabData.sentence || 'উদাহরণ পাওয়া যায় নাই';
    const synonyms = vocabData.synonyms && vocabData.synonyms.length > 0 
        ? vocabData.synonyms 
        : ['সমার্থক শব্দ পাওয়া যায় নাই'];
    document.getElementById('vocab_modal').innerHTML = `
    <div class="modal-box p-5 rounded-lg shadow-lg w-full max-w-md bg-white">
        <h3 class="text-xl font-bold mb-4">
            ${word} (<i class="fa-solid fa-microphone text-gray-600 cursor-pointer" id="play-audio"></i>: ${pronunciation})
        </h3>
        
        <div class="mb-4">
            <h4 class="text-md font-bold text-gray-800">Meaning</h4>
            <p class="text-gray-700">${meaning}</p>
        </div>

        <div class="mb-4">
            <h4 class="text-md font-bold text-gray-800">Example</h4>
            <p class="text-gray-600">${sentence}</p>
            <p class="text-gray-700 font-bold my-2">সম্পর্কিত শব্দ গুলো</p>
        </div>

        <div class="flex flex-wrap gap-2 mb-4">
            ${synonyms.map(synonym => `
                <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-sm">${synonym}</span>
            `).join('')}
        </div>

        <div class="modal-action">
            <form method="dialog">
                <button class="btn bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md">
                    Close
                </button>
            </form>
        </div>
    </div>
    `;

    // Add event listener for the microphone icon
    modal.querySelector('#play-audio').addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent the dialog from closing
        console.log('Playing audio for:', word);
        // Example: You could use the Web Speech API or play an audio file
        // const utterance = new SpeechSynthesisUtterance(word);
        // window.speechSynthesis.speak(utterance);
    });

    modal.showModal();
};
const setActiveButton = (level_no) => {
    const buttons = document.querySelectorAll('.lesson-button');
    buttons.forEach(button => {
        const buttonLevel = parseInt(button.textContent.replace('Lesson-', ''));
        if (buttonLevel === level_no) {
            button.classList.add('bg-cyan-500', 'text-white');
            button.classList.remove('text-cyan-500', 'border-cyan-500', 'hover:text-white', 'hover:bg-cyan-500');
        } else {
            button.classList.remove('bg-cyan-500', 'text-white');
            button.classList.add('text-cyan-500', 'border-cyan-500', 'hover:text-white', 'hover:bg-cyan-500');
        }
    });
};

const InitialWarning = () => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = `
        <div class="text-center bg-slate-200 p-12 w-full rounded-lg">
            <p class="font-mono text-sm rounded">আপনি এখনো কোন Lesson Select করেন নি।</p>
            <p class="text-2xl  font-semibold  rounded">একটি Lesson Select করুন।</p>
        </div>
    `;
};

const showWarning = (level_no) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = '';
    cardContainer.classList.remove('grid', 'grid-cols-3', 'gap-4');

    if (level_no === 4 || level_no === 7) {
        cardContainer.innerHTML = `
            <div class="text-center bg-slate-200 w-full p-10 rounded">
                <img src="assets/alert-error.png" alt="" class="w-32 h-32 mx-auto">
                <p class="text-lg font-mono mt-4">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <p class="font-semibold mt-2">নেক্সট Lesson এ যান</p>
            </div>
        `;
    }
};

const showVocab = (vocabs) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = ''; // Clear previous content
    cardContainer.classList.add('grid', 'grid-cols-3', 'gap-4');
    
    const validVocabs = vocabs.filter(vocab => vocab.word || vocab.meaning || vocab.pronunciation);
    
    if (validVocabs.length === 0) {
        cardContainer.innerHTML = `
            <div class="text-center bg-slate-200 w-full p-10 rounded">
                <p class="text-lg font-semibold">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <p class="font-semibold mt-2">নেক্সট Lesson এ যান</p>
            </div>
        `;
        return;
    }
    
    validVocabs.forEach((vocab) => {
        const div = document.createElement("div");
        div.classList.add('bg-slate-100', 'rounded-lg', 'shadow-md', 'p-6', 'flex', 'flex-col', 'items-center', 'h-64');
        const meaning = vocab.meaning || 'অর্থ নাই';
        const pronunciation = vocab.pronunciation || 'উচ্চারণ পাওয়া যায় নাই';
        
        div.innerHTML = `
            <div class="text-center space-y-3 flex-grow w-full">
                <h1 class="text-2xl font-bold mb-4">${vocab.word || 'অর্থ নাই'}</h1>
                <p class="text-xs font-medium text-gray-500">Meaning / Pronunciation</p>
                <div class="py-2 px-4 rounded-md">
                    <p class="text-lg font-semibold">"${meaning} / ${pronunciation}"</p>
                </div>
            </div>
            <div class="flex justify-between items-center mt-4 w-full">
                <button class="p-2 bg-slate-100 rounded-full hover:bg-slate-300" onclick="fetchVocabDetails(${vocab.id})">
                    <i class="fa-solid fa-circle-info text-gray-700"></i>
                </button>
                <button class="p-2 bg-slate-100 rounded-full hover:bg-slate-300">
                    <i class="fa-solid fa-volume-high text-gray-700"></i>
                </button>
            </div>
        `;
        
        cardContainer.appendChild(div);
    });
};

const showButton = (dataBtn) => {
    const vocabContainer = document.getElementById('vocab-container');
    vocabContainer.innerHTML = '';
    dataBtn.forEach(element => {
        const button = document.createElement("button");
        button.textContent = `Lesson-${element.level_no}`;
        button.className = 'btn text-cyan-500 border-cyan-500 hover:text-white hover:bg-cyan-500 text-sm lesson-button';
        button.innerHTML = `<i class="fa-solid fa-book-open mt-1"></i> Lesson-${element.level_no}`;
        button.onclick = () => loadCategoryVocab(element.level_no);
        vocabContainer.appendChild(button);
    });
};


document.addEventListener('DOMContentLoaded', function() {
    hideAllSections();
    const loginButton = document.querySelector('.btn.bg-cyan-500.text-white');
    loginButton.addEventListener('click', handleLogin);
    const logoutButton = document.querySelector('a i.fa-solid.fa-right-from-bracket').parentElement.parentElement;
    logoutButton.addEventListener('click', handleLogout);
});
function handleLogin() {
    const nameInput = document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('input[type="password"]');
    
    const name = nameInput.value.trim();
    const password = passwordInput.value;
    
    if (!name) {
        alert('Please enter your name');
        return;
    }
    
    if (password !== '123456') {
        alert('Incorrect password');
        return;
    }
    alert('Login successful!');
    showAppSections();
}
function handleLogout() {
    hideAllSections();
}
function hideAllSections() {
    const navbar = document.querySelector('.navbar');
    navbar.style.display = 'none';
    const learnTitle = document.querySelector('#learn');
    learnTitle.style.display = 'none';
    const vocabContainer = document.getElementById('vocab-container');
    vocabContainer.style.display = 'none';
    const cardContainer = document.getElementById('card-container');
    cardContainer.style.display = 'none';
    const faqTitle = document.querySelector('#faq');
    faqTitle.style.display = 'none';
    const faqSection = document.querySelector('.space-y-5.p-5');
    faqSection.style.display = 'none';
    const banner = document.querySelector('.flex.justify-between.items-center.p-10');
    banner.style.display = 'flex';
}
function showAppSections() {
      const banner = document.querySelector('.flex.justify-between.items-center.p-10');
    banner.style.display = 'none';   
    const navbar = document.querySelector('.navbar');
    navbar.style.display = 'flex';
    const learnTitle = document.querySelector('#learn');
    learnTitle.style.display = 'block';  
    const vocabContainer = document.getElementById('vocab-container');
    vocabContainer.style.display = 'flex';  
    const cardContainer = document.getElementById('card-container');
    cardContainer.style.display = 'grid';  
    const faqTitle = document.querySelector('#faq');
    faqTitle.style.display = 'block';
    const faqSection = document.querySelector('.space-y-5.p-5');
    faqSection.style.display = 'block';
    loadButton();
}
