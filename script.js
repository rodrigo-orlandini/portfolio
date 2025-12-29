document.addEventListener('DOMContentLoaded', function() {
    const profilePhoto = document.getElementById('profile-photo');
    const photoPlaceholder = document.getElementById('photo-placeholder');
    
    const img = new Image();
    img.onload = function() {
        profilePhoto.src = 'profile.jpeg';
        profilePhoto.classList.add('loaded');
        photoPlaceholder.classList.add('hidden');
    };
    img.onerror = function() {
        photoPlaceholder.classList.remove('hidden');
    };
    img.src = 'profile.jpeg';
    
    const commandLinks = document.querySelectorAll('.command-link');
    commandLinks.forEach(link => {
        link.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
    
});

function showSection(sectionName) {
    const allSections = document.querySelectorAll('.section');
    allSections.forEach(section => {
        section.style.display = 'none';
    });
    
    if (sectionName === 'clear') {
        return;
    }
    
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

