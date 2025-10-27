// Welcome Modal
document.addEventListener('DOMContentLoaded', function() {
            const welcomeModal = document.getElementById('welcomeModal');
            const closeModal = document.getElementById('closeModal');
            
            // Show welcome modal after a short delay
            setTimeout(() => {
                welcomeModal.classList.add('active');
            }, 800);
            
            closeModal.addEventListener('click', () => {
                welcomeModal.classList.remove('active');
            });
            
            // Close modal when clicking outside
            welcomeModal.addEventListener('click', (e) => {
                if (e.target === welcomeModal) {
                    welcomeModal.classList.remove('active');
                }
            });
        });

        // Mobile Navigation
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // Form Validation
        const contactForm = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        function validateName() {
            const nameValue = nameInput.value.trim();
            const nameGroup = nameInput.parentElement;
            
            if (nameValue === '') {
                nameGroup.classList.add('error');
                nameGroup.classList.remove('success');
                return false;
            } else {
                nameGroup.classList.add('success');
                nameGroup.classList.remove('error');
                return true;
            }
        }
        
        function validateEmail() {
            const emailValue = emailInput.value.trim();
            const emailGroup = emailInput.parentElement;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailValue === '') {
                emailGroup.classList.add('error');
                emailGroup.classList.remove('success');
                document.getElementById('emailError').textContent = 'Email harus diisi';
                return false;
            } else if (!emailRegex.test(emailValue)) {
                emailGroup.classList.add('error');
                emailGroup.classList.remove('success');
                document.getElementById('emailError').textContent = 'Email tidak valid';
                return false;
            } else {
                emailGroup.classList.add('success');
                emailGroup.classList.remove('error');
                return true;
            }
        }
        
        function validateMessage() {
            const messageValue = messageInput.value.trim();
            const messageGroup = messageInput.parentElement;
            
            if (messageValue === '') {
                messageGroup.classList.add('error');
                messageGroup.classList.remove('success');
                return false;
            } else {
                messageGroup.classList.add('success');
                messageGroup.classList.remove('error');
                return true;
            }
        }
        
        // Real-time validation
        nameInput.addEventListener('blur', validateName);
        emailInput.addEventListener('blur', validateEmail);
        messageInput.addEventListener('blur', validateMessage);
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMessageValid = validateMessage();
            
            if (isNameValid && isEmailValid && isMessageValid) {
                // Show success message
                alert('✅ Pesan Anda telah berhasil dikirim! Terima kasih telah menghubungi kami.');
                contactForm.reset();
                
                // Reset form styles
                document.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('error', 'success');
                });
            }
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });