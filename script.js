// Security Feature Explanations
document.addEventListener('DOMContentLoaded', function() {
    // Feature card click handlers
    const featureCards = document.querySelectorAll('.feature-card');
    const featureInfo = {
        'cold-storage': {
            title: 'Cold Storage Security',
            description: 'Our cold storage solution keeps 99% of your digital assets completely offline in geographically distributed, high-security vaults. These facilities are protected by biometric access controls, 24/7 armed security, and are completely air-gapped from any network connection. Each hardware wallet is stored in tamper-evident containers, and access requires multiple authorized personnel with separate authentication credentials. This multi-layered approach ensures that even in the event of a cyber attack, your assets remain completely secure.'
        },
        'multi-sig': {
            title: 'Multi-Signature Wallet Protection',
            description: 'All transactions require multiple cryptographic signatures from different authorized parties. We use a sophisticated key management system where private keys are split and stored separately. For any withdrawal or transfer, you can configure the required number of signatures (e.g., 3-of-5, 5-of-7) based on your security requirements. This eliminates single points of failure and ensures that no individual can unilaterally move your assets. Our system supports both hardware security modules (HSM) and distributed key generation for maximum security.'
        },
        'insurance': {
            title: 'Comprehensive Insurance Coverage',
            description: 'CryptoVault provides full insurance coverage through leading global insurers, protecting your assets against theft, loss, cyber attacks, and operational errors. Our policies cover up to $500 million per client, with additional coverage available for larger institutional clients. The insurance includes protection for both hot and cold storage assets, covering risks such as physical theft, cyber breaches, employee fraud, and natural disasters. All policies are regularly reviewed and updated to ensure comprehensive protection.'
        },
        'encryption': {
            title: 'Military-Grade Encryption',
            description: 'We employ AES-256 encryption, the same standard used by military and government agencies worldwide. All sensitive data is encrypted at rest and in transit using hardware security modules (HSM) that are FIPS 140-2 Level 3 certified. Our encryption keys are never stored in plaintext and are managed through a sophisticated key management system with automatic rotation and secure backup procedures. All communications are protected using TLS 1.3, and we implement perfect forward secrecy to ensure that past communications remain secure even if current keys are compromised.'
        },
        'compliance': {
            title: 'Regulatory Compliance',
            description: 'CryptoVault maintains full compliance with all major financial regulations and security standards. We are SOC 2 Type II certified, ISO 27001 compliant, and meet all requirements for financial services providers in major jurisdictions. Our compliance framework includes regular third-party audits, penetration testing, and security assessments. We work closely with regulators to ensure our practices exceed industry standards and maintain all necessary licenses for cryptocurrency custody services worldwide.'
        },
        'monitoring': {
            title: '24/7 Security Monitoring',
            description: 'Our Security Operations Center (SOC) operates around the clock, monitoring all systems for potential threats using advanced AI-powered detection algorithms. We employ real-time anomaly detection, behavioral analysis, and threat intelligence feeds to identify and respond to security incidents within seconds. Our monitoring covers network traffic, access patterns, transaction anomalies, and system health. In the event of any suspicious activity, our security team is immediately alerted and can take automated protective measures to secure your assets.'
        }
    };

    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'feature-info-overlay';
    overlay.innerHTML = `
        <div class="feature-info-content">
            <button class="close-overlay">&times;</button>
            <h3 id="feature-info-title"></h3>
            <p id="feature-info-description"></p>
        </div>
    `;
    document.body.appendChild(overlay);

    // Add click handlers to feature cards
    featureCards.forEach(card => {
        const featureType = card.getAttribute('data-feature');
        const infoButton = card.querySelector('.btn-feature-info');
        
        if (infoButton) {
            infoButton.addEventListener('click', function(e) {
                e.stopPropagation();
                showFeatureInfo(featureType);
            });
        }

        card.addEventListener('click', function() {
            showFeatureInfo(featureType);
        });
    });

    // Close overlay handlers
    overlay.querySelector('.close-overlay').addEventListener('click', function() {
        hideFeatureInfo();
    });

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            hideFeatureInfo();
        }
    });

    function showFeatureInfo(featureType) {
        const info = featureInfo[featureType];
        if (info) {
            document.getElementById('feature-info-title').textContent = info.title;
            document.getElementById('feature-info-description').textContent = info.description;
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    function hideFeatureInfo() {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Cold Storage Animation
    const animateStorageBtn = document.getElementById('animateStorage');
    const storageLayers = document.querySelectorAll('.storage-layer');

    if (animateStorageBtn) {
        animateStorageBtn.addEventListener('click', function() {
            // Reset all layers
            storageLayers.forEach(layer => {
                layer.classList.remove('active');
            });

            // Animate layers sequentially
            storageLayers.forEach((layer, index) => {
                setTimeout(() => {
                    layer.classList.add('active');
                    
                    // Add pulse effect to asset items
                    const assetItems = layer.querySelectorAll('.asset-item');
                    assetItems.forEach((item, itemIndex) => {
                        setTimeout(() => {
                            item.style.animation = 'assetPulse 0.5s ease-in-out';
                            setTimeout(() => {
                                item.style.animation = 'assetPulse 3s ease-in-out infinite';
                            }, 500);
                        }, itemIndex * 100);
                    });
                }, index * 800);
            });

            // Reset after animation
            setTimeout(() => {
                storageLayers.forEach(layer => {
                    layer.classList.remove('active');
                });
            }, 5000);
        });
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission handlers
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your interest! Our team will contact you within 24 hours.');
            this.reset();
        });
    }

    const demoModalForm = document.querySelector('#demoModal form');
    if (demoModalForm) {
        demoModalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const modal = bootstrap.Modal.getInstance(document.getElementById('demoModal'));
            alert('Demo request submitted! We will contact you shortly.');
            modal.hide();
            this.reset();
        });
    }

    // Add scroll effect to header
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        }
        
        lastScroll = currentScroll;
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Initialize cold storage animation on page load
    setTimeout(() => {
        if (animateStorageBtn) {
            animateStorageBtn.click();
        }
    }, 2000);
});

