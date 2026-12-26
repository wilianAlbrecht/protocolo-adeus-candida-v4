(() => {
  const question = document.querySelector('.objection-question');
  const answer = document.querySelector('.objection-answer');
  const title = document.querySelector('#objection-answer-title');
  const explanation = document.querySelector('.objection-explanation');
  const prompt = answer.querySelector('.scratch-prompt');
  const responses = {
    price: {
      prompt: 'Raspe e ganhe um desconto especial para você.',
    },
    delivery: {
      title: 'Seu protocolo chega por e-mail.',
      explanation: 'O protocolo vem diretamente no seu e-mail informado. Ou você pode solicitar diretamente ao nosso suporte.',
      prompt: 'Como gratificação, raspe e ganhe um desconto especial.',
    },
    effectiveness: {
      title: 'Vamos esclarecer suas dúvidas.',
      explanation: 'Funciona porque trata o problema pela raiz, e não somente por fora, fortalece o seu sistema imunológico e equilibra a sua flora íntima contra novas reinfecçoes.',
      prompt: 'Como gratificação, raspe e ganhe um desconto especial.',
    },
  };
  question.addEventListener('click', event => {
    const button = event.target.closest('button[data-objection]');
    if (!button) return;
    const response = responses[button.dataset.objection];
    if (!response) return;
    title.textContent = response.title || 'Um desconto especial para você.';
    explanation.textContent = response.explanation || '';
    explanation.hidden = !response.explanation;
    prompt.textContent = response.prompt;
    question.hidden = true;
    answer.hidden = false;
    title.focus({ preventScroll: true });
  });
})();
