// Wait until the HTML document is fully parsed
document.addEventListener('DOMContentLoaded', () => {
    
    // Grab the current calendar year from the browser environment
    const currentYear = new Date().getFullYear();
    
    // Target the specific span tag inside the footer bottom section
    const yearSpan = document.getElementById('copyright-year');
    
    // Dynamically insert the updated year text
    if (yearSpan) {
        yearSpan.textContent = currentYear;
    }
    
});