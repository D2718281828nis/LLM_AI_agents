/**
 * LLM AI Agents - Interactive Educational Demo
 * JavaScript for interactivity and animations
 */

// ============================================
// DOM Elements & State
// ============================================
const elements = {
    connectionLines: document.getElementById('connectionLines'),
    backToTop: document.getElementById('backToTop'),
    navLinks: document.querySelectorAll('.nav-link'),
    lessonCards: document.querySelectorAll('.lesson-card'),
    conceptCards: document.querySelectorAll('.concept-card'),
    demoCards: document.querySelectorAll('.demo-card')
};

let state = {
    currentSection: 'hero',
    mcpAnimating: false,
    hydeAnimating: false,
    taoAnimating: false,
    ragAnimating: false,
    dspyAnimating: false,
    multiagentAnimating: false,
    isDarkMode: true,
    completedLessons: new Set()
};

// Lesson details for modal
const lessonDetails = {
    '1': {
        title: 'LLM Base Inference',
        description: 'Learn the fundamentals of Large Language Model inference, including local and API-based approaches.',
        technologies: ['Mistral', 'GPU/CPU', 'API Integration'],
        outcomes: ['Understand LLM basics', 'Run local inference', 'Use cloud APIs']
    },
    '2': {
        title: 'Llama Inference',
        description: 'Dive into Llama models and learn how to work with different variants.',
        technologies: ['Llama', 'Hugging Face', 'Transformers'],
        outcomes: ['Load Llama models', 'Compare model variants', 'Understand trade-offs']
    },
    '3': {
        title: 'Simple Agent with LangChain',
        description: 'Build your first AI agent using LangChain framework.',
        technologies: ['LangChain', 'Agents', 'Tools'],
        outcomes: ['Create simple agents', 'Integrate tools', 'Handle conversations']
    },
    '3a': {
        title: 'MCP Emulation',
        description: 'Simulate the Model Context Protocol before diving into the real implementation.',
        technologies: ['MCP Concepts', 'Tool Wrapping', 'Function Calling'],
        outcomes: ['Understand MCP principles', 'Emulate MCP behavior', 'Prepare for Lesson 4']
    },
    '4': {
        title: 'MCP Tools',
        description: 'Implement real MCP tools with proper wrapping and function calling.',
        technologies: ['MCP', 'OpenAI', 'Tool Discovery'],
        outcomes: ['Use MCP server', 'Wrap tools properly', 'Handle tool results']
    },
    '5': {
        title: 'Memory & Guardrails',
        description: 'Add memory to agents and implement safety guardrails.',
        technologies: ['Conversation Memory', 'Content Safety', 'Validation'],
        outcomes: ['Maintain conversation context', 'Implement guardrails', 'Handle unsafe content']
    },
    '6': {
        title: 'Multi-Agent Systems',
        description: 'Coordinate multiple agents with critic and coordinator patterns.',
        technologies: ['Multi-Agent', 'Critic Pattern', 'Coordinator'],
        outcomes: ['Design multi-agent systems', 'Implement critic agents', 'Coordinate agent workflows']
    },
    '7': {
        title: 'Score Agent Answers',
        description: 'Automatically evaluate agent responses using scoring metrics.',
        technologies: ['Evaluation', 'Scoring', 'Metrics'],
        outcomes: ['Define evaluation criteria', 'Implement scoring', 'Compare agent performance']
    },
    '8': {
        title: 'RAG Techniques',
        description: 'Explore various Retrieval-Augmented Generation techniques.',
        technologies: ['RAG', 'Vector DB', 'Query Transformation'],
        outcomes: ['Implement naive RAG', 'Advanced RAG techniques', 'Query optimization']
    },
    '9': {
        title: 'DSPy Components',
        description: 'Use DSPy framework for programmatic LM pipelines.',
        technologies: ['DSPy', 'Program Synthesis', 'Optimization'],
        outcomes: ['Create DSPy pipelines', 'Optimize automatically', 'Execute programmatically']
    },
    '10': {
        title: 'TAO Techniques',
        description: 'Implement Think-Act-Observe loops for autonomous problem-solving.',
        technologies: ['TAO', 'ReAct', 'Iterative Reasoning'],
        outcomes: ['Design TAO loops', 'Implement reasoning cycles', 'Handle tool interactions']
    },
    '11': {
        title: 'Medical Claims Verdict',
        description: 'Build an agent graph to analyze and verify medical claims.',
        technologies: ['Agent Graph', 'Medical Domain', 'Claims Analysis'],
        outcomes: ['Design agent workflows', 'Analyze medical claims', 'Generate verdicts']
    },
    '12': {
        title: 'AI Fact-Checking',
        description: 'Implement AI-powered fact-checking for clinical requirements.',
        technologies: ['Fact-Checking', 'Clinical Domain', 'Verification'],
        outcomes: ['Verify clinical information', 'Implement fact-checking pipeline', 'Handle medical data']
    },
    '13': {
        title: 'HyDE for Clinical Guidelines',
        description: 'Use Hypothetical Document Embeddings with Russian clinical guidelines.',
        technologies: ['HyDE', 'Clinical Guidelines', 'Multilingual'],
        outcomes: ['Implement HyDE', 'Retrieve clinical guidelines', 'Handle Russian text']
    }
};

const isRussian = document.documentElement.lang.toLowerCase().startsWith('ru');
const lessonDetailsRu = {
    '1': {
        title: 'Базовый инференс LLM',
        description: 'Изучите основы инференса больших языковых моделей, включая локальный запуск и работу через API.',
        technologies: ['Mistral', 'GPU/CPU', 'Интеграция API'],
        outcomes: ['Понимать основы LLM', 'Запускать локальный инференс', 'Использовать облачные API']
    },
    '2': {
        title: 'Инференс Llama',
        description: 'Познакомьтесь с моделями Llama и научитесь работать с их различными вариантами.',
        technologies: ['Llama', 'Hugging Face', 'Transformers'],
        outcomes: ['Загружать модели Llama', 'Сравнивать варианты моделей', 'Понимать компромиссы']
    },
    '3': {
        title: 'Простой агент на LangChain',
        description: 'Создайте своего первого ИИ-агента с помощью фреймворка LangChain.',
        technologies: ['LangChain', 'Агенты', 'Инструменты'],
        outcomes: ['Создавать простых агентов', 'Подключать инструменты', 'Обрабатывать диалоги']
    },
    '3a': {
        title: 'Эмуляция MCP',
        description: 'Смоделируйте Model Context Protocol перед переходом к реальной реализации.',
        technologies: ['Концепции MCP', 'Обертывание инструментов', 'Вызов функций'],
        outcomes: ['Понимать принципы MCP', 'Эмулировать поведение MCP', 'Подготовиться к уроку 4']
    },
    '4': {
        title: 'Инструменты MCP',
        description: 'Реализуйте настоящие инструменты MCP с корректным обертыванием и вызовом функций.',
        technologies: ['MCP', 'OpenAI', 'Обнаружение инструментов'],
        outcomes: ['Использовать сервер MCP', 'Правильно обертывать инструменты', 'Обрабатывать результаты']
    },
    '5': {
        title: 'Память и ограничения',
        description: 'Добавьте агентам память и реализуйте защитные ограничения.',
        technologies: ['Память диалога', 'Безопасность контента', 'Валидация'],
        outcomes: ['Сохранять контекст диалога', 'Реализовывать ограничения', 'Обрабатывать небезопасный контент']
    },
    '6': {
        title: 'Мультиагентные системы',
        description: 'Координируйте нескольких агентов с помощью шаблонов критика и координатора.',
        technologies: ['Мультиагентность', 'Шаблон критика', 'Координатор'],
        outcomes: ['Проектировать мультиагентные системы', 'Создавать агентов-критиков', 'Координировать работу агентов']
    },
    '7': {
        title: 'Оценка ответов агента',
        description: 'Автоматически оценивайте ответы агентов с помощью метрик скоринга.',
        technologies: ['Оценка', 'Скоринг', 'Метрики'],
        outcomes: ['Определять критерии оценки', 'Реализовывать скоринг', 'Сравнивать эффективность агентов']
    },
    '8': {
        title: 'Методы RAG',
        description: 'Изучите различные методы генерации с дополнением поиском.',
        technologies: ['RAG', 'Векторные БД', 'Преобразование запросов'],
        outcomes: ['Реализовывать базовый RAG', 'Применять продвинутые методы RAG', 'Оптимизировать запросы']
    },
    '9': {
        title: 'Компоненты DSPy',
        description: 'Используйте DSPy для создания программных конвейеров языковых моделей.',
        technologies: ['DSPy', 'Синтез программ', 'Оптимизация'],
        outcomes: ['Создавать конвейеры DSPy', 'Автоматически оптимизировать', 'Выполнять программные конвейеры']
    },
    '10': {
        title: 'Методы TAO',
        description: 'Реализуйте циклы «мысль — действие — наблюдение» для автономного решения задач.',
        technologies: ['TAO', 'ReAct', 'Итеративное рассуждение'],
        outcomes: ['Проектировать циклы TAO', 'Реализовывать циклы рассуждения', 'Обрабатывать вызовы инструментов']
    },
    '11': {
        title: 'Заключение по медицинским утверждениям',
        description: 'Создайте граф агентов для анализа и проверки медицинских утверждений.',
        technologies: ['Граф агентов', 'Медицина', 'Анализ утверждений'],
        outcomes: ['Проектировать рабочие процессы агентов', 'Анализировать медицинские утверждения', 'Формировать заключения']
    },
    '12': {
        title: 'Проверка фактов с помощью ИИ',
        description: 'Реализуйте проверку клинических требований с помощью ИИ.',
        technologies: ['Проверка фактов', 'Клиническая область', 'Верификация'],
        outcomes: ['Проверять клиническую информацию', 'Создавать конвейер проверки фактов', 'Обрабатывать медицинские данные']
    },
    '13': {
        title: 'HyDE для клинических рекомендаций',
        description: 'Используйте эмбеддинги гипотетических документов с русскоязычными клиническими рекомендациями.',
        technologies: ['HyDE', 'Клинические рекомендации', 'Мультиязычность'],
        outcomes: ['Реализовывать HyDE', 'Находить клинические рекомендации', 'Обрабатывать русский текст']
    }
};

const ui = {
    colourTheme: isRussian ? 'Цветовая тема' : 'Colour theme',
    light: isRussian ? '☀️ Светлая' : '☀️ Light',
    dark: isRussian ? '☾ Тёмная' : '☾ Dark',
    close: isRussian ? 'Закрыть' : 'Close',
    closeLabel: isRussian ? 'Закрыть окно' : 'Close dialog',
    technologies: isRussian ? 'Технологии' : 'Technologies',
    outcomes: isRussian ? 'Результаты обучения' : 'Learning Outcomes',
    notebook: isRussian ? 'Ноутбук' : 'Notebook',
    openColab: isRussian ? 'Открыть в Colab' : 'Open in Colab',
    colabHint: isRussian ? 'Открыть в Colab:' : 'Open in Colab:',
    openColabArrow: isRussian ? 'Открыть в Colab →' : 'Open in Colab →',
    categories: isRussian ? {
        foundations: 'основы', agents: 'агенты', tools: 'инструменты', evaluation: 'оценка',
        retrieval: 'поиск', frameworks: 'фреймворки', patterns: 'шаблоны', applications: 'приложения'
    } : {}
};
const tr = (english, russian) => isRussian ? russian : english;
const passLabel = count => isRussian
    ? `${count} ${count === 1 ? 'проход' : 'прохода'}`
    : `${count} ${count === 1 ? 'pass' : 'passes'}`;

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initConnectionLines();
    initScrollEffects();
    initLessonCards();
    initThemeToggle();
    initModal();
    agentRender();
    if (document.getElementById('vllmGrid')) vllmRender();
    animateOnScroll();
    loadThemePreference();
});

// ============================================
// Navigation
// ============================================
function initNavigation() {
    // Smooth scroll for nav links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Only intercept in-page anchors; links to other pages (e.g. explainer/) navigate normally
            if (!link.getAttribute('href').startsWith('#')) return;
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.main-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state
                elements.navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                state.currentSection = targetId;
            }
        });
    });
    
    // Update nav on scroll
    window.addEventListener('scroll', () => {
        updateNavOnScroll();
        toggleBackToTop();
        animateOnScroll();
    });
}

function updateNavOnScroll() {
    const scrollPosition = window.scrollY + 100;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function toggleBackToTop() {
    if (window.scrollY > 500) {
        elements.backToTop.classList.add('visible');
    } else {
        elements.backToTop.classList.remove('visible');
    }
}

// ============================================
// Connection Lines Animation (Hero)
// ============================================
function initConnectionLines() {
    if (!elements.connectionLines) return;
    
    // Same centre coordinates (in % of .agent-network) as the .agent-* CSS rules
    const center = { x: 50, y: 50 };
    const nodes = [
        { x: 50, y: 12.9 },   // MCP
        { x: 85.3, y: 38.5 }, // RAG
        { x: 71.8, y: 80.1 }, // TAO
        { x: 28.2, y: 80.1 }, // HyDE
        { x: 14.7, y: 38.5 }  // Memory
    ];
    
    let lines = '';
    nodes.forEach((n, i) => {
        // spoke from the LLM core, then a ring segment to the next node
        lines += `<line class="connection-line" x1="${center.x}" y1="${center.y}" x2="${n.x}" y2="${n.y}" pathLength="100" style="animation-delay:${i * 0.15}s"/>`;
        const m = nodes[(i + 1) % nodes.length];
        lines += `<line class="connection-line ring" x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}" pathLength="100" style="animation-delay:${0.8 + i * 0.15}s"/>`;
    });
    
    elements.connectionLines.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`;
}

// Add CSS animation for lines
const lineStyle = document.createElement('style');
lineStyle.textContent = `
    @keyframes drawLine {
        from {
            width: 0%;
            opacity: 0;
        }
        to {
            width: 100%;
            opacity: 0.3;
        }
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes typewriter {
        from { width: 0; }
        to { width: 100%; }
    }
    
    .animate-line { animation: drawLine 1s ease-out forwards; }
`;
document.head.appendChild(lineStyle);

// ============================================
// Scroll Effects
// ============================================
function initScrollEffects() {
    // Add animation classes to elements as they come into view
    const animatedElements = document.querySelectorAll('.lesson-card, .concept-card, .demo-card, .roadmap-level, .stat');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

function animateOnScroll() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-visual');
    
    parallaxElements.forEach(element => {
        const speed = 0.1;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// ============================================
// Theme Toggle
// ============================================
function initThemeToggle() {
    // Segmented Light / Dark switch next to "View Repo"; same storage key as the explainer pages
    const actions = document.querySelector('.header-actions');
    if (!actions) return;
    const group = document.createElement('div');
    group.className = 'theme-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', ui.colourTheme);
    group.innerHTML = `<button type="button" data-theme-set="light">${ui.light}</button>` +
                      `<button type="button" data-theme-set="dark">${ui.dark}</button>`;
    actions.appendChild(group);
    group.querySelectorAll('button').forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet)));
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
}

function setTheme(theme) {
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked */ }
    document.documentElement.dataset.theme = theme;
    applyTheme();
}

function loadThemePreference() {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
    if (saved) document.documentElement.dataset.theme = saved;
    applyTheme();
}

function applyTheme() {
    // Colours come from CSS ([data-theme] or the OS preference); here we only sync state and the switch
    const explicit = document.documentElement.dataset.theme;
    state.isDarkMode = explicit ? explicit === 'dark' : !window.matchMedia('(prefers-color-scheme: light)').matches;
    document.querySelectorAll('.theme-switch button').forEach(b =>
        b.setAttribute('aria-pressed', String((b.dataset.themeSet === 'dark') === state.isDarkMode)));
}

// ============================================
// Modal
// ============================================
function initModal() {
    // Create modal container
    const modal = document.createElement('div');
    modal.id = 'lessonModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" role="dialog" aria-modal="true" aria-label="${ui.notebook}">
            <button class="modal-close" onclick="closeModal()" aria-label="${ui.closeLabel}">&times;</button>
            <div id="modalBody"></div>
        </div>
    `;
    
    // Add CSS for modal
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(5px);
        }
        
        .modal.active {
            display: flex;
        }
        
        .modal-content {
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: 1rem;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            padding: 2rem;
            animation: fadeIn 0.3s ease-out;
        }
        
        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            color: var(--text-secondary);
            font-size: 2rem;
            cursor: pointer;
            padding: 0.5rem;
            transition: color var(--transition-fast);
        }
        
        .modal-close:hover {
            color: var(--danger-color);
        }
        
        .modal h2 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            color: var(--text-primary);
        }
        
        .modal .tag {
            display: inline-block;
            margin-right: 0.5rem;
            margin-bottom: 0.5rem;
        }
        
        .modal-section {
            margin-bottom: 1.5rem;
        }
        
        .modal-section h3 {
            font-size: 1rem;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }
        
        .modal-section p,
        .modal-section ul {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.6;
        }
        
        .modal-section ul {
            padding-left: 1.25rem;
        }
        
        .modal-section li {
            margin-bottom: 0.25rem;
        }
        
        .modal-actions {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
            justify-content: flex-end;
        }
        
        @media (max-width: 480px) {
            .modal-content {
                width: 95%;
                padding: 1.5rem 1rem;
            }
            
            .modal-close {
                top: 0.5rem;
                right: 0.5rem;
                font-size: 1.5rem;
            }
        }
    `;
    document.head.appendChild(modalStyle);
    document.body.appendChild(modal);
}

function openModal(content) {
    const modal = document.getElementById('lessonModal');
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('lessonModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    const modal = document.getElementById('lessonModal');
    if (modal && e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ============================================
// Lesson Cards
// ============================================
function initLessonCards() {
    const cards = document.querySelectorAll('.lesson-card');
    
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't open modal if clicking on interactive elements
            if (e.target.closest('button, a')) return;
            
            const lesson = card.dataset.lesson;
            const category = card.dataset.category;
            const details = (isRussian ? lessonDetailsRu : lessonDetails)[lesson];
            
            if (details) {
                showLessonModal(lesson, category, details);
            } else {
                // Fallback toast
                showLessonInfo(lesson, category);
            }
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            const progressBar = card.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.width = '100%';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const progressBar = card.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.width = '0%';
            }
        });
    });
}

function showLessonModal(lesson, category, details) {
    const modalContent = `
        <h2>${tr('Lesson', 'Урок')} ${lesson}: ${details.title}</h2>
        <div class="lesson-tags" style="margin-bottom: 1rem;">
            <span class="tag tag-${category}">${ui.categories[category] || category}</span>
        </div>
        <p style="margin-bottom: 1.5rem;">${details.description}</p>
        
        <div class="modal-section">
            <h3>${ui.technologies}</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${details.technologies.map(tech => `<span class="tag tag-agents">${tech}</span>`).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3>${ui.outcomes}</h3>
            <ul>
                ${details.outcomes.map(outcome => `<li>${outcome}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>${ui.notebook}</h3>
            <p>${ui.colabHint} <code style="background: var(--bg-secondary); padding: 0.2rem 0.4rem; border-radius: 0.25rem;">lesson-${lesson}_*.ipynb</code></p>
        </div>
        
        <div class="modal-actions">
            <button class="btn btn-secondary" onclick="closeModal()">${ui.close}</button>
            <a href="https://colab.research.google.com/github/D2718281828nis/LLM_AI_agents/blob/main/lesson-${lesson}_*.ipynb" 
               class="btn btn-primary" target="_blank">
                ${ui.openColabArrow}
            </a>
        </div>
    `;
    
    openModal(modalContent);
}

function showLessonInfo(lesson, category) {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.className = 'lesson-toast';
    toast.innerHTML = `
        <div style="
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background: linear-gradient(135deg, #2563eb, #7c3aed);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            font-family: 'Inter', sans-serif;
        ">
            <strong>Lesson ${lesson}</strong> - ${category.toUpperCase()}
            <div style="font-size: 0.85rem; opacity: 0.9; margin-top: 0.25rem;">
                Click on "Open In Colab" in the notebook to run this lesson
            </div>
        </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// Concept Animations
// ============================================

function animateMCP() {
    if (state.mcpAnimating) return;
    state.mcpAnimating = true;
    
    const visual = document.getElementById('mcpVisual');
    visual.innerHTML = `
        <div style="
            display: flex;
            align-items: center;
            justify-content: space-around;
            height: 100%;
            padding: 0 1rem;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.75rem;
        ">
            <div style="
                background: rgba(124, 58, 237, 0.2);
                border: 1px solid #7c3aed;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                min-width: 70px;
                animation: fadeIn 0.5s ease-out;
            ">
                <div style="color: #7c3aed; font-weight: bold;">LLM</div>
                <div style="color: white; font-size: 0.65rem;">${tr('Agent', 'Агент')}</div>
            </div>
            <div style="color: #94a3b8;">&rarr;</div>
            <div style="
                background: rgba(6, 182, 212, 0.2);
                border: 1px solid #06b6d4;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                min-width: 70px;
                animation: fadeIn 0.5s ease-out 0.1s both;
            ">
                <div style="color: #06b6d4; font-weight: bold;">MCP</div>
                <div style="color: white; font-size: 0.65rem;">${tr('Server', 'Сервер')}</div>
            </div>
            <div style="color: #94a3b8;">&rarr;</div>
            <div style="
                background: rgba(34, 197, 94, 0.2);
                border: 1px solid #10b981;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                min-width: 70px;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                <div style="color: #10b981; font-weight: bold;">${tr('Tool', 'Инструмент')}</div>
                <div style="color: white; font-size: 0.65rem;">${tr('Function', 'Функция')}</div>
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.3s both;
        ">
            ${tr('Standardized Tool Interface', 'Стандартизированный интерфейс инструментов')}
        </div>
    `;
    
    setTimeout(() => {
        state.mcpAnimating = false;
    }, 1000);
}

function animateHyDE() {
    if (state.hydeAnimating) return;
    state.hydeAnimating = true;
    
    const visual = document.getElementById('hydeVisual');
    visual.innerHTML = `
        <div style="
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.5rem;
            height: 100%;
            padding: 0.5rem;
        ">
            <div style="
                background: rgba(124, 58, 237, 0.1);
                border: 1px solid #7c3aed;
                border-radius: 0.25rem;
                padding: 0.5rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out;
            ">
                <div style="color: #7c3aed; font-size: 0.7rem;">${tr('User Query', 'Запрос пользователя')}</div>
                <div style="color: white; font-size: 0.6rem; margin-top: 0.25rem;">${tr('"What causes diabetes?"', '«Что вызывает диабет?»')}</div>
            </div>
            <div style="
                background: rgba(6, 182, 212, 0.1);
                border: 1px solid #06b6d4;
                border-radius: 0.25rem;
                padding: 0.5rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                <div style="color: #06b6d4; font-size: 0.7rem;">HyDE</div>
                <div style="color: white; font-size: 0.6rem; margin-top: 0.25rem;">${tr('Generated Doc', 'Созданный документ')}</div>
            </div>
            <div style="
                grid-column: span 2;
                background: rgba(34, 197, 94, 0.1);
                border: 1px solid #10b981;
                border-radius: 0.25rem;
                padding: 0.5rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.4s both;
            ">
                <div style="color: #10b981; font-size: 0.7rem;">${tr('Vector DB', 'Векторная БД')}</div>
                <div style="color: white; font-size: 0.6rem; margin-top: 0.25rem;">${tr('Retrieve Similar', 'Поиск похожих')}</div>
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.5s both;
        ">
            ${tr('Query → Generate → Embed → Retrieve', 'Запрос → генерация → эмбеддинг → поиск')}
        </div>
    `;
    
    setTimeout(() => {
        state.hydeAnimating = false;
    }, 1000);
}

function animateTAO() {
    if (state.taoAnimating) return;
    state.taoAnimating = true;
    
    const visual = document.getElementById('taoVisual');
    visual.innerHTML = `
        <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            position: relative;
        ">
            <div style="
                width: 60%;
                height: 60%;
                border: 2px solid #f97316;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.5s ease-out;
                position: relative;
            ">
                <div style="
                    width: 80%;
                    height: 80%;
                    border: 1px solid rgba(251, 146, 60, 0.5);
                    border-radius: 50%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    animation: pulse 2s infinite 0.5s;
                ">
                    <div style="color: #f97316; font-size: 0.65rem; font-weight: bold;">${tr('THINK', 'МЫСЛЬ')}</div>
                    <div style="color: #f97316; font-size: 0.65rem; font-weight: bold;">${tr('ACT', 'ДЕЙСТВИЕ')}</div>
                    <div style="color: #f97316; font-size: 0.65rem; font-weight: bold;">${tr('OBSERVE', 'НАБЛЮДЕНИЕ')}</div>
                </div>
            </div>
            <div style="
                position: absolute;
                top: -10px;
                left: 50%;
                transform: translateX(-50%);
                color: #f97316;
                font-size: 0.8rem;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                ${tr('Loop', 'Цикл')}
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.3s both;
        ">
            ${tr('Iterative Problem Solving', 'Итеративное решение задач')}
        </div>
    `;
    
    setTimeout(() => {
        state.taoAnimating = false;
    }, 1000);
}

function animateRAG() {
    if (state.ragAnimating) return;
    state.ragAnimating = true;
    
    const visual = document.getElementById('ragVisual');
    visual.innerHTML = `
        <div style="
            display: flex;
            align-items: center;
            justify-content: space-around;
            height: 100%;
            padding: 0 1rem;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.7rem;
        ">
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out;
            ">
                <div style="
                    background: rgba(251, 146, 60, 0.2);
                    border: 1px solid #f97316;
                    padding: 0.3rem 0.5rem;
                    border-radius: 0.2rem;
                    color: #f97316;
                ">${tr('Query', 'Запрос')}</div>
                <div style="color: #94a3b8; margin-top: 0.25rem;">&darr;</div>
            </div>
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.1s both;
            ">
                <div style="
                    background: rgba(6, 182, 212, 0.2);
                    border: 1px solid #06b6d4;
                    padding: 0.3rem 0.5rem;
                    border-radius: 0.2rem;
                    color: #06b6d4;
                ">${tr('Retriever', 'Поисковик')}</div>
                <div style="color: #94a3b8; margin-top: 0.25rem;">&darr;</div>
            </div>
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                <div style="
                    background: rgba(34, 197, 94, 0.2);
                    border: 1px solid #10b981;
                    padding: 0.3rem 0.5rem;
                    border-radius: 0.2rem;
                    color: #10b981;
                ">${tr('Docs', 'Документы')}</div>
                <div style="color: #94a3b8; margin-top: 0.25rem;">&darr;</div>
            </div>
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.3s both;
            ">
                <div style="
                    background: rgba(124, 58, 237, 0.2);
                    border: 1px solid #7c3aed;
                    padding: 0.3rem 0.5rem;
                    border-radius: 0.2rem;
                    color: #7c3aed;
                ">LLM</div>
                <div style="color: #94a3b8; margin-top: 0.25rem;">&darr;</div>
            </div>
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                animation: fadeIn 0.5s ease-out 0.4s both;
            ">
                <div style="
                    background: rgba(236, 72, 153, 0.2);
                    border: 1px solid #ec4899;
                    padding: 0.3rem 0.5rem;
                    border-radius: 0.2rem;
                    color: #ec4899;
                ">${tr('Answer', 'Ответ')}</div>
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.5s both;
        ">
            ${tr('Query → Retrieve → Generate', 'Запрос → поиск → генерация')}
        </div>
    `;
    
    setTimeout(() => {
        state.ragAnimating = false;
    }, 1000);
}

function animateDSPy() {
    if (state.dspyAnimating) return;
    state.dspyAnimating = false;
    
    const visual = document.getElementById('dspyVisual');
    visual.innerHTML = `
        <div style="
            display: flex;
            flex-direction: column;
            align-items: center;
            height: 100%;
            justify-content: center;
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.65rem;
        ">
            <div style="
                background: rgba(168, 85, 247, 0.1);
                border: 1px solid #a78bfa;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                animation: fadeIn 0.5s ease-out;
            ">
                <div style="color: #a78bfa;">${tr('Program', 'Программа')}</div>
                <div style="color: white; font-size: 0.6rem;">${tr('with LM', 'с языковой моделью')}</div>
            </div>
            <div style="color: #94a3b8; margin: 0.25rem 0;">&darr;</div>
            <div style="
                background: rgba(37, 99, 235, 0.1);
                border: 1px solid #3b82f6;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                <div style="color: #3b82f6;">${tr('Optimize', 'Оптимизация')}</div>
                <div style="color: white; font-size: 0.6rem;">${tr('Automatically', 'Автоматически')}</div>
            </div>
            <div style="color: #94a3b8; margin: 0.25rem 0;">&darr;</div>
            <div style="
                background: rgba(34, 197, 94, 0.1);
                border: 1px solid #10b981;
                padding: 0.5rem;
                border-radius: 0.25rem;
                text-align: center;
                animation: fadeIn 0.5s ease-out 0.4s both;
            ">
                <div style="color: #10b981;">${tr('Execute', 'Выполнение')}</div>
                <div style="color: white; font-size: 0.6rem;">${tr('Pipeline', 'Конвейер')}</div>
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.5s both;
        ">
            ${tr('Code → Optimize → Run', 'Код → оптимизация → запуск')}
        </div>
    `;
    
    setTimeout(() => {
        state.dspyAnimating = false;
    }, 1000);
}

function animateMultiAgent() {
    if (state.multiagentAnimating) return;
    state.multiagentAnimating = true;
    
    const visual = document.getElementById('multiagentVisual');
    visual.innerHTML = `
        <div style="
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.5rem;
            height: 100%;
            padding: 0.5rem;
        ">
            <div style="
                background: rgba(124, 58, 237, 0.2);
                border: 1px solid #7c3aed;
                border-radius: 0.25rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.5s ease-out;
            ">
                <div style="color: #7c3aed; font-size: 0.65rem;">${tr('Coordinator', 'Координатор')}</div>
            </div>
            <div style="
                background: rgba(37, 99, 235, 0.2);
                border: 1px solid #2563eb;
                border-radius: 0.25rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.5s ease-out 0.1s both;
            ">
                <div style="color: #2563eb; font-size: 0.65rem;">${tr('Worker 1', 'Исполнитель 1')}</div>
            </div>
            <div style="
                background: rgba(34, 197, 94, 0.2);
                border: 1px solid #10b981;
                border-radius: 0.25rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.5s ease-out 0.2s both;
            ">
                <div style="color: #10b981; font-size: 0.65rem;">${tr('Worker 2', 'Исполнитель 2')}</div>
            </div>
            <div style="
                grid-column: span 3;
                background: rgba(251, 146, 60, 0.1);
                border: 1px solid #f97316;
                border-radius: 0.25rem;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.5s ease-out 0.3s both;
            ">
                <div style="color: #f97316; font-size: 0.65rem;">${tr('Critic', 'Критик')}</div>
            </div>
        </div>
        <div style="
            margin-top: 0.5rem;
            font-size: 0.65rem;
            color: var(--text-muted);
            text-align: center;
            animation: fadeIn 0.5s ease-out 0.4s both;
        ">
            ${tr('Distribute → Execute → Validate', 'Распределение → выполнение → проверка')}
        </div>
    `;
    
    setTimeout(() => {
        state.multiagentAnimating = false;
    }, 1000);
}

// ============================================
// What Is an AI Agent: loop explorer
// ============================================
const agentLoopState = { step: 0, timer: null };

// `parts` are the data-agent-part values highlighted at each step; `memory` is how many entries are stored by then.
const agentMemoryEntries = [
    tr('goal: which city is warmer?', 'цель: где теплее?'),
    tr('Paris: 18 °C', 'Париж: 18 °C'),
    tr('Rome: 24 °C', 'Рим: 24 °C')
];
const agentLoopSteps = [
    { parts: ['user'], memory: 0,
        title: tr('The user sets a goal', 'Пользователь ставит цель'),
        text: tr('The goal says what to achieve, not how. Press Play or Next step to follow the agent.', 'Цель говорит, чего достичь, но не как. Нажмите «Запуск» или «Следующий шаг», чтобы проследить работу агента.') },
    { parts: ['goal', 'observe'], memory: 1,
        title: tr('Observe: read the goal', 'Наблюдение: прочитать цель'),
        text: tr('The question becomes text in the context and is stored in memory.', 'Вопрос становится текстом в контексте и сохраняется в памяти.') },
    { parts: ['observe-plan', 'plan', 'memory', 'memory-link'], memory: 1,
        title: tr('Plan: two forecasts are needed', 'Планирование: нужны два прогноза'),
        text: tr('The LLM breaks the goal into steps and decides to start with Paris. No developer scripted this order.', 'LLM разбивает цель на шаги и решает начать с Парижа. Этот порядок не задан разработчиком.') },
    { parts: ['plan-act', 'act', 'act-env', 'env'], memory: 1,
        title: tr('Act: get_forecast("Paris")', 'Действие: get_forecast("Париж")'),
        text: tr('The LLM only writes the tool call. The harness runs the call against the weather API.', 'LLM только пишет вызов инструмента. Выполняет его обвязка (harness), обращаясь к API погоды.') },
    { parts: ['env', 'env-observe', 'observe'], memory: 2,
        title: tr('Observe: Paris, 18 °C', 'Наблюдение: Париж, 18 °C'),
        text: tr('The tool result comes back as a new observation and is added to memory.', 'Результат инструмента возвращается как новое наблюдение и попадает в память.') },
    { parts: ['observe-plan', 'plan', 'memory', 'memory-link'], memory: 2,
        title: tr('Plan: Rome is still missing', 'Планирование: не хватает Рима'),
        text: tr('The LLM compares memory with the goal, sees a gap, and chooses another loop.', 'LLM сверяет память с целью, видит пробел и выбирает ещё один виток цикла.') },
    { parts: ['plan-act', 'act', 'act-env', 'env'], memory: 2,
        title: tr('Act: get_forecast("Rome")', 'Действие: get_forecast("Рим")'),
        text: tr('Same tool, new argument, chosen from what the agent has learned so far.', 'Тот же инструмент, но новый аргумент: он выбран по тому, что агент уже узнал.') },
    { parts: ['env', 'env-observe', 'observe'], memory: 3,
        title: tr('Observe: Rome, 24 °C', 'Наблюдение: Рим, 24 °C'),
        text: tr('Memory now holds both forecasts.', 'Теперь в памяти есть оба прогноза.') },
    { parts: ['observe-plan', 'plan', 'memory', 'memory-link'], memory: 3,
        title: tr('Plan: the goal can be met', 'Планирование: цель достижима'),
        text: tr('Nothing is missing, so the LLM decides to stop. Choosing when to stop is part of its autonomy.', 'Все данные есть, и LLM решает остановиться. Выбор момента остановки — часть автономности.') },
    { parts: ['plan', 'answer', 'user'], memory: 3,
        title: tr('Answer: Rome, by 6 °C', 'Ответ: в Риме, на 6 °C'),
        text: tr('The loop ran twice because the task needed it. A different question would take a different route.', 'Цикл прошёл дважды, потому что этого требовала задача. Другой вопрос потребовал бы другого маршрута.') }
];

function agentRender() {
    const current = agentLoopSteps[agentLoopState.step];
    document.querySelectorAll('[data-agent-part]').forEach(node => {
        node.classList.toggle('is-active', current.parts.includes(node.dataset.agentPart));
    });
    const entries = current.memory ? agentMemoryEntries.slice(0, current.memory) : [tr('Empty', 'Пусто')];
    document.getElementById('agentMemoryLog').replaceChildren(...entries.map(entry => {
        const item = document.createElement('li');
        item.textContent = entry;
        return item;
    }));
    document.getElementById('agentStepCounter').textContent = `${agentLoopState.step + 1} / ${agentLoopSteps.length}`;
    document.getElementById('agentStepTitle').textContent = current.title;
    document.getElementById('agentStepDescription').textContent = current.text;
}

function agentStop() {
    clearInterval(agentLoopState.timer);
    agentLoopState.timer = null;
    const finished = agentLoopState.step === agentLoopSteps.length - 1;
    document.getElementById('agentPlayButton').textContent = finished
        ? tr('Play again', 'Запустить снова')
        : tr('Play', 'Запуск');
}

function agentAdvance() {
    if (agentLoopState.step < agentLoopSteps.length - 1) agentLoopState.step += 1;
    agentRender();
    if (agentLoopState.step === agentLoopSteps.length - 1) agentStop();
}

function agentNextStep() {
    agentStop();
    agentAdvance();
}

function agentPlay() {
    if (agentLoopState.timer) {
        agentStop();
        return;
    }
    if (agentLoopState.step === agentLoopSteps.length - 1) agentLoopState.step = 0;
    agentLoopState.timer = setInterval(agentAdvance, 2600);
    document.getElementById('agentPlayButton').textContent = tr('Pause', 'Пауза');
    agentAdvance();
}

function agentReset() {
    agentLoopState.step = 0;
    agentStop();
    agentRender();
}

// ============================================
// Looped LLM / OrbitLM Explorer
// ============================================
const orbitExplorerState = {
    step: 0,
    passes: 4,
    timer: null,
    isPlaying: false
};

function orbitSteps() {
    const steps = [{
        kind: 'input',
        pass: 0,
        title: tr('Token embedding', 'Эмбеддинг токена'),
        description: tr(
            'The prompt is tokenized and mapped to vectors. Press Play or Next step to follow the representation.',
            'Промпт разбивается на токены и преобразуется в векторы. Нажмите «Запуск» или «Следующий шаг», чтобы проследить путь представления.'
        )
    }];

    for (let pass = 1; pass <= orbitExplorerState.passes; pass += 1) {
        steps.push({
            kind: 'shared',
            pass,
            title: tr(`Pass ${pass}: the same 24-layer stack`, `Проход ${pass}: тот же стек из 24 слоев`),
            description: tr(
                `The shared weights transform h${pass - 1} into h${pass}. No new layer stack is loaded: OrbitLM reuses the same W shared to refine the representation.`,
                `Общие веса преобразуют h${pass - 1} в h${pass}. Новый стек слоев не загружается: OrbitLM повторно использует одни и те же W shared для уточнения представления.`
            )
        });
        const isFinalPass = pass === orbitExplorerState.passes;
        steps.push({
            kind: isFinalPass ? 'exit' : 'loop',
            pass,
            title: isFinalPass
                ? tr(`Pass ${pass}: exit to the LM head`, `Проход ${pass}: выход в голову LM`)
                : tr(`Pass ${pass}: loop back`, `Проход ${pass}: возврат в цикл`),
            description: isFinalPass
                ? tr(
                    'The selected compute budget is reached. This representation is projected to vocabulary logits and the next token is sampled.',
                    'Выбранный вычислительный бюджет исчерпан. Представление проецируется в логиты словаря, после чего выбирается следующий токен.'
                )
                : tr(
                    'Another pass is requested. In adaptive generation the exit gate can stop earlier; in this fixed-budget demo we continue until the selected exit_at_step.',
                    'Запрошен еще один проход. При адаптивной генерации выходной gate может остановиться раньше; в этом демо с фиксированным бюджетом продолжаем до выбранного exit_at_step.'
                )
        });
    }

    steps.push({
        kind: 'output',
        pass: orbitExplorerState.passes,
        title: tr('Next-token prediction', 'Предсказание следующего токена'),
        description: tr(
            'The LM head produces a probability distribution and sampling selects the next token. The autoregressive process then repeats for the following token.',
            'Голова LM формирует распределение вероятностей, из которого выбирается следующий токен. Затем авторегрессионный процесс повторяется для следующего токена.'
        )
    });
    return steps;
}

function orbitStopPlayback(label = tr('Play', 'Запуск')) {
    if (orbitExplorerState.timer) {
        clearInterval(orbitExplorerState.timer);
        orbitExplorerState.timer = null;
    }
    orbitExplorerState.isPlaying = false;
    const button = document.getElementById('orbitPlayButton');
    if (button) button.textContent = label;
}

function orbitRender() {
    const steps = orbitSteps();
    const current = steps[orbitExplorerState.step];
    const root = document.getElementById('orbit');
    if (!root || !current) return;

    root.querySelectorAll('.orbit-svg-node, .orbit-flow-path').forEach(node => {
        node.classList.remove('is-active', 'is-complete');
    });
    root.querySelectorAll('[data-orbit-pass]').forEach(node => {
        const pass = Number(node.dataset.orbitPass);
        node.classList.toggle('is-skipped', pass > orbitExplorerState.passes);
        node.classList.toggle('is-complete', current.kind === 'output' || pass < current.pass);
        node.classList.toggle('is-active', current.kind !== 'output' && pass === current.pass);
    });

    const setState = (id, className) => {
        const node = document.getElementById(id);
        if (node) node.classList.add(className);
    };

    if (current.kind === 'input') {
        setState('orbitInputNode', 'is-active');
        setState('orbitInputPath', 'is-active');
    } else {
        setState('orbitInputNode', 'is-complete');
    }

    if (current.kind === 'shared') {
        setState('orbitSharedNode', 'is-active');
        setState('orbitInputPath', 'is-active');
    } else if (current.pass > 0) {
        setState('orbitSharedNode', 'is-complete');
    }

    if (current.kind === 'loop' || current.kind === 'exit') {
        setState('orbitGateNode', 'is-active');
        setState('orbitSharedGatePath', 'is-active');
    }
    if (current.kind === 'loop') setState('orbitLoopPath', 'is-active');
    if (current.kind === 'exit') setState('orbitOutputPath', 'is-active');
    if (current.kind === 'output') {
        setState('orbitGateNode', 'is-complete');
        setState('orbitOutputNode', 'is-active');
        setState('orbitOutputPath', 'is-active');
    }

    document.getElementById('orbitSharedPass').textContent = `${tr('Pass', 'Проход')} ${current.pass} / ${orbitExplorerState.passes}`;
    document.getElementById('orbitGateDecision').textContent = isRussian ? {
        input: 'ожидание прохода',
        shared: 'оценка готовности',
        loop: 'продолжить → те же веса',
        exit: 'стоп → вывод',
        output: 'токен сгенерирован'
    }[current.kind] : {
        input: 'waiting for pass',
        shared: 'scoring readiness',
        loop: 'continue → same weights',
        exit: 'stop → read out',
        output: 'token emitted'
    }[current.kind];
    document.getElementById('orbitStepTitle').textContent = current.title;
    document.getElementById('orbitStepDescription').textContent = current.description;
}

function orbitNextStep() {
    const steps = orbitSteps();
    if (orbitExplorerState.step >= steps.length - 1) {
        orbitStopPlayback(tr('Play again', 'Запустить снова'));
        return;
    }
    orbitExplorerState.step += 1;
    orbitRender();
    if (orbitExplorerState.step >= steps.length - 1) orbitStopPlayback(tr('Play again', 'Запустить снова'));
}

function orbitPlay() {
    if (orbitExplorerState.isPlaying) {
        orbitStopPlayback();
        return;
    }
    if (orbitExplorerState.step >= orbitSteps().length - 1) orbitExplorerState.step = 0;
    orbitExplorerState.isPlaying = true;
    document.getElementById('orbitPlayButton').textContent = tr('Pause', 'Пауза');
    orbitNextStep();
    if (!orbitExplorerState.isPlaying) return;
    orbitExplorerState.timer = setInterval(orbitNextStep, 1300);
}

function orbitSetPasses(value) {
    orbitExplorerState.passes = Number(value);
    document.getElementById('orbitPassValue').textContent = passLabel(Number(value));
    document.getElementById('orbitExitStep').textContent = String(Number(value) - 1);
    orbitReset();
}

function orbitReset() {
    orbitStopPlayback();
    orbitExplorerState.step = 0;
    orbitRender();
}

// ============================================
// Demo Simulations
// ============================================

// User input is interpolated into innerHTML below, so it must be escaped
function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function runMCPDemo() {
    const query = document.getElementById('mcpQuery').value || tr('What\'s the weather in Paris?', 'Какая погода в Париже?');
    const output = document.getElementById('mcpOutput');
    const labels = isRussian
        ? ['Запрос', 'Анализ LLM', 'Выбранный инструмент', 'Вызов инструмента', 'Результат', 'Итоговый ответ']
        : ['Query', 'LLM Analysis', 'Tool Selected', 'Tool Call', 'Result', 'Final Answer'];
    
    output.innerHTML = `
        <p class="demo-result">
            <span class="highlight">${labels[0]}:</span> "${escapeHTML(query)}"
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[1]}:</span> ${tr('User is asking for weather information', 'Пользователь запрашивает информацию о погоде')}
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[2]}:</span> weather_api
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[3]}:</span> weather_api(location="Paris")
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[4]}:</span> {"temperature": 22, "condition": "sunny", "location": "Paris"}
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[5]}:</span> ${tr('The weather in Paris is currently 22°C and sunny.', 'Сейчас в Париже 22°C и солнечно.')}
        </p>
    `;
}

function runHyDEDemo() {
    const query = document.getElementById('hydeQuery').value || tr('treatment for type 2 diabetes', 'лечение диабета 2 типа');
    const output = document.getElementById('hydeOutput');
    const labels = isRussian
        ? ['Запрос пользователя', 'Генерация HyDE', 'Эмбеддинг', 'Поиск']
        : ['User Query', 'HyDE Generation', 'Embedding', 'Retrieval'];
    const documentText = tr(
        'Type 2 diabetes treatment includes lifestyle modifications such as diet changes, increased physical activity, and weight management. Medications like metformin, sulfonylureas, and insulin therapy may be prescribed. Regular blood glucose monitoring and HbA1c testing are essential for managing the condition effectively.',
        'Лечение диабета 2 типа включает изменение образа жизни: коррекцию питания, увеличение физической активности и контроль веса. Могут назначаться метформин, производные сульфонилмочевины и инсулинотерапия. Для эффективного контроля заболевания необходимы регулярный мониторинг глюкозы крови и анализ HbA1c.'
    );
    
    output.innerHTML = `
        <p class="demo-result">
            <span class="highlight">${labels[0]}:</span> "${escapeHTML(query)}"
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[1]}:</span> ${tr('LLM creates a hypothetical comprehensive answer...', 'LLM создает развернутый гипотетический ответ...')}
        </p>
        <p class="demo-result" style="margin-top: 0.5rem; background: rgba(6, 182, 212, 0.1); padding: 0.5rem; border-radius: 0.25rem;">
            <em>"${documentText}"</em>
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[2]}:</span> ${tr('Generated document → Vector embedding', 'Сгенерированный документ → векторный эмбеддинг')}
        </p>
        <p class="demo-result" style="margin-top: 0.5rem;">
            <span class="highlight">${labels[3]}:</span> ${tr('Found 3 relevant medical guidelines with high similarity scores', 'Найдены 3 релевантные медицинские рекомендации с высокой семантической близостью')}
        </p>
    `;
}

function runTAODemo() {
    const goal = document.getElementById('taoGoal').value || tr('Find the capital of France', 'Назови столицу Франции');
    const output = document.getElementById('taoOutput');
    
    // Clear previous iterations
    output.innerHTML = '';
    
    // Simulate TAO loop with multiple iterations
    const iterations = isRussian ? [
        { type: 'МЫСЛЬ', content: 'Пользователь хочет узнать столицу Франции. Нужно найти эту информацию в базе знаний.' },
        { type: 'ДЕЙСТВИЕ', content: 'Запрос к внутренним знаниям: «Какая столица Франции?»' },
        { type: 'НАБЛЮДЕНИЕ', content: 'Получено: «Столица Франции — Париж». Уверенность: 99,9%' },
        { type: 'МЫСЛЬ', content: 'Информация ясна и достоверна. Можно дать итоговый ответ.' },
        { type: 'ДЕЙСТВИЕ', content: 'Подготовка итогового ответа...' }
    ] : [
        { type: 'THINK', content: 'The user wants to know the capital of France. I need to recall this information from my knowledge base.' },
        { type: 'ACT', content: 'Querying internal knowledge: "What is the capital of France?"' },
        { type: 'OBSERVE', content: 'Retrieved: "The capital of France is Paris." Confidence: 99.9%' },
        { type: 'THINK', content: 'The information is clear and confident. I should provide this as the final answer.' },
        { type: 'ACT', content: 'Preparing final response...' }
    ];
    
    iterations.forEach((iter, index) => {
        setTimeout(() => {
            const iterElement = document.createElement('div');
            iterElement.className = 'tao-iteration';
            iterElement.innerHTML = `
                <div class="iteration-type">${iter.type}</div>
                <div style="color: var(--text-secondary); font-size: 0.85rem;">${iter.content}</div>
            `;
            output.appendChild(iterElement);
            
            // Scroll to bottom
            output.scrollTop = output.scrollHeight;
        }, index * 800);
    });
    
    // Final answer
    setTimeout(() => {
        const finalElement = document.createElement('div');
        finalElement.style = `
            margin-top: 1rem;
            padding: 1rem;
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid #10b981;
            border-radius: 0.5rem;
            text-align: center;
            color: #10b981;
            font-weight: 600;
        `;
        finalElement.innerHTML = `&#10003; ${tr('Answer: The capital of France is Paris.', 'Ответ: столица Франции — Париж.')}`;
        output.appendChild(finalElement);
        output.scrollTop = output.scrollHeight;
    }, iterations.length * 800);
}

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// Export for potential module use
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initConnectionLines,
        initScrollEffects,
        initLessonCards,
        animateMCP,
        animateHyDE,
        animateTAO,
        animateRAG,
        animateDSPy,
        animateMultiAgent,
        runMCPDemo,
        runHyDEDemo,
        runTAODemo
    };
}

// ============================================
// vLLM: KV-cache serving simulator
// ============================================
// Toy model, not a benchmark. Sizes are in KV blocks (1 block = 16 tokens).
// One tick = one engine step: every decoding request emits one block of tokens,
// every prefilling request processes up to VLLM_PREFILL_RATE prompt blocks.
const VLLM_BLOCKS = 48;
const VLLM_BLOCK_TOKENS = 16;
const VLLM_PREFILL_RATE = 4;

// `prefix`: cache entries whose blocks this prompt starts with (longest valid one is reused).
// `share`: entry published once the prompt is prefilled (e.g. the common system prompt).
// `after` + `delay`: the request is sent only after those requests finish (a tool call runs in between).
function vllmAgentRequest(user, call, arrive) {
    const prompts = [7, 10, 13];
    const outs = [1, 1, 3];
    const id = `${user}${call}`;
    const prev = `${user}${call - 1}`;
    return {
        id,
        label: tr(`User ${user} · call ${call}`, `Польз. ${user} · вызов ${call}`),
        arrive,
        after: call > 1 ? [prev] : [],
        delay: 1,
        prompt: prompts[call - 1],
        out: outs[call - 1],
        prefix: call > 1 ? [{ key: prev, blocks: prompts[call - 2] + outs[call - 2] }, { key: 'sys', blocks: 6 }] : [{ key: 'sys', blocks: 6 }],
        share: { key: 'sys', blocks: 6 }
    };
}

const vllmWorkloads = {
    agent: {
        requests: [
            vllmAgentRequest('A', 1, 0), vllmAgentRequest('A', 2, 0), vllmAgentRequest('A', 3, 0),
            vllmAgentRequest('B', 1, 1), vllmAgentRequest('B', 2, 0), vllmAgentRequest('B', 3, 0),
            vllmAgentRequest('C', 1, 3), vllmAgentRequest('C', 2, 0), vllmAgentRequest('C', 3, 0)
        ]
    },
    multi: {
        requests: [
            { id: 'K', label: tr('Coordinator: plan', 'Координатор: план'), arrive: 0, after: [], delay: 0, prompt: 8, out: 2, prefix: [{ key: 'sys', blocks: 6 }], share: { key: 'sys', blocks: 6 } },
            ...[['W1', tr('Researcher', 'Исследователь'), 3], ['W2', tr('Critic', 'Критик'), 6], ['W3', tr('Fact-checker', 'Фактчекер'), 2], ['W4', tr('Editor', 'Редактор'), 5]]
                .map(([id, label, out]) => ({ id, label, arrive: 0, after: ['K'], delay: 0, prompt: 10, out, prefix: [{ key: 'K', blocks: 10 }, { key: 'sys', blocks: 6 }], share: { key: 'sys', blocks: 6 } })),
            { id: 'F', label: tr('Coordinator: verdict', 'Координатор: вердикт'), arrive: 0, after: ['W1', 'W2', 'W3', 'W4'], delay: 0, prompt: 14, out: 2, prefix: [{ key: 'K', blocks: 10 }, { key: 'sys', blocks: 6 }], share: { key: 'sys', blocks: 6 } }
        ]
    },
    score: {
        requests: [3, 2, 4, 3, 2, 4, 3, 2, 3, 4].map((answer, i) => ({
            id: `S${i + 1}`,
            label: tr(`Score answer ${i + 1}`, `Оценка ответа ${i + 1}`),
            // The first request warms the cache; the other nine follow one step later.
            arrive: i === 0 ? 0 : 2, after: [], delay: 0,
            prompt: 4 + answer, out: 1,
            prefix: [{ key: 'rubric', blocks: 4 }], share: { key: 'rubric', blocks: 4 }
        }))
    }
};
// The naive server reserves room for max_tokens up front, whatever the model ends up writing.
const VLLM_MAX_OUT = 8;
// vLLM places pages wherever there is room: a fixed shuffled order makes that visible.
const vllmPageOrder = Array.from({ length: VLLM_BLOCKS }, (_, i) => (i * 29 + 7) % VLLM_BLOCKS);

function vllmSimulate(workloadKey, paged) {
    const specs = vllmWorkloads[workloadKey].requests;
    const reqs = specs.map((spec, index) => ({ ...spec, index, state: 'queued', cells: [], prefilled: 0, reused: 0, gen: 0, doneAt: null }));
    const byId = Object.fromEntries(reqs.map(r => [r.id, r]));
    // cell: { owner, kind: 'prompt'|'output'|'reserved', ref, entries:Set, used }
    const cells = Array.from({ length: VLLM_BLOCKS }, () => null);
    const cache = new Map(); // key -> array of cell indices
    const frames = [];
    const stats = { computed: 0, reused: 0, peak: 0, wasteSum: 0, wasteTicks: 0, preempted: 0 };
    let batchOpen = false; // naive static batching: a batch runs until all its members finish

    const entryValid = key => cache.has(key) && cache.get(key).every(c => cells[c] && cells[c].entries.has(key));
    const freeCells = () => vllmPageOrder.filter(c => !cells[c]);
    const evictable = () => cells.map((cell, c) => ({ cell, c })).filter(x => x.cell && x.cell.ref === 0).sort((a, b) => a.cell.used - b.cell.used);

    function release(c) {
        const cell = cells[c];
        cell.ref -= 1;
        if (cell.ref <= 0) {
            cell.ref = 0;
            if (!paged || ![...cell.entries].some(entryValid)) cells[c] = null;
        }
    }

    function takeCells(n, t, events) {
        let free = freeCells();
        if (free.length < n && paged) {
            for (const { c } of evictable()) {
                if (free.length >= n) break;
                cells[c].entries.forEach(key => cache.delete(key));
                cells[c] = null;
                free = freeCells();
                events.evicted = true;
            }
        }
        return free.length >= n ? free.slice(0, n) : null;
    }

    function contiguous(n) {
        for (let start = 0; start + n <= VLLM_BLOCKS; start++) {
            let ok = true;
            for (let c = start; c < start + n; c++) if (cells[c]) { ok = false; break; }
            if (ok) return Array.from({ length: n }, (_, i) => start + i);
        }
        return null;
    }

    function snapshot(t, events) {
        let used = 0, reserved = 0, cached = 0;
        const view = cells.map(cell => {
            if (!cell) return { s: 'free' };
            if (cell.kind === 'reserved') { reserved++; return { s: 'reserved', o: cell.owner }; }
            if (cell.ref === 0) { cached++; return { s: 'cached', o: cell.owner }; }
            used++;
            return { s: cell.ref > 1 ? 'shared' : cell.kind, o: cell.owner };
        });
        frames.push({
            t, cells: view, events,
            reqs: reqs.map(r => ({ state: r.state, prefilled: r.prefilled, reused: r.reused, gen: r.gen })),
            mem: { used, reserved, cached, free: VLLM_BLOCKS - used - reserved - cached },
            stats: { ...stats }
        });
    }

    snapshot(0, []);
    for (let t = 0; t < 200; t++) {
        const events = [];
        const ready = r => r.state === 'queued' && t >= r.arrive && r.after.every(id => byId[id].state === 'done' && t >= byId[id].doneAt + r.delay);
        const running = () => reqs.filter(r => r.state === 'prefill' || r.state === 'decode' || r.state === 'finished');

        // 1. Scheduling
        if (paged) {
            for (const r of reqs.filter(ready)) {
                const hit = r.prefix.find(p => entryValid(p.key) && cache.get(p.key).length >= p.blocks);
                const reusedCells = hit ? cache.get(hit.key).slice(0, hit.blocks) : [];
                reusedCells.forEach(c => { cells[c].ref += 1; cells[c].used = t; });
                const fresh = takeCells(r.prompt - reusedCells.length, t, events);
                if (!fresh) { reusedCells.forEach(release); break; }
                fresh.forEach(c => { cells[c] = { owner: r.index, kind: 'prompt', ref: 1, entries: new Set(), used: t }; });
                r.cells = [...reusedCells, ...fresh];
                r.reused = reusedCells.length;
                r.prefilled = r.reused;
                r.state = 'prefill';
                stats.reused += r.reused;
                events.push({ type: running().length > 1 ? 'join' : 'admit', req: r.index, reused: r.reused });
            }
        } else if (!batchOpen) {
            for (const r of reqs.filter(ready)) {
                const span = contiguous(r.prompt + VLLM_MAX_OUT);
                if (!span) { events.push({ type: 'nofit', req: r.index }); break; }
                span.forEach((c, i) => { cells[c] = { owner: r.index, kind: i < r.prompt ? 'prompt' : 'reserved', ref: 1, entries: new Set(), used: t }; });
                r.cells = span;
                r.state = 'prefill';
                events.push({ type: 'admit', req: r.index, reused: 0 });
            }
            if (running().length) batchOpen = true;
        } else if (reqs.some(ready)) {
            events.push({ type: 'blocked', req: reqs.find(ready).index });
        }

        // 2. One engine step for every running request
        for (const r of reqs.filter(x => x.state === 'prefill' || x.state === 'decode')) {
            if (r.state === 'prefill') {
                const step = Math.min(VLLM_PREFILL_RATE, r.prompt - r.prefilled);
                r.prefilled += step;
                stats.computed += step;
                if (r.prefilled === r.prompt) {
                    r.state = 'decode';
                    if (paged && !entryValid(r.share.key)) {
                        const shareCells = r.cells.slice(0, r.share.blocks);
                        cache.set(r.share.key, shareCells);
                        shareCells.forEach(c => cells[c].entries.add(r.share.key));
                    }
                }
                continue;
            }
            if (paged) {
                const cell = takeCells(1, t, events);
                if (!cell) {
                    // Out of pages: vLLM preempts the request and recomputes it later.
                    r.cells.forEach(release);
                    Object.assign(r, { state: 'queued', cells: [], prefilled: 0, gen: 0, arrive: t + 1 });
                    stats.preempted += 1;
                    events.push({ type: 'preempt', req: r.index });
                    continue;
                }
                cells[cell[0]] = { owner: r.index, kind: 'output', ref: 1, entries: new Set(), used: t };
                r.cells.push(cell[0]);
            } else {
                cells[r.cells[r.prompt + r.gen]].kind = 'output';
            }
            r.gen += 1;
            if (r.gen === r.out) {
                r.doneAt = t;
                if (paged) {
                    r.state = 'done';
                    cache.set(r.id, [...r.cells]);
                    r.cells.forEach(c => { cells[c].entries.add(r.id); cells[c].used = t; });
                    r.cells.forEach(release);
                    events.push({ type: 'done', req: r.index });
                } else {
                    r.state = 'finished';
                    events.push({ type: 'idle', req: r.index });
                }
            }
        }

        // 3. Static batching frees memory only when the whole batch is finished
        if (!paged && batchOpen && running().every(r => r.state === 'finished')) {
            running().forEach(r => { r.state = 'done'; r.cells.forEach(c => { cells[c] = null; }); });
            batchOpen = false;
            events.push({ type: 'batchdone' });
        }

        const active = reqs.filter(r => r.state === 'prefill' || r.state === 'decode').length;
        stats.peak = Math.max(stats.peak, active);
        const allocated = cells.filter(c => c && c.ref > 0).length;
        if (allocated) {
            const idle = cells.filter(c => c && c.ref > 0 && (c.kind === 'reserved' || reqs[c.owner].state === 'finished')).length;
            stats.wasteSum += idle / allocated;
            stats.wasteTicks += 1;
        }
        snapshot(t + 1, events);
        if (reqs.every(r => r.state === 'done')) break;
    }
    return frames;
}

const vllmWorkloadInfo = {
    agent: {
        lesson: tr('Lessons 3, 4, 10', 'Уроки 3, 4, 10'),
        intro: tr('Three users run the same tool-using agent. Every loop step resends the system prompt, the tool schemas and the growing history.',
            'Три пользователя запускают одного и того же агента с инструментами. Каждый шаг цикла заново отправляет системный промпт, схемы инструментов и растущую историю.'),
        code: `# ${tr('Terminal: OpenAI-compatible server with tool calling', 'Терминал: OpenAI-совместимый сервер с вызовом инструментов')}
vllm serve Qwen/Qwen2.5-7B-Instruct \\
    --enable-auto-tool-choice --tool-call-parser hermes

# ${tr('Lessons 3, 4, 10: only the client changes', 'Уроки 3, 4, 10: меняется только клиент')}
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    base_url="http://localhost:8000/v1",
    api_key="EMPTY",
    model="Qwen/Qwen2.5-7B-Instruct",
)
agent_llm = llm.bind_tools([get_forecast])
# ${tr('Each step resends the whole history: prefix caching reuses it', 'Каждый шаг заново отправляет всю историю: кеш префиксов её переиспользует')}`
    },
    multi: {
        lesson: tr('Lesson 6', 'Урок 6'),
        intro: tr('A coordinator writes a plan, four specialists work on it in parallel, and the coordinator gives the verdict.',
            'Координатор пишет план, четыре специалиста параллельно работают над ним, затем координатор выносит вердикт.'),
        code: `import asyncio
from openai import AsyncOpenAI

client = AsyncOpenAI(base_url="http://localhost:8000/v1", api_key="EMPTY")
MODEL = "Qwen/Qwen2.5-7B-Instruct"

async def ask(role, plan):
    r = await client.chat.completions.create(model=MODEL, messages=[
        {"role": "system", "content": SYSTEM},  # ${tr('same prefix for every agent', 'общий префикс для всех агентов')}
        {"role": "user", "content": f"{plan}\\n{role}:"}])
    return r.choices[0].message.content

# ${tr('Lesson 6: send the specialists at once; vLLM batches them on one GPU', 'Урок 6: специалисты отправляются разом, vLLM объединяет их в батч на одном GPU')}
answers = await asyncio.gather(*(ask(role, plan) for role in ROLES))`
    },
    score: {
        lesson: tr('Lesson 7', 'Урок 7'),
        intro: tr('An LLM judge scores ten answers with one rubric. Each score is short, but a naive server reserves room for max_tokens anyway.',
            'LLM-судья оценивает десять ответов по одной рубрике. Каждая оценка короткая, но наивный сервер всё равно резервирует место под max_tokens.'),
        code: `# ${tr('No server needed: offline batch inference in Python', 'Сервер не нужен: офлайн-инференс батчем прямо в Python')}
from vllm import LLM, SamplingParams

llm = LLM(model="Qwen/Qwen2.5-7B-Instruct")
params = SamplingParams(temperature=0, max_tokens=16)

# ${tr('Lesson 7: one rubric, many answers, one call', 'Урок 7: одна рубрика, много ответов, один вызов')}
prompts = [f"{RUBRIC}\\nAnswer: {a}\\nScore 1-5:" for a in answers]
outputs = llm.generate(prompts, params)
scores = [o.outputs[0].text.strip() for o in outputs]`
    }
};

const vllmState = { workload: 'agent', paged: false, step: 0, timer: null, runs: {} };

function vllmRuns(workload) {
    if (!vllmState.runs[workload]) {
        vllmState.runs[workload] = { naive: vllmSimulate(workload, false), paged: vllmSimulate(workload, true) };
    }
    return vllmState.runs[workload];
}

function vllmFrames() {
    const runs = vllmRuns(vllmState.workload);
    return vllmState.paged ? runs.paged : runs.naive;
}

function vllmTokens(blocks) {
    return (blocks * VLLM_BLOCK_TOKENS).toLocaleString(isRussian ? 'ru-RU' : 'en-US');
}

function vllmNarrate(frame, isLast) {
    const reqs = vllmWorkloads[vllmState.workload].requests;
    const name = event => reqs[event.req].label;
    if (frame.t === 0) {
        return [tr('Empty GPU memory', 'Пустая память GPU'),
            vllmState.paged
                ? tr('48 KV-cache blocks of 16 tokens each. vLLM hands them out page by page, only when a request needs them.', '48 блоков KV-кеша по 16 токенов. vLLM выдаёт их постранично и только тогда, когда запросу они нужны.')
                : tr('48 KV-cache blocks of 16 tokens each. A naive server gives every request one contiguous range sized for prompt + max_tokens.', '48 блоков KV-кеша по 16 токенов. Наивный сервер выдаёт каждому запросу непрерывный диапазон под промпт + max_tokens.')];
    }
    if (isLast) {
        const s = frame.stats;
        return [tr(`Done in ${frame.t} steps`, `Готово за ${frame.t} шагов`),
            tr(`Prompt tokens computed: ${vllmTokens(s.computed)}, reused from cache: ${vllmTokens(s.reused)}. Switch the server above and run it again to compare.`,
                `Вычислено токенов промпта: ${vllmTokens(s.computed)}, взято из кеша: ${vllmTokens(s.reused)}. Переключите сервер выше и запустите снова, чтобы сравнить.`)];
    }
    const priority = ['preempt', 'nofit', 'blocked', 'batchdone', 'join', 'admit', 'idle', 'done'];
    const event = [...frame.events].sort((a, b) => priority.indexOf(a.type) - priority.indexOf(b.type))[0];
    const req = event && event.req !== undefined ? vllmWorkloads[vllmState.workload].requests[event.req] : null;
    if (!event) {
        return [tr(`Step ${frame.t}: decoding`, `Шаг ${frame.t}: генерация`),
            tr('Every running request generates its next 16 tokens in the same GPU pass.', 'Каждый работающий запрос генерирует следующие 16 токенов за один общий проход GPU.')];
    }
    switch (event.type) {
        case 'admit':
            return vllmState.paged
                ? [tr(`${name(event)} starts`, `${name(event)}: старт`), tr(`vLLM allocates ${req.prompt} pages for the prompt only, wherever memory is free. Output pages come later, one at a time.`, `vLLM выделяет ${req.prompt} страниц только под промпт, там, где память свободна. Страницы под ответ добавляются позже, по одной.`)]
                : [tr(`${name(event)} starts`, `${name(event)}: старт`), tr(`The server reserves ${req.prompt + VLLM_MAX_OUT} contiguous blocks: ${req.prompt} for the prompt and ${VLLM_MAX_OUT} for max_tokens, even if the answer turns out short.`, `Сервер резервирует ${req.prompt + VLLM_MAX_OUT} блоков подряд: ${req.prompt} под промпт и ${VLLM_MAX_OUT} под max_tokens, даже если ответ окажется коротким.`)];
        case 'join':
            return event.reused
                ? [tr(`Prefix cache hit: ${name(event)}`, `Попадание в кеш префиксов: ${name(event)}`), tr(`${event.reused} of its ${req.prompt} prompt blocks (${vllmTokens(event.reused)} tokens) are already in memory, so only ${req.prompt - event.reused} are computed. It joins the running batch at once.`, `${event.reused} из ${req.prompt} блоков промпта (${vllmTokens(event.reused)} токенов) уже в памяти, поэтому вычисляются только ${req.prompt - event.reused}. Запрос сразу входит в работающий батч.`)]
                : [tr(`Continuous batching: ${name(event)} joins`, `Непрерывный батчинг: ${name(event)} входит`), tr('A new request enters the running batch at the next step. Nobody waits for the others to finish.', 'Новый запрос входит в работающий батч на следующем шаге. Никто не ждёт, пока закончат остальные.')];
        case 'blocked':
            return [tr(`${name(event)} has to wait`, `${name(event)} ждёт`), tr('Static batching: new requests are admitted only when the whole current batch is finished.', 'Статический батчинг: новые запросы принимаются, только когда весь текущий батч завершён.')];
        case 'nofit':
            return [tr(`No room for ${name(event)}`, `Нет места для ${name(event)}`), tr('Memory is full of reservations for tokens that may never be generated.', 'Память занята резервом под токены, которые, возможно, так и не будут сгенерированы.')];
        case 'idle':
            return [tr(`${name(event)} is finished but still holds memory`, `${name(event)} завершён, но держит память`), tr('Its blocks stay locked until the slowest request in the batch is done.', 'Его блоки заблокированы, пока не закончит самый медленный запрос в батче.')];
        case 'batchdone':
            return [tr('Batch finished', 'Батч завершён'), tr('Only now is all of its memory released and the next batch can start.', 'Только теперь вся его память освобождается и может стартовать следующий батч.')];
        case 'done':
            return [tr(`${name(event)} is done`, `${name(event)} готов`), tr('Its pages are freed at once. They stay as a dimmed cache, ready for a request with the same prefix, and are evicted only when space is needed.', 'Его страницы сразу освобождаются. Они остаются приглушённым кешем для запроса с тем же префиксом и вытесняются только при нехватке места.')];
        case 'preempt':
            return [tr(`${name(event)} is preempted`, `${name(event)} вытеснен`), tr('Out of pages: vLLM pauses the newest request and recomputes it later.', 'Страницы закончились: vLLM приостанавливает самый новый запрос и пересчитает его позже.')];
        default:
            return ['', ''];
    }
}

function vllmStatus(spec, r) {
    switch (r.state) {
        case 'queued': return tr('waiting', 'ожидает');
        case 'prefill': return tr(`prefill ${r.prefilled}/${spec.prompt}`, `префилл ${r.prefilled}/${spec.prompt}`) + (r.reused ? tr(` · ${r.reused} cached`, ` · ${r.reused} из кеша`) : '');
        case 'decode': return tr(`decoding ${r.gen}/${spec.out}`, `генерация ${r.gen}/${spec.out}`);
        case 'finished': return tr('finished, memory held', 'готов, память занята');
        default: return tr('done', 'готов');
    }
}

// Spread request colours evenly; neighbours in the list get far-apart hues.
function vllmHue(index, count) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const stride = [4, 3, 5, 7].find(k => gcd(k, count) === 1) || 1;
    return Math.round(((index * stride) % count) * 360 / count + 10) % 360;
}

function vllmRender() {
    const frames = vllmFrames();
    vllmState.step = Math.min(vllmState.step, frames.length - 1);
    const frame = frames[vllmState.step];
    const isLast = vllmState.step === frames.length - 1;
    const specs = vllmWorkloads[vllmState.workload].requests;
    const info = vllmWorkloadInfo[vllmState.workload];

    document.querySelectorAll('[data-vllm-workload]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.vllmWorkload === vllmState.workload));
    });
    document.querySelectorAll('[data-vllm-mode]').forEach(button => {
        button.setAttribute('aria-pressed', String((button.dataset.vllmMode === 'paged') === vllmState.paged));
    });

    const grid = document.getElementById('vllmGrid');
    if (grid.children.length !== VLLM_BLOCKS) {
        grid.replaceChildren(...Array.from({ length: VLLM_BLOCKS }, () => document.createElement('span')));
    }
    frame.cells.forEach((cell, i) => {
        const node = grid.children[i];
        node.className = `vllm-cell vllm-${cell.s}`;
        node.style.setProperty('--hue', cell.o === undefined ? 0 : vllmHue(cell.o, specs.length));
        node.textContent = cell.o === undefined || cell.s === 'shared' ? '' : specs[cell.o].id;
    });

    const mem = frame.mem;
    const pct = n => `${(100 * n / VLLM_BLOCKS).toFixed(1)}%`;
    document.getElementById('vllmMemUsed').style.width = pct(mem.used);
    document.getElementById('vllmMemReserved').style.width = pct(mem.reserved);
    document.getElementById('vllmMemCached').style.width = pct(mem.cached);
    document.getElementById('vllmMemText').textContent = tr(
        `${mem.used} holding tokens · ${mem.reserved} reserved, empty · ${mem.cached} cache · ${mem.free} free`,
        `${mem.used} с токенами · ${mem.reserved} в резерве, пустые · ${mem.cached} кеш · ${mem.free} свободно`);

    document.getElementById('vllmRequests').replaceChildren(...specs.map((spec, i) => {
        const r = frame.reqs[i];
        const row = document.createElement('li');
        row.className = `vllm-req vllm-req-${r.state}`;
        row.style.setProperty('--hue', vllmHue(i, specs.length));
        const chip = document.createElement('span');
        chip.className = 'vllm-chip';
        chip.textContent = spec.id;
        const label = document.createElement('span');
        label.className = 'vllm-req-label';
        label.textContent = spec.label;
        const status = document.createElement('span');
        status.className = 'vllm-req-status';
        status.textContent = vllmStatus(spec, r);
        row.append(chip, label, status);
        return row;
    }));

    const [title, text] = vllmNarrate(frame, isLast);
    document.getElementById('vllmStepTitle').textContent = title;
    document.getElementById('vllmStepDescription').textContent = text;
    document.getElementById('vllmStepCounter').textContent = tr(`Step ${frame.t} / ${frames.length - 1}`, `Шаг ${frame.t} / ${frames.length - 1}`);
    document.getElementById('vllmLesson').textContent = info.lesson;
    document.getElementById('vllmIntro').textContent = info.intro;
    document.getElementById('vllmCode').textContent = info.code;

    const runs = vllmRuns(vllmState.workload);
    const summary = frames => {
        const last = frames[frames.length - 1];
        return { steps: last.t, computed: last.stats.computed, peak: last.stats.peak, waste: Math.round(100 * last.stats.wasteSum / Math.max(1, last.stats.wasteTicks)) };
    };
    const naive = summary(runs.naive);
    const paged = summary(runs.paged);
    const rows = [
        [tr('Engine steps to finish', 'Шагов до завершения'), naive.steps, paged.steps],
        [tr('Prompt tokens computed', 'Вычислено токенов промпта'), vllmTokens(naive.computed), vllmTokens(paged.computed)],
        [tr('Most requests at once', 'Максимум запросов одновременно'), naive.peak, paged.peak],
        [tr('Allocated memory left idle', 'Выделенной памяти простаивает'), `${naive.waste}%`, `${paged.waste}%`]
    ];
    document.getElementById('vllmCompare').replaceChildren(...rows.map(([label, a, b]) => {
        const row = document.createElement('tr');
        const th = document.createElement('th');
        th.scope = 'row';
        th.textContent = label;
        row.append(th, ...[a, b].map(value => {
            const td = document.createElement('td');
            td.textContent = value;
            return td;
        }));
        return row;
    }));
    document.getElementById('vllmCompareWrap').hidden = !isLast;
}

function vllmStop() {
    clearInterval(vllmState.timer);
    vllmState.timer = null;
    const finished = vllmState.step === vllmFrames().length - 1;
    document.getElementById('vllmPlayButton').textContent = finished ? tr('Play again', 'Запустить снова') : tr('Play', 'Запуск');
}

function vllmAdvance() {
    const last = vllmFrames().length - 1;
    if (vllmState.step < last) vllmState.step += 1;
    vllmRender();
    if (vllmState.step === last) vllmStop();
}

function vllmNextStep() {
    vllmStop();
    vllmAdvance();
}

function vllmPlay() {
    if (vllmState.timer) {
        vllmStop();
        return;
    }
    if (vllmState.step === vllmFrames().length - 1) vllmState.step = 0;
    vllmState.timer = setInterval(vllmAdvance, 1300);
    document.getElementById('vllmPlayButton').textContent = tr('Pause', 'Пауза');
    vllmAdvance();
}

function vllmReset() {
    vllmState.step = 0;
    vllmStop();
    vllmRender();
}

function vllmSetWorkload(workload) {
    vllmState.workload = workload;
    vllmReset();
}

function vllmSetMode(mode) {
    vllmState.paged = mode === 'paged';
    vllmReset();
}
