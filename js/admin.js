const form = document.querySelector('form');
const message = document.querySelector('#message');
const courseSelect = document.querySelector('#course');
const customerList = document.querySelector('#customers');
const bookingCount = document.querySelector('#count');

const bookings = readList('wc-bookings');

const addCourseOption = (course) => {
  const option = document.createElement('option');

  option.value = course.id;
  option.textContent = `${course.courseNumber} - ${course.title}`;

  courseSelect.appendChild(option);
};

const showCustomers = () => {
  customerList.replaceChildren();

  const selectedId = Number(courseSelect.value);

  const customers = bookings.filter((booking) => {
    return booking.courseId === selectedId;
  });

  bookingCount.textContent = `Antal bokningar: ${customers.length}`;

  customers.forEach((customer) => {
    const item = document.createElement('li');

    item.textContent =
      `${customer.name} - ${customer.email} - ${customer.mode}`;

    customerList.appendChild(item);
  });
};

const addCourse = (event) => {
  event.preventDefault();

  const fields = form.elements;

  const title = fields.courseTitle.value.trim();
  const courseNumber = fields.code.value.trim().toUpperCase();
  const description = fields.description.value.trim();

  if (!title || !courseNumber || !description) {
    message.textContent = 'Fyll i alla obligatoriska fält.';
    return;
  }

  const existingCourse = courses.find((course) => {
    return course.courseNumber === courseNumber;
  });

  if (existingCourse) {
    message.textContent = 'Kursnumret används redan.';
    return;
  }

  const startDate = new Date(fields.start.value + 'T23:59:59');

  if (startDate < new Date()) {
    message.textContent = 'Kursstarten får inte ha passerat.';
    return;
  }

  const newCourse = {
    id: courses.length + 1,
    courseNumber: courseNumber,
    title: title,
    duration: Number(fields.days.value),
    price: Number(fields.price.value),
    startDate: fields.start.value,
    classroom: fields.mode.value !== 'remote',
    remote: fields.mode.value !== 'classroom',
    popular: false,
    imageUrl: `images/${fields.picture.value}.webp`,
    description: description,
  };

  addedCourses.push(newCourse);

  saveList('wc-courses', addedCourses);

  courses.push(newCourse);

  addCourseOption(newCourse);

  courseSelect.value = newCourse.id;

  showCustomers();

  form.reset();

  message.textContent = `${newCourse.title} har lagts till.`;
};

const initAdmin = () => {
  courses.forEach(addCourseOption);

  showCustomers();
};

form.addEventListener('submit', addCourse);
courseSelect.addEventListener('change', showCustomers);

document.addEventListener('DOMContentLoaded', initAdmin);