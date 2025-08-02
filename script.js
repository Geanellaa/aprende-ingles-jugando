// Vocabulario ampliado para el juego
const vocabulary = [
    { spanish: "hola", english: "hello" },
    { spanish: "adiós", english: "goodbye" },
    { spanish: "gracias", english: "thank you" },
    { spanish: "por favor", english: "please" },
    { spanish: "agua", english: "water" },
    { spanish: "comida", english: "food" },
    { spanish: "casa", english: "house" },
    { spanish: "perro", english: "dog" },
    { spanish: "gato", english: "cat" },
    { spanish: "libro", english: "book" },
    { spanish: "escuela", english: "school" },
    { spanish: "maestro", english: "teacher" },
    { spanish: "estudiante", english: "student" },
    { spanish: "feliz", english: "happy" },
    { spanish: "triste", english: "sad" },
    { spanish: "grande", english: "big" },
    { spanish: "pequeño", english: "small" },
    { spanish: "rojo", english: "red" },
    { spanish: "azul", english: "blue" },
    { spanish: "verde", english: "green" },
    { spanish: "hombre", english: "man" },
    { spanish: "mujer", english: "woman" },
    { spanish: "niño", english: "child" },
    { spanish: "ciudad", english: "city" },
    { spanish: "país", english: "country" },
    { spanish: "tiempo", english: "time" },
    { spanish: "día", english: "day" },
    { spanish: "noche", english: "night" },
    { spanish: "semana", english: "week" },
    { spanish: "mes", english: "month" }
];

// Variables del juego
let currentWordIndex = 0;
let score = 0;
let level = 1;
let correctAnswers = 0;
let correctAnswer = "";
let gameStarted = false;

// Elementos del DOM
const sections = document.querySelectorAll('.section');
const menuLinks = document.querySelectorAll('.menu a');
const spanishWordElement = document.getElementById('spanish-word');
const answerInput = document.getElementById('answer-input');
const checkButton = document.getElementById('check-btn');
const nextButton = document.getElementById('next-btn');
const scoreElement = document.getElementById('score');
const levelElement = document.getElementById('level');
const correctElement = document.getElementById('correct');
const resultMessage = document.getElementById('result-message');
const vocabularyList = document.getElementById('vocabulary-list');
const searchInput = document.getElementById('search-word');
const searchButton = document.getElementById('search-btn');
const startButton = document.querySelector('.start-button');

// Inicializar el juego
function initGame() {
    // Cargar vocabulario en la tabla
    renderVocabularyTable(vocabulary);
    
    // Configurar eventos
    setupEventListeners();
    
    // Si entramos directamente a la sección de juego, comenzar
    if (window.location.hash === '#juego') {
        startGame();
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación del menú
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            showSection(targetId);
            
            // Si es la sección del juego, iniciar el juego
            if (targetId === 'juego' && !gameStarted) {
                startGame();
            }
        });
    });
    
    // Botón de comprobar respuesta
    checkButton.addEventListener('click', checkAnswer);
    
    // Permitir comprobar con Enter
    answerInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') checkAnswer();
    });
    
    // Botón de siguiente palabra
    nextButton.addEventListener('click', startNewRound);
    
    // Botón de comenzar juego
    if (startButton) {
        startButton.addEventListener('click', (e) => {
            showSection('juego');
            startGame();
        });
    }
    
    // Búsqueda en el vocabulario
    searchButton.addEventListener('click', searchVocabulary);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchVocabulary();
    });
}

// Mostrar sección específica
function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// Iniciar el juego
function startGame() {
    gameStarted = true;
    score = 0;
    level = 1;
    correctAnswers = 0;
    updateStats();
    startNewRound();
}

// Iniciar una nueva ronda del juego
function startNewRound() {
    // Seleccionar una palabra aleatoria que no sea la anterior
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * vocabulary.length);
    } while (newIndex === currentWordIndex && vocabulary.length > 1);
    
    currentWordIndex = newIndex;
    const currentWord = vocabulary[currentWordIndex];
    
    // Mostrar la palabra en español
    spanishWordElement.textContent = currentWord.spanish;
    correctAnswer = currentWord.english.toLowerCase(); // Normalizar a minúsculas
    
    // Reiniciar el input y mensajes
    answerInput.value = "";
    answerInput.focus();
    resultMessage.textContent = "";
    resultMessage.className = "";
    
    // Mostrar/ocultar botones
    checkButton.style.display = 'inline-block';
    nextButton.style.display = 'none';
}

// Verificar la respuesta del usuario
function checkAnswer() {
    const userAnswer = answerInput.value.trim().toLowerCase();
    
    if (!userAnswer) {
        resultMessage.textContent = "Por favor escribe una respuesta";
        resultMessage.className = "wrong-answer";
        return;
    }
    
    // Deshabilitar el botón de comprobar
    checkButton.style.display = 'none';
    
    // Mostrar el botón de siguiente
    nextButton.style.display = 'inline-block';
    
    // Verificar la respuesta
    if (userAnswer === correctAnswer) {
        resultMessage.textContent = "¡Correcto! 🎉";
        resultMessage.className = "correct-answer";
        score += 10 * level;
        correctAnswers++;
        
        // Subir de nivel cada 5 respuestas correctas
        if (correctAnswers % 5 === 0) {
            level++;
        }
    } else {
        resultMessage.innerHTML = `Incorrecto. La respuesta correcta es: <strong>${correctAnswer}</strong>`;
        resultMessage.className = "wrong-answer";
    }
    
    // Actualizar estadísticas
    updateStats();
}

// Actualizar las estadísticas mostradas
function updateStats() {
    scoreElement.textContent = score;
    levelElement.textContent = level;
    correctElement.textContent = correctAnswers;
}

// Renderizar la tabla de vocabulario
function renderVocabularyTable(words) {
    vocabularyList.innerHTML = "";
    words.forEach(word => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${word.spanish}</td>
            <td>${word.english}</td>
        `;
        vocabularyList.appendChild(row);
    });
}

// Buscar en el vocabulario
function searchVocabulary() {
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm.trim() === "") {
        renderVocabularyTable(vocabulary);
        return;
    }
    
    const filtered = vocabulary.filter(word => 
        word.spanish.includes(searchTerm) || 
        word.english.includes(searchTerm)
    );
    
    renderVocabularyTable(filtered);
}

// Inicializar el juego cuando se cargue la página
document.addEventListener('DOMContentLoaded', initGame);
