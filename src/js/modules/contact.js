/**
 * Contact Form and CV Download Feedback
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formSuccessOverlay = document.getElementById('form-success-overlay');
    const successCloseBtn = document.getElementById('success-close-btn');
    const submitBtn = document.getElementById('form-submit-btn');
    const downloadCvBtn = document.getElementById('download-cv-btn');

    // 1. Contact Form Submit Handler & Success Modal
    if (contactForm && formSuccessOverlay && submitBtn) {
        const submitBtnText = submitBtn.querySelector('span');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Visual feedback during "sending" state
            submitBtn.disabled = true;
            const originalText = submitBtnText.textContent;
            submitBtnText.textContent = 'Sending Message...';
            const submitIcon = submitBtn.querySelector('.submit-icon');
            if (submitIcon) {
                submitIcon.style.transform = 'translate(10px, -10px) scale(0)';
                submitIcon.style.opacity = '0';
            }

            // Simulate network latency (1.5 seconds)
            setTimeout(() => {
                // Reset button state
                submitBtn.disabled = false;
                submitBtnText.textContent = originalText;
                if (submitIcon) {
                    submitIcon.style.transform = '';
                    submitIcon.style.opacity = '';
                }
                
                // Clear form fields
                contactForm.reset();
                
                // Open success visual
                formSuccessOverlay.classList.add('active');
            }, 1500);
        });

        // Close success modal
        const closeSuccessModal = () => {
            formSuccessOverlay.classList.remove('active');
        };

        if (successCloseBtn) {
            successCloseBtn.addEventListener('click', closeSuccessModal);
        }
        
        formSuccessOverlay.addEventListener('click', (e) => {
            if (e.target === formSuccessOverlay) {
                closeSuccessModal();
            }
        });
    }

    // 2. CV Download Feedback
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const originalText = downloadCvBtn.textContent;
            downloadCvBtn.textContent = 'Preparing PDF...';
            downloadCvBtn.style.borderColor = 'var(--color-emerald)';
            downloadCvBtn.style.color = 'var(--color-emerald)';
            
            setTimeout(() => {
                downloadCvBtn.textContent = 'CV Downloaded ✓';
                
                // Create a temporary mock download action
                const link = document.createElement('a');
                link.href = '#';
                link.setAttribute('download', 'Alex_Wallace_UIUX_CV.pdf');
                document.body.appendChild(link);
                
                setTimeout(() => {
                    downloadCvBtn.textContent = originalText;
                    downloadCvBtn.style.borderColor = '';
                    downloadCvBtn.style.color = '';
                }, 2000);
            }, 1200);
        });
    }
}
