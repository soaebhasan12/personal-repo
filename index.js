// Data configuration
const config = {
    socialLinks: [
        { href: "https://www.linkedin.com/in/me/", icon: "fab fa-linkedin-in", label: "LinkedIn" },
        { href: "https://github.com/soaebhasan12", icon: "fab fa-github", label: "GitHub" },
        { href: "https://stackoverflow.com/users/29864548/shoaib-hasan?tab=profile", icon: "fab fa-stack-overflow", label: "Stack Overflow" },
        { href: "https://www.youtube.com/@btechWaleNotes", icon: "fab fa-youtube", label: "YouTube" },
        { href: "#", icon: "fab fa-twitter", label: "Twitter" },
        { href: "https://www.instagram.com", icon: "fab fa-instagram", label: "Instagram" }
    ],
    
    skills: [
        {
            category: "Programming Languages",
            icon: "fas fa-code",
            skills: [
                { name: "Python", icon: "./Certificate_and_PNGs/python.png", level: 90, levelText: "Advanced" },
                { name: "C Programming", icon: "./Certificate_and_PNGs/c-.png", level: 75, levelText: "Intermediate" },
                { name: "C++ Programming", icon: "./Certificate_and_PNGs/c-logo.png", level: 85, levelText: "Advanced" }
            ]
        },
        {
            category: "Web Development",
            icon: "fas fa-laptop-code",
            skills: [
                { name: "HTML", icon: "./Certificate_and_PNGs/html.png", level: 95, levelText: "Expert" },
                { name: "CSS", icon: "./Certificate_and_PNGs/css.png", level: 80, levelText: "Proficient" },
                { name: "JavaScript", icon: "./Certificate_and_PNGs/java-script.png", level: 70, levelText: "Intermediate" },
                { name: "Django", icon: "./Certificate_and_PNGs/django.png", level: 85, levelText: "Advanced" }
            ]
        }
    ],
    
    projectFilters: [
        { filter: "all", text: "All" },
        { filter: "web", text: "Web Development" },
        { filter: "automation", text: "Automation" },
        { filter: "game", text: "Game Development" },
        { filter: "data", text: "Data Science" },
        { filter: "ai", text: "AI/ML" }
    ],
    
    projects: [
        {
            title: "AI-Powered Resume Analyzer",
            description: "A sophisticated web application that uses natural language processing to analyze resumes and provide actionable feedback for job seekers.",
            image: "./Certificate_and_PNGs/Resume_Analyzer.png",
            technologies: ["Python", "Django", "NLTK", "spaCy", "JavaScript", "PostgreSQL"],
            category: "ai",
            links: [
                { href: "https://github.com/soaebhasan12/Resume-Analyzer", text: "View Code", icon: "fab fa-github" },
                { href: "https://resume-analyzer-ai.streamlit.app/", text: "Live Demo", icon: "fas fa-external-link-alt" }
            ]
        },
        {
            title: "Automated File Organizer",
            description: "A Python-based automation tool that intelligently organizes files in directories based on file type, size, and creation date.",
            image: "./Certificate_and_PNGs/File_Organizer.png",
            technologies: ["Python", "Watchdog", "Tkinter", "File Management"],
            category: "automation",
            links: [
                { href: "https://github.com/soaebhasan12/File-Organizer", text: "View Code", icon: "fab fa-github" }
            ]
        },
        {
            title: "Weather Dashboard",
            description: "A responsive web application that provides real-time weather information and forecasts with an intuitive user interface.",
            image: "./Certificate_and_PNGs/Weather_Dashboard.png",
            technologies: ["HTML", "CSS", "JavaScript", "OpenWeather API", "Bootstrap"],
            category: "web",
            links: [
                { href: "https://github.com/soaebhasan12/Weather-Dashboard", text: "View Code", icon: "fab fa-github" },
                { href: "https://soaebhasan12.github.io/Weather-Dashboard/", text: "Live Demo", icon: "fas fa-external-link-alt" }
            ]
        },
        {
            title: "Portfolio Website",
            description: "A modern, responsive portfolio website showcasing projects and skills with smooth animations and interactive elements.",
            image: "./Certificate_and_PNGs/Portfolio_Website.png",
            technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Responsive Design"],
            category: "web",
            links: [
                { href: "https://github.com/soaebhasan12/Portfolio-Website", text: "View Code", icon: "fab fa-github" },
                { href: "https://soaebhasan12.github.io/Portfolio-Website/", text: "Live Demo", icon: "fas fa-external-link-alt" }
            ]
        }
    ]
};

// DOM utility functions
const DOM = {
    get: (selector) => document.querySelector(selector),
    getAll: (selector) => document.querySelectorAll(selector),
    create: (tag, className = '', innerHTML = '') => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (innerHTML) element.innerHTML = innerHTML;
        return element;
    }
};

// Component rendering functions
const Components = {
    renderSocialLinks: (containerId) => {
        const container = DOM.get(containerId);
        if (!container) return;
        
        container.innerHTML = config.socialLinks.map(link => `
            <a href="${link.href}" target="_blank" aria-label="${link.label}">
                <i class="${link.icon}"></i>
            </a>
        `).join('');
    },
    
    renderSkills: () => {
        const container = DOM.get('#skills-grid');
        if (!container) return;
        
        container.innerHTML = config.skills.map(category => `
            <div class="skill-category">
                <div class="category-title">
                    <i class="${category.icon}"></i>
                    <span>${category.category}</span>
                </div>
                <div class="skills-list">
                    ${category.skills.map(skill => `
                        <div class="skill-item">
                            <div class="skill-header">
                                <div class="skill-info">
                                    <img src="${skill.icon}" alt="${skill.name}" class="skill-icon">
                                    <span class="skill-name">${skill.name}</span>
                                </div>
                                <span class="skill-percentage">${skill.level}%</span>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-progress" data-level="${skill.level}"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    },
    
    renderProjectFilters: () => {
        const container = DOM.get('#project-filters');
        if (!container) return;
        
        container.innerHTML = config.projectFilters.map(filter => `
            <button class="filter-btn ${filter.filter === 'all' ? 'active' : ''}" 
                    data-filter="${filter.filter}">${filter.text}</button>
        `).join('');
    },
    
    renderProjects: (filter = 'all') => {
        const container = DOM.get('#projects-grid');
        if (!container) return;
        
        const filteredProjects = filter === 'all' 
            ? config.projects 
            : config.projects.filter(project => project.category === filter);
        
        container.innerHTML = filteredProjects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="card-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="tech-stack">
                    ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.links.map(link => `
                        <a href="${link.href}" target="_blank" class="btn">
                            ${link.text} <i class="${link.icon}"></i>
                        </a>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }
};

// Animation and interaction handlers
const Animations = {
    animateSkillBars: () => {
        const skillProgressBars = DOM.getAll('.skill-progress');
        skillProgressBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            setTimeout(() => {
                bar.style.width = `${level}%`;
            }, 300);
        });
    },
    
    handleScrollAnimations: () => {
        const sections = DOM.getAll('section');
        const navLinks = DOM.getAll('.nav-link');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentSection = entry.target.id;
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${currentSection}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, { threshold: 0.5 });
        
        sections.forEach(section => observer.observe(section));
    },
    
    handleNavbarScroll: () => {
        const navbar = DOM.get('.navbar');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(18, 18, 18, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = 'var(--bg-dark)';
                navbar.style.backdropFilter = 'none';
            }
            
            lastScrollY = window.scrollY;
        });
    }
};

// Event handlers
const EventHandlers = {
    initProjectFilters: () => {
        const filterButtons = DOM.getAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                // Filter projects
                const filter = button.getAttribute('data-filter');
                Components.renderProjects(filter);
            });
        });
    },
    
    initContactForm: () => {
        const contactForm = DOM.get('#contactForm');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission
            alert('Thank you for your message! I\'ll get back to you soon.');
            contactForm.reset();
        });
    },
    
    initSmoothScrolling: () => {
        const navLinks = DOM.getAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = DOM.get(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
};

// Initialize the application
const App = {
    init: () => {
        // Render components
        Components.renderSocialLinks('#hero-social-links');
        Components.renderSocialLinks('#contact-social-links');
        Components.renderSkills();
        Components.renderProjectFilters();
        Components.renderProjects();
        
        // Initialize event handlers
        EventHandlers.initProjectFilters();
        EventHandlers.initContactForm();
        EventHandlers.initSmoothScrolling();
        
        // Initialize animations
        Animations.handleScrollAnimations();
        Animations.handleNavbarScroll();
        
        // Animate skill bars after a short delay
        setTimeout(() => {
            Animations.animateSkillBars();
        }, 500);
        
        console.log('Portfolio website initialized successfully!');
    }
};

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', App.init);

// Handle page load events
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});