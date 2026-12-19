const popularCourses = document.querySelector('#popular-courses');
const upcomingCourses = document.querySelector('#upcoming-courses');

const initApp = () => {
  const popular = courses.filter((course) => course.popular);

  const upcoming = courses
    .filter((course) => isUpcoming(course.startDate))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  displayCourses(popular, popularCourses);
  displayCourses(upcoming, upcomingCourses);
};

document.addEventListener('DOMContentLoaded', initApp);