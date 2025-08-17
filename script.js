const backendUrl = 'https://test-llm-backend.onrender.com'; // your Render backend

document.getElementById('askBtn').addEventListener('click', async () => {
  const question = document.getElementById('questionInput').value.trim();
  const answerText = document.getElementById('answerText');

  if (!question) {
    alert('Please enter a question.');
    return;
  }

  answerText.textContent = 'Loading...';

  try {
    const res = await fetch(`${backendUrl}/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Server Error: ${res.status} - ${errText}`);
    }

    const data = await res.json();
    answerText.textContent = data.answer || 'No answer returned.';
  } catch (error) {
    console.error('Fetch error:', error);
    answerText.textContent = 'Error getting response.';
  }
});
