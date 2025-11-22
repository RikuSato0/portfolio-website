/**
 * Portfolio Data Manager
 * Handles loading and managing portfolio data from JSON
 */
class PortfolioDataManager {
    constructor() {
        this.data = null;
        this.loadPromise = null;
    }

    /**
     * Load portfolio data from JSON file
     * @returns {Promise<Object>} Portfolio data
     */
    async loadData() {
        if (this.loadPromise) {
            return this.loadPromise;
        }

        this.loadPromise = fetch('data/portfolio.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                this.data = data;
                return data;
            })
            .catch(error => {
                console.error('Error loading portfolio data:', error);
                throw error;
            });

        return this.loadPromise;
    }

    /**
     * Get personal information
     * @returns {Object} Personal info
     */
    getPersonalInfo() {
        return this.data?.personalInfo || null;
    }

    /**
     * Get services
     * @returns {Array} Services array
     */
    getServices() {
        return this.data?.services || [];
    }

    /**
     * Get experience
     * @returns {Array} Experience array
     */
    getExperience() {
        return this.data?.experience || [];
    }

    /**
     * Get education
     * @returns {Array} Education array
     */
    getEducation() {
        return this.data?.education || [];
    }

    /**
     * Get skills
     * @returns {Object} Skills object
     */
    getSkills() {
        return this.data?.skills || { technical: [], knowledge: [] };
    }

    /**
     * Get testimonials
     * @returns {Array} Testimonials array
     */
    getTestimonials() {
        return this.data?.testimonials || [];
    }

    /**
     * Get projects
     * @returns {Array} Projects array
     */
    getProjects() {
        return this.data?.projects || [];
    }

    /**
     * Get projects by category
     * @param {string} category - Category filter
     * @returns {Array} Filtered projects
     */
    getProjectsByCategory(category = 'all') {
        const projects = this.getProjects();
        if (category === 'all') {
            return projects;
        }
        return projects.filter(project => project.category === category);
    }

    /**
     * Get project categories
     * @returns {Array} Project categories
     */
    getProjectCategories() {
        return this.data?.projectCategories || [];
    }

    /**
     * Get contact form configuration
     * @returns {Object} Contact form config
     */
    getContactForm() {
        return this.data?.contactForm || {};
    }

    /**
     * Get site settings
     * @returns {Object} Site settings
     */
    getSiteSettings() {
        return this.data?.siteSettings || {};
    }
}

/**
 * Portfolio Renderer
 * Handles rendering portfolio data to DOM elements
 */
class PortfolioRenderer {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    /**
     * Render personal information
     */
    renderPersonalInfo() {
        const personalInfo = this.dataManager.getPersonalInfo();
        if (!personalInfo) return;

        // Update page title and meta
        document.title = personalInfo.name;
        document.querySelector('meta[name="description"]').setAttribute('content', personalInfo.description);

        // Update profile section
        const profileImage = document.querySelector('.profile .slide');
        if (profileImage) {
            profileImage.style.backgroundImage = `url(${personalInfo.profileImage})`;
        }

        // Update name and titles
        this.updateElementText('.profile .title', personalInfo.name);
        this.updateElementText('.profile .subtitle .typing-title p', personalInfo.subtitle);

        // Update social links
        const githubLink = document.querySelector('.social a[href*="github"]');
        const linkedinLink = document.querySelector('.social a[href*="linkedin"]');
        
        if (githubLink && personalInfo.socialLinks.github) {
            githubLink.href = personalInfo.socialLinks.github;
        }
        if (linkedinLink && personalInfo.socialLinks.linkedin) {
            linkedinLink.href = personalInfo.socialLinks.linkedin;
        }

        // Update CV link
        const cvLink = document.querySelector('.lnks a[href*="drive.google.com"]');
        if (cvLink && personalInfo.cvUrl) {
            cvLink.href = personalInfo.cvUrl;
        }
    }

    /**
     * Render about section
     */
    renderAbout() {
        const personalInfo = this.dataManager.getPersonalInfo();
        if (!personalInfo) return;

        this.updateElementText('.about .text-box p', personalInfo.description);
    }

    /**
     * Render services
     */
    renderServices() {
        const services = this.dataManager.getServices();
        const servicesContainer = document.querySelector('.service-items');
        
        if (!servicesContainer) return;

        servicesContainer.innerHTML = services.map(service => `
            <div class="col col-d-6 col-t-6 col-m-12 border-line-h">
                <div class="service-item">
                    <div class="icon">
                        <span class="fa ${service.icon}"></span>
                    </div>
                    <div class="name">
                        <span>${service.title}</span>
                    </div>
                    <div class="desc">
                        <div>
                            <p>${service.description}</p>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render experience
     */
    renderExperience() {
        const experience = this.dataManager.getExperience();
        const experienceContainer = document.querySelector('.resume-items');
        
        if (!experienceContainer) return;

        experienceContainer.innerHTML = experience.map(exp => `
            <div class="resume-item border-line-h ${exp.active ? 'active' : ''}">
                <div class="date">${exp.period}</div>
                <div class="name">${exp.position}</div>
                <div class="company">${exp.company}</div>
                <p>${exp.description.replace(/\n/g, '<br>')}</p>
            </div>
        `).join('');
    }

    /**
     * Render education
     */
    renderEducation() {
        const education = this.dataManager.getEducation();
        const educationContainer = document.querySelector('.resume-items');
        
        if (!educationContainer) return;

        const educationHTML = education.map(edu => `
            <div class="resume-item border-line-h">
                <div class="name">${edu.institution}</div>
                <div class="company">${edu.location}</div>
                <p>${edu.degree}</p>
            </div>
        `).join('');

        // Find the education section and update it
        const educationSection = document.querySelector('.col.col-t-6 .resume-items');
        if (educationSection) {
            educationSection.innerHTML = educationHTML;
        }
    }

    /**
     * Render skills
     */
    renderSkills() {
        const skills = this.dataManager.getSkills();
        
        // Render technical skills
        const technicalSkillsContainer = document.querySelector('.skills-list.circles ul');
        if (technicalSkillsContainer) {
            technicalSkillsContainer.innerHTML = skills.technical.map(skill => `
                <li>
                    <div class="name">${skill.name}</div>
                    <div class="progress p${skill.level}">
                        <span>${skill.level}%</span>
                    </div>
                </li>
            `).join('');
        }

        // Render knowledge skills
        const knowledgeSkillsContainer = document.querySelector('.skills-list.list ul');
        if (knowledgeSkillsContainer) {
            knowledgeSkillsContainer.innerHTML = skills.knowledge.map(skill => `
                <li>
                    <div class="name">${skill}</div>
                </li>
            `).join('');
        }
    }

    /**
     * Render testimonials
     */
    renderTestimonials() {
        const testimonials = this.dataManager.getTestimonials();
        const testimonialsContainer = document.querySelector('.owl-carousel');
        
        if (!testimonialsContainer) return;

        testimonialsContainer.innerHTML = testimonials.map(testimonial => `
            <div class="item">
                <div class="revs-item">
                    <div class="text">${testimonial.text}</div>
                    <div class="user">
                        <div class="info">
                            <div class="name">${testimonial.author}</div>
                            <div class="company">${testimonial.company}</div>
                        </div>
                        <div class="clear"></div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render projects
     */
    renderProjects() {
        const projects = this.dataManager.getProjects();
        const projectsContainer = document.querySelector('.grid-items');
        
        if (!projectsContainer) return;

        projectsContainer.innerHTML = projects.map((project, index) => `
            <div class="col col-d-6 col-t-6 col-m-12 grid-item ${project.category} border-line-h">
                <div class="box-item">
                    <div class="image">
                        <a href="#popup-${index + 1}" class="has-popup-media">
                            <img src="${project.image}" alt="" />
                            <span class="info">
                                <span class="ion ion-images"></span>
                            </span>
                        </a>
                    </div>
                    <div class="desc">
                        <a href="#popup-${index + 1}" class="name has-popup-media">${project.title}</a>
                    </div>
                    <div id="popup-${index + 1}" class="popup-box mfp-fade mfp-hide">
                        <div class="content">
                            <div class="image">
                                <img src="${project.detailImage}" alt="">
                            </div>
                            <div class="desc">
                                <div class="post-box">
                                    <h1>${project.title}</h1>
                                    <div class="blog-detail"><b>${project.category}</b></div>
                                    <div class="blog-content">
                                        <p>${project.description}</p>
                                        <p>${project.contribution}</p>
                                        <b>Technology Stack</b>
                                        <p>
                                            ${Object.entries(project.techStack).map(([key, value]) => 
                                                `<b>${key.charAt(0).toUpperCase() + key.slice(1)}:</b> ${value}`
                                            ).join('</br>')}
                                        </p>
                                    </div>
                                    <a href="${project.url}" target="_blank" class="button">
                                        <span class="text">View Project</span>
                                        <span class="arrow"></span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    /**
     * Render project filters
     */
    renderProjectFilters() {
        const categories = this.dataManager.getProjectCategories();
        const filtersContainer = document.querySelector('.filter-menu');
        
        if (!filtersContainer) return;

        filtersContainer.innerHTML = categories.map(category => `
            <div class="f_btn ${category.active ? 'active' : ''}">
                <label><input type="radio" name="fl_radio" value="${category.id}" />${category.name}</label>
            </div>
        `).join('');
    }

    /**
     * Render contact information
     */
    renderContactInfo() {
        const personalInfo = this.dataManager.getPersonalInfo();
        if (!personalInfo) return;

        const contactInfo = document.querySelector('.info-list ul');
        if (contactInfo) {
            contactInfo.innerHTML = `
                <li><strong>Address . . . . .</strong> ${personalInfo.location}</li>
                <li><strong>Email . . . . .</strong> ${personalInfo.email}</li>
                <li><strong>Freelance . . . . .</strong> ${personalInfo.freelance}</li>
            `;
        }
    }

    /**
     * Render contact form
     */
    renderContactForm() {
        const contactForm = this.dataManager.getContactForm();
        const form = document.querySelector('.contact_form form');
        
        if (form && contactForm.action) {
            form.action = contactForm.action;
            form.method = contactForm.method;
        }

        const successMessage = document.querySelector('.alert-success p');
        if (successMessage && contactForm.successMessage) {
            successMessage.textContent = contactForm.successMessage;
        }
    }

    /**
     * Update element text content
     * @param {string} selector - CSS selector
     * @param {string} text - Text content
     */
    updateElementText(selector, text) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = text;
        }
    }

    /**
     * Render all sections
     */
    async renderAll() {
        try {
            await this.dataManager.loadData();
            
            this.renderPersonalInfo();
            this.renderAbout();
            this.renderServices();
            this.renderExperience();
            this.renderEducation();
            this.renderSkills();
            this.renderTestimonials();
            this.renderProjects();
            this.renderProjectFilters();
            this.renderContactInfo();
            this.renderContactForm();
            
            // Reinitialize any plugins that need to be refreshed
            this.reinitializePlugins();
            
        } catch (error) {
            console.error('Error rendering portfolio:', error);
        }
    }

    /**
     * Reinitialize plugins after dynamic content loading
     */
    reinitializePlugins() {
        // Reinitialize Isotope for project filtering
        if (typeof $.fn.isotope !== 'undefined') {
            $('.grid-items').isotope('reloadItems');
        }

        // Reinitialize Owl Carousel for testimonials
        if (typeof $.fn.owlCarousel !== 'undefined') {
            $('.owl-carousel').owlCarousel('destroy');
            $('.owl-carousel').owlCarousel({
                items: 1,
                loop: true,
                autoplay: true,
                autoplayTimeout: 5000,
                autoplayHoverPause: true
            });
        }

        // Reinitialize Magnific Popup for project modals
        if (typeof $.fn.magnificPopup !== 'undefined') {
            $('.has-popup-media').magnificPopup({
                type: 'inline',
                fixedContentPos: false,
                fixedBgPos: true,
                overflowY: 'auto',
                closeBtnInside: true,
                preloader: false,
                midClick: true,
                removalDelay: 300,
                mainClass: 'my-mfp-slide-bottom'
            });
        }
    }
}

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    const dataManager = new PortfolioDataManager();
    const renderer = new PortfolioRenderer(dataManager);
    
    await renderer.renderAll();
    
    // Set up project filtering
    setupProjectFiltering(dataManager, renderer);
});

/**
 * Setup project filtering functionality
 * @param {PortfolioDataManager} dataManager - Data manager instance
 * @param {PortfolioRenderer} renderer - Renderer instance
 */
function setupProjectFiltering(dataManager, renderer) {
    const filterButtons = document.querySelectorAll('.filter-menu .f_btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get the filter value
            const filterValue = button.querySelector('input').value;
            
            // Filter projects
            const filteredProjects = dataManager.getProjectsByCategory(filterValue);
            
            // Re-render projects with filter
            const projectsContainer = document.querySelector('.grid-items');
            if (projectsContainer) {
                projectsContainer.innerHTML = filteredProjects.map((project, index) => `
                    <div class="col col-d-6 col-t-6 col-m-12 grid-item ${project.category} border-line-h">
                        <div class="box-item">
                            <div class="image">
                                <a href="#popup-${index + 1}" class="has-popup-media">
                                    <img src="${project.image}" alt="" />
                                    <span class="info">
                                        <span class="ion ion-images"></span>
                                    </span>
                                </a>
                            </div>
                            <div class="desc">
                                <a href="#popup-${index + 1}" class="name has-popup-media">${project.title}</a>
                            </div>
                            <div id="popup-${index + 1}" class="popup-box mfp-fade mfp-hide">
                                <div class="content">
                                    <div class="image">
                                        <img src="${project.detailImage}" alt="">
                                    </div>
                                    <div class="desc">
                                        <div class="post-box">
                                            <h1>${project.title}</h1>
                                            <div class="blog-detail"><b>${project.category}</b></div>
                                            <div class="blog-content">
                                                <p>${project.description}</p>
                                                <p>${project.contribution}</p>
                                                <b>Technology Stack</b>
                                                <p>
                                                    ${Object.entries(project.techStack).map(([key, value]) => 
                                                        `<b>${key.charAt(0).toUpperCase() + key.slice(1)}:</b> ${value}`
                                                    ).join('</br>')}
                                                </p>
                                            </div>
                                            <a href="${project.url}" target="_blank" class="button">
                                                <span class="text">View Project</span>
                                                <span class="arrow"></span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
            
            // Reinitialize Isotope with filtered content
            if (typeof $.fn.isotope !== 'undefined') {
                $('.grid-items').isotope('reloadItems');
            }
        });
    });
}
