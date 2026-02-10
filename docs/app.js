// Si hospedas el frontend en GitHub Pages, cambia esta URL por la de tu API desplegada.
const API_URL = 'http://localhost:8081';


// State management
let token = localStorage.getItem('token');

// Sections
const guestView = document.getElementById('guest-view');
const authView = document.getElementById('auth-view');
const registerView = document.getElementById('register-view');
const homeView = document.getElementById('home-view');
const landingSection = document.getElementById('home-landing');
const topicsContainer = document.getElementById('topics-container');
const newTopicView = document.getElementById('new-topic-view');
const editTopicView = document.getElementById('edit-topic-view');
const mainNav = document.getElementById('main-nav');
const guestModal = document.getElementById('guest-modal');
const closeModal = document.getElementById('close-modal');

// Forms & Buttons
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const topicForm = document.getElementById('topic-form');
const editTopicForm = document.getElementById('edit-topic-form');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Show home by default even if not logged in
    showView('home');

    // Setup modal close
    closeModal.onclick = () => guestModal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == guestModal) guestModal.style.display = 'none';
    };
});

// Helper: Decode JWT
function getPayload(token) {
    if (!token) return null;
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        return JSON.parse(window.atob(base64));
    } catch (e) {
        return null;
    }
}

// View Routing Logic
function showView(view) {
    const guestNav = document.getElementById('guest-nav');
    const authNav = document.getElementById('auth-nav');

    guestView.style.display = 'none';
    authView.style.display = 'none';
    registerView.style.display = 'none';
    homeView.style.display = 'none';
    newTopicView.style.display = 'none';
    editTopicView.style.display = 'none';

    mainNav.style.display = 'block';

    // Nav visibility based on token, not view
    guestNav.style.display = token ? 'none' : 'flex';
    authNav.style.display = token ? 'flex' : 'none';

    if (view === 'guest') {
        if (token) { showView('home'); return; }
        guestView.style.display = 'block';
    }
    if (view === 'auth') authView.style.display = 'block';
    if (view === 'register') registerView.style.display = 'block';
    if (view === 'home') {
        homeView.style.display = 'block';
        landingSection.style.display = 'block';
        topicsContainer.style.display = 'none';
    }
    if (view === 'new-topic') {
        if (!token) { showGuestModal(); return; }
        newTopicView.style.display = 'block';
    }
    if (view === 'edit-topic') {
        if (!token) { showGuestModal(); return; }
        editTopicView.style.display = 'block';
    }
}

function showGuestModal() {
    guestModal.style.display = 'block';
}

// Navigation Events
document.querySelectorAll('.show-login-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        guestModal.style.display = 'none';
        showView('auth');
    });
});

document.querySelectorAll('.show-register-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        guestModal.style.display = 'none';
        showView('register');
    });
});

document.querySelectorAll('.back-to-guest').forEach(btn => {
    btn.addEventListener('click', () => showView('home'));
});

document.getElementById('nav-home').addEventListener('click', (e) => {
    e.preventDefault();
    showView('home');
});

document.getElementById('nav-guest-home').addEventListener('click', (e) => {
    e.preventDefault();
    showView('home');
});

document.getElementById('nav-new-topic').addEventListener('click', (e) => {
    e.preventDefault();
    if (!token) showGuestModal();
    else showView('new-topic');
});

document.getElementById('logout-btn').addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    token = null;
    showView('home');
});

document.getElementById('btn-show-topics').addEventListener('click', () => {
    landingSection.style.display = 'none';
    topicsContainer.style.display = 'block';
    loadTopics();
});

document.getElementById('btn-back-to-landing').addEventListener('click', () => {
    landingSection.style.display = 'block';
    topicsContainer.style.display = 'none';
});

document.getElementById('cancel-topic').addEventListener('click', () => showView('home'));

document.getElementById('cancel-edit').addEventListener('click', () => showView('home'));

// Auth Logic
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const contrasena = document.getElementById('password').value;
    const errorMsg = document.getElementById('auth-error');

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, contrasena })
        });

        if (response.ok) {
            const data = await response.json();
            token = data.jwTtoken;
            localStorage.setItem('token', token);
            errorMsg.style.display = 'none';
            showView('home');
        } else {
            errorMsg.innerText = 'Credenciales inválidas. Por favor intenta de nuevo.';
            errorMsg.style.display = 'block';
        }
    } catch (error) {
        errorMsg.innerText = 'Error al conectar con el servidor.';
        errorMsg.style.display = 'block';
    }
});

// Register Logic
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const contrasena = document.getElementById('reg-password').value;
    const pais = document.getElementById('reg-country').value;
    const genero = document.getElementById('reg-gender').value;
    const razonUnirse = document.getElementById('reg-reason').value;
    const message = document.getElementById('reg-message');

    try {
        const response = await fetch(`${API_URL}/usuarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, contrasena, pais, genero, razonUnirse })
        });

        if (response.status === 201) {
            message.innerText = '¡Registro exitoso! Ya puedes iniciar sesión.';
            message.style.color = 'var(--neon-cyan)';
            message.style.display = 'block';
            setTimeout(() => showView('auth'), 2000);
        } else {
            const err = await response.json();
            message.innerText = 'Error: Verifica los datos ingresados.';
            message.style.color = 'var(--neon-pink)';
            message.style.display = 'block';
        }
    } catch (error) {
        message.innerText = 'Error de conexión.';
        message.style.display = 'block';
    }
});

// CRUD Logic
async function loadTopics() {
    const topicsList = document.getElementById('topics-list');
    const payload = getPayload(token);
    const isAdmin = payload && payload.rol === 'ADMIN';

    topicsList.innerHTML = '<p style="text-align: center;">Cargando cintas...</p>';

    try {
        const headers = {};
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}/topicos`, { headers });

        if (response.ok) {
            const data = await response.json();
            const topics = data.content;

            topicsList.innerHTML = '';
            if (topics.length === 0) {
                topicsList.innerHTML = '<p style="text-align: center;">No hay tópicos todavía. ¡Sé el primero!</p>';
                return;
            }

            topics.forEach(topic => {
                const card = document.createElement('div');
                card.className = 'topic-card';
                card.innerHTML = `
                    <img src="${topic.posterUrl}" alt="${topic.titulo}" class="topic-poster" onerror="this.src='https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80'">
                    <div class="topic-content">
                        <span class="topic-badge">${topic.curso}</span>
                        <h3 class="topic-title">${topic.titulo}</h3>
                        <p class="topic-meta">Por: ${topic.autor} • ${new Date(topic.fechaCreacion).toLocaleDateString()}</p>
                        <p>${topic.mensaje.substring(0, 100)}${topic.mensaje.length > 100 ? '...' : ''}</p>
                        <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                            <button class="btn btn-primary edit-btn" data-id="${topic.id}" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; background: transparent; border-color: var(--neon-cyan); color: var(--neon-cyan);">Editar</button>
                            ${isAdmin ? `<button class="btn btn-secondary delete-btn" data-id="${topic.id}" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Eliminar</button>` : ''}
                        </div>
                    </div>
                `;
                topicsList.appendChild(card);
            });

            // Add action listeners
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (!token) {
                        showGuestModal();
                        return;
                    }
                    const id = e.target.getAttribute('data-id');
                    prepareEdit(id);
                });
            });

            if (isAdmin) {
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = e.target.getAttribute('data-id');
                        if (confirm('¿Estás seguro de que quieres eliminar este tópico?')) {
                            deleteTopic(id);
                        }
                    });
                });
            }
        }
    } catch (error) {
        topicsList.innerHTML = '<p style="text-align: center; color: var(--neon-pink);">Error al cargar tópicos.</p>';
    }
}

async function prepareEdit(id) {
    try {
        const response = await fetch(`${API_URL}/topicos/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            const topic = await response.json();
            document.getElementById('edit-id').value = topic.id;
            document.getElementById('edit-topic-title').value = topic.titulo;
            document.getElementById('edit-topic-category').value = topic.curso;
            document.getElementById('edit-topic-poster').value = topic.posterUrl;
            document.getElementById('edit-topic-message').value = topic.mensaje;
            showView('edit-topic');
        }
    } catch (error) {
        alert('Error al cargar datos del tópico.');
    }
}

editTopicForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const titulo = document.getElementById('edit-topic-title').value;
    const curso = document.getElementById('edit-topic-category').value;
    const posterUrl = document.getElementById('edit-topic-poster').value;
    const mensaje = document.getElementById('edit-topic-message').value;

    try {
        const response = await fetch(`${API_URL}/topicos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ titulo, curso, posterUrl, mensaje })
        });

        if (response.ok) {
            showView('home');
            landingSection.style.display = 'none';
            topicsContainer.style.display = 'block';
            loadTopics();
        } else {
            alert('Error al actualizar el tópico.');
        }
    } catch (error) {
        alert('Error de conexión.');
    }
});

async function deleteTopic(id) {
    try {
        const response = await fetch(`${API_URL}/topicos/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            loadTopics();
        } else {
            alert('No tienes permiso para eliminar este tópico.');
        }
    } catch (error) {
        alert('Error de conexión.');
    }
}

topicForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('topic-title').value;
    const curso = document.getElementById('topic-category').value;
    const posterUrl = document.getElementById('topic-poster').value;
    const mensaje = document.getElementById('topic-message').value;

    try {
        const response = await fetch(`${API_URL}/topicos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ titulo, curso, posterUrl, mensaje })
        });

        if (response.ok) {
            topicForm.reset();
            showView('home');
            landingSection.style.display = 'none';
            topicsContainer.style.display = 'block';
            loadTopics();
        } else {
            alert('Error al crear el tópico. Verifica que todos los campos sean correctos.');
        }
    } catch (error) {
        alert('Error de conexión.');
    }
});
