// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active Navigation Link
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll for buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.hash) {
            e.preventDefault();
            const target = document.querySelector(this.hash);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Form Validation and Submission
const contactForm = document.getElementById('contactForm');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
};

const errorMessages = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    subject: document.getElementById('subjectError'),
    message: document.getElementById('messageError')
};

const successMessage = document.getElementById('successMessage');

// Real-time validation
formInputs.name.addEventListener('blur', () => validateName());
formInputs.email.addEventListener('blur', () => validateEmail());
formInputs.subject.addEventListener('blur', () => validateSubject());
formInputs.message.addEventListener('blur', () => validateMessage());

// Remove error on input
Object.keys(formInputs).forEach(key => {
    formInputs[key].addEventListener('input', () => {
        formInputs[key].classList.remove('error');
        errorMessages[key].classList.remove('show');
    });
});

function validateName() {
    const name = formInputs.name.value.trim();
    if (!name) {
        showError('name', 'Vui lòng nhập tên của bạn');
        return false;
    }
    if (name.length < 3) {
        showError('name', 'Tên phải có ít nhất 3 ký tự');
        return false;
    }
    hideError('name');
    return true;
}

function validateEmail() {
    const email = formInputs.email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError('email', 'Vui lòng nhập email của bạn');
        return false;
    }
    if (!emailRegex.test(email)) {
        showError('email', 'Email không hợp lệ');
        return false;
    }
    hideError('email');
    return true;
}

function validateSubject() {
    const subject = formInputs.subject.value.trim();
    if (!subject) {
        showError('subject', 'Vui lòng nhập chủ đề');
        return false;
    }
    if (subject.length < 3) {
        showError('subject', 'Chủ đề phải có ít nhất 3 ký tự');
        return false;
    }
    hideError('subject');
    return true;
}

function validateMessage() {
    const message = formInputs.message.value.trim();
    if (!message) {
        showError('message', 'Vui lòng nhập tin nhắn của bạn');
        return false;
    }
    if (message.length < 10) {
        showError('message', 'Tin nhắn phải có ít nhất 10 ký tự');
        return false;
    }
    hideError('message');
    return true;
}

function showError(field, message) {
    formInputs[field].classList.add('error');
    errorMessages[field].textContent = message;
    errorMessages[field].classList.add('show');
}

function hideError(field) {
    formInputs[field].classList.remove('error');
    errorMessages[field].classList.remove('show');
}

// Form Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        // Here you would normally send the form data to a server
        console.log('Form Data:', {
            name: formInputs.name.value,
            email: formInputs.email.value,
            subject: formInputs.subject.value,
            message: formInputs.message.value
        });

        // Show success message
        successMessage.classList.add('show');

        // Reset form
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }
});

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards for animation
document.querySelectorAll('.skill-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animation = `bounceIn 0.6s ease ${index * 0.1}s forwards`;
});

// Add hover effects to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add scroll animation for stat items
const statItems = document.querySelectorAll('.stat-item');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'scaleIn 0.6s ease forwards';
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

statItems.forEach(item => {
    statsObserver.observe(item);
});

// Scroll Animation for sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const title = entry.target.querySelector('.section-title');
            if (title && !title.style.animation) {
                title.style.animation = 'slideUp 0.6s ease forwards';
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Dynamic counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Observe stat numbers
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const targetText = entry.target.textContent;
            const number = parseInt(targetText);
            const suffix = targetText.replace(/\d/g, '');
            
            if (!isNaN(number)) {
                animateCounter(entry.target, number, 2000);
                entry.target.dataset.animated = 'true';
            }
            
            counterObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

statNumbers.forEach(number => {
    counterObserver.observe(number);
});

// Add ripple effect to buttons
const buttons2 = document.querySelectorAll('.btn');
buttons2.forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Parallax effect for sections
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const homeSection = document.querySelector('.home-section');
    
    if (homeSection) {
        homeSection.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Portfolio website loaded successfully!');
