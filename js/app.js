const popularCourses = document.querySelector('#popular-courses');
const upcomingCourses = document.querySelector('#upcoming-courses');

const initApp = () => {
  const popular = courses.filter((course) => course.popular);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = courses
    .filter((course) => new Date(course.startDate + 'T00:00:00') >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  displayCourses(popular, popularCourses);
  displayCourses(upcoming, upcomingCourses);
};

document.addEventListener('DOMContentLoaded', initApp);