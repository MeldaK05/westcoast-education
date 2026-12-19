const courses = [
  {
    id: 1,
    courseNumber: 'WEB101',
    title: 'HTML och CSS',
    duration: 5,
    price: 7500,
    startDate: '2027-01-18',
    classroom: true,
    remote: true,
    popular: true,
    imageUrl: 'images/html-css.webp',
    description:
      'Lär dig att bygga responsiva och tillgängliga webbplatser med HTML och CSS.',
  },
  {
    id: 2,
    courseNumber: 'WEB102',
    title: 'JavaScript',
    duration: 10,
    price: 12500,
    startDate: '2027-01-25',
    classroom: true,
    remote: true,
    popular: true,
    imageUrl: 'images/javascript.webp',
    description:
      'Grunderna i JavaScript med fokus på variabler, funktioner, arrayer och DOM-manipulation.',
  },
  {
    id: 3,
    courseNumber: 'WEB103',
    title: 'React',
    duration: 10,
    price: 14500,
    startDate: '2027-02-08',
    classroom: false,
    remote: true,
    popular: true,
    imageUrl: 'images/react.webp',
    description:
      'Bygg moderna webbapplikationer med komponenter, props och hooks.',
  },
  {
    id: 4,
    courseNumber: 'DB101',
    title: 'Databaser och SQL',
    duration: 5,
    price: 8500,
    startDate: '2027-02-15',
    classroom: true,
    remote: false,
    popular: false,
    imageUrl: 'images/sql.webp',
    description:
      'Lär dig att skapa databaser och hantera information med SQL.',
  },
  {
    id: 5,
    courseNumber: 'BC101',
    title: 'Blockkedjeteknik',
    duration: 5,
    price: 9500,
    startDate: '2027-03-01',
    classroom: true,
    remote: true,
    popular: false,
    imageUrl: 'images/blockchain.webp',
    description:
      'En introduktion till blockkedjor, decentralisering och smarta kontrakt.',
  },
  {
    id: 6,
    courseNumber: 'WEB104',
    title: 'Node.js',
    duration: 10,
    price: 13500,
    startDate: '2027-03-15',
    classroom: false,
    remote: true,
    popular: false,
    imageUrl: 'images/node.webp',
    description:
      'Utveckla serversidan av webbapplikationer med JavaScript och Node.js.',
  },
];

const isUpcoming = (startDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return new Date(startDate + 'T00:00:00') >= today;
};

const readList = (key) => {
  return JSON.parse(localStorage.getItem(key)) || [];
};

const saveList = (key, list) => {
  localStorage.setItem(key, JSON.stringify(list));
};

const addedCourses = readList('wc-courses');

addedCourses.forEach((course) => {
  courses.push(course);
});

const currentEmail = localStorage.getItem('wc-email');

const courseId = Number(
  new URLSearchParams(location.search).get('id')
);

const selectedCourse = courses.find((course) => {
  return course.id === courseId;
});