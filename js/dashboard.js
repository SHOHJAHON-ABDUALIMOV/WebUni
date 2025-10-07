document.addEventListener("DOMContentLoaded", () => {
  const courseList = document.getElementById("course-list");

  const courses = [
    {
      title: "Frontend Development",
      img: "img/courses/1.jpg",
      status: "Davom etmoqda",
    },
    {
      title: "Backend Fundamentals",
      img: "img/courses/2.jpg",
      status: "Yakunlangan",
    },
    {
      title: "UI/UX Dizayn",
      img: "img/courses/3.jpg",
      status: "Ro‘yxatdan o‘tgan",
    },
  ];

  courses.forEach((course) => {
    const div = document.createElement("div");
    div.className = "col-md-6 col-lg-4";
    div.innerHTML = `
      <div class="course-card">
        <img src="${course.img}" alt="${course.title}">
        <h5>${course.title}</h5>
        <p>Status: <strong>${course.status}</strong></p>
        <button class="btn btn-primary btn-sm">Batafsil</button>
      </div>
    `;
    courseList.appendChild(div);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const courses = [
    { title: "Frontend kursi", img: "img/courses/1.jpg", progress: 75 },
    { title: "Backend kursi", img: "img/courses/2.jpg", progress: 50 },
  ];

  const courseList = document.getElementById("course-list");
  courseList.innerHTML = courses
    .map(
      (c) => `
    <div class="col-lg-6">
      <div class="course-card">
        <img src="${c.img}" alt="${c.title}">
        <h5>${c.title}</h5>
        <p>O‘zlashtirish: ${c.progress}%</p>
      </div>
    </div>`
    )
    .join("");
});
