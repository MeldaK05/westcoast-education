const displayCourses = (courseList, container) => {
  container.replaceChildren();

  courseList.forEach((course) => {
    const card = createCourseCard(course);
    container.appendChild(card);
  });
};

const createCourseCard = (course) => {
  const card = document.createElement('article');
  card.classList.add('course-card');

  const image = document.createElement('img');
  image.src = course.imageUrl;
  image.alt = course.title;
  image.loading = 'lazy';

  const title = document.createElement('h3');
  title.textContent = course.title;

  const description = document.createElement('p');
  description.textContent = course.description;

  const duration = document.createElement('p');
  duration.textContent = `${course.duration} dagar`;

  const startDate = document.createElement('p');
  startDate.textContent = `Kursstart: ${course.startDate}`;

  const link = document.createElement('a');
  link.href = `course-details.html?id=${course.id}`;
  link.textContent = 'Läs mer';

  card.appendChild(image);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(duration);
  card.appendChild(startDate);
  card.appendChild(link);

  return card;
};