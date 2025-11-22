// Archify - Interactive Features JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize demo tour functionality
    initializeDemoTour();
    
    // Initialize smooth scrolling for navigation links
    initializeSmoothScrolling();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize pricing card interactions
    initializePricingInteractions();
    
    // Initialize mockup interactions
    initializeMockupInteractions();
});

// Demo Tour Functionality
function initializeDemoTour() {
    const demoButton = document.getElementById('demo-tour');
    const demoModal = new bootstrap.Modal(document.getElementById('demoModal'));
    
    if (demoButton) {
        demoButton.addEventListener('click', function(e) {
            e.preventDefault();
            demoModal.show();
            
            // Add some interactive demo content
            setTimeout(() => {
                showDemoSteps();
            }, 500);
        });
    }
}

function showDemoSteps() {
    const demoPlaceholder = document.querySelector('.demo-placeholder');
    if (demoPlaceholder) {
        // Simulate demo steps
        const steps = [
            {
                title: "Step 1: Upload Your Files",
                description: "Drag and drop your creative assets into Archify"
            },
            {
                title: "Step 2: Organize with Smart Folders",
                description: "Automatically categorize files by project and type"
            },
            {
                title: "Step 3: Collaborate Securely",
                description: "Share files with team members and clients safely"
            }
        ];
        
        let currentStep = 0;
        
        const updateDemoContent = () => {
            const step = steps[currentStep];
            demoPlaceholder.innerHTML = `
                <div class="demo-step">
                    <i class="fas fa-${currentStep === 0 ? 'upload' : currentStep === 1 ? 'folder' : 'users'}"></i>
                    <h4>${step.title}</h4>
                    <p>${step.description}</p>
                    <div class="demo-progress">
                        <div class="progress-bar" style="width: ${((currentStep + 1) / steps.length) * 100}%"></div>
                    </div>
                </div>
            `;
            
            currentStep = (currentStep + 1) % steps.length;
        };
        
        // Update content every 3 seconds
        updateDemoContent();
        setInterval(updateDemoContent, 3000);
    }
}

// Smooth Scrolling for Navigation
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card, .use-case-image');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Pricing Card Interactions
function initializePricingInteractions() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('featured')) {
                this.style.transform = 'scale(1.05)';
            } else {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
        
        // Add click animation
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
            setTimeout(() => {
                if (this.classList.contains('featured')) {
                    this.style.transform = 'scale(1.05)';
                } else {
                    this.style.transform = 'translateY(0) scale(1)';
                }
            }, 150);
        });
    });
}

// Mockup Interactions
function initializeMockupInteractions() {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    const fileItems = document.querySelectorAll('.file-item');
    
    // Sidebar item interactions
    sidebarItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            sidebarItems.forEach(si => si.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Simulate content change
            simulateContentChange(index);
        });
    });
    
    // File item hover effects
    fileItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function simulateContentChange(sectionIndex) {
    const fileGrid = document.querySelector('.file-grid');
    const fileNames = [
        ['Design_Concept.jpg', 'Project_Brief.pdf', 'Assets', 'Presentation.mp4'],
        ['Shared_File_1.pdf', 'Client_Feedback.docx', 'Team_Notes.txt', 'Review_Draft.pdf'],
        ['Recent_Upload.jpg', 'Quick_Edit.psd', 'Final_Version.pdf', 'Backup_File.zip']
    ];
    
    const fileIcons = [
        ['fas fa-file-image', 'fas fa-file-pdf', 'fas fa-folder', 'fas fa-file-video'],
        ['fas fa-file-pdf', 'fas fa-file-word', 'fas fa-file-alt', 'fas fa-file-pdf'],
        ['fas fa-file-image', 'fas fa-file-image', 'fas fa-file-pdf', 'fas fa-file-archive']
    ];
    
    if (fileGrid && fileNames[sectionIndex]) {
        const items = fileGrid.querySelectorAll('.file-item');
        items.forEach((item, index) => {
            if (fileNames[sectionIndex][index]) {
                const icon = item.querySelector('i');
                const text = item.querySelector('span');
                
                if (icon && text) {
                    icon.className = fileIcons[sectionIndex][index];
                    text.textContent = fileNames[sectionIndex][index];
                }
            }
        });
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .feature-card,
    .testimonial-card,
    .pricing-card,
    .use-case-image {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .feature-card.animate-in,
    .testimonial-card.animate-in,
    .pricing-card.animate-in,
    .use-case-image.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .demo-step {
        text-align: center;
    }
    
    .demo-step i {
        font-size: 3rem;
        color: var(--accent-blue);
        margin-bottom: 20px;
        display: block;
    }
    
    .demo-step h4 {
        color: var(--text-dark);
        margin-bottom: 15px;
        font-weight: 600;
    }
    
    .demo-step p {
        color: var(--text-muted);
        margin-bottom: 20px;
    }
    
    .demo-progress {
        width: 100%;
        height: 4px;
        background: var(--border-gray);
        border-radius: 2px;
        overflow: hidden;
    }
    
    .progress-bar {
        height: 100%;
        background: var(--accent-blue);
        border-radius: 2px;
        transition: width 0.3s ease;
    }
    
    .pricing-card {
        transition: all 0.3s ease;
    }
    
    .file-item {
        transition: all 0.3s ease;
    }
    
    .sidebar-item {
        transition: all 0.3s ease;
    }
    
    @media (max-width: 768px) {
        .feature-card,
        .testimonial-card,
        .pricing-card,
        .use-case-image {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Utility function for smooth animations
function animateValue(element, start, end, duration) {
    const startTimestamp = performance.now();
    
    function step(timestamp) {
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = start + (end - start) * progress;
        element.textContent = Math.floor(current);
        
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    
    requestAnimationFrame(step);
}

// Add loading animation for better UX
window.addEventListener('load', function() {
    // Add loaded class to body for any loading animations
    document.body.classList.add('loaded');
    
    // Animate numbers in pricing if any
    const priceElements = document.querySelectorAll('.amount');
    priceElements.forEach(element => {
        const finalValue = parseInt(element.textContent);
        element.textContent = '0';
        setTimeout(() => {
            animateValue(element, 0, finalValue, 1000);
        }, 500);
    });
});
