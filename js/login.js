const form = document.querySelector('form');
const message = document.querySelector('#message');
const logout = document.querySelector('#logout');

const users = readList('wc-users');

if (currentEmail) {
  document.querySelector('h1').textContent = 'Mitt konto';

  form.hidden = true;
  logout.hidden = false;

  message.textContent = `Du är inloggad som ${currentEmail}`;
}

const handleLogin = (event) => {
  event.preventDefault();

  const email = form.elements.email.value.trim().toLowerCase();
  const pin = form.elements.pin.value;

  const user = users.find((user) => {
    return user.email === email;
  });

  if (event.submitter.value === 'register') {
    if (user) {
      message.textContent = 'Det finns redan ett konto med denna e-postadress.';
      return;
    }

    const newUser = {
      email: email,
      pin: pin,
    };

    users.push(newUser);

    saveList('wc-users', users);
  } else {
    if (!user || user.pin !== pin) {
      message.textContent = 'Fel e-postadress eller demokod.';
      return;
    }
  }

  localStorage.setItem('wc-email', email);

  if (selectedCourse) {
    location.href = `course-details.html?id=${courseId}`;
  } else {
    location.href = 'courses.html';
  }
};

const logoutUser = () => {
  localStorage.removeItem('wc-email');
  location.href = 'login.html';
};

form.addEventListener('submit', handleLogin);
logout.addEventListener('click', logoutUser);
