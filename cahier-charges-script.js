// Données des quiz avec questions et explications détaillées
const quizData = {
    // Quiz 1 - Contexte & Objectifs
    1: [
        {
            question: "Qu'est-ce qui caractérise principalement un cahier des charges ?",
            answers: [
                "C'est le document de référence contractuel du projet",
                "C'est un document facultatif pour guider le projet",
                "C'est uniquement un document technique"
            ],
            correct: 0,
            explanation: "Le cahier des charges est le document de référence contractuel du projet. Il doit être validé par le client avant le démarrage de la production et sert de base tout au long du projet et lors de la mise en ligne."
        },
        {
            question: "Quelle méthode permet de cadrer précisément un projet en répondant à des questions essentielles ?",
            answers: [
                "La méthode SWOT",
                "La méthode SMART",
                "La méthode QQOQCP"
            ],
            correct: 2,
            explanation: "La méthode QQOQCP (Qui, Quoi, Où, Quand, Comment, Pourquoi) permet de cadrer précisément votre projet en répondant à des questions essentielles sur tous les aspects du projet."
        },
        {
            question: "Quel est l'objectif principal d'un benchmark concurrentiel ?",
            answers: [
                "Copier exactement ce que font les concurrents",
                "Comprendre le secteur, vous distinguer et éviter les erreurs",
                "Critiquer les concurrents"
            ],
            correct: 1,
            explanation: "Le benchmark permet de comprendre le secteur et vous distinguer, de vous inspirer sans copier, de ne pas reproduire les erreurs et de définir votre stratégie de positionnement."
        },
        {
            question: "Quelles sont les trois caractéristiques d'un objectif SMART ?",
            answers: [
                "Sécurisé, Méthodique, Agréable",
                "Simple, Moderne, Accessible",
                "Spécifique, Mesurable, Atteignable"
            ],
            correct: 2,
            explanation: "Un objectif SMART doit être Spécifique, Mesurable, Atteignable, Réaliste et Temporel. Cette méthode garantit que les objectifs sont bien définis, quantifiables et réalisables."
        },
        {
            question: "Pourquoi est-il important d'analyser l'existant si un site existe déjà ?",
            answers: [
                "Pour identifier ce qui fonctionne et ce qui doit être amélioré",
                "Pour critiquer l'ancien site",
                "C'est une obligation légale"
            ],
            correct: 0,
            explanation: "L'analyse de l'existant permet d'identifier les forces et faiblesses du site actuel, d'analyser les performances qualitatives et quantitatives, et de déterminer ce qui doit être conservé ou amélioré."
        },
        {
            question: "Quelles sont les 6 phases principales d'un projet web ?",
            answers: [
                "Design, Code, Test, Deploy, Monitor, Update",
                "Planification, Exécution, Contrôle, Clôture, Suivi, Maintenance",
                "Panorama, Cadrage, Conception, Production, Mise en ligne, Vie du projet"
            ],
            correct: 2,
            explanation: "Les 6 phases d'un projet web sont : Panorama (analyse), Cadrage (orientations), Conception (CDC), Production (développement), Mise en ligne (déploiement), et Vie du projet (maintenance)."
        }
    ],
    // Quiz 2 - Fonctionnel & Technique
    2: [
        {
            question: "Qu'est-ce qu'un wireframe (masque fonctionnel) ?",
            answers: [
                "Un prototype fonctionnel codé",
                "Une maquette graphique finale avec les couleurs",
                "Un schéma montrant la position des éléments et la hiérarchie visuelle"
            ],
            correct: 2,
            explanation: "Un wireframe est un masque fonctionnel qui montre les zones de navigation, la position des éléments, les liens et interactions, et la hiérarchie visuelle, sans les aspects graphiques finaux."
        },
        {
            question: "Pourquoi créer des personas pour un projet web ?",
            answers: [
                "Pour mieux comprendre les cibles et adapter le site à leurs besoins",
                "Pour remplir le cahier des charges",
                "C'est une mode passagère"
            ],
            correct: 0,
            explanation: "Les personas permettent de définir des niveaux de lecture adaptés, de définir les parcours utilisateurs, de déterminer le périmètre fonctionnel, d'adapter le champ sémantique et d'orienter les choix de design."
        },
        {
            question: "Dans la partie technique du CDC, que doit-on spécifier concernant l'hébergement ?",
            answers: [
                "Uniquement le nom du prestataire",
                "Rien, c'est au client de décider",
                "Le type de serveur, la configuration requise, les accès et les modalités de livraison"
            ],
            correct: 2,
            explanation: "La partie technique doit spécifier le type de serveur (mutualisé, VPS, dédié, cloud), la configuration requise, les accès FTP/SSH, et les modalités de livraison."
        },
        {
            question: "Quelle est l'importance de la Definition of Done dans un projet ?",
            answers: [
                "Elle marque la fin du projet",
                "Elle définit quand une fonctionnalité est terminée et prête",
                "Elle n'est pas importante"
            ],
            correct: 1,
            explanation: "La Definition of Done établit les critères clairs pour qu'un élément soit considéré comme terminé : code testé, documenté, intégré, validé. Elle assure la qualité de l'incrément."
        },
        {
            question: "Pourquoi est-il important de définir une direction artistique claire ?",
            answers: [
                "Ce n'est pas important",
                "Pour impressionner le client",
                "Pour donner une vision claire au graphiste concernant l'ambiance et l'identité visuelle"
            ],
            correct: 2,
            explanation: "La direction artistique apporte une vision claire au graphiste concernant le ton créatif, l'identité visuelle, l'impression voulue et les références inspirantes pour le projet."
        },
        {
            question: "Que doit inclure la partie éditoriale du CDC ?",
            answers: [
                "Le nom de domaine, la localisation, la ligne éditoriale et les types de contenus",
                "Uniquement le texte du site",
                "Seulement le nom de domaine"
            ],
            correct: 0,
            explanation: "La partie éditoriale doit couvrir le choix du nom de domaine, les versions linguistiques, la ligne éditoriale (ton, sémantique) et tous les types de contenus (vidéos, images, textes, etc.)."
        }
    ],
    // Quiz 3 - Qualité & Suivi
    3: [
        {
            question: "Qu'est-ce que le recettage dans un projet web ?",
            answers: [
                "La validation de l'ensemble des fonctionnalités du cahier des charges par des tests",
                "La phase de conception graphique",
                "La mise en production du site"
            ],
            correct: 0,
            explanation: "Le recettage est une méthode de validation par checklist qui reprend l'ensemble des fonctionnalités du cahier des charges à tester avant la mise en production."
        },
        {
            question: "Quelles sont les mentions légales obligatoires sur un site web selon la LCEN ?",
            answers: [
                "Seulement l'adresse email",
                "Uniquement le nom de l'entreprise",
                "Dénomination, siège social, téléphone, structure juridique, responsables et hébergeur"
            ],
            correct: 2,
            explanation: "La LCEN du 21 juin 2004 impose des mentions légales incluant : dénomination, siège social, téléphone, structure juridique, capital social, numéros SIREN/TVA/APE, responsables de publication et informations sur l'hébergeur."
        },
        {
            question: "Que signifie RGPD et depuis quand est-il applicable ?",
            answers: [
                "Règles Générales pour la Publicité en ligne, applicable depuis 2020",
                "Règlement Général sur la Protection des Données, applicable depuis mai 2018",
                "Réseau Général de Protection Digitale, applicable depuis 2015"
            ],
            correct: 1,
            explanation: "Le RGPD (Règlement Général sur la Protection des Données) est applicable depuis mai 2018. Il régit la collecte, le traitement et la protection des données personnelles."
        },
        {
            question: "Quelle est la différence entre maintenance corrective et maintenance évolutive ?",
            answers: [
                "C'est la même chose avec des noms différents",
                "Aucune différence",
                "Corrective = correction de bugs, Évolutive = nouvelles fonctionnalités"
            ],
            correct: 2,
            explanation: "La maintenance corrective intervient lors d'une défaillance pour corriger le problème. La maintenance évolutive fait évoluer le site suite à des retours d'expérience ou de nouveaux besoins fonctionnels."
        },
        {
            question: "Pourquoi utiliser des outils de tracking comme Google Analytics ?",
            answers: [
                "Pour connaître les visiteurs, mesurer la performance et optimiser le site",
                "Pour espionner les utilisateurs",
                "C'est obligatoire"
            ],
            correct: 0,
            explanation: "Le tracking permet de connaître les comportements des visiteurs, la zone d'influence, les contenus pertinents, et la notoriété du site pour mieux l'optimiser."
        },
        {
            question: "Qu'est-ce qu'un scénario de test dans la phase de recettage ?",
            answers: [
                "Une liste de bugs",
                "Un script de film",
                "Un parcours utilisateur détaillé avec des étapes précises à vérifier"
            ],
            correct: 2,
            explanation: "Un scénario de test définit la page de départ, les points primordiaux à tester, les conditions de test, les comportements anormaux à vérifier, avec des étapes précises à suivre."
        }
    ]
};

// Variables globales pour les quiz
let currentQuizzes = {
    1: { questions: [], currentQuestion: 0, score: 0, answered: 0, selectedAnswer: null },
    2: { questions: [], currentQuestion: 0, score: 0, answered: 0, selectedAnswer: null },
    3: { questions: [], currentQuestion: 0, score: 0, answered: 0, selectedAnswer: null }
};

// Fonction de mélange Fisher-Yates pour randomiser les réponses
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Initialisation des quiz avec randomisation
function initializeQuiz(quizNumber) {
    const quiz = currentQuizzes[quizNumber];
    quiz.questions = quizData[quizNumber].map(q => {
        const shuffledAnswers = shuffleArray(q.answers);
        const correctAnswerText = q.answers[q.correct];
        const newCorrectIndex = shuffledAnswers.indexOf(correctAnswerText);

        return {
            ...q,
            answers: shuffledAnswers,
            correct: newCorrectIndex
        };
    });
    quiz.currentQuestion = 0;
    quiz.score = 0;
    quiz.answered = 0;
    quiz.selectedAnswer = null;

    displayQuestion(quizNumber);
}

// Affichage d'une question
function displayQuestion(quizNumber) {
    const quiz = currentQuizzes[quizNumber];
    const question = quiz.questions[quiz.currentQuestion];

    const container = document.getElementById(`quiz${quizNumber}-content`);

    container.innerHTML = `
        <div id="quiz${quizNumber}-question">
            <div class="quiz-question">
                <p id="quiz${quizNumber}-question-text">${question.question}</p>
            </div>
            <div class="quiz-answers" id="quiz${quizNumber}-answers">
                ${question.answers.map((answer, index) => `
                    <button class="quiz-answer" onclick="selectAnswer(${quizNumber}, ${index})">${answer}</button>
                `).join('')}
            </div>
            <button class="quiz-btn" id="quiz${quizNumber}-submit" onclick="submitAnswer(${quizNumber})" disabled>Valider</button>
        </div>
        <div id="quiz${quizNumber}-result" style="display: none;">
            <div class="quiz-result">
                <p id="quiz${quizNumber}-explanation"></p>
            </div>
            <button class="quiz-btn" id="quiz${quizNumber}-next" onclick="nextQuestion(${quizNumber})">Question suivante</button>
        </div>
    `;

    document.getElementById(`quiz${quizNumber}-current`).textContent = quiz.currentQuestion + 1;
    document.getElementById(`quiz${quizNumber}-score`).textContent = `${quiz.score}/${quiz.answered}`;
}

// Sélection d'une réponse
function selectAnswer(quizNumber, selectedIndex) {
    const answers = document.querySelectorAll(`#quiz${quizNumber}-answers .quiz-answer`);
    answers.forEach((answer, index) => {
        answer.classList.remove('selected');
        if (index === selectedIndex) {
            answer.classList.add('selected');
        }
    });

    currentQuizzes[quizNumber].selectedAnswer = selectedIndex;
    document.getElementById(`quiz${quizNumber}-submit`).disabled = false;
}

// Validation de la réponse
function submitAnswer(quizNumber) {
    const quiz = currentQuizzes[quizNumber];
    const question = quiz.questions[quiz.currentQuestion];
    const selectedAnswer = quiz.selectedAnswer;

    if (selectedAnswer === null) return;

    const answers = document.querySelectorAll(`#quiz${quizNumber}-answers .quiz-answer`);
    const isCorrect = selectedAnswer === question.correct;

    // Coloration des réponses
    answers.forEach((answer, index) => {
        if (index === question.correct) {
            answer.classList.add('correct');
        } else if (index === selectedAnswer) {
            answer.classList.add('incorrect');
        }
        answer.onclick = null; // Désactive les clics
    });

    // Mise à jour du score
    quiz.answered++;
    if (isCorrect) {
        quiz.score++;
    }

    // Affichage du résultat
    const explanation = document.getElementById(`quiz${quizNumber}-explanation`);
    explanation.innerHTML = `
        <strong>${isCorrect ? '✅ Correct !' : '❌ Incorrect'}</strong><br><br>
        ${question.explanation}
    `;

    document.getElementById(`quiz${quizNumber}-question`).style.display = 'none';
    document.getElementById(`quiz${quizNumber}-result`).style.display = 'block';

    // Mise à jour du score affiché
    document.getElementById(`quiz${quizNumber}-score`).textContent = `${quiz.score}/${quiz.answered}`;

    // Reset de la sélection
    quiz.selectedAnswer = null;
}

// Question suivante
function nextQuestion(quizNumber) {
    const quiz = currentQuizzes[quizNumber];
    quiz.currentQuestion++;

    if (quiz.currentQuestion < quiz.questions.length) {
        displayQuestion(quizNumber);
    } else {
        showFinalScore(quizNumber);
    }
}

// Affichage du score final
function showFinalScore(quizNumber) {
    const quiz = currentQuizzes[quizNumber];
    const percentage = Math.round((quiz.score / quiz.answered) * 100);

    let message = '';
    let emoji = '';

    if (percentage >= 80) {
        message = "Excellent ! Vous maîtrisez parfaitement ces concepts.";
        emoji = "🎉";
    } else if (percentage >= 60) {
        message = "Bien joué ! Quelques révisions vous permettront d'atteindre l'excellence.";
        emoji = "👍";
    } else if (percentage >= 40) {
        message = "C'est un début ! Revoyez les sections correspondantes pour améliorer votre compréhension.";
        emoji = "📚";
    } else {
        message = "Il est recommandé de relire attentivement les sections avant de refaire le quiz.";
        emoji = "💪";
    }

    const container = document.getElementById(`quiz${quizNumber}-content`);
    container.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">
                ${emoji} Quiz terminé !
            </h3>
            <p style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">
                Score final : ${quiz.score}/${quiz.answered} (${percentage}%)
            </p>
            <p style="margin-bottom: 2rem; font-size: 1.1rem;">
                ${message}
            </p>
            <button class="quiz-btn" onclick="initializeQuiz(${quizNumber})">
                Recommencer le quiz
            </button>
        </div>
    `;

    document.getElementById(`quiz${quizNumber}-score`).textContent = `${quiz.score}/${quiz.answered}`;
}

// Navigation fluide
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Gestion du clic sur les liens de navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Compensation pour la navbar fixe
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mise à jour de la navigation active au scroll
    function updateActiveNavigation() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavigation);
    updateActiveNavigation(); // Initialisation
}

// Gestion des dropdowns
function initializeDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const title = dropdown.querySelector('.dropdown-title');
        title.addEventListener('click', function() {
            dropdown.classList.toggle('active');
        });
    });
}

// Gestion de la checklist interactive
function initializeChecklist() {
    const checklistItems = document.querySelectorAll('.checklist-item');

    checklistItems.forEach(item => {
        item.addEventListener('click', function() {
            const checkbox = this.querySelector('input[type="checkbox"]');
            checkbox.checked = !checkbox.checked;

            // Animation de validation
            if (checkbox.checked) {
                this.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }

            updateChecklistProgress();
        });
    });
}

// Mise à jour du progrès de la checklist
function updateChecklistProgress() {
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    const checkedBoxes = document.querySelectorAll('.checklist-item input[type="checkbox"]:checked');
    const percentage = Math.round((checkedBoxes.length / checkboxes.length) * 100);

    // Animation de félicitation quand tout est coché
    if (percentage === 100) {
        const checklistContainers = document.querySelectorAll('.checklist-container');
        checklistContainers.forEach(container => {
            container.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
            container.style.color = 'white';

            // Faire apparaître un message de félicitations
            const congratsMessage = document.createElement('div');
            congratsMessage.className = 'alert alert-success';
            congratsMessage.innerHTML = '<strong>🎉 Bravo !</strong> Vous avez coché tous les éléments de cette checklist !';
            congratsMessage.style.marginTop = '1rem';

            if (!container.querySelector('.congrats-message')) {
                congratsMessage.classList.add('congrats-message');
                container.appendChild(congratsMessage);
            }

            setTimeout(() => {
                container.style.background = 'var(--bg-white)';
                container.style.color = 'var(--text-dark)';
            }, 3000);
        });
    }
}

// Animation d'apparition des sections au scroll
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer toutes les sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// Initialisation principale
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initialisation du Guide Interactif - Cahier des Charges');

    // Initialiser toutes les fonctionnalités
    initializeNavigation();
    initializeDropdowns();
    initializeChecklist();
    initializeScrollAnimations();

    // Initialiser les quiz
    initializeQuiz(1);
    initializeQuiz(2);
    initializeQuiz(3);

    // Affichage d'un message de bienvenue
    console.log('✅ Application prête ! Bon apprentissage !');

    // Ajouter une classe pour indiquer que le JS est chargé
    document.body.classList.add('js-loaded');
});

// Gestion des erreurs JavaScript
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    // En cas d'erreur, on peut afficher un message à l'utilisateur
    const errorMessage = document.createElement('div');
    errorMessage.className = 'alert alert-warning';
    errorMessage.innerHTML = `
        <strong>⚠️ Information :</strong> Une erreur technique mineure s'est produite.
        Rechargez la page si vous rencontrez des problèmes d'interactivité.
    `;
    errorMessage.style.position = 'fixed';
    errorMessage.style.top = '70px';
    errorMessage.style.right = '20px';
    errorMessage.style.maxWidth = '300px';
    errorMessage.style.zIndex = '1001';

    document.body.appendChild(errorMessage);

    // Faire disparaître le message après 5 secondes
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
});

// Fonctions d'accessibilité - navigation au clavier
document.addEventListener('keydown', function(e) {
    // Navigation avec les flèches dans les quiz
    if (e.target.classList.contains('quiz-answer')) {
        const answers = Array.from(document.querySelectorAll('.quiz-answer'));
        const currentIndex = answers.indexOf(e.target);

        if (e.key === 'ArrowDown' && currentIndex < answers.length - 1) {
            e.preventDefault();
            answers[currentIndex + 1].focus();
        } else if (e.key === 'ArrowUp' && currentIndex > 0) {
            e.preventDefault();
            answers[currentIndex - 1].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.click();
        }
    }

    // Fermer les dropdowns avec Escape
    if (e.key === 'Escape') {
        document.querySelectorAll('.dropdown.active').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// Export des fonctions principales pour usage global
window.CahierChargesApp = {
    initializeQuiz,
    selectAnswer,
    submitAnswer,
    nextQuestion
};
