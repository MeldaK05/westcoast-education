const search = document.querySelector('#search');
const studyForm = document.querySelector('#study-form');
const searchResult = document.querySelector('#search-result');
const allCourses = document.querySelector('#all-courses');

const showCourses = () => {
  const searchText = search.value.trim().toLowerCase();
  const selectedForm = studyForm.value;

  const filteredCourses = courses.filter((course) => {
    const title = course.title.toLowerCase();
    const courseNumber = course.courseNumber.toLowerCase();

    const matchesSearch =
      title.includes(searchText) ||
      courseNumber.includes(searchText);

    const matchesForm =
      selectedForm === 'all' ||
      (selectedForm === 'classroom' && course.classroom) ||
      (selectedForm === 'remote' && course.remote);

    return matchesSearch && matchesForm;
  });

  displayCourses(filteredCourses, allCourses);

  if (filteredCourses.length === 0) {
    searchResult.textContent = 'Inga kurser hittades.';
  } else {
    searchResult.textContent =
      `Antal kurser: ${filteredCourses.length}`;
  }
};

search.addEventListener('input', showCourses);
studyForm.addEventListener('change', showCourses);

document.addEventListener('DOMContentLoaded', showCourses);