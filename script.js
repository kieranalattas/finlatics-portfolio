// STEP 4: Validate the contact form and create a message draft.
// No data leaves the browser. Nothing is sent to a server.
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const draft = document.querySelector('#draft');
const panel = document.querySelector('#draft-panel');

document.querySelector('#year').textContent = new Date().getFullYear();

// A draft belongs to the exact inputs used to prepare it.
form.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  panel.hidden = true;
  draft.value = '';
  status.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();
  if (!name || !message) {
    // The browser's required check accepts spaces. Point to the first blank field.
    const field = form.elements.namedItem(!name ? 'name' : 'message');
    field.setCustomValidity(!name ? 'Please enter your name.' : 'Please enter a message.');
    field.reportValidity();
    return;
  }
  draft.value = 'From: ' + name + '\nEmail: ' + email + '\n\n' + message;
  panel.hidden = false;
  status.textContent = 'Your message draft is ready. No message has been sent.';
  draft.focus();
});
document.querySelector('#copy-draft').addEventListener('click', async () => {
  const text = draft.value;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    // The visitor may have edited the form while waiting for permission.
    if (draft.value !== text) return;
    status.textContent = 'Message copied. You can paste it into your email app.';
  } catch {
    if (draft.value !== text) return;
    draft.focus();
    draft.select();
    status.textContent = 'Select and copy the message manually.';
  }
});

// Keep the fallback visible if the script fails to load.
document.querySelector('#form-fallback').hidden = true;
form.hidden = false;
