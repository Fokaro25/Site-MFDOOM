

document.addEventListener('DOMContentLoaded', function() {
    const boutonModeSombre = document.getElementById('darkModeToggle');
    
    
    boutonModeSombre.addEventListener('click', function() {
        const estModeSombre = document.body.classList.contains('dark-mode');
        
        if (estModeSombre) {
            desactiverModeSombre();
        } else {
            activerModeSombre();
        }
    });
    
    function activerModeSombre() {
        document.body.classList.add('dark-mode');
        boutonModeSombre.textContent = 'Mode clair';
    }
    
    function desactiverModeSombre() {
        document.body.classList.remove('dark-mode');
        boutonModeSombre.textContent = 'Mode sombre';
    }
});