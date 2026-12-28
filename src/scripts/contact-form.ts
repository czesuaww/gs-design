import { find } from './dom';

const form = find<HTMLFormElement>('[data-contact-form]');
const status = form?.querySelector<HTMLElement>('[data-form-status]');
const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

if (form && status && submit) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = form.dataset.sending ?? '';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error(String(response.status));
      }
      form.reset();
      status.textContent = form.dataset.success ?? '';
    } catch {
      status.textContent = form.dataset.error ?? '';
    } finally {
      submit.disabled = false;
    }
  });
}
