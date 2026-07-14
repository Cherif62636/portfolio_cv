document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');

    // 1. Mobile Responsive Menu Toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('show')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            const icon = navToggle.querySelector('i');
            icon.className = 'fa-solid fa-bars';
        });
    });

    // 3. Highlight Nav Links on Scroll (Intersection Observer)
    const sections = document.querySelectorAll('section[id]');
    
    const navObserverOptions = {
        threshold: 0.3,
        rootMargin: "-20% 0px -50% 0px"
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // 4. Contact Form Handling (EmailJS)
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !subject || !message) {
                showAlert("Veuillez remplir tous les champs obligatoires.", "error");
                return;
            }

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...';

            emailjs.send('service_fd115ja', 'template_wv3f1dg', {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message
            })
            .then(() => {
                showAlert(`Merci ${name}, votre message a bien été envoyé !`, "success");
                contactForm.reset();
            })
            .catch(() => {
                showAlert("Une erreur est survenue. Veuillez réessayer.", "error");
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            });
        });
    }

    function showAlert(message, type) {
        formAlert.textContent = message;
        formAlert.className = `form-alert ${type}`;
        
        // Auto hide alert after 5 seconds
        setTimeout(() => {
            formAlert.className = 'form-alert hide';
        }, 5000);
    }
});
