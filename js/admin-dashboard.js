document.addEventListener("DOMContentLoaded", () => {
  const courseList = document.getElementById("adminCourseList");
  const courseName = document.getElementById("courseName");
  const courseImg = document.getElementById("courseImg");
  const addCourseBtn = document.getElementById("addCourseBtn");
  const courseCount = document.getElementById("courseCount");
  const studentCount = document.getElementById("studentCount");
  const income = document.getElementById("income");

  let courses = [
    { title: "Frontend Development", img: "img/courses/1.jpg" },
    { title: "Backend Fundamentals", img: "img/courses/2.jpg" },
  ];

  let students = [
    { name: "Azizbek To‘raev", course: "Frontend Development" },
    { name: "Laylo Hamroyeva", course: "Backend Fundamentals" },
  ];

  function updateDashboard() {
    courseList.innerHTML = "";
    courseCount.textContent = courses.length;
    studentCount.textContent = students.length;
    income.textContent = (courses.length * 120).toFixed(2);

    courses.forEach((c, i) => {
      const div = document.createElement("div");
      div.className = "col-md-4";
      div.innerHTML = `
        <div class="course-card">
          <img src="${c.img}" alt="${c.title}" class="img-fluid rounded">
          <h5>${c.title}</h5>
          <button class="btn btn-danger btn-sm" data-index="${i}">O‘chirish</button>
        </div>
      `;
      courseList.appendChild(div);
    });

    document.querySelectorAll(".btn-danger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const idx = e.target.dataset.index;
        courses.splice(idx, 1);
        updateDashboard();
      });
    });
  }

  addCourseBtn.addEventListener("click", () => {
    if (courseName.value && courseImg.value) {
      courses.push({ title: courseName.value, img: courseImg.value });
      courseName.value = "";
      courseImg.value = "";
      updateDashboard();
    } else {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
    }
  });

  updateDashboard();
});

document.addEventListener("DOMContentLoaded", () => {
  const adminCourseList = document.getElementById("adminCourseList");
  const courseCount = document.getElementById("courseCount");
  const studentCount = document.getElementById("studentCount");
  const income = document.getElementById("income");
  const addCourseBtn = document.getElementById("addCourseBtn");

  let courses = [
    { name: "Frontend", img: "img/courses/1.jpg" },
    { name: "Python", img: "img/courses/2.jpg" },
  ];

  const renderCourses = () => {
    adminCourseList.innerHTML = courses
      .map(
        (c) => `
      <div class="col-lg-3">
        <div class="course-item">
          <img src="${c.img}" alt="">
          <h5>${c.name}</h5>
        </div>
    </div>`
      )
      .join("");

    courseCount.textContent = courses.length;
    studentCount.textContent = 50 + courses.length * 20;
    income.textContent = courses.length * 1000;
  };

  addCourseBtn.addEventListener("click", () => {
    const name = document.getElementById("courseName").value;
    const img = document.getElementById("courseImg").value;

    if (name && img) {
      courses.push({ name, img });
      renderCourses();
    }
  });

  renderCourses();
});
