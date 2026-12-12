(function () {
  'use strict';

  var SCHOOL = {
    learners: 248,
    staff: 24,
    classes: 10,
    attendance: 94,
    billed: 2108000,
    outstanding: 379440
  };

  var SUBJECTS = [
    { name: 'Mathematics', teacher: 'Ms A. Patel' },
    { name: 'English', teacher: 'Ms G. Molapisi' },
    { name: 'Science', teacher: 'Mr S. Dlamini' },
    { name: 'Setswana', teacher: 'Ms K. Kgosi' },
    { name: 'Social Studies', teacher: 'Mr T. Kgosi' },
    { name: 'Life Skills', teacher: 'Ms A. Patel' }
  ];

  var LEARNERS = [
    { id: 'STU-001', name: 'Amara Nkosi', gender: 'Girl', klass: 'Std 6A', house: 'Kalahari', guardian: 'Naledi Nkosi', attendance: 97, fee: 'Paid', balance: 0, average: 86, clubs: ['Debate Society', 'Netball'], comment: 'Confident reader and a strong team player. Ready for the next challenge.' },
    { id: 'STU-002', name: 'Tshepo Mokoena', gender: 'Boy', klass: 'Std 5B', house: 'Okavango', guardian: 'Refilwe Mokoena', attendance: 92, fee: 'Partial', balance: 850, average: 74, clubs: ['Football', 'Chess Club'], comment: 'Improving steadily in mathematics. Encouraged to join the homework club.' },
    { id: 'STU-003', name: 'Lindiwe Dlamini', gender: 'Girl', klass: 'Std 7A', house: 'Kalahari', guardian: 'Thandi Dlamini', attendance: 98, fee: 'Paid', balance: 0, average: 91, clubs: ['Debate Society', 'Music & Choir'], comment: 'Excellent academic focus and a helpful class leader.' },
    { id: 'STU-004', name: 'Kabelo Molefe', gender: 'Boy', klass: 'Std 4C', house: 'Chobe', guardian: 'Boitumelo Molefe', attendance: 89, fee: 'Outstanding', balance: 2100, average: 68, clubs: ['Football', 'Gardening Club'], comment: 'Needs support with reading fluency. Family meeting scheduled.' },
    { id: 'STU-005', name: 'Naledi Tau', gender: 'Girl', klass: 'Std 6B', house: 'Okavango', guardian: 'Mpho Tau', attendance: 95, fee: 'Paid', balance: 0, average: 83, clubs: ['Netball', 'Athletics'], comment: 'Reliable, organised and always ready to help younger learners.' },
    { id: 'STU-006', name: 'Thabo Sebina', gender: 'Boy', klass: 'Std 5A', house: 'Chobe', guardian: 'Lorato Sebina', attendance: 93, fee: 'Partial', balance: 450, average: 77, clubs: ['Chess Club', 'Spelling Bee'], comment: 'Strong problem solver. Can take on more leadership in group work.' },
    { id: 'STU-007', name: 'Zanele Khumalo', gender: 'Girl', klass: 'Std 7B', house: 'Kalahari', guardian: 'Sibusiso Khumalo', attendance: 96, fee: 'Paid', balance: 0, average: 88, clubs: ['Netball', 'Art Club'], comment: 'Creative and consistent. Excellent progress in science.' },
    { id: 'STU-008', name: 'Neo Motsumi', gender: 'Boy', klass: 'Std 4A', house: 'Okavango', guardian: 'Keneilwe Motsumi', attendance: 91, fee: 'Outstanding', balance: 1750, average: 71, clubs: ['Football', 'Athletics'], comment: 'Settling well into the senior primary routine. Keep practising times tables.' },
    { id: 'STU-009', name: 'Refilwe Molapisi', gender: 'Girl', klass: 'Std 6A', house: 'Chobe', guardian: 'Grace Molapisi', attendance: 99, fee: 'Paid', balance: 0, average: 93, clubs: ['Music & Choir', 'Debate Society'], comment: 'Outstanding commitment to learning and school life.' },
    { id: 'STU-010', name: 'Tumisang Pule', gender: 'Boy', klass: 'Std 5C', house: 'Kalahari', guardian: 'Kefilwe Pule', attendance: 90, fee: 'Partial', balance: 600, average: 75, clubs: ['Football', 'Athletics'], comment: 'Energetic and improving. Needs a consistent evening reading routine.' },
    { id: 'STU-011', name: 'Keitumetse Mosweu', gender: 'Girl', klass: 'Std 7A', house: 'Okavango', guardian: 'Warona Mosweu', attendance: 97, fee: 'Paid', balance: 0, average: 89, clubs: ['Art Club', 'Spelling Bee'], comment: 'Thoughtful and creative. A positive influence in class discussions.' },
    { id: 'STU-012', name: 'Sipho Ndlovu', gender: 'Boy', klass: 'Std 4B', house: 'Chobe', guardian: 'Nomsa Ndlovu', attendance: 88, fee: 'Outstanding', balance: 2400, average: 65, clubs: ['Football', 'Gardening Club'], comment: 'Building confidence. Small-group support is helping.' },
    { id: 'STU-013', name: 'Anele Dube', gender: 'Girl', klass: 'Std 6B', house: 'Kalahari', guardian: 'Nomvula Dube', attendance: 94, fee: 'Partial', balance: 950, average: 80, clubs: ['Netball', 'Music & Choir'], comment: 'Good progress this term. Encourage more participation in class.' },
    { id: 'STU-014', name: 'Mpho Keabetswe', gender: 'Boy', klass: 'Std 5B', house: 'Okavango', guardian: 'Tshepo Keabetswe', attendance: 95, fee: 'Paid', balance: 0, average: 84, clubs: ['Chess Club', 'Athletics'], comment: 'Consistent worker with a calm approach to problem solving.' },
    { id: 'STU-015', name: 'Lerato Mabena', gender: 'Girl', klass: 'Std 7B', house: 'Chobe', guardian: 'Sarah Mabena', attendance: 98, fee: 'Paid', balance: 0, average: 92, clubs: ['Debate Society', 'Netball'], comment: 'Excellent role model and a strong public speaker.' },
    { id: 'STU-016', name: 'Kagiso Pule', gender: 'Boy', klass: 'Std 4A', house: 'Kalahari', guardian: 'Dineo Pule', attendance: 87, fee: 'Outstanding', balance: 1950, average: 63, clubs: ['Football', 'Chess Club'], comment: 'Needs support with written work. Showing better focus this month.' },
    { id: 'STU-017', name: 'Neo Nkosi', gender: 'Boy', klass: 'Std 4B', house: 'Kalahari', guardian: 'Naledi Nkosi', attendance: 96, fee: 'Paid', balance: 0, average: 81, clubs: ['Football', 'Chess Club'], comment: 'Settled and happy. Reading is improving quickly.' },
    { id: 'STU-018', name: 'Oratile Seretse', gender: 'Girl', klass: 'Std 5C', house: 'Okavango', guardian: 'Masego Seretse', attendance: 93, fee: 'Partial', balance: 700, average: 79, clubs: ['Art Club', 'Athletics'], comment: 'Creative and cooperative. A steady, positive term.' }
  ];

  var STAFF = [
    { id: 'STF-001', name: 'Dr Naledi Seretse', role: 'School Administrator', department: 'Leadership', classes: 'Whole school' },
    { id: 'STF-002', name: 'Mr Thabo Kgosi', role: 'Deputy Head', department: 'Leadership', classes: 'Whole school' },
    { id: 'STF-003', name: 'Ms Amina Patel', role: 'Mathematics Teacher', department: 'Mathematics', classes: 'Std 5-7' },
    { id: 'STF-004', name: 'Mr Sipho Dlamini', role: 'Science Teacher', department: 'Science', classes: 'Std 6-7' },
    { id: 'STF-005', name: 'Ms Grace Molapisi', role: 'English Teacher', department: 'English', classes: 'Std 4-6' },
    { id: 'STF-006', name: 'Coach Tumisang Kgosi', role: 'Sports Coach', department: 'Sport', classes: 'Football, Athletics' },
    { id: 'STF-007', name: 'Nurse Kefilwe Dintwa', role: 'School Nurse', department: 'Health', classes: 'Sickbay' },
    { id: 'STF-008', name: 'Ms Warona Sechele', role: 'Finance Officer', department: 'Finance', classes: 'Bursar' }
  ];

  var CLASSES = [
    { name: 'Std 4A', teacher: 'Ms A. Patel', room: 'R12', learners: 26, attendance: 93 },
    { name: 'Std 4B', teacher: 'Ms G. Molapisi', room: 'R08', learners: 25, attendance: 92 },
    { name: 'Std 5A', teacher: 'Mr S. Dlamini', room: 'Lab 2', learners: 27, attendance: 95 },
    { name: 'Std 5B', teacher: 'Ms K. Kgosi', room: 'R05', learners: 24, attendance: 94 },
    { name: 'Std 6A', teacher: 'Ms A. Patel', room: 'R12', learners: 28, attendance: 96 },
    { name: 'Std 6B', teacher: 'Ms G. Molapisi', room: 'R08', learners: 26, attendance: 93 },
    { name: 'Std 7A', teacher: 'Mr S. Dlamini', room: 'Lab 2', learners: 25, attendance: 97 },
    { name: 'Std 7B', teacher: 'Ms K. Kgosi', room: 'R05', learners: 24, attendance: 95 }
  ];

  var NOTICES = [
    { title: 'Term 2 parent meeting', meta: '18 July 2027 Â· 17:30 Â· School hall' },
    { title: 'Inter-house athletics day', meta: '24 July 2027 Â· 08:00 Â· Main field' },
    { title: 'Library book return week', meta: '21-25 July 2027 Â· All classes' },
    { title: 'Winter uniform reminder', meta: 'All week Â· Please check the uniform note' },
    { title: 'Report collection', meta: '31 July 2027 Â· 14:00 Â· Class teachers' }
  ];

  var TIMETABLE = [
    { day: 'Monday', periods: [['Mathematics', 'Ms Patel', 'R12'], ['English', 'Ms Molapisi', 'R08'], ['Science', 'Mr Dlamini', 'Lab 2'], ['Setswana', 'Ms Kgosi', 'R05'], ['Life Skills', 'Ms Patel', 'R12']] },
    { day: 'Tuesday', periods: [['English', 'Ms Molapisi', 'R08'], ['Mathematics', 'Ms Patel', 'R12'], ['Social Studies', 'Mr Kgosi', 'R03'], ['Science', 'Mr Dlamini', 'Lab 2'], ['Art Club', 'Ms Molapisi', 'Art room']] },
    { day: 'Wednesday', periods: [['Science', 'Mr Dlamini', 'Lab 2'], ['Setswana', 'Ms Kgosi', 'R05'], ['Mathematics', 'Ms Patel', 'R12'], ['English', 'Ms Molapisi', 'R08'], ['Music & Choir', 'Ms Molapisi', 'Hall']] },
    { day: 'Thursday', periods: [['Mathematics', 'Ms Patel', 'R12'], ['Social Studies', 'Mr Kgosi', 'R03'], ['English', 'Ms Molapisi', 'R08'], ['Life Skills', 'Ms Patel', 'R12'], ['Debate Society', 'Ms Molapisi', 'R08']] },
    { day: 'Friday', periods: [['Setswana', 'Ms Kgosi', 'R05'], ['Science', 'Mr Dlamini', 'Lab 2'], ['Mathematics', 'Ms Patel', 'R12'], ['Sport', 'Coach Kgosi', 'Field'], ['Assembly', 'Leadership', 'Hall']] }
  ];

  var ASSESSMENTS = [
    { title: 'Mathematics test 3', klass: 'Std 6A', marked: 28, average: 82, status: 'Marked' },
    { title: 'English comprehension', klass: 'Std 6A', marked: 28, average: 78, status: 'Marked' },
    { title: 'Science practical', klass: 'Std 7A', marked: 25, average: 85, status: 'Marked' },
    { title: 'Setswana reading', klass: 'Std 5B', marked: 24, average: 76, status: 'In progress' }
  ];

  var TEAMS = [
    { name: 'U13 Football', coach: 'Coach Kgosi', players: 18, next: '15 May Â· vs Notwane Primary', sport: 'Football' },
    { name: 'U13 Netball', coach: 'Coach Kgosi', players: 14, next: '22 May Â· vs Maruapula Primary', sport: 'Netball' },
    { name: 'Chess Team', coach: 'Mr Dlamini', players: 8, next: '19 May Â· vs St Joseph\'s College', sport: 'Chess' },
    { name: 'Athletics Squad', coach: 'Coach Kgosi', players: 22, next: '24 July Â· District championships', sport: 'Athletics' }
  ];

  var FIXTURES = [
    { date: '15 May', sport: 'Football', opponent: 'Notwane Primary', venue: 'Home field', time: '09:00' },
    { date: '19 May', sport: 'Chess', opponent: 'St Joseph\'s College', venue: 'Away', time: '14:00' },
    { date: '22 May', sport: 'Netball', opponent: 'Maruapula Primary', venue: 'Home court', time: '09:00' },
    { date: '24 July', sport: 'Athletics', opponent: 'District championships', venue: 'SSKB Stadium', time: '08:00' }
  ];

  var SQUADS = {
    'U13 Football': ['STU-002', 'STU-004', 'STU-006', 'STU-008', 'STU-010', 'STU-012', 'STU-014', 'STU-016', 'STU-017'],
    'U13 Netball': ['STU-001', 'STU-005', 'STU-007', 'STU-009', 'STU-011', 'STU-013', 'STU-015', 'STU-018'],
    'Chess Team': ['STU-001', 'STU-003', 'STU-005', 'STU-014', 'STU-016', 'STU-017'],
    'Athletics Squad': ['STU-005', 'STU-007', 'STU-008', 'STU-010', 'STU-014', 'STU-018']
  };

  var LEARNER_PHOTOS = {
    'STU-001': 'students/learner-01.webp',
    'STU-002': 'students/learner-02.webp',
    'STU-003': 'students/learner-03.webp',
    'STU-004': 'students/learner-04.webp',
    'STU-005': 'students/learner-05.webp',
    'STU-006': 'students/learner-06.webp',
    'STU-007': 'students/learner-07.webp',
    'STU-008': 'students/learner-08.webp',
    'STU-009': 'students/learner-09.webp',
    'STU-010': 'students/learner-10.webp',
    'STU-011': 'students/learner-11.webp',
    'STU-012': 'students/learner-12.webp',
    'STU-013': 'students/learner-13.webp',
    'STU-014': 'students/learner-14.webp',
    'STU-015': 'students/learner-15.webp',
    'STU-016': 'students/learner-16.webp',
    'STU-017': 'students/learner-17.webp',
    'STU-018': 'students/learner-18.webp'
  };

  var VISITS = [
    { studentId: 'STU-001', time: '08:15', reason: 'Headache', outcome: 'Returned to class' },
    { studentId: 'STU-004', time: '09:40', reason: 'Sports scrape', outcome: 'Cleaned and cleared' },
    { studentId: 'STU-005', time: '10:20', reason: 'Asthma check', outcome: 'Monitoring' },
    { studentId: 'STU-012', time: '11:05', reason: 'Stomach ache', outcome: 'Resting in sickbay' }
  ];

  var ROLES = {
    admin: {
      label: 'Administrator',
      person: 'Dr Naledi Seretse',
      title: 'School Administrator',
      nav: [['overview', 'Overview'], ['learners', 'Learners'], ['staff', 'Staff'], ['finance', 'Finance'], ['notices', 'Notices']]
    },
    teacher: {
      label: 'Teacher',
      person: 'Ms Amina Patel',
      title: 'Mathematics Teacher',
      nav: [['overview', 'Overview'], ['classes', 'My classes'], ['timetable', 'Timetable'], ['learners', 'Learners'], ['assessments', 'Assessments']]
    },
    parent: {
      label: 'Parent / Guardian',
      person: 'Mrs Naledi Nkosi',
      title: 'Parent account',
      nav: [['overview', 'Overview'], ['children', 'My children'], ['fees', 'Fees'], ['notices', 'Notices']]
    },
    student: {
      label: 'Learner',
      person: 'Amara Nkosi',
      title: 'Std 6A Â· Kalahari House',
      nav: [['overview', 'Overview'], ['timetable', 'Timetable'], ['marks', 'Marks'], ['clubs', 'Clubs']]
    },
    coach: {
      label: 'Coach',
      person: 'Coach Tumisang Kgosi',
      title: 'Sports Coach',
      nav: [['overview', 'Overview'], ['teams', 'Teams'], ['fixtures', 'Fixtures'], ['squads', 'Squads']]
    },
    nurse: {
      label: 'Nurse',
      person: 'Nurse Kefilwe Dintwa',
      title: 'School Nurse',
      nav: [['overview', 'Overview'], ['visits', 'Today'], ['medication', 'Medication'], ['privacy', 'Privacy']]
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function money(value) {
    return 'P' + Number(value || 0).toLocaleString('en-US');
  }

  function photoFor(id) {
    return LEARNER_PHOTOS[id] || '';
  }

  function avatar(name, className, photo) {
    var source = photo || (window.EthanDemoAvatar ? window.EthanDemoAvatar(name, 200) : '');
    var alt = photo ? 'AI-generated demo portrait for ' + esc(name) : 'Generated avatar for ' + esc(name);
    return '<img class="avatar ' + (className || '') + '" src="' + source + '" alt="' + alt + '">';
  }

  function feeBadge(status) {
    var tone = status === 'Paid' ? 'paid' : (status === 'Partial' ? 'partial' : 'outstanding');
    return '<span class="badge badge--' + tone + '">' + esc(status) + '</span>';
  }

  function gradeFor(mark) {
    if (mark >= 80) return 'A';
    if (mark >= 70) return 'B';
    if (mark >= 60) return 'C';
    if (mark >= 50) return 'D';
    return 'E';
  }

  function marksFor(learner) {
    var number = parseInt(String(learner.id).replace(/\D/g, ''), 10) || 1;
    return SUBJECTS.map(function (subject, index) {
      var delta = ((number * 7 + index * 11) % 13) - 6;
      var mark = Math.max(48, Math.min(98, learner.average + delta));
      return { name: subject.name, teacher: subject.teacher, mark: mark, grade: gradeFor(mark) };
    });
  }

  function findLearner(id) {
    return LEARNERS.filter(function (learner) {
      return learner.id === id;
    })[0];
  }

  function statCard(label, value, note) {
    return '<div class="stat-card"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong><small>' + esc(note) + '</small></div>';
  }

  function noticeList() {
    return '<div class="notice-list">' + NOTICES.map(function (notice) {
      return '<div class="notice-item"><span class="dot"></span><div><strong>' + esc(notice.title) + '</strong><span>' + esc(notice.meta) + '</span></div></div>';
    }).join('') + '</div>';
  }

  function learnerRows(list) {
    return list.map(function (learner) {
      return '<tr>' +
        '<td><button class="person" type="button" onclick="openStudent(\'' + learner.id + '\')">' +
          avatar(learner.name, 'sm', photoFor(learner.id)) +
          '<span><strong>' + esc(learner.name) + '</strong><small>' + esc(learner.id) + '</small></span>' +
        '</button></td>' +
        '<td>' + esc(learner.klass) + '</td>' +
        '<td>' + esc(learner.house) + '</td>' +
        '<td>' + esc(learner.guardian) + '</td>' +
        '<td>' + feeBadge(learner.fee) + '</td>' +
        '<td>' + learner.attendance + '%</td>' +
        '<td><button class="btn btn--secondary btn--sm" type="button" onclick="openStudent(\'' + learner.id + '\')">Profile</button></td>' +
      '</tr>';
    }).join('');
  }

  function staffRows() {
    return STAFF.map(function (person) {
      return '<tr>' +
        '<td><div class="person">' + avatar(person.name, 'sm') + '<span><strong>' + esc(person.name) + '</strong><small>' + esc(person.id) + '</small></span></div></td>' +
        '<td>' + esc(person.role) + '</td>' +
        '<td>' + esc(person.department) + '</td>' +
        '<td>' + esc(person.classes) + '</td>' +
      '</tr>';
    }).join('');
  }

  function classCards() {
    return '<div class="card-grid compact">' + CLASSES.map(function (item) {
      return '<div class="mini-card">' +
        '<span class="eyebrow">' + esc(item.name) + '</span>' +
        '<h3>' + esc(item.teacher) + '</h3>' +
        '<p class="muted">' + item.learners + ' learners Â· ' + esc(item.room) + '</p>' +
        '<div class="bar"><span style="width:' + item.attendance + '%"></span></div>' +
        '<small>' + item.attendance + '% attendance</small>' +
      '</div>';
    }).join('') + '</div>';
  }

  function dayList(day) {
    return '<div class="notice-list">' + day.periods.map(function (period, index) {
      return '<div class="notice-item"><span class="dot"></span><div><strong>' + esc(period[0]) + '</strong><span>Period ' + (index + 1) + ' Â· ' + esc(period[1]) + ' Â· ' + esc(period[2]) + '</span></div></div>';
    }).join('') + '</div>';
  }

  function timetableTable() {
    var periods = ['08:00', '09:00', '10:00', '11:00', '12:00'];
    return '<div class="table-wrap"><table class="timetable"><thead><tr><th>Day</th>' +
      periods.map(function (period) { return '<th>' + period + '</th>'; }).join('') +
      '</tr></thead><tbody>' + TIMETABLE.map(function (day) {
        return '<tr><th>' + esc(day.day) + '</th>' + day.periods.map(function (period) {
          return '<td>' + esc(period[0]) + '<span>' + esc(period[1]) + ' Â· ' + esc(period[2]) + '</span></td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  function marksTable(learner) {
    return '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Subject</th><th>Teacher</th><th>Mark</th><th>Grade</th></tr></thead><tbody>' +
      marksFor(learner).map(function (mark) {
        return '<tr><td>' + esc(mark.name) + '</td><td>' + esc(mark.teacher) + '</td><td>' + mark.mark + '%</td><td><span class="grade">' + mark.grade + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function renderAdmin() {
    var collected = SCHOOL.billed - SCHOOL.outstanding;
    var percent = Math.round(collected / SCHOOL.billed * 100);
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div><span class="eyebrow">Administrator</span><h1>Whole-school overview</h1><p>Manage learners, staff, fees and notices from one dashboard. Every record on this page is synthetic.</p></div>' +
        '<div class="cluster"><button class="btn btn--gold" type="button" onclick="focusLearners()">Open learner directory</button><a class="btn btn--ghost-light" href="?role=teacher">Teacher view</a></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('School roll', SCHOOL.learners, '18 sample profiles') +
        statCard('Staff', SCHOOL.staff, '8 sample profiles') +
        statCard('Attendance', SCHOOL.attendance + '%', 'Term to date') +
        statCard('Fees collected', percent + '%', money(collected) + ' of ' + money(SCHOOL.billed)) +
      '</div>' +
      '<section class="panel" id="learners">' +
        '<div class="panel-head"><div><h2>Learner directory</h2><p id="learnerCount">Showing 18 sample profiles</p></div><label class="search-label">Search <input id="learnerSearch" type="search" placeholder="Name, class, house or guardian" oninput="filterLearners(this.value)"></label></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Learner</th><th>Class</th><th>House</th><th>Guardian</th><th>Fees</th><th>Attendance</th><th></th></tr></thead><tbody id="learnerRows">' + learnerRows(LEARNERS) + '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="staff">' +
        '<div class="panel-head"><div><h2>Staff overview</h2><p>Sample staff profiles</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Staff member</th><th>Role</th><th>Department</th><th>Classes</th></tr></thead><tbody>' + staffRows() + '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="finance">' +
        '<div class="panel-head"><div><h2>Fee collection</h2><p>School-wide synthetic totals</p></div></div>' +
        '<div class="finance-row"><span>Collected</span><div class="bar"><span style="width:' + percent + '%"></span></div><strong>' + money(collected) + '</strong></div>' +
        '<div class="finance-row"><span>Outstanding</span><div class="bar"><span style="width:' + (100 - percent) + '%;background:var(--danger)"></span></div><strong>' + money(SCHOOL.outstanding) + '</strong></div>' +
        '<div class="card-grid compact">' +
          '<div class="mini-card"><span class="eyebrow">Billed</span><h3>' + money(SCHOOL.billed) + '</h3><p class="muted">Term 2, 2027</p></div>' +
          '<div class="mini-card"><span class="eyebrow">Collection rate</span><h3>' + percent + '%</h3><p class="muted">Target: 90%</p><div class="bar"><span style="width:' + percent + '%"></span></div></div>' +
        '</div>' +
      '</section>' +
      '<section class="panel" id="notices">' +
        '<div class="panel-head"><div><h2>Notices</h2><p>Latest school announcements</p></div></div>' +
        noticeList() +
      '</section>';
  }

  function renderTeacher() {
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div><span class="eyebrow">Teacher</span><h1>Good morning, Ms Patel.</h1><p>Your classes, attendance and assessments are ready. This is a synthetic teacher dashboard.</p></div>' +
        '<div class="cluster"><a class="btn btn--gold" href="#learners">View learners</a><a class="btn btn--ghost-light" href="?role=admin">Administrator view</a></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('My classes', CLASSES.length, 'Sample timetable') +
        statCard('Learners', 168, 'Across 6 classes') +
        statCard('Attendance', '94%', 'This week') +
        statCard('Assessments', 18, '4 need marking') +
      '</div>' +
      '<section class="panel" id="classes">' +
        '<div class="panel-head"><div><h2>My classes</h2><p>Class roll and attendance snapshot</p></div></div>' +
        classCards() +
      '</section>' +
      '<section class="panel" id="timetable">' +
        '<div class="panel-head"><div><h2>Today\'s timetable</h2><p>Monday Â· Std 6A</p></div></div>' +
        dayList(TIMETABLE[0]) +
      '</section>' +
      '<section class="panel" id="learners">' +
        '<div class="panel-head"><div><h2>Learners</h2><p>Sample profiles from your classes</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Learner</th><th>Class</th><th>House</th><th>Guardian</th><th>Fees</th><th>Attendance</th><th></th></tr></thead><tbody>' + learnerRows(LEARNERS.slice(0, 10)) + '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="assessments">' +
        '<div class="panel-head"><div><h2>Recent assessments</h2><p>Marks and progress</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Assessment</th><th>Class</th><th>Marked</th><th>Average</th><th>Status</th></tr></thead><tbody>' +
          ASSESSMENTS.map(function (item) {
            return '<tr><td>' + esc(item.title) + '</td><td>' + esc(item.klass) + '</td><td>' + item.marked + '</td><td>' + item.average + '%</td><td><span class="badge ' + (item.status === 'Marked' ? 'badge--paid' : 'badge--partial') + '">' + esc(item.status) + '</span></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</section>';
  }

  function childCard(learner) {
    return '<div class="mini-card">' +
      '<div class="person">' + avatar(learner.name, 'lg', photoFor(learner.id)) + '<div><h3>' + esc(learner.name) + '</h3><p class="muted">' + esc(learner.klass) + ' Â· ' + esc(learner.house) + ' House</p></div></div>' +
      '<div class="bar"><span style="width:' + learner.attendance + '%"></span></div>' +
      '<small>' + learner.attendance + '% attendance Â· ' + feeBadge(learner.fee) + '</small>' +
      '<button class="btn btn--secondary btn--sm" type="button" onclick="openStudent(\'' + learner.id + '\')">View profile</button>' +
    '</div>';
  }

  function renderParent() {
    var children = LEARNERS.filter(function (learner) {
      return learner.id === 'STU-001' || learner.id === 'STU-017';
    });
    var outstanding = children.reduce(function (total, learner) {
      return total + learner.balance;
    }, 0);
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div><span class="eyebrow">Parent / Guardian</span><h1>Family view</h1><p>See your children\'s class, attendance, fees and notices in one place. All profiles are synthetic.</p></div>' +
        '<div class="cluster"><a class="btn btn--gold" href="#children">My children</a><a class="btn btn--ghost-light" href="?role=student">Learner view</a></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('Children', children.length, 'Linked to this account') +
        statCard('Attendance', '96%', 'Average this term') +
        statCard('Outstanding fees', money(outstanding), outstanding ? 'Please review' : 'All up to date') +
        statCard('Notices', NOTICES.length, 'School announcements') +
      '</div>' +
      '<section class="panel" id="children">' +
        '<div class="panel-head"><div><h2>My children</h2><p>Select a child to open their profile</p></div></div>' +
        '<div class="card-grid compact">' + children.map(childCard).join('') + '</div>' +
      '</section>' +
      '<section class="panel" id="fees">' +
        '<div class="panel-head"><div><h2>Family fees</h2><p>Term 2, 2027</p></div></div>' +
        '<div class="finance-row"><span>Billed</span><div class="bar"><span style="width:100%"></span></div><strong>' + money(children.length * 8500) + '</strong></div>' +
        '<div class="finance-row"><span>Outstanding</span><div class="bar"><span style="width:' + (outstanding ? 18 : 0) + '%;background:var(--danger)"></span></div><strong>' + money(outstanding) + '</strong></div>' +
        '<div class="notice notice--info"><div><strong>Demo account.</strong> This family view uses synthetic learners and AI-generated portraits. No real parent or child data is stored.</div></div>' +
      '</section>' +
      '<section class="panel" id="notices">' +
        '<div class="panel-head"><div><h2>Notices</h2><p>Latest school announcements</p></div></div>' +
        noticeList() +
      '</section>';
  }

  function renderStudent() {
    var learner = LEARNERS[0];
    var marks = marksFor(learner);
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div class="student-profile" style="padding:0;margin:0">' +
          avatar(learner.name, 'xl', photoFor(learner.id)) +
          '<div><span class="eyebrow">Learner profile</span><h1>' + esc(learner.name) + '</h1><p>' + esc(learner.klass) + ' Â· ' + esc(learner.house) + ' House Â· ' + esc(learner.id) + '</p></div>' +
        '</div>' +
        '<div class="cluster"><button class="btn btn--gold" type="button" onclick="openStudent(\'' + learner.id + '\')">Open full profile</button></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('Attendance', learner.attendance + '%', 'This term') +
        statCard('Average', learner.average + '%', 'Across 6 subjects') +
        statCard('Clubs', learner.clubs.length, learner.clubs.join(', ')) +
        statCard('Fees', learner.fee, learner.balance ? money(learner.balance) + ' outstanding' : 'All up to date') +
      '</div>' +
      '<section class="panel" id="timetable">' +
        '<div class="panel-head"><div><h2>Weekly timetable</h2><p>Sample week Â· Std 6A</p></div></div>' +
        timetableTable() +
      '</section>' +
      '<section class="panel" id="marks">' +
        '<div class="panel-head"><div><h2>Marks</h2><p>Term 2 continuous assessment</p></div></div>' +
        marksTable(learner) +
      '</section>' +
      '<section class="panel" id="clubs">' +
        '<div class="panel-head"><div><h2>Clubs and activities</h2><p>Signed-up activities</p></div></div>' +
        '<div class="card-grid compact">' + learner.clubs.map(function (club) {
          return '<div class="mini-card"><span class="eyebrow">Activity</span><h3>' + esc(club) + '</h3><p class="muted">Weekly session Â· Attendance recorded</p></div>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="panel">' +
        '<div class="panel-head"><div><h2>Notices</h2><p>Latest school announcements</p></div></div>' +
        noticeList() +
      '</section>';
  }

  function renderCoach() {
    var footballSquad = SQUADS['U13 Football'].map(findLearner).filter(Boolean);
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div><span class="eyebrow">Coach</span><h1>Teams and fixtures</h1><p>Manage squads, fixtures and player profiles. All players and results are synthetic.</p></div>' +
        '<div class="cluster"><a class="btn btn--gold" href="#fixtures">View fixtures</a><a class="btn btn--ghost-light" href="?role=admin">Administrator view</a></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('Teams', TEAMS.length, 'Football, netball, chess, athletics') +
        statCard('Players', 62, 'Across all squads') +
        statCard('Fixtures', FIXTURES.length, 'Upcoming this term') +
        statCard('Squad attendance', '96%', 'Training sessions') +
      '</div>' +
      '<section class="panel" id="teams">' +
        '<div class="panel-head"><div><h2>Teams</h2><p>Coaching assignments and next fixtures</p></div></div>' +
        '<div class="card-grid compact">' + TEAMS.map(function (team) {
          return '<div class="mini-card"><span class="eyebrow">' + esc(team.sport) + '</span><h3>' + esc(team.name) + '</h3><p class="muted">' + esc(team.coach) + ' Â· ' + team.players + ' players</p><p><strong>Next:</strong> ' + esc(team.next) + '</p></div>';
        }).join('') + '</div>' +
      '</section>' +
      '<section class="panel" id="fixtures">' +
        '<div class="panel-head"><div><h2>Fixtures</h2><p>Upcoming matches</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Date</th><th>Sport</th><th>Opponent</th><th>Venue</th><th>Time</th></tr></thead><tbody>' +
          FIXTURES.map(function (fixture) {
            return '<tr><td>' + esc(fixture.date) + '</td><td>' + esc(fixture.sport) + '</td><td>' + esc(fixture.opponent) + '</td><td>' + esc(fixture.venue) + '</td><td>' + esc(fixture.time) + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="squads">' +
        '<div class="panel-head"><div><h2>Football squad</h2><p>Sample player profiles</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Player</th><th>Class</th><th>House</th><th>Attendance</th><th></th></tr></thead><tbody>' +
          footballSquad.map(function (learner) {
            return '<tr><td><button class="person" type="button" onclick="openStudent(\'' + learner.id + '\')">' + avatar(learner.name, 'sm', photoFor(learner.id)) + '<span><strong>' + esc(learner.name) + '</strong><small>' + esc(learner.id) + '</small></span></button></td><td>' + esc(learner.klass) + '</td><td>' + esc(learner.house) + '</td><td>' + learner.attendance + '%</td><td><button class="btn btn--secondary btn--sm" type="button" onclick="openStudent(\'' + learner.id + '\')">Profile</button></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</section>';
  }

  function renderNurse() {
    return '' +
      '<section class="portal-hero" id="overview">' +
        '<div><span class="eyebrow">Nurse</span><h1>Sickbay overview</h1><p>Today\'s synthetic visits, medication schedule and privacy guidance. No real health records are shown.</p></div>' +
        '<div class="cluster"><a class="btn btn--gold" href="#visits">Today\'s visits</a><a class="btn btn--ghost-light" href="?role=admin">Administrator view</a></div>' +
      '</section>' +
      '<div class="stat-grid">' +
        statCard('Visits today', VISITS.length, 'Synthetic entries') +
        statCard('Medication', 2, 'Scheduled today') +
        statCard('Returned to class', 3, 'After assessment') +
        statCard('Follow-ups', 1, 'Monitoring') +
      '</div>' +
      '<section class="panel" id="visits">' +
        '<div class="panel-head"><div><h2>Today\'s visits</h2><p>Synthetic sickbay log</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Learner</th><th>Time</th><th>Reason</th><th>Outcome</th><th></th></tr></thead><tbody>' +
          VISITS.map(function (visit) {
            var learner = findLearner(visit.studentId);
            return '<tr><td><button class="person" type="button" onclick="openStudent(\'' + learner.id + '\')">' + avatar(learner.name, 'sm', photoFor(learner.id)) + '<span><strong>' + esc(learner.name) + '</strong><small>' + esc(learner.klass) + '</small></span></button></td><td>' + esc(visit.time) + '</td><td>' + esc(visit.reason) + '</td><td>' + esc(visit.outcome) + '</td><td><button class="btn btn--secondary btn--sm" type="button" onclick="openStudent(\'' + learner.id + '\')">Profile</button></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="medication">' +
        '<div class="panel-head"><div><h2>Medication schedule</h2><p>Synthetic reminders only</p></div></div>' +
        '<div class="table-wrap"><table class="portal-table"><thead><tr><th>Learner</th><th>Time</th><th>Item</th><th>Status</th></tr></thead><tbody>' +
          '<tr><td>Amara Nkosi</td><td>12:30</td><td>Inhaler (synthetic)</td><td><span class="badge badge--partial">Due</span></td></tr>' +
          '<tr><td>Neo Motsumi</td><td>13:00</td><td>Antihistamine (synthetic)</td><td><span class="badge badge--paid">Given</span></td></tr>' +
        '</tbody></table></div>' +
      '</section>' +
      '<section class="panel" id="privacy">' +
        '<div class="panel-head"><div><h2>Privacy note</h2><p>How this demo handles health data</p></div></div>' +
        '<div class="notice notice--warning"><div><strong>Synthetic data only.</strong> This page is a visual demo. It contains no real learner health information, and the public site never stores medical records.</div></div>' +
      '</section>';
  }

  function renderRole(role) {
    if (role === 'teacher') return renderTeacher();
    if (role === 'parent') return renderParent();
    if (role === 'student') return renderStudent();
    if (role === 'coach') return renderCoach();
    if (role === 'nurse') return renderNurse();
    return renderAdmin();
  }

  function getRole() {
    var requested = '';
    try {
      requested = (new URLSearchParams(window.location.search).get('role') || '').toLowerCase();
    } catch (error) {
      requested = '';
    }
    return ROLES[requested] ? requested : 'admin';
  }

  function render() {
    var role = getRole();
    var meta = ROLES[role];
    document.title = meta.label + ' Demo - Ethan English Medium';
    document.querySelectorAll('.role-tabs a').forEach(function (link) {
      if (link.getAttribute('data-role') === role) {
        link.className = 'active';
        link.setAttribute('aria-current', 'page');
      }
    });
    $('app').innerHTML =
      '<aside class="portal-side">' +
        '<div class="side-profile">' + avatar(meta.person, 'lg', role === 'student' ? photoFor('STU-001') : '') + '<div><strong>' + esc(meta.person) + '</strong><span>' + esc(meta.title) + '</span></div></div>' +
        '<nav class="side-nav" aria-label="Sections">' + meta.nav.map(function (item) {
          return '<a href="#' + item[0] + '">' + esc(item[1]) + '</a>';
        }).join('') + '</nav>' +
        '<div class="side-note"><strong>Synthetic demo</strong>Every name, mark, portrait and record is synthetic. No real learner or staff data is shown.</div>' +
        '<a class="side-link" href="index.html">Back to demo hub</a>' +
      '</aside>' +
      '<section class="portal-content">' + renderRole(role) + '</section>';

    var studentId = '';
    try {
      studentId = new URLSearchParams(window.location.search).get('student') || '';
    } catch (error) {
      studentId = '';
    }
    if (studentId) openStudent(studentId);
  }

  function openStudent(id) {
    var learner = findLearner(id);
    if (!learner) return;
    var marks = marksFor(learner);
    $('studentModalBody').innerHTML =
      '<div class="student-profile">' +
        avatar(learner.name, 'xl', photoFor(learner.id)) +
        '<div><span class="eyebrow">' + esc(learner.id) + '</span><h2 id="studentModalTitle">' + esc(learner.name) + '</h2><p>' + esc(learner.klass) + ' Â· ' + esc(learner.house) + ' House</p><div class="cluster" style="margin-top:8px"><span class="badge badge--info">AI-generated portrait</span>' + feeBadge(learner.fee) + '</div></div>' +
      '</div>' +
      '<div class="detail-grid">' +
        '<div><h3>Profile</h3><dl class="kv">' +
          '<dt>Class</dt><dd>' + esc(learner.klass) + '</dd>' +
          '<dt>House</dt><dd>' + esc(learner.house) + '</dd>' +
          '<dt>Guardian</dt><dd>' + esc(learner.guardian) + '</dd>' +
          '<dt>Attendance</dt><dd>' + learner.attendance + '%</dd>' +
          '<dt>Average</dt><dd>' + learner.average + '%</dd>' +
          '<dt>Fees</dt><dd>' + esc(learner.fee) + (learner.balance ? ' Â· ' + money(learner.balance) + ' outstanding' : '') + '</dd>' +
          '<dt>Clubs</dt><dd>' + esc(learner.clubs.join(', ')) + '</dd>' +
        '</dl></div>' +
        '<div><h3>Subjects</h3><div class="table-wrap"><table class="portal-table"><thead><tr><th>Subject</th><th>Mark</th><th>Grade</th></tr></thead><tbody>' +
          marks.map(function (mark) {
            return '<tr><td>' + esc(mark.name) + '</td><td>' + mark.mark + '%</td><td><span class="grade">' + mark.grade + '</span></td></tr>';
          }).join('') +
        '</tbody></table></div></div>' +
      '</div>' +
      '<div class="profile-note"><strong>Teacher note:</strong> ' + esc(learner.comment) + '<br><span class="muted">This profile and AI-generated portrait are synthetic.</span></div>';
    $('studentModal').hidden = false;
    document.body.classList.add('modal-open');
    var close = document.querySelector('#studentModal .modal-close');
    if (close) close.focus();
  }

  function closeStudent() {
    $('studentModal').hidden = true;
    document.body.classList.remove('modal-open');
  }

  window.openStudent = openStudent;
  window.closeStudent = closeStudent;

  window.filterLearners = function (query) {
    var text = String(query || '').trim().toLowerCase();
    var rows = LEARNERS.filter(function (learner) {
      return !text || (learner.name + ' ' + learner.klass + ' ' + learner.house + ' ' + learner.guardian).toLowerCase().indexOf(text) >= 0;
    });
    $('learnerRows').innerHTML = learnerRows(rows);
    $('learnerCount').textContent = rows.length + ' of ' + LEARNERS.length + ' sample profiles';
  };

  window.focusLearners = function () {
    var panel = $('learners');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var input = $('learnerSearch');
    if (input) input.focus();
  };

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeStudent();
  });

  document.querySelectorAll('[data-close-student]').forEach(function (element) {
    element.addEventListener('click', closeStudent);
  });

  render();
})();
