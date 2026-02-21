const PERIOD_DATA = {
  day: {
    headline: 'Сегодня финансы идут по плану',
    expensesValue: '1500 ₽',
    expensesItems: ['Маркетплейс', 'Кафе', 'Транспорт'],
    limitValue: '1500 ₽',
    limitWidth: '82%',
    stabilityValue: '300 дней',
    stabilityOn: 14,
  },
  week: {
    headline: 'За неделю траты в зеленой зоне',
    expensesValue: '10 800 ₽',
    expensesItems: ['Продукты', 'Транспорт', 'Дом'],
    limitValue: '12 000 ₽',
    limitWidth: '68%',
    stabilityValue: '42 недели',
    stabilityOn: 11,
  },
  month: {
    headline: 'В этом месяце есть запас до цели',
    expensesValue: '42 300 ₽',
    expensesItems: ['Жилье', 'Продукты', 'Подписки'],
    limitValue: '55 000 ₽',
    limitWidth: '77%',
    stabilityValue: '11 месяцев',
    stabilityOn: 9,
  },
};

const tabs = document.querySelectorAll('.tabs button');
const typingEl = document.querySelector('.typing');
const expensesValueEl = document.getElementById('expenses-value');
const expensesItemsEl = document.getElementById('expenses-items');
const limitValueEl = document.getElementById('limit-value');
const limitBarEl = document.getElementById('limit-bar');
const stabilityValueEl = document.getElementById('stability-value');
const stabilityTicksEl = document.getElementById('stability-ticks');
const cardsRoot = document.querySelector('.cards');

function renderTicks(onCount) {
  const total = 17;
  stabilityTicksEl.innerHTML = '';
  for (let i = 0; i < total; i += 1) {
    const tick = document.createElement('span');
    tick.className = i < onCount ? 'on' : 'off';
    stabilityTicksEl.appendChild(tick);
  }
}

function applyPeriod(period) {
  const data = PERIOD_DATA[period];
  if (!data) return;

  typingEl.textContent = data.headline;
  expensesValueEl.textContent = data.expensesValue;
  expensesItemsEl.innerHTML = data.expensesItems.map((item) => `<li>${item}</li>`).join('');
  limitValueEl.textContent = data.limitValue;
  limitBarEl.style.width = data.limitWidth;
  stabilityValueEl.textContent = data.stabilityValue;
  renderTicks(data.stabilityOn);

  cardsRoot.classList.remove('is-switching');
  void cardsRoot.offsetWidth;
  cardsRoot.classList.add('is-switching');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((btn) => btn.classList.remove('active'));
    tab.classList.add('active');
    applyPeriod(tab.dataset.period);
  });
});

applyPeriod('day');
