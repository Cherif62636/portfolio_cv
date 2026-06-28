document.addEventListener('DOMContentLoaded', () => {
    const printBtn = document.getElementById('print-btn');
    
    // Print CV function
    printBtn.addEventListener('click', () => {
        window.print();
    });
});
