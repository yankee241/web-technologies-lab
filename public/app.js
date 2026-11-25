if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}

const form = document.getElementById('temp-form');
const output = document.getElementById('result');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const value = document.getElementById('value').value;
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;

    const params = new URLSearchParams({ value, from, to });
    const res = await fetch(`/api/temp?${params.toString()}`);
    const data = await res.json();
    output.textContent = JSON.stringify(data);
  });
}