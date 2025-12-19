const pages = document.querySelectorAll(".page");

function show(id) {
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function goHome() {
    show("home");
}

function openLogin() {
    show("login");
}

function openContent(year) {
    localStorage.setItem("year", year);
    loadContent();
    show("content");
}

function login() {
    if (user.value === "علي التوني" && pass.value === "54321") {
        show("admin");
    } else {
        error.innerText = "بيانات الدخول غير صحيحة";
    }
}

function addContent() {
    if (!year.value || !title.value) {
        alert("اختر الفرقة واكتب العنوان");
        return;
    }

    let data = JSON.parse(localStorage.getItem("data")) || [];

    data.push({
        year: year.value,
        title: title.value,
        pdf: pdf.value,
        video: video.value
    });

    localStorage.setItem("data", JSON.stringify(data));
    alert("تمت الإضافة");

    title.value = pdf.value = video.value = "";
}

function loadContent() {
    const year = localStorage.getItem("year");
    contentTitle.innerText = year;

    let data = JSON.parse(localStorage.getItem("data")) || [];
    let list = document.getElementById("contentList");
    list.innerHTML = "";

    let filtered = data.filter(i => i.year === year);

    if (filtered.length === 0) {
        list.innerHTML = "<p>لا يوجد محتوى بعد</p>";
    }

    filtered.forEach(i => {
                list.innerHTML += `
      <div class="item">
        <h4>${i.title}</h4>
        ${i.pdf ? `<button onclick="openViewer('${i.pdf}', 'pdf')">📄 عرض PDF</button>` : ""}
        ${i.video ? `<button onclick="openViewer('${i.video}', 'video')">▶️ عرض الفيديو</button>` : ""}
      </div>
    `;
  });
}

/* فتح المحتوى مدمج */
function openViewer(url, type) {
  const frame = document.getElementById("viewerFrame");

  if (type === "video") {
    const videoId = url.split("v=")[1];
    frame.src = `https://www.youtube.com/embed/${videoId}`;
  } else {
    frame.src = url;
  }

  show("viewer");
}

function closeViewer() {
  document.getElementById("viewerFrame").src = "";
  show("content");
}