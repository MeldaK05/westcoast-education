const bookings = readList('wc-bookings');

const form = document.querySelector('form');
const message = document.querySelector('#message');
const login = document.querySelector('#login');
const title = document.querySelector('h1');

const showDetails = (course) => {
  title.textContent = course.title;

  const image = document.querySelector('#photo');
  image.src = course.imageUrl;
  image.alt = course.title;
  image.hidden = false;

  document.querySelector('#description').textContent =
    course.description;

  document.querySelector('#facts').textContent =
    `${course.courseNumber} · ${course.duration} dagar · ${course.price} kr`;

  document.querySelector('#date').textContent =
    `Kursstart: ${course.startDate}`;

  const modes = [];

  if (course.classroom) {
    modes.push('Klassrum');
  }

  if (course.remote) {
    modes.push('Distans');
  }

  document.querySelector('#modes').textContent =
    `Studieform: ${modes.join(' eller ')}`;

  modes.forEach((mode) => {
    const option = document.createElement('option');
    option.textContent = mode;
    form.elements.mode.appendChild(option);
  });

  const booked = bookings.find((booking) => {
    return booking.courseId === course.id &&
      booking.email === currentEmail;
  });

  if (new Date(course.startDate + 'T23:59:59') < new Date()) {
    message.textContent = 'Kursstarten har passerat.';
  } else if (!currentEmail) {
    login.href = `login.html?id=${course.id}`;
    login.hidden = false;
  } else if (booked) {
    message.textContent = 'Du har redan bokat kursen.';
  } else {
    form.elements.email.value = currentEmail;
    form.hidden = false;
  }
};

const bookCourse = (event) => {
  event.preventDefault();

  if (!selectedCourse || !currentEmail || form.hidden) {
    return;
  }

  const fields = form.elements;
  const name = fields.customer.value.trim();
  const address = fields.address.value.trim();

  if (!name || !address) {
    message.textContent = 'Fyll i namn och faktureringsadress.';
    return;
  }

  const booking = {
    courseId: courseId,
    name: name,
    address: address,
    email: currentEmail,
    mobile: fields.mobile.value.trim(),
    mode: fields.mode.value,
  };

  bookings.push(booking);

  saveList('wc-bookings', bookings);

  form.hidden = true;

  message.textContent =
    `Du har bokat ${selectedCourse.title} – ${booking.mode}.`;
};

if (selectedCourse) {
  showDetails(selectedCourse);
} else {
  title.textContent = 'Kursen hittades inte.';
}

form.addEventListener('submit', bookCourse);