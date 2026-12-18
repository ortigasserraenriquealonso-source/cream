'use strict';

const visitDemoPrefix = 'suma-hub.demo.';

function createVisitSurvey(page, storagePrefix = visitDemoPrefix, remote = false) {
  const id = key => page.querySelector('#' + key);
  const surveyFlow = id('survey-flow');
  const surveySteps = [...surveyFlow.querySelectorAll('[data-step]')];
  const surveyOrder = surveySteps.map(step => step.dataset.step);
  const questions = surveyOrder.slice(1, surveyOrder.indexOf('comment'));
  const draftKey = storagePrefix + 'survey-draft';
  const surveyError = id('survey-error');
  const commentForm = id('survey-comment');
  const contactForm = id('survey-contact');
  const contactBirthday = id('survey-birthday');
  const venueCategory = id('survey-venue-category');
  const venueButtons = [...surveyFlow.querySelectorAll('[data-step=venue] [data-category]')];
  const plaza = 'La plaza o un evento';
  const multiple = 'Varios espacios';

  function blankSurvey() {
    return { stage: 'welcome', key: '', date: '', rating: 0, answers: {}, comment: '', followup: false, contact: null };
  }

  function recoverSurvey() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey));
      if (saved && surveyOrder.includes(saved.stage) && saved.stage !== 'done') return saved;
    } catch { /* The survey also works without saved drafts. */ }
    return blankSurvey();
  }

  let survey = recoverSurvey();
  let saving = false;

  function keepDraft() {
    try {
      if (survey.stage === 'welcome' || survey.stage === 'done') sessionStorage.removeItem(draftKey);
      else sessionStorage.setItem(draftKey, JSON.stringify(survey));
    } catch { /* A blocked session store does not prevent submitting the response. */ }
  }

  function refreshBirthday() {
    const show = id('survey-news').checked;
    contactBirthday.hidden = !show;
    contactForm.elements.birthday.disabled = !show;
  }

  function hasVenueQuestion() {
    return Boolean(venueCategory) && survey.answers.area !== plaza;
  }

  function showSurvey(stage, focus = true) {
    const step = surveySteps.find(node => node.dataset.step === stage);
    survey.stage = stage;
    for (const node of surveySteps) node.hidden = node !== step;
    const visibleQuestions = hasVenueQuestion() ? questions : questions.filter(question => question !== 'venue');
    const position = visibleQuestions.indexOf(stage) + 1;
    id('survey-nav').hidden = stage === 'welcome' || stage === 'done';
    id('survey-progress').max = visibleQuestions.length;
    id('survey-progress').value = position || visibleQuestions.length;
    id('survey-progress-text').textContent = position ? position + ' de ' + visibleQuestions.length : 'Últimos detalles';
    surveyError.hidden = true;

    if (stage === 'venue') {
      const area = survey.answers.area;
      venueCategory.textContent = area === multiple ? 'Elige el local principal de tu visita.' : area;
      for (const button of venueButtons) button.hidden = area !== multiple && button.dataset.category !== area;
    }
    if (stage === 'done' && remote) {
      id('survey-private').textContent = survey.comment ? 'Editar mi comentario privado' : 'Dejar un comentario privado';
    }
    for (const button of step.querySelectorAll('[data-answer]')) {
      const sameArea = stage !== 'area' || (button.dataset.venue || '') === (survey.answers.venue || '');
      button.dataset.chosen = String(button.dataset.answer === survey.answers[stage] && sameArea);
    }
    for (const star of step.querySelectorAll('[data-score]')) {
      star.dataset.filled = String(Number(star.dataset.score) <= survey.rating);
      star.setAttribute('aria-pressed', String(Number(star.dataset.score) === survey.rating));
    }
    if (stage === 'comment') {
      id('survey-comment-title').textContent = survey.rating <= 3 ? '¿Qué pasó en tu visita?' : '¿Cómo podemos mejorar?';
      commentForm.elements.comment.value = survey.comment;
      commentForm.elements.followup.checked = survey.followup;
    }
    if (stage === 'contact') {
      const details = survey.contact;
      contactForm.reset();
      for (const input of [contactForm.elements.phone, contactForm.elements.visitor, contactForm.elements.birthday]) {
        input.setCustomValidity('');
      }
      if (details) {
        contactForm.elements.visitor.value = details.visitor;
        contactForm.elements.phone.value = details.phone;
        contactForm.elements.news.checked = Boolean(details.news);
        contactForm.elements.birthday.value = details.birthday || '';
      }
      refreshBirthday();
    }
    keepDraft();
    if (focus) {
      window.scrollTo(0, 0);
      step.querySelector('h1,h2').focus({ preventScroll: true });
    }
  }

  function newSurvey() {
    survey = blankSurvey();
    showSurvey('welcome');
  }

  async function saveVisit(changes = {}) {
    if (saving) return false;
    const next = { ...survey, ...changes };
    if (!next.key) {
      next.key = globalThis.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2);
      next.date = new Date().toISOString();
    }
    const { key, date, rating, comment, followup, contact, answers } = next;
    saving = true;
    surveyFlow.setAttribute('aria-busy', 'true');
    surveyError.hidden = true;
    try {
      if (remote) {
        // Save the same identifier on retry if the response reaches the server before the connection drops.
        survey = { ...survey, key, date };
        keepDraft();
        await globalThis.sumaApi('/response', { key, rating, comment, ...answers });
      } else {
        localStorage.setItem(storagePrefix + 'response.' + key, JSON.stringify({ key, date, rating, comment, followup, contact, ...answers, demo: false }));
      }
      survey = next;
      return true;
    } catch (error) {
      surveyError.textContent = remote ? (error.message || 'No pudimos guardar. Vuelve a intentar.') : 'No pudimos guardar en este navegador. Vuelve a intentar.';
      surveyError.hidden = false;
      return false;
    } finally {
      saving = false;
      surveyFlow.removeAttribute('aria-busy');
    }
  }

  id('survey-start').addEventListener('click', () => showSurvey('visit'));
  id('survey-again').addEventListener('click', newSurvey);
  id('survey-private')?.addEventListener('click', () => showSurvey('comment'));
  id('survey-back').addEventListener('click', () => {
    if (saving) return;
    if (survey.stage === 'contact' && survey.rating === 5) {
      showSurvey('rating');
      return;
    }
    const previous = surveyOrder[surveyOrder.indexOf(survey.stage) - 1];
    if (previous === 'venue' && !hasVenueQuestion()) showSurvey('area');
    else if (previous) showSurvey(previous);
  });

  surveyFlow.addEventListener('click', async event => {
    if (saving) return;
    const option = event.target.closest('[data-answer],[data-score]');
    if (!option || option.hidden || option.closest('[data-step]').hidden) return;
    if (option.hasAttribute('data-answer')) {
      const previous = survey.answers[survey.stage];
      survey.answers[survey.stage] = option.dataset.answer;
      if (survey.stage === 'area') {
        if (option.dataset.venue) survey.answers.venue = option.dataset.venue;
        else if (!venueCategory || previous !== option.dataset.answer) delete survey.answers.venue;
      }
      let following = surveyOrder[surveyOrder.indexOf(survey.stage) + 1];
      if (following === 'venue' && !hasVenueQuestion()) following = 'rating';
      if (survey.key && survey.rating) {
        if (!await saveVisit()) return;
      }
      showSurvey(following);
      return;
    }
    const rating = Number(option.dataset.score);
    if (await saveVisit({ rating })) showSurvey(remote ? 'done' : (rating === 5 ? 'contact' : 'comment'));
  });

  commentForm.addEventListener('input', () => {
    survey.comment = commentForm.elements.comment.value;
    survey.followup = commentForm.elements.followup.checked;
    keepDraft();
  });

  commentForm.addEventListener('submit', async event => {
    event.preventDefault();
    const comment = commentForm.elements.comment.value.trim();
    const followup = commentForm.elements.followup.checked;
    if (await saveVisit({ comment, followup })) showSurvey(remote ? 'done' : 'contact');
  });

  contactForm.addEventListener('input', event => event.target.setCustomValidity(''));
  id('survey-news').addEventListener('change', refreshBirthday);
  contactForm.elements.birthday.addEventListener('input', event => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
    event.target.value = digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
  });

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const visitor = contactForm.elements.visitor.value.trim();
    const phone = contactForm.elements.phone.value.replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');
    const news = id('survey-news').checked;
    const birthday = news ? contactForm.elements.birthday.value.trim() : '';
    if (!visitor) {
      contactForm.elements.visitor.setCustomValidity('Escribe tu nombre.');
      contactForm.elements.visitor.reportValidity();
      return;
    }
    if (!/^9\d{8}$/.test(phone)) {
      contactForm.elements.phone.setCustomValidity('Ingresa un celular de 9 dígitos que empiece en 9.');
      contactForm.elements.phone.reportValidity();
      return;
    }
    if (birthday) {
      const [day, month] = birthday.split('/').map(Number);
      const date = new Date(Date.UTC(2000, month - 1, day));
      if (!/^\d{2}\/\d{2}$/.test(birthday) || date.getUTCDate() !== day || date.getUTCMonth() !== month - 1) {
        contactForm.elements.birthday.setCustomValidity('Ingresa un día y un mes válidos, como 14/03.');
        contactForm.elements.birthday.reportValidity();
        return;
      }
    }
    if (await saveVisit({ contact: { visitor, phone, birthday, news } })) showSurvey('done');
  });

  id('survey-skip-contact').addEventListener('click', async () => {
    if (await saveVisit({ contact: null })) showSurvey('done');
  });

  showSurvey(survey.stage, false);

  return {
    heading() {
      return surveyFlow.querySelector('[data-step]:not([hidden]) :is(h1,h2)');
    },
    resetIfDone() {
      if (survey.stage !== 'done') return;
      survey = blankSurvey();
      showSurvey('welcome', false);
    },
  };
}

const publicSurveyPage = document.querySelector('[data-public-survey] .survey-page');
if (publicSurveyPage) createVisitSurvey(publicSurveyPage, 'suma.publica.', true);
