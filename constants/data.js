// constants/data.js
export const courses = [
  {
    id: 'c1',
    code: 'INF101',
    name: 'Algoritma dan Pemrograman',
    credits: 4,
    lecturer: 'Dr. Rina Wijaya',
    meetings: [
      { id: 'm1', number: 1, topic: 'Pengenalan Algoritma', date: '2026-07-01' },
      { id: 'm2', number: 2, topic: 'Variabel & Ekspresi', date: '2026-07-08' },
      { id: 'm3', number: 3, topic: 'Percabangan', date: '2026-07-15' },
    ],
    schedule: { day: 'Senin', room: 'Lab A-02', start: '09:00', end: '11:30' },
  },
  {
    id: 'c2',
    code: 'INF202',
    name: 'Struktur Data & Algoritma',
    credits: 4,
    lecturer: 'Dr. Bambang Susanto',
    meetings: [
      { id: 'm4', number: 1, topic: 'Linked List', date: '2026-07-02' },
      { id: 'm5', number: 2, topic: 'Stack & Queue', date: '2026-07-09' },
      { id: 'm6', number: 3, topic: 'Tree', date: '2026-07-16' },
      { id: 'm7', number: 4, topic: 'Graph', date: '2026-07-23' },
    ],
    schedule: { day: 'Rabu', room: 'Lab B-01', start: '13:00', end: '15:30' },
  },
  {
    id: 'c3',
    code: 'INF303',
    name: 'Manajemen Basis Data',
    credits: 3,
    lecturer: 'Dr. Dewi Lestari',
    meetings: [
      { id: 'm8', number: 1, topic: 'Konsep Basis Data', date: '2026-07-03' },
      { id: 'm9', number: 2, topic: 'ERD', date: '2026-07-10' },
      { id: 'm10', number: 3, topic: 'SQL DDL', date: '2026-07-17' },
    ],
    schedule: { day: 'Selasa', room: 'R. 102', start: '10:00', end: '12:00' },
  },
  {
    id: 'c4',
    code: 'INF404',
    name: 'Pemrograman Mobile (React Native)',
    credits: 4,
    lecturer: 'Dr. Fajar Nugroho',
    meetings: [
      { id: 'm11', number: 1, topic: 'Pengenalan React Native', date: '2026-07-04' },
      { id: 'm12', number: 2, topic: 'State & Props', date: '2026-07-11' },
      { id: 'm13', number: 3, topic: 'Navigasi', date: '2026-07-18' },
    ],
    schedule: { day: 'Kamis', room: 'Lab C-02', start: '08:00', end: '10:30' },
  },
  {
    id: 'c5',
    code: 'INF505',
    name: 'Jaringan & Keamanan',
    credits: 3,
    lecturer: 'Dr. Gina Permata',
    meetings: [
      { id: 'm14', number: 1, topic: 'Model OSI', date: '2026-07-05' },
      { id: 'm15', number: 2, topic: 'IP & Subnetting', date: '2026-07-12' },
      { id: 'm16', number: 3, topic: 'Firewall & Keamanan', date: '2026-07-19' },
    ],
    schedule: { day: 'Jumat', room: 'R. 205', start: '13:00', end: '15:00' },
  },
  // Tambahan course agar berbeda
  {
    id: 'c6',
    code: 'INF606',
    name: 'Kecerdasan Buatan',
    credits: 3,
    lecturer: 'Dr. Handoko',
    meetings: [
      { id: 'm17', number: 1, topic: 'Pengenalan AI', date: '2026-07-06' },
      { id: 'm18', number: 2, topic: 'Machine Learning Dasar', date: '2026-07-13' },
    ],
    schedule: { day: 'Sabtu', room: 'R. 301', start: '09:00', end: '11:00' },
  },
];

// Gabungkan semua pertemuan (18 item)
export const allMeetings = courses.flatMap((course) =>
  course.meetings.map((meeting) => ({
    ...meeting,
    courseName: course.name,
    courseCode: course.code,
  }))
);

// Kelompokkan jadwal per hari
export const scheduleSections = (() => {
  const dayMap = {};
  courses.forEach((course) => {
    const { day, room, start, end } = course.schedule;
    if (!dayMap[day]) dayMap[day] = [];
    dayMap[day].push({
      courseName: course.name,
      courseCode: course.code,
      room,
      start,
      end,
    });
  });
  const dayOrder = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  return dayOrder
    .filter((day) => dayMap[day])
    .map((day) => ({
      title: day,
      data: dayMap[day],
    }));
})();