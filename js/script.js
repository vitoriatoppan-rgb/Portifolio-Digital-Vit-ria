 // Acervo de Projetos Artísticos dos Alunos
        const projects = [
            {
                title: "Flash Acadêmico",
                author: "Vitória Toppan",
                category: "HTML, CSS, JS",
                image: "https://i.ibb.co/TDhz5KBK/Captura-de-tela-2026-08-20-102301.png",
                description: "Site do SESI para que os estudantes do ensino médio possam estudar para o ENEM com mais facilidade."
            },
            {
                title: "Bunny Connect",
                author: "Vitória Toppan",
                category: "Illustrator e Logo",
                image: "https://i.ibb.co/bjrNB3qb/Whats-App-Image-2026-08-20-at-10-49-40.jpg",
                description: "Logo para uma empresa de tecnologia e babas eletrônicas (Cores, Formas, Tipografia)"
            },
            {
                title: "Página de Cadastro",
                author: "Vitória Toppan",
                category: "JavaScript",
                image: "https://i.ibb.co/jP8tHP9Z/Captura-de-tela-2026-08-20-102216.pngg",
                description: "Validação de formulários por javascript em um site de cadastro do ifood para ganhar uma promoção."
            },
        
            {
                title: "Cardápio e Propaganda",
                author: "Vitória Toppan",
                category: "Diagramação de Informações",
                image: "https://i.ibb.co/mCbbr915/Captura-de-tela-2026-08-20-104703.png",
                description: "Diagramação, estrtutura e layout."
            },
            {
                title: "Site de compra",
                author: "Vitória Toppan",
                category: "HTML e Bootstrap",
                image: "https://i.ibb.co/rKNHknmb/Captura-de-tela-2026-08-20-103321.png",
                description: "Estudo sobre Bootstrap e aplicação em pagina de compra."
            },
            {
                title: "Aplicativo de Fotebol",
                author: "Vitória Toppan",
                category: "Layout e Prototipação",
                image: "https://i.ibb.co/4nC2p3pT/Captura-de-tela-2026-08-20-111939.png",
                description: "Uso dos elementos do desing, tipografia, hierarquia da informação, cores e diagramação."
            },
            {
                title: "Agencia de Viagens",
                author: "Vitória Toppan",
                category: "HTML e CSS",
                image: "https://i.ibb.co/mFyy5NMK/Captura-de-tela-2026-08-20-103022.png",
                description: "Divisão de arquivos de forma profissional, hierarquia da informação e elementos CSS."
            },
            {
                title: "Propaganda de Milk Shake",
                author: "Vitória Toppan",
                category: "Photoshop",
                image: "https://i.ibb.co/1JJ76rZX/Captura-de-tela-2026-08-20-102426.png",
                description: "Aplicação de cores, contorno, sombreamento, camadas e recortes."
            },
            {
                title: "Página de Revista",
                author: "Vitória Toppan",
                category: "Figma",
                image: "https://i.ibb.co/1tdXzZjN/Captura-de-tela-2026-08-20-160446.png",
                description: "Aplicação dos principios da composiçaõ visual."
            },
        ];

        // Seletores do DOM
        const galleryGrid = document.getElementById('gallery-grid');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTag = document.getElementById('lightbox-tag');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxAuthor = document.getElementById('lightbox-author');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxCounter = document.getElementById('lightbox-counter');

        const closeBtn = document.getElementById('close-btn');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        let currentIndex = 0;

        // Renderização dos Quadros na Galeria
        function renderGallery() {
            galleryGrid.innerHTML = '';
            projects.forEach((proj, index) => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="thumbnail-container">
                        <img src="${proj.image}" alt="${proj.title}" class="project-thumbnail" loading="lazy">
                    </div>
                    <div class="card-details">
                        <span class="card-tag">${proj.category}</span>
                        <h3 class="card-title">${proj.title}</h3>
                        <p class="card-author">Por ${proj.author}</p>
                    </div>
                `;
                card.addEventListener('click', () => openLightbox(index));
                galleryGrid.appendChild(card);
            });
        }

        // Atualização do Modal com dados da obra
        function updateLightboxContent(index) {
            const proj = projects[index];
            lightboxImg.src = proj.image;
            lightboxImg.alt = proj.title;
            lightboxTag.textContent = proj.category;
            lightboxTitle.textContent = proj.title;
            lightboxAuthor.textContent = `Obra concebida por ${proj.author}`;
            lightboxDescription.textContent = proj.description;
            
            // Contador formatado com dois dígitos no estilo curadoria de arte (ex: "03 / 08")
            const currentFormatted = String(index + 1).padStart(2, '0');
            const totalFormatted = String(projects.length).padStart(2, '0');
            lightboxCounter.textContent = `${currentFormatted} / ${totalFormatted}`;
        }

        function openLightbox(index) {
            currentIndex = index;
            updateLightboxContent(currentIndex);
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
        }

        function navigate(direction) {
            currentIndex += direction;
            if (currentIndex >= projects.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = projects.length - 1;
            updateLightboxContent(currentIndex);
        }

        // Listeners de Interação
        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', () => navigate(-1));
        nextBtn.addEventListener('click', () => navigate(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') navigate(1);
            if (e.key === 'ArrowLeft') navigate(-1);
        });

        // Inicializa a galeria
        renderGallery();