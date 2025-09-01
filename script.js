// ===== VARIABLES GLOBALES =====
// Sélection des éléments DOM principaux pour manipulation
const navbar = document.getElementById('navbar'); // Barre de navigation
const hamburger = document.getElementById('hamburger'); // Menu hamburger mobile
const navMenu = document.getElementById('nav-menu'); // Menu de navigation
const portfolioGrid = document.getElementById('portfolio-grid'); // Grille du portfolio
const contactForm = document.getElementById('contact-form'); // Formulaire de contact
const newsletterForm = document.getElementById('newsletter-form'); // Formulaire newsletter
const testimonialsSlider = document.getElementById('testimonials-slider'); // Slider témoignages

// Variables pour le carrousel de témoignages
let currentTestimonial = 0; // Index du témoignage actuel
const testimonials = document.querySelectorAll('.testimonial-card'); // Tous les témoignages
const dots = document.querySelectorAll('.dot'); // Points de navigation

// ===== GESTION DE LA NAVIGATION =====
// Fonction pour gérer le scroll et modifier l'apparence de la navbar
function handleNavbarScroll() {
    // Vérifie si l'utilisateur a scrollé vers le bas
    if (window.scrollY > 50) {
        // Ajoute une classe pour navbar scrollée (fond plus opaque)
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
        // Retour à l'état initial (plus transparent)
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
}

// Fonction pour basculer le menu mobile
function toggleMobileMenu() {
    // Bascule la classe 'active' sur le menu et le hamburger
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Fonction pour fermer le menu mobile
function closeMobileMenu() {
    // Supprime les classes 'active' pour fermer le menu
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
}

// Fonction pour gérer la navigation fluide vers les sections
function smoothScrollToSection(targetId) {
    // Trouve l'élément cible par son ID
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        // Calcule la position en tenant compte de la navbar fixe
        const offsetTop = targetElement.offsetTop - 70; // 70px = hauteur navbar
        
        // Scroll fluide vers la position calculée
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth' // Animation fluide
        });
        
        // Ferme le menu mobile si ouvert
        closeMobileMenu();
    }
}

// ===== GESTION DU PORTFOLIO =====
// Fonction pour filtrer les éléments du portfolio
function filterPortfolio(category) {
    // Sélectionne tous les éléments du portfolio
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Parcourt chaque élément
    portfolioItems.forEach(item => {
        // Récupère la catégorie de l'élément
        const itemCategory = item.getAttribute('data-category');
        
        // Vérifie si l'élément doit être affiché
        if (category === 'all' || itemCategory === category) {
            // Affiche l'élément avec animation
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            // Animation d'apparition avec délai
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 100);
        } else {
            // Cache l'élément avec animation
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            // Cache complètement après l'animation
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Fonction pour mettre à jour les boutons de filtre actifs
function updateFilterButtons(activeButton) {
    // Sélectionne tous les boutons de filtre
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Supprime la classe 'active' de tous les boutons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Ajoute la classe 'active' au bouton cliqué
    activeButton.classList.add('active');
}

// ===== GESTION DU CARROUSEL DE TÉMOIGNAGES =====
// Fonction pour afficher un témoignage spécifique
function showTestimonial(index) {
    // Cache tous les témoignages
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Supprime la classe 'active' de tous les points
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Affiche le témoignage sélectionné
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
    }
    
    // Active le point correspondant
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    // Met à jour l'index actuel
    currentTestimonial = index;
}

// Fonction pour passer au témoignage suivant
function nextTestimonial() {
    // Calcule l'index suivant (retour au début si à la fin)
    const nextIndex = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(nextIndex);
}

// Fonction pour démarrer la rotation automatique des témoignages
function startTestimonialRotation() {
    // Change de témoignage toutes les 5 secondes
    setInterval(nextTestimonial, 5000);
}

// ===== GESTION DES FORMULAIRES =====
// Fonction pour valider le formulaire de contact
function validateContactForm(formData) {
    const errors = []; // Tableau pour stocker les erreurs
    
    // Validation du nom (obligatoire, minimum 2 caractères)
    if (!formData.get('nom') || formData.get('nom').length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }
    
    // Validation du prénom (obligatoire, minimum 2 caractères)
    if (!formData.get('prenom') || formData.get('prenom').length < 2) {
        errors.push('Le prénom doit contenir au moins 2 caractères');
    }
    
    // Validation de l'email (format valide)
    const email = formData.get('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expression régulière pour email
    if (!email || !emailRegex.test(email)) {
        errors.push('Veuillez saisir une adresse email valide');
    }
    
    // Validation du type d'événement (obligatoire)
    if (!formData.get('type-evenement')) {
        errors.push('Veuillez sélectionner un type d\'événement');
    }
    
    // Validation du nombre d'invités (obligatoire, minimum 1)
    const nombreInvites = parseInt(formData.get('nombre-invites'));
    if (!nombreInvites || nombreInvites < 1) {
        errors.push('Le nombre d\'invités doit être d\'au moins 1');
    }
    
    // Validation des services (au moins un sélectionné)
    const services = formData.getAll('services');
    if (services.length === 0) {
        errors.push('Veuillez sélectionner au moins un service');
    }
    
    return errors; // Retourne le tableau d'erreurs
}

// Fonction pour afficher les messages d'erreur
function showFormErrors(errors) {
    // Supprime les anciens messages d'erreur
    const existingErrors = document.querySelectorAll('.form-error');
    existingErrors.forEach(error => error.remove());
    
    // Crée un container pour les erreurs
    const errorContainer = document.createElement('div');
    errorContainer.className = 'form-error';
    errorContainer.style.cssText = `
        background-color: #fee;
        color: var(--error);
        padding: var(--spacing-sm);
        border-radius: 6px;
        margin-bottom: var(--spacing-sm);
        border-left: 4px solid var(--error);
    `;
    
    // Ajoute chaque erreur à la liste
    const errorList = document.createElement('ul');
    errors.forEach(error => {
        const errorItem = document.createElement('li');
        errorItem.textContent = error;
        errorItem.style.marginBottom = '4px';
        errorList.appendChild(errorItem);
    });
    
    errorContainer.appendChild(errorList);
    
    // Insère le container d'erreurs au début du formulaire
    contactForm.insertBefore(errorContainer, contactForm.firstChild);
    
    // Scroll vers les erreurs pour les rendre visibles
    errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Fonction pour afficher un message de succès
function showSuccessMessage() {
    // Crée un message de succès
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.style.cssText = `
        background-color: #efe;
        color: var(--success);
        padding: var(--spacing-md);
        border-radius: 6px;
        margin-bottom: var(--spacing-sm);
        border-left: 4px solid var(--success);
        text-align: center;
        font-weight: 600;
    `;
    successMessage.textContent = 'Votre demande a été envoyée avec succès ! Nous vous répondrons sous 24h.';
    
    // Remplace le formulaire par le message de succès
    contactForm.innerHTML = '';
    contactForm.appendChild(successMessage);
}

// Fonction pour simuler l'envoi du formulaire (à remplacer par vraie API)
function submitContactForm(formData) {
    return new Promise((resolve) => {
        // Simule un délai d'envoi de 2 secondes
        setTimeout(() => {
            // Ici, vous intégreriez un vrai service d'envoi d'email
            // comme EmailJS, Formspree, ou votre propre API
            console.log('Données du formulaire:', Object.fromEntries(formData));
            resolve(true); // Simule un succès
        }, 2000);
    });
}

// ===== GESTION DES ANIMATIONS AU SCROLL =====
// Fonction pour détecter si un élément est visible à l'écran
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect(); // Position de l'élément
    return (
        rect.top >= 0 && // En dessous du haut de l'écran
        rect.left >= 0 && // À droite du bord gauche
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && // Au-dessus du bas
        rect.right <= (window.innerWidth || document.documentElement.clientWidth) // À gauche du bord droit
    );
}

// Fonction pour animer les éléments lors du scroll
function animateOnScroll() {
    // Sélectionne tous les éléments à animer
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card');
    
    animatedElements.forEach(element => {
        // Vérifie si l'élément est visible
        if (isElementInViewport(element)) {
            // Ajoute la classe d'animation
            element.classList.add('fade-in');
        }
    });
}

// ===== GESTION DES ÉVÉNEMENTS =====
// Fonction d'initialisation appelée au chargement de la page
function initializeWebsite() {
    console.log('🍸 Initialisation du site Élégance Cocktails');
    
    // ===== ÉVÉNEMENTS DE NAVIGATION =====
    // Écoute le scroll pour modifier la navbar
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Écoute le scroll pour les animations
    window.addEventListener('scroll', animateOnScroll);
    
    // Gestion du menu hamburger mobile
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Gestion des liens de navigation avec scroll fluide
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Empêche le comportement par défaut
            
            // Extrait l'ID de la section cible depuis l'href
            const targetId = link.getAttribute('href').substring(1);
            smoothScrollToSection(targetId);
        });
    });
    
    // Ferme le menu mobile quand on clique en dehors
    document.addEventListener('click', (e) => {
        // Vérifie si le clic est en dehors du menu et du hamburger
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // ===== ÉVÉNEMENTS DU PORTFOLIO =====
    // Gestion des filtres du portfolio
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            // Récupère la catégorie à filtrer
            const category = button.getAttribute('data-filter');
            
            // Met à jour les boutons actifs
            updateFilterButtons(button);
            
            // Applique le filtre
            filterPortfolio(category);
        });
    });
    
    // ===== ÉVÉNEMENTS DU CARROUSEL DE TÉMOIGNAGES =====
    // Gestion des points de navigation du carrousel
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index); // Affiche le témoignage correspondant
        });
    });
    
    // Démarre la rotation automatique des témoignages
    startTestimonialRotation();
    
    // ===== ÉVÉNEMENTS DES FORMULAIRES =====
    // Gestion de la soumission du formulaire de contact
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Empêche l'envoi par défaut
        
        // Récupère les données du formulaire
        const formData = new FormData(contactForm);
        
        // Valide les données
        const errors = validateContactForm(formData);
        
        if (errors.length > 0) {
            // Affiche les erreurs si validation échoue
            showFormErrors(errors);
            return;
        }
        
        // Supprime les anciens messages d'erreur
        const existingErrors = document.querySelectorAll('.form-error');
        existingErrors.forEach(error => error.remove());
        
        // Ajoute un état de chargement
        contactForm.classList.add('loading');
        
        try {
            // Tente d'envoyer le formulaire
            await submitContactForm(formData);
            
            // Affiche le message de succès
            showSuccessMessage();
            
            // Envoie un événement Google Analytics (si configuré)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    event_category: 'contact',
                    event_label: 'contact_form'
                });
            }
            
        } catch (error) {
            // Gestion des erreurs d'envoi
            console.error('Erreur lors de l\'envoi:', error);
            showFormErrors(['Une erreur est survenue. Veuillez réessayer.']);
        } finally {
            // Supprime l'état de chargement
            contactForm.classList.remove('loading');
        }
    });
    
    // Gestion de la soumission de la newsletter
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Empêche l'envoi par défaut
        
        const email = e.target.querySelector('input[type="email"]').value;
        const submitButton = e.target.querySelector('button');
        
        // Sauvegarde le texte original du bouton
        const originalText = submitButton.textContent;
        
        // Change le texte du bouton pendant l'envoi
        submitButton.textContent = 'Inscription...';
        submitButton.disabled = true; // Désactive le bouton
        
        try {
            // Simule l'inscription à la newsletter
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Affiche un message de succès
            submitButton.textContent = 'Inscrit ✓';
            submitButton.style.backgroundColor = 'var(--success)';
            
            // Vide le champ email
            e.target.querySelector('input[type="email"]').value = '';
            
            // Envoie un événement Google Analytics (si configuré)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'newsletter_signup', {
                    event_category: 'marketing',
                    event_label: 'newsletter'
                });
            }
            
            // Remet le bouton à l'état normal après 3 secondes
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.backgroundColor = '';
                submitButton.disabled = false;
            }, 3000);
            
        } catch (error) {
            // Gestion des erreurs
            console.error('Erreur inscription newsletter:', error);
            submitButton.textContent = 'Erreur';
            submitButton.style.backgroundColor = 'var(--error)';
            
            // Remet le bouton à l'état normal après 3 secondes
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.backgroundColor = '';
                submitButton.disabled = false;
            }, 3000);
        }
    });
    
    // ===== GESTION DES LIENS INTERNES =====
    // Gestion de tous les liens internes (ancres)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Empêche le comportement par défaut
            
            // Extrait l'ID de la section cible
            const targetId = link.getAttribute('href').substring(1);
            
            // Effectue le scroll fluide
            if (targetId) {
                smoothScrollToSection(targetId);
            }
        });
    });
    
    // ===== OPTIMISATIONS PERFORMANCE =====
    // Lazy loading pour les images (améliore les performances)
    const images = document.querySelectorAll('img');
    
    // Utilise l'API Intersection Observer pour charger les images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // L'image est déjà chargée, on ajoute juste une animation
                    img.style.opacity = '0';
                    img.style.transform = 'scale(0.95)';
                    
                    // Animation d'apparition
                    setTimeout(() => {
                        img.style.transition = 'all 0.5s ease';
                        img.style.opacity = '1';
                        img.style.transform = 'scale(1)';
                    }, 100);
                    
                    // Arrête d'observer cette image
                    imageObserver.unobserve(img);
                }
            });
        });
        
        // Observe toutes les images
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ===== GESTION DU REDIMENSIONNEMENT =====
    // Ajuste l'interface lors du redimensionnement de la fenêtre
    window.addEventListener('resize', () => {
        // Ferme le menu mobile si on passe en mode desktop
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
        
        // Recalcule les animations si nécessaire
        animateOnScroll();
    });
    
    // ===== AMÉLIORATION DE L'ACCESSIBILITÉ =====
    // Gestion de la navigation au clavier
    document.addEventListener('keydown', (e) => {
        // Ferme le menu mobile avec la touche Échap
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
        
        // Navigation dans le carrousel avec les flèches
        if (e.key === 'ArrowLeft') {
            const prevIndex = currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1;
            showTestimonial(prevIndex);
        } else if (e.key === 'ArrowRight') {
            nextTestimonial();
        }
    });
    
    // ===== ANALYTICS ET TRACKING =====
    // Fonction pour tracker les interactions utilisateur
    function trackUserInteraction(action, category, label) {
        // Envoie des données à Google Analytics (si configuré)
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: label
            });
        }
        
        // Log pour le développement
        console.log(`📊 Interaction trackée: ${action} - ${category} - ${label}`);
    }
    
    // Track des clics sur les boutons principaux
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', () => {
            trackUserInteraction('click', 'cta', button.textContent);
        });
    });
    
    // Track des filtres du portfolio
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            trackUserInteraction('filter', 'portfolio', button.textContent);
        });
    });
    
    // ===== INITIALISATION FINALE =====
    // Déclenche l'animation initiale des éléments visibles
    animateOnScroll();
    
    // Affiche le premier témoignage
    showTestimonial(0);
    
    // Log de confirmation d'initialisation
    console.log('✅ Site initialisé avec succès');
    
    // Précharge les images importantes pour améliorer l'expérience
    const criticalImages = [
        'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg',
        'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image(); // Crée un nouvel objet Image
        img.src = src; // Déclenche le préchargement
    });
}

// ===== FONCTIONS UTILITAIRES =====
// Fonction pour débouncer les événements (évite trop d'appels)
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

// Version debouncée de la fonction de scroll pour optimiser les performances
const debouncedScrollHandler = debounce(() => {
    handleNavbarScroll();
    animateOnScroll();
}, 10); // Limite à un appel toutes les 10ms

// Remplace les événements de scroll par la version optimisée
window.removeEventListener('scroll', handleNavbarScroll);
window.removeEventListener('scroll', animateOnScroll);
window.addEventListener('scroll', debouncedScrollHandler);

// ===== DÉMARRAGE DE L'APPLICATION =====
// Attend que le DOM soit complètement chargé avant d'initialiser
if (document.readyState === 'loading') {
    // Si le document est encore en cours de chargement
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    // Si le document est déjà chargé
    initializeWebsite();
}

// ===== GESTION DES ERREURS GLOBALES =====
// Capture les erreurs JavaScript pour éviter les plantages
window.addEventListener('error', (e) => {
    console.error('Erreur JavaScript:', e.error);
    // Ici vous pourriez envoyer l'erreur à un service de monitoring
});

// Capture les erreurs de promesses non gérées
window.addEventListener('unhandledrejection', (e) => {
    console.error('Promesse rejetée non gérée:', e.reason);
    // Empêche l'affichage de l'erreur dans la console
    e.preventDefault();
});