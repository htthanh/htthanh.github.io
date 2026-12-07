// SHA-256 của code truy cập (code cố định, không ghi thẳng trong file)
const CODE_HASH = "dfe6e863b58b8ad4c25e93077e72b892c33cb20c403707c55cc991ae1f47d37c";

// Danh sách tài liệu: thêm tài liệu mới = chép file vào docs/ rồi thêm 1 dòng ở đây
const DOCS = [
  {
    title: "Kujala et al. (2018): Temporal distance profile & mcpCSA",
    meta: "Slides · 2026-11-19",
    desc: "Pareto-optimal journeys, temporal distance profile, CSA/mcpCSA chạy tay, so sánh với Huynh & Barthelemy (2022).",
    url: "docs/kujala2018-mcpcsa.html",
  },
  {
    title: "GTFS file format: định dạng dữ liệu lịch chạy giao thông công cộng",
    meta: "Slides · 2026-11-24",
    desc: "GTFS là gì, nguồn gốc & lịch sử, các file và quan hệ, feed mẫu, stop_times → connection (temporal graph), code Python, nguồn download dataset.",
    url: "docs/gtfs-file-format.html",
  },
  {
    title: "P2, MY-Python, MY-Numba: cùng thuật toán, ba cách cài đặt",
    meta: "Slides · 2026-12-01",
    desc: "Bước 5 của pipeline busnet (TP.HCM, khung 07–10): igraph trong hb_runnable_v2, heap Python thuần và heap biên dịch bằng Numba; độ trùng khớp và thời gian kernel.",
    url: "docs/hb-p2-my-python-my-numba.html",
  },
  {
    title: "EXP-HB-011: pipeline toàn ngày trên 140 khung giờ [t, t + s]",
    meta: "Slides · 2026-12-02",
    desc: "Kết quả trên FitPrivate: số process, thời gian từng bước của mỗi khung, biến động của top-10 connectivity.",
    url: "docs/hb-exp011-140-khung.html",
  },
  {
    title: "X1 (pilot): horizon đến nơi và right-censoring",
    meta: "Slides · 2026-12-03",
    desc: "Path khởi hành trong [t, t + s] được đến nơi tới t + s + 90 phút; so với H = 0 trên 4 khung bắt đầu lúc 07:00.",
    url: "docs/hb-x1-pilot-horizon.html",
  },
  {
    title: "X4: độ ổn định xếp hạng stop giữa các khung giờ và so với mạng topological",
    meta: "Slides · 2026-12-03",
    desc: "Kendall τ_b, Jaccard@10, RBO, bootstrap theo khối không gian, gộp stop thành station trên 140 khung.",
    url: "docs/hb-x4-rank-stability.html",
  },
  {
    title: "X5: chi phí đầu cuối và co giãn của pipeline hb_my_python",
    meta: "Slides · 2026-12-03",
    desc: "Chi phí theo phạm vi, khấu hao, theo độ dài khung; thời gian tìm path theo kích thước bài toán; môi trường đo.",
    url: "docs/hb-x5-performance.html",
  },
  {
    title: "X1 (full run): hiệu ứng độ dài khung là artefact của right-censoring",
    meta: "Slides · 2026-12-03",
    desc: "So lại cả lưới 140 khung với kết quả H = 0 khi cho phép đến nơi tới t + s + 90 phút.",
    url: "docs/hb-x1-horizon-full-run.html",
  },
  {
    title: "X2: giờ khởi hành và thời gian chờ ban đầu",
    meta: "Slides · 2026-12-05",
    desc: "Travel time theo ngữ nghĩa earliest arrival từ các giờ khởi hành τ, so với ngữ nghĩa HB2022 trên 140 khung.",
    url: "docs/hb-x2-departure-sampling.html",
  },
  {
    title: "EXP-HB-017: SUN (prediction) so với timetable",
    meta: "Slides · 2026-12-05",
    desc: "Pipeline v6 trên đồ thị temporal dựng từ chuyến xe quan sát ngày 2022-03-27, so với run timetable và mô hình topological của HB.",
    url: "docs/hb-exp017-sun-vs-timetable.html",
  },
  {
    title: "EXP-HB-017: MON, SUN (prediction) so với timetable và topological",
    meta: "Slides · 2026-12-06",
    desc: "So sánh accessibility, PD và xếp hạng giữa hai ngày prediction, run timetable P-20261201-s2 và mô hình topological trên 140 khung.",
    url: "docs/hb-exp017-mon-sun-vs-timetable-topo.html",
  },
  {
    title: "X5s: strong scaling của S3 (p = 1..40 worker)",
    meta: "Slides · 2026-12-07",
    desc: "Đo trực tiếp thời gian S3 với p = 1, 2, 4, 8, 16, 32, 40 worker trên 6 khung đại diện của EXP-HB-011; speedup 16–27 lần ở p = 40.",
    url: "docs/hb-x5s-strong-scaling-s3.html",
  },
];

const $ = (id) => document.getElementById(id);

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function showList() {
  $("gate").classList.add("hidden");
  $("list").classList.remove("hidden");
  $("docs").innerHTML = DOCS.map((d) =>
    `<a class="doc" href="${d.url}"><div class="t">${d.title}</div><div class="m">${d.meta}</div><div class="d">${d.desc}</div></a>`
  ).join("");
}

$("gate").addEventListener("submit", async (e) => {
  e.preventDefault();
  if ((await sha256($("code").value.trim())) === CODE_HASH) {
    sessionStorage.setItem("htt_phd_ok", "1");
    showList();
  } else {
    $("err").textContent = "Code không đúng.";
  }
});

$("code").addEventListener("input", () => {
  $("code").value = $("code").value.replace(/\D/g, "").slice(0, 6);
  $("err").textContent = "";
});

$("lock").addEventListener("click", () => {
  sessionStorage.removeItem("htt_phd_ok");
  location.reload();
});

if (sessionStorage.getItem("htt_phd_ok") === "1") showList();
else $("code").focus();
