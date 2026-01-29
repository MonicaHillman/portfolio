
const portfolioData = {
    aboutWork: {
        whatIDo: "Sou especialista em criar e fortalecer comunidades de tecnologia, conectando pessoas e promovendo conhecimento através de conteúdo, eventos e estratégias de engajamento.",
        howICanHelp: [
            "Criação e gestão de comunidades técnicas",
            "Estratégias de conteúdo e comunicação",
            "Organização de eventos e meetups",
            "Programas de advocacy e embaixadores",
            "Desenvolvimento de podcasts e videocasts",
            "Criação de cursos e materiais educacionais"
        ],
        contactInfo: {
            email: "contato@monicahillman.com.br",
            message: "Vamos conversar sobre como posso ajudar sua empresa a construir uma comunidade forte e engajada!"
        }
    },

    podcasts: [
        {
            title: "Cabeça de Lab",
            description: "O podcast de tecnologia e inovação do LuizaLabs e Magazine Luiza.",
            link: "https://www.cabecadelab.com.br",
            icon: "🧠",
            date: "2024 - Atualmente"
        },
        {
            title: "Nerd na Cloud",
            description: "O podcast da Magalu Cloud dentro do Jovem Nerd, onde falamos sobre computação em nuvem e temas relacionados, como IA, open source, UX, arquitetura de software, entre outros.",
            link: "https://jovemnerd.com.br/podcasts/nerd-na-cloud",
            icon: "🤓",
            date: "2025 - Atualmente"
        },
        {
            title: "Magalu Cloud Conecta",
            description: "O videocast da Magalu Cloud, onde conectamos quem está construindo a nuvem do Magalu com a comunidade de tecnologia.",
            link: "https://www.youtube.com/@MagaluCloud",
            icon: "☁️",
            date: "2026 - Atualmente"
        },
    ],

    courses: [
        {
            title: "Alura",
            description: "Ministro cursos de HTML, CSS, JavaScript, TypeScript, React, Lógica de programação, Angular, entre outros.",
            link: "https://cursos.alura.com.br/user/monicahillman",
            icon: "👩‍🏫",
            date: "2021 - Atualmente"
        },
    ],

    articles: [
        {
            title: "Alura",
            description: "Produzo artigos sobre desenvolvimento web para o blog da Alura.",
            link: "https://www.alura.com.br/artigos/front-end",
            icon: "👩‍💻",
            date: "2021 - 2023"
        },
        {
            title: "Dev.to",
            description: "Produzo artigos sobre cloud computing no meu perfil pessoal e para a comunidade da Magalu Cloud.",
            link: "https://dev.to/monicahillman",
            icon: "💻",
            date: "2025 - Atualmente"
        },
    ],

    partners: [
        {
            name: "Alura",
            link: "https://alura.com.br",
            description: "Plataforma de cursos online"
        },
        {
            name: "Magalu Cloud",
            link: "https://magalu.cloud",
            description: "Soluções em nuvem"
        },
        {
            name: "Codecon",
            link: "https://codecon.dev",
            description: "Comunidade de tecnologia"
        },
        {
            name: "Aiqfome",
            link: "https://aiqfome.com",
            description: "Plataforma de delivery"
        },

        {
            name: "Luizalabs",
            link: "https://www.linkedin.com/company/luizalabs",
            description: "A área de inovação e tecnologia do Magalu"
        },
        {
            name: "Magazine Luiza",
            link: "https://magazineluiza.com.br",
            description: "Varejo e tecnologia"
        }

    ],

    socialMedia: [

        {
            name: "LinkedIn",
            link: "https://www.linkedin.com/in/monicamhillman/",
            icon: "💼"
        },
        {
            name: "Instagram",
            link: "https://www.instagram.com/monihillman/",
            icon: "📷"
        },
        {
            name: "Twitter",
            link: "https://x.com/monihillman",
            icon: "🐦"
        },
    ]
};

// Initialize the portfolio
function initPortfolio() {
    populateAboutWork('about-work-content', portfolioData.aboutWork);

    populatePosts('podcasts-posts', portfolioData.podcasts, 'podcast');

    populatePosts('courses-posts', portfolioData.courses, 'course');

    populatePosts('articles-posts', portfolioData.articles, 'article');

    populatePartners('partners-grid', portfolioData.partners);

    populateSocialMedia('social-links', portfolioData.socialMedia);
}


function populateAboutWork(containerId, data) {
    const container = document.getElementById(containerId);

    if (!data) {
        container.innerHTML = '<div class="empty-state">Conteúdo não disponível.</div>';
        return;
    }

    const helpList = data.howICanHelp.map(item => `<li>${item}</li>`).join('');

    container.innerHTML = `
        <div class="about-work-block">
            <h3 class="about-work-subtitle">O que eu faço</h3>
            <p class="about-work-text">${data.whatIDo}</p>
        </div>
        
        <div class="about-work-block">
            <h3 class="about-work-subtitle">Como posso ajudar sua empresa</h3>
            <ul class="about-work-list">
                ${helpList}
            </ul>
        </div>
        
        <div class="about-work-block contact-block">
            <h3 class="about-work-subtitle">Entre em contato</h3>
            <p class="about-work-text">${data.contactInfo.message}</p>
            <a href="mailto:${data.contactInfo.email}" class="contact-cta" aria-label="Enviar email para ${data.contactInfo.email}" title="Entre em contato por email">
                ${data.contactInfo.email}
            </a>
        </div>
    `;
}

function populatePosts(containerId, items, type) {
    const container = document.getElementById(containerId);

    if (!items || items.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhum item adicionado ainda.</div>';
        return;
    }

    container.innerHTML = items.map((item, index) => {
        const date = item.date || new Date().getFullYear();
        const linkText = getLinkText(type);

        return `
            <div class="post" style="animation-delay: ${index * 0.1}s">
                <div class="post-header">
                    <div class="post-icon">${item.icon || getDefaultIcon(type)}</div>
                    <h3 class="post-title">${item.title}</h3>
                </div>
                <div class="post-content">
                    ${item.description}
                </div>
                <div class="post-footer">
                    <a href="${item.link}" class="post-link" target="_blank" rel="noopener noreferrer" aria-label="${linkText} ${item.title}" title="${linkText} ${item.title}">
                        ${linkText}
                    </a>
                    <span class="post-date">${date}</span>
                </div>
            </div>
        `;
    }).join('');
}

function populatePartners(containerId, items) {
    const container = document.getElementById(containerId);

    if (!items || items.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhum parceiro adicionado ainda.</div>';
        return;
    }

    container.innerHTML = items.map((item, index) => {
        return `
            <a href="${item.link}" class="partner-card" target="_blank" rel="noopener noreferrer" aria-label="Parceiro ${item.name}" title="${item.name} - ${item.description || ''}" style="animation-delay: ${index * 0.1}s">
                <div class="partner-name">${item.name}</div>
                <div class="partner-description">${item.description || ''}</div>
            </a>
        `;
    }).join('');
}

function populateSocialMedia(containerId, items) {
    const container = document.getElementById(containerId);

    if (!items || items.length === 0) {
        container.innerHTML = '<p style="color: var(--text-light); font-size: 0.85rem; text-align: center;">Nenhuma rede social adicionada.</p>';
        return;
    }

    container.innerHTML = items.map(item => `
        <a href="${item.link}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Perfil no ${item.name}" title="Acesse meu perfil no ${item.name}">
            <span class="social-link-icon" aria-hidden="true">${item.icon}</span>
            <span>${item.name}</span>
        </a>
    `).join('');
}

function getDefaultIcon(type) {
    const icons = {
        podcast: '🎙️',
        course: '📚',
        article: '✍️'
    };
    return icons[type] || '📄';
}

function getLinkText(type) {
    const texts = {
        podcast: 'Ouvir',
        course: 'Acessar',
        article: 'Ler'
    };
    return texts[type] || 'Ver';
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

setTimeout(() => {
    document.querySelectorAll('.post').forEach(post => {
        post.style.opacity = '0';
        post.style.transform = 'translateY(15px)';
        post.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(post);
    });
}, 100);


initPortfolio();
