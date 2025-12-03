    // Navegação entre seções
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover classe active de todas as seções
                document.querySelectorAll('.section').forEach(section => {
                    section.classList.remove('active');
                });
                
                // Adicionar classe active à seção correspondente
                const sectionId = this.getAttribute('data-section');
                document.getElementById(sectionId).classList.add('active');
                
                // Atualizar o link ativo
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.style.backgroundColor = '';
                });
                this.style.backgroundColor = '#3a0ca3';
            });
        });
        
       
        // Inicializar primeira seção como ativa
        document.querySelector('.nav-link[data-section="poo"]').style.backgroundColor = '#3a0ca3';