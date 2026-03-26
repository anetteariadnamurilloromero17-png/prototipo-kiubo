// Kiubo! - Gestión de contactos y envío de SMS

// Clave para localStorage
const STORAGE_KEY = 'kiubo_contacts';

// Estado inicial (contactos de ejemplo)
let contacts = [];

// DOM elements
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const contactListDiv = document.getElementById('contactList');
const clearAllBtn = document.getElementById('clearAllBtn');

// Cargar contactos al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadContacts();
    renderContacts();
    setupEventListeners();
});

function setupEventListeners() {
    contactForm.addEventListener('submit', handleAddContact);
    clearAllBtn.addEventListener('click', handleClearAll);
}

// Cargar contactos desde localStorage
function loadContacts() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        contacts = JSON.parse(stored);
    } else {
        // Datos de ejemplo
        contacts = [
            { id: Date.now() + 1, name: 'Ana García', phone: '+521234567890' },
            { id: Date.now() + 2, name: 'Carlos López', phone: '+521234567891' }
        ];
        saveContacts();
    }
}

// Guardar contactos en localStorage
function saveContacts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

// Renderizar la lista de contactos
function renderContacts() {
    if (!contactListDiv) return;

    if (contacts.length === 0) {
        contactListDiv.innerHTML = '<p class="empty-message">📭 No hay contactos. Agrega uno arriba.</p>';
        return;
    }

    const html = contacts.map(contact => `
        <div class="contact-card" data-id="${contact.id}">
            <div class="contact-info">
                <div class="contact-name">${escapeHtml(contact.name)}</div>
                <div class="contact-phone">${escapeHtml(contact.phone)}</div>
            </div>
            <div class="contact-actions">
                <button class="btn-sms" data-id="${contact.id}" title="Enviar Kiubo! por SMS">📱</button>
                <button class="btn-edit" data-id="${contact.id}" title="Editar contacto">✏️</button>
                <button class="btn-delete" data-id="${contact.id}" title="Eliminar contacto">🗑️</button>
            </div>
        </div>
    `).join('');

    contactListDiv.innerHTML = html;

    // Asignar eventos después de renderizar
    document.querySelectorAll('.btn-sms').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const contact = contacts.find(c => c.id === id);
            if (contact) sendSMS(contact.phone, contact.name);
        });
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            editContact(id);
        });
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            deleteContact(id);
        });
    });
}

// Manejar agregar contacto
function handleAddContact(e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        alert('Por favor, completa ambos campos.');
        return;
    }

    // Validación simple de teléfono (puede tener + y números)
    const phoneRegex = /^[\+\d\s\-\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        alert('Número telefónico inválido. Usa solo dígitos, espacios, +, - o paréntesis.');
        return;
    }

    const newContact = {
        id: Date.now(),
        name: name,
        phone: phone
    };

    contacts.push(newContact);
    saveContacts();
    renderContacts();

    // Limpiar formulario
    nameInput.value = '';
    phoneInput.value = '';
    nameInput.focus();
}

// Editar contacto (usando prompt para simplicidad)
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;

    const newName = prompt('Editar nombre:', contact.name);
    if (newName === null) return;
    const newPhone = prompt('Editar número telefónico:', contact.phone);
    if (newPhone === null) return;

    if (newName.trim() === '' || newPhone.trim() === '') {
        alert('Nombre y teléfono no pueden estar vacíos.');
        return;
    }

    contact.name = newName.trim();
    contact.phone = newPhone.trim();
    saveContacts();
    renderContacts();
}

// Eliminar contacto
function deleteContact(id) {
    if (confirm('¿Eliminar este contacto?')) {
        contacts = contacts.filter(c => c.id !== id);
        saveContacts();
        renderContacts();
    }
}

// Eliminar todos los contactos
function handleClearAll() {
    if (contacts.length === 0) return;
    if (confirm('⚠️ ¿Borrar TODOS los contactos? Esta acción no se puede deshacer.')) {
        contacts = [];
        saveContacts();
        renderContacts();
    }
}

// Enviar SMS usando el protocolo sms:
function sendSMS(phone, name) {
    if (!phone) {
        alert('El contacto no tiene número telefónico.');
        return;
    }

    // Limpiar espacios en blanco para la URL
    const cleanPhone = phone.replace(/\s/g, '');
    const message = encodeURIComponent('¡Kiubo!');
    const smsUrl = `sms:${cleanPhone}?body=${message}`;

    // Intentar abrir el enlace SMS
    window.location.href = smsUrl;

    // Opcional: mostrar un mensaje de confirmación
    setTimeout(() => {
        alert(`📱 Abriendo app de mensajes para enviar "Kiubo!" a ${name || 'contacto'}.`);
    }, 100);
}

// Función para escapar HTML y evitar XSS
function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
        return c;
    });
}