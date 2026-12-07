// Walidacja formularza kontaktowego po stronie frontu.
// UWAGA: to wersja demonstracyjna — formularz NIE wysyła wiadomości.
// Realna wysyłka wymaga backendu lub integracji (np. Formspree, Getform).

interface FieldRule {
  id: string;
  validate: (value: string) => string | null;
}

const phoneDigits = (value: string): number => value.replace(/\D/g, '').length;

const rules: FieldRule[] = [
  {
    id: 'name',
    validate: (value) =>
      value.trim().length >= 3 ? null : 'Podaj imię i nazwisko (min. 3 znaki).',
  },
  {
    id: 'phone',
    validate: (value) => {
      const trimmed = value.trim();
      if (trimmed.length === 0) return 'Podaj numer telefonu.';
      if (!/^[+0-9][0-9 +()-]*$/.test(trimmed)) {
        return 'Numer może zawierać tylko cyfry, spacje i znaki + - ( ).';
      }
      return phoneDigits(trimmed) >= 9 ? null : 'Numer telefonu powinien mieć co najmniej 9 cyfr.';
    },
  },
  {
    id: 'message',
    validate: (value) =>
      value.trim().length >= 10 ? null : 'Napisz wiadomość (min. 10 znaków).',
  },
];

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const notice = document.querySelector<HTMLElement>('[data-form-notice]');
  if (!form || !notice) return;

  const getField = (id: string): HTMLInputElement | HTMLTextAreaElement | null =>
    form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`);
  const getError = (id: string): HTMLElement | null =>
    form.querySelector<HTMLElement>(`[data-error-for="${id}"]`);

  const validateField = (rule: FieldRule): boolean => {
    const field = getField(rule.id);
    const error = getError(rule.id);
    if (!field || !error) return true;

    const message = rule.validate(field.value);
    error.textContent = message ?? '';
    field.setAttribute('aria-invalid', String(message !== null));
    return message === null;
  };

  rules.forEach((rule) => {
    const field = getField(rule.id);
    field?.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(rule);
    });
    field?.addEventListener('blur', () => validateField(rule));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const allValid = rules.map(validateField).every(Boolean);
    if (!allValid) {
      const firstInvalid = rules
        .map((rule) => getField(rule.id))
        .find((field) => field?.getAttribute('aria-invalid') === 'true');
      firstInvalid?.focus();
      return;
    }

    // Nie symulujemy dostarczenia wiadomości — jasno informujemy o trybie demo.
    notice.hidden = false;
    notice.focus();
  });
}
