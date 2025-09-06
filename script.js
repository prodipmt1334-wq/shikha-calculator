const resetBtn = document.querySelector('.reset');
const answerBtn = document.querySelector('.answer');
const unitPrice = document.getElementById('unitPrice');
const goj = document.getElementById('goj');
const gira = document.getElementById('gira');
const totalTaka = document.getElementById('totalTaka');

answerBtn.addEventListener('click', () => {
  const price = Number(unitPrice.value);
  const g = Number(goj.value);
  const gi = Number(gira.value);

  if (!isNaN(price) && !isNaN(g) && !isNaN(gi)) {
    const result = (g * price) + ((price / 16) * gi);
    totalTaka.value = result.toFixed(2);
  } else {
    totalTaka.value = "Please enter valid numbers";
  }
});

resetBtn.addEventListener('click', () => {
  unitPrice.value = '';
  goj.value = '';
  gira.value = '';
  totalTaka.value = '';
});
