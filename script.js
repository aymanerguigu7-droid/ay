// Gestion de la navigation par sections
document.addEventListener('DOMContentLoaded', () => {
                           const navLinks = document.querySelectorAll('.nav-link');
                           const sections = document.querySelectorAll('.content-section');
                       
                           navLinks.forEach(link => {
                               link.addEventListener('click', (e) => {
                                   e.preventDefault();
                                   
                                   const targetId = link.getAttribute('data-section');
                       
                                   // Mise à jour de la navigation
                                   navLinks.forEach(l => l.classList.remove('active'));
                                   link.classList.add('active');
                       
                                   // Affichage de la section
                                   sections.forEach(section => {
                                       section.classList.remove('active');
                                       if (section.id === targetId) {
                                           section.classList.add('active');
                                       }
                                   });
                       
                                   // Retour en haut de page
                                   window.scrollTo({
                                       top: 0,
                                       behavior: 'smooth'
                                   });
                               });
                           });
                       
                           console.log("Album de Lettres - Site chargé avec succès.");
                       });
                      
const toggleBtn = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

toggleBtn.addEventListener("click", () => {
    nav.classList.toggle("show");
});

