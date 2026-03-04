// Replace the mock signup with this:
document.getElementById('doSignup').addEventListener('click', async () => {
  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPass.value.trim();
  
  // ... validation code ...
  
  try {
    const response = await fetch('http://localhost:5000/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      showToast('Account created successfully!');
      closeModal(signupModal);
      updateUIBasedOnSession();
    } else {
      showToast(data.message || 'Signup failed');
    }
  } catch (error) {
    console.error('Signup error:', error);
    showToast('Connection error. Please try again.');
  }
});