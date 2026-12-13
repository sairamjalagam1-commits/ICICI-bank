
const form = document.getElementById('demo-form');
const message = document.getElementById('message');

const loginInput = document.getElementById('login-id');
const passwordInput = document.getElementById('password');

const toggleKbdBtn = document.getElementById('toggle-keyboard');
const virtualKbd = document.getElementById('virtual-kbd');
const kbdKeys = document.getElementById('kbd-keys');
const toggleVisBtn = document.getElementById('toggle-password-vis');

// DEMO ONLY - Frontend credentials
const DEMO_LOGIN_ID = '6211224';
const DEMO_PASSWORD = 'Kari@3888';

function showDemoMessage(text) {
  message.textContent = text;
}

// Virtual keypad
const keypadValues = [
  '1', '2', '3', '4',
  '5', '6', '7', '8',
  '9', '0', 'A', 'B',
  'C', 'D', 'X', 'Y'
];

function renderKeypad() {
  kbdKeys.innerHTML = '';

  keypadValues.forEach((char) => {
    const btn = document.createElement('button');

    btn.type = 'button';
    btn.className = 'kbd-key';
    btn.textContent = char;

    btn.addEventListener('click', () => {
      passwordInput.value += char;
      passwordInput.focus();
    });

    kbdKeys.appendChild(btn);
  });

  const clearBtn = document.createElement('button');

  clearBtn.type = 'button';
  clearBtn.className = 'kbd-key kbd-key--wide';
  clearBtn.textContent = 'Clear';

  clearBtn.addEventListener('click', () => {
    passwordInput.value = '';
    passwordInput.focus();
  });

  kbdKeys.appendChild(clearBtn);
}

renderKeypad();

// Virtual keyboard toggle
toggleKbdBtn.addEventListener('click', () => {
  const isHidden = virtualKbd.hasAttribute('hidden');

  if (isHidden) {
    virtualKbd.removeAttribute('hidden');
    toggleKbdBtn.setAttribute('aria-expanded', 'true');
  } else {
    virtualKbd.setAttribute('hidden', '');
    toggleKbdBtn.setAttribute('aria-expanded', 'false');
  }
});

// Password visibility toggle
toggleVisBtn.addEventListener('click', () => {
  const showing = passwordInput.type === 'text';

  passwordInput.type = showing ? 'password' : 'text';
  toggleVisBtn.textContent = showing ? 'Show' : 'Hide';
});

// Login authentication - Demo only
form.addEventListener('submit', (event) => {
  event.preventDefault();

  message.textContent = '';

  const enteredLoginId = loginInput.value.trim();
  const enteredPassword = passwordInput.value;

  if (!enteredLoginId || !enteredPassword) {
    showDemoMessage('Please enter Login ID and Password.');
    return;
  }

  if (
    enteredLoginId === DEMO_LOGIN_ID &&
    enteredPassword === DEMO_PASSWORD
  ) {
    showDemoMessage('Demo login successful!');

    window.location.href = 'dashboard.html';
  } else {
    showDemoMessage('Invalid Login ID or Password. Please try again.');
    passwordInput.value = '';
    passwordInput.focus();
  }
});

// Clear message when page is restored
window.addEventListener('pageshow', () => {
  message.textContent = '';
});

// Login ID help
document.getElementById('get-login-link').addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('Demo only: Login ID lookup is not connected.');
});

// Forgot password
document.getElementById('forgot-link').addEventListener('click', (event) => {
  event.preventDefault();
  showDemoMessage('Demo only: Password recovery is not connected.');
});

// Debit card demo
document.getElementById('debit-demo').addEventListener('click', () => {
  showDemoMessage('Demo only: Debit Card login is not connected.');
});

// Commercial card demo
document.getElementById('commercial-demo').addEventListener('click', () => {
  showDemoMessage('Demo only: Commercial Card login is not connected.');
});

// Help button
document.getElementById('help-fab').addEventListener('click', () => {
  showDemoMessage(
    'Demo Help: Explore the visual layout or test the demo controls. Never enter real credentials.'
  );
});

// Demo service buttons
document.querySelectorAll('[data-demo-service]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const serviceName = btn.getAttribute('data-demo-service');

    showDemoMessage(
      `Demo preview: "${serviceName}" portal is inactive in this front-end mockup.`
    );
  });
});

// Footer links
document.querySelectorAll('.site-footer a, .connect-badge').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === 'dashboard.html') {
      return;
    }

    event.preventDefault();

    showDemoMessage(
      `Demo only: "${link.textContent.trim().replace(/\s+/g, ' ')}" is a static preview link.`
    );
  });
});
