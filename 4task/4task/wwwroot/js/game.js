const nameVariants = ['Well', 'Fire', 'Air', 'Sword', 'Lightning', 'Chest', 'Blanket', 'Sponge', 'Laser', 'Storm'];

const WIN_IMAGE = 'images/win.png';
const LOSE_IMAGE = 'images/lose.png';

let currentHmac = null;
let choices = ['Rock', 'Paper', 'Scissors'];
let editingChoices = [];

async function startGame() {
    const response = await fetch('/api/game/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ choices: choices })
    });

    if (!response.ok) {
        alert('Error: ' + await response.text());
        return;
    }

    const data = await response.json();
    currentHmac = data.hmac;
    document.getElementById('hmac-display').innerHTML = `
        <p><strong>Computer HMAC:</strong></p>
        <code>${currentHmac}</code>
        <p>Computer has made its move. What about you?</p>
    `;

    const choicesDiv = document.getElementById('player-choices');
    choicesDiv.innerHTML = data.choices.map((choice, index) =>
        `<button class="game__choice-button" onclick="play(${index})">${choice}</button>`
    ).join('');

    document.getElementById('result-text').innerHTML = '';
    document.getElementById('result-image').hidden = true;
}

async function play(playerChoice) {
    const response = await fetch('/api/game/play', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerChoice })
    });

    if (!response.ok) {
        alert('Error: ' + await response.text());
        return;
    }

    const data = await response.json();

    const resultImage = document.getElementById('result-image');
    if (data.result === 'Win') {
        resultImage.src = WIN_IMAGE;
        resultImage.alt = 'You win!';
        resultImage.hidden = false;
    } else if (data.result === 'Lose') {
        resultImage.src = LOSE_IMAGE;
        resultImage.alt = 'You lose!';
        resultImage.hidden = false;
    } else {
        resultImage.hidden = true;
    }

    document.getElementById('result-text').innerHTML = `
        <p><strong>Computer chose:</strong> ${data.computerChoice}</p>
        <p><strong>Result:</strong> ${data.result}</p>
        <p><strong>Key:</strong> <code>${data.key}</code></p>
        <p><strong>HMAC (published earlier):</strong> <code>${currentHmac}</code></p>
        <button class="game__verify-button" onclick="verifyHmac('${data.key}', '${data.computerChoice}', '${currentHmac}')">Verify HMAC</button>
        <div id="verify-result" class="game__verify-result"></div>
    `;
}

async function verifyHmac(key, choice, publishedHmac) {
    const encoder = new TextEncoder();
    const keyBytes = encoder.encode(key);
    const choiceBytes = encoder.encode(choice);

    const cryptoKey = await crypto.subtle.importKey(
        'raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, choiceBytes);
    const computedHmac = Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

    const matches = computedHmac === publishedHmac;
    const verifyResult = document.getElementById('verify-result');
    verifyResult.className = 'game__verify-result ' + (matches ? 'game__verify-result--success' : 'game__verify-result--error');
    verifyResult.innerHTML = matches
        ? 'HMAC matches! Computer played fair.'
        : 'HMAC does not match! Computer cheated.';
}

function openSettings() {
    editingChoices = [...choices];
    renderChoices();
    document.getElementById('settings-menu').showModal();
}

function renderChoices() {
    const list = document.getElementById('settings-choices-list');
    list.innerHTML = editingChoices.map((choice, index) => `
        <div class="settings__choice-item" draggable="true" data-index="${index}">
            <span onclick="renameChoice(${index})" style="cursor: pointer;">${choice}</span>
            <button onclick="removeChoice(${index})">✕</button>
        </div>
    `).join('');

    const items = document.querySelectorAll('.settings__choice-item');
    items.forEach(item => {
        item.addEventListener('dragstart', e => {
            e.dataTransfer.setData('text/plain', item.dataset.index);
            item.classList.add('dragging');
        });
        item.addEventListener('dragend', () => item.classList.remove('dragging'));
        item.addEventListener('dragover', e => e.preventDefault());
        item.addEventListener('drop', e => {
            e.preventDefault();
            const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
            const toIndex = parseInt(item.dataset.index);
            const [moved] = editingChoices.splice(fromIndex, 1);
            editingChoices.splice(toIndex, 0, moved);
            renderChoices();
        });
    });
}
function renameChoice(index) {
    const newName = prompt('New name:', editingChoices[index]);
    if (newName && newName.trim()) {
        editingChoices[index] = newName.trim();
        renderChoices();
    }
}
function removeChoice(index) {
    if (editingChoices.length <= 3) {
        alert('Minimum 3 moves');
        return;
    }
    editingChoices.splice(index, 1);
    if (editingChoices.length % 2 === 0) {
        editingChoices.pop();
    }
    renderChoices();
}

function addChoice() {
    let name = nameVariants[Math.floor(Math.random() * nameVariants.length)];
    while (editingChoices.includes(name)) {
        name = nameVariants[Math.floor(Math.random() * nameVariants.length)];
    }
    editingChoices.push(name);
    if (editingChoices.length % 2 === 0) {
        let second = nameVariants[Math.floor(Math.random() * nameVariants.length)];
        while (editingChoices.includes(second)) {
            second = nameVariants[Math.floor(Math.random() * nameVariants.length)];
        }
        editingChoices.push(second);
    }
    renderChoices();
}

function saveSettings() {
    if (editingChoices.length < 3 || editingChoices.length % 2 === 0) {
        alert('Choices must be odd and >= 3');
        return;
    }
    choices = [...editingChoices];
    document.getElementById('settings-menu').close();
}

function cancelSettings() {
    document.getElementById('settings-menu').close();
}

document.getElementById('game-start').addEventListener('click', startGame);
document.getElementById('settings-button').addEventListener('click', openSettings);
document.getElementById('settings-add-choice').addEventListener('click', addChoice);
document.getElementById('settings-save-button').addEventListener('click', saveSettings);
document.getElementById('settings-cancel-button').addEventListener('click', cancelSettings);
