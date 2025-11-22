function validateLoginForm() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const terms = document.getElementById('terms').checked;

  if (!username) {
    alert('Please enter your username.');
    return false;
  }
  if (!password) {
    alert('Please enter your password.');
    return false;
  }
  if (!terms) {
    alert('You must accept the Terms & Conditions.');
    return false;
  }
  alert('Login successful (form submitted).');
 
  return true;
}

function handleRegistration(event) {
  event.preventDefault();

  
  alert('Data has been added');
  
  event.target.reset();

  return false;
}