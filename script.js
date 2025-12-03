const MASTER_PASSWORD = 'maestrosdelhackingetico';
let currentForm = null;

function login() {
    const password = document.getElementById('masterPassword').value;
    if (password === MASTER_PASSWORD) {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        loadAllSavedData();
    } else {
        document.getElementById('errorMessage').textContent = '[ ACCESS DENIED ]';
    }
}

function logout() {
    document.getElementById('loginContainer').style.display = 'block';
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('masterPassword').value = '';
    document.getElementById('errorMessage').textContent = '';
    if (currentForm) {
        document.getElementById(`form-${currentForm}`).style.display = 'none';
        currentForm = null;
    }
}

function toggleForm(formType) {
    if (currentForm === formType) {
        document.getElementById(`form-${formType}`).style.display = 'none';
        currentForm = null;
    } else {
        if (currentForm) {
            document.getElementById(`form-${currentForm}`).style.display = 'none';
        }
        document.getElementById(`form-${formType}`).style.display = 'block';
        currentForm = formType;
        initMatrix(formType);
    }
}

function saveData(category) {
    let data = {};
    
    switch(category) {
        case 'emails':
            data = {
                address: document.getElementById('email-address').value,
                password: document.getElementById('email-password').value,
                notes: document.getElementById('email-notes').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'phones':
            data = {
                name: document.getElementById('phone-name').value,
                number: document.getElementById('phone-number').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'social':
            data = {
                platform: document.getElementById('social-platform').value,
                username: document.getElementById('social-username').value,
                password: document.getElementById('social-password').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'banking':
            data = {
                bank: document.getElementById('bank-name').value,
                username: document.getElementById('bank-username').value,
                password: document.getElementById('bank-password').value,
                account: document.getElementById('bank-account').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'cards':
            data = {
                name: document.getElementById('card-name').value,
                number: document.getElementById('card-number').value,
                cvv: document.getElementById('card-cvv').value,
                expiry: document.getElementById('card-expiry').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'documents':
            data = {
                dui: document.getElementById('doc-dui').value,
                dni: document.getElementById('doc-dni').value,
                nit: document.getElementById('doc-nit').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'names':
            data = {
                full: document.getElementById('name-full').value,
                relation: document.getElementById('name-relation').value,
                notes: document.getElementById('name-notes').value,
                timestamp: new Date().toISOString()
            };
            break;
        case 'addresses':
            data = {
                type: document.getElementById('address-type').value,
                full: document.getElementById('address-full').value,
                timestamp: new Date().toISOString()
            };
            break;
    }

    let stored = JSON.parse(localStorage.getItem(category) || '[]');
    stored.push(data);
    localStorage.setItem(category, JSON.stringify(stored));
    
    clearForm(category);
    displaySavedData(category);
    alert('[ DATOS GUARDADOS EXITOSAMENTE ]');
}

function clearForm(category) {
    const form = document.getElementById(`form-${category}`);
    const inputs = form.querySelectorAll('.terminal-input');
    inputs.forEach(input => input.value = '');
}

function toggleSavedData(category) {
    const container = document.getElementById(`saved-${category}`);
    
    if (container.style.display === 'none' || container.style.display === '') {
        container.style.display = 'block';
        displaySavedData(category);
    } else {
        container.style.display = 'none';
    }
}

function displaySavedData(category) {
    const container = document.getElementById(`saved-${category}`);
    const stored = JSON.parse(localStorage.getItem(category) || '[]');
    
    if (stored.length === 0) {
        container.innerHTML = '<p class="no-data-message">[ NO HAY DATOS GUARDADOS EN ESTA CATEGORÍA ]</p>';
        return;
    }

    let html = '';
    
    stored.forEach((item, index) => {
        html += `<div class="saved-data-item">`;
        
        switch(category) {
            case 'emails':
                html += `
                    <p><strong>Correo:</strong> ${item.address}</p>
                    <p><strong>Contraseña:</strong> 
                        <span id="pass-${category}-${index}" style="filter: blur(5px);">${item.password}</span>
                        <button class="htb-button show-password-btn" onclick="togglePassword('${category}', ${index})">👁️ VER</button>
                    </p>
                    ${item.notes ? `<p><strong>Notas:</strong> ${item.notes}</p>` : ''}
                `;
                break;
            
            case 'phones':
                html += `
                    <p><strong>Nombre:</strong> ${item.name}</p>
                    <p><strong>Número:</strong> ${item.number}</p>
                `;
                break;
            
            case 'social':
                html += `
                    <p><strong>Plataforma:</strong> ${item.platform}</p>
                    <p><strong>Usuario:</strong> ${item.username}</p>
                    <p><strong>Contraseña:</strong> 
                        <span id="pass-${category}-${index}" style="filter: blur(5px);">${item.password}</span>
                        <button class="htb-button show-password-btn" onclick="togglePassword('${category}', ${index})">👁️ VER</button>
                    </p>
                `;
                break;
            
            case 'banking':
                html += `
                    <p><strong>Banco:</strong> ${item.bank}</p>
                    <p><strong>Usuario:</strong> ${item.username}</p>
                    <p><strong>Contraseña:</strong> 
                        <span id="pass-${category}-${index}" style="filter: blur(5px);">${item.password}</span>
                        <button class="htb-button show-password-btn" onclick="togglePassword('${category}', ${index})">👁️ VER</button>
                    </p>
                    <p><strong>Número de cuenta:</strong> ${item.account}</p>
                `;
                break;
            
            case 'cards':
                html += `
                    <p><strong>Nombre:</strong> ${item.name}</p>
                    <p><strong>Número:</strong> 
                        <span id="pass-${category}-${index}" style="filter: blur(5px);">${item.number}</span>
                        <button class="htb-button show-password-btn" onclick="togglePassword('${category}', ${index})">👁️ VER</button>
                    </p>
                    <p><strong>CVV:</strong> 
                        <span id="cvv-${category}-${index}" style="filter: blur(5px);">${item.cvv}</span>
                        <button class="htb-button show-password-btn" onclick="toggleCVV('${category}', ${index})">👁️ VER</button>
                    </p>
                    <p><strong>Vencimiento:</strong> ${item.expiry}</p>
                `;
                break;
            
            case 'documents':
                html += `
                    ${item.dui ? `<p><strong>DUI:</strong> ${item.dui}</p>` : ''}
                    ${item.dni ? `<p><strong>DNI:</strong> ${item.dni}</p>` : ''}
                    ${item.nit ? `<p><strong>NIT:</strong> ${item.nit}</p>` : ''}
                `;
                break;
            
            case 'names':
                html += `
                    <p><strong>Nombre:</strong> ${item.full}</p>
                    <p><strong>Relación:</strong> ${item.relation}</p>
                    ${item.notes ? `<p><strong>Notas:</strong> ${item.notes}</p>` : ''}
                `;
                break;
            
            case 'addresses':
                html += `
                    <p><strong>Tipo:</strong> ${item.type}</p>
                    <p><strong>Dirección:</strong> ${item.full}</p>
                `;
                break;
        }
        
        html += `
            <button class="htb-button delete-btn" onclick="deleteData('${category}', ${index})">🗑️ ELIMINAR</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function togglePassword(category, index) {
    const passElement = document.getElementById(`pass-${category}-${index}`);
    if (passElement.style.filter === 'blur(5px)') {
        passElement.style.filter = 'none';
    } else {
        passElement.style.filter = 'blur(5px)';
    }
}

function toggleCVV(category, index) {
    const cvvElement = document.getElementById(`cvv-${category}-${index}`);
    if (cvvElement.style.filter === 'blur(5px)') {
        cvvElement.style.filter = 'none';
    } else {
        cvvElement.style.filter = 'blur(5px)';
    }
}

function deleteData(category, index) {
    if (confirm('¿Estás seguro de que quieres eliminar este registro?')) {
        let stored = JSON.parse(localStorage.getItem(category) || '[]');
        stored.splice(index, 1);
        localStorage.setItem(category, JSON.stringify(stored));
        displaySavedData(category);
        alert('[ DATOS ELIMINADOS ]');
    }
}

function loadAllSavedData() {
    const categories = ['emails', 'phones', 'social', 'banking', 'cards', 'documents', 'names', 'addresses'];
    categories.forEach(cat => {
        displaySavedData(cat);
    });
}

function initMatrix(formType) {
    const canvas = document.getElementById(`matrix-${formType}`);
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#9fef00';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 33);
}