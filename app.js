 document.addEventListener('DOMContentLoaded', function() {
            const contactForm = document.getElementById('contactForm');
            const liveChatBtn = document.getElementById('liveChatBtn');
            const chatStatus = document.getElementById('chatStatus');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');
            
            // Simulate chat availability (75% chance online)
            const isChatAvailable = Math.random() > 0.25;
            if (isChatAvailable) {
                chatStatus.classList.remove('hidden');
                chatStatus.textContent = 'Online - Available now';
                chatStatus.classList.add('text-green-500');
                liveChatBtn.disabled = false;
            } else {
                chatStatus.classList.remove('hidden');
                chatStatus.textContent = 'Offline - Please email us';
                chatStatus.classList.add('text-gray-500');
                liveChatBtn.disabled = true;
                liveChatBtn.classList.add('opacity-50', 'cursor-not-allowed');
            }
            
            // Live chat button event
            liveChatBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Connecting you to a support agent now...');
            });
            
            // Form validation and submission
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Reset error messages
                nameError.classList.add('hidden');
                emailError.classList.add('hidden');
                messageError.classList.add('hidden');
                successMessage.classList.add('hidden');
                errorMessage.classList.add('hidden');
                
                // Validate inputs
                let isValid = true;
                
                if (!nameInput.value.trim()) {
                    nameError.classList.remove('hidden');
                    isValid = false;
                }
                
                if (!emailInput.value.trim() || !/^\S+@\S+\.\S+$/.test(emailInput.value)) {
                    emailError.classList.remove('hidden');
                    isValid = false;
                }
                
                if (!messageInput.value.trim()) {
                    messageError.classList.remove('hidden');
                    isValid = false;
                }
                
                if (isValid) {
                    // Simulate form submission (replace with actual form submission logic)
                    setTimeout(() => {
                        if (Math.random() > 0.1) { // 90% chance of success for demo
                            // Success case
                            successMessage.classList.remove('hidden');
                            contactForm.reset();
                        } else {
                            // Error case
                            errorMessage.classList.remove('hidden');
                        }
                    }, 1000);
                }
            });
        });