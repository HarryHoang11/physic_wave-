(function () {
  var SIM_PAGES = [
    {
      file: "mo-phong-song-dung.html",
      shortTitle: "1. Vật lí 11",
      title: "Mô phỏng Sóng dừng trên dây (Vật lí 11)",
      badge: "Giao diện sáng • Đơn vị m, m/s",
      theme: "light",
      description:
        "Khảo sát giao thoa sóng tới và sóng phản xạ theo đơn vị mét (m, m/s), có nút Bước chậm để quan sát từng pha dao động."
    },
    {
      file: "mo-phong-song-dung-thpt.html",
      shortTitle: "2. THPT (Sáng)",
      title: "Mô phỏng Sóng Dừng THPT — Bản Sáng",
      badge: "Giao diện sáng • Đầy đủ công cụ",
      theme: "light",
      description:
        "Chọn nhanh bậc k bằng nút bấm, 5 thẻ thông số trực tiếp, hộp giải thích sóng phản xạ và 3 thẻ tóm tắt công thức THPT."
    },
    {
      file: "song-dung.html",
      shortTitle: "3. THPT (Tối)",
      title: "Mô phỏng Sóng Dừng THPT — Bản Tối",
      badge: "Giao diện tối • Bản gốc",
      theme: "dark",
      description:
        "Giao diện nền tối với thanh trượt bậc k, tốc độ v, tần số f, bước sóng λ (tùy chọn giữ v hoặc f), L, A và tóm tắt lý thuyết."
    },
    {
      file: "mo-phong-song-dung-sua-lai.html",
      shortTitle: "4. THPT (Sửa lại)",
      title: "Mô phỏng Sóng Dừng THPT — Bản Sửa Lại",
      badge: "Giao diện tối • Cải tiến hiển thị",
      theme: "dark",
      description:
        "Bản chỉnh sửa từ bản tối: giữ đầu cố định x = 0 đứng yên khi lệch cộng hưởng, chỉ hiện nút/bụng và đường bao khi đạt sóng dừng chuẩn."
    }
  ];

  window.SIM_PAGES = SIM_PAGES;

  function isEmbedded() {
    if (window.location.search.indexOf("embed=1") !== -1) {
      return true;
    }
    try {
      return window.self !== window.top;
    } catch (err) {
      return true;
    }
  }

  function getCurrentFile() {
    var path = window.location.pathname || "";
    var parts = path.split("/");
    return parts[parts.length - 1] || "";
  }

  var currentFile = getCurrentFile();

  // Do not inject standalone navbar on index.html or inside index.html's iframe
  if (window.SIM_HUB_PAGE || currentFile === "" || currentFile === "index.html" || isEmbedded()) {
    return;
  }

  var currentPage = null;
  for (var i = 0; i < SIM_PAGES.length; i++) {
    if (SIM_PAGES[i].file === currentFile || SIM_PAGES[i].file === currentFile + ".html") {
      currentPage = SIM_PAGES[i];
      break;
    }
  }

  var isDark = currentPage ? currentPage.theme === "dark" : false;

  var style = document.createElement("style");
  style.textContent = [
    "#sharedSimNav {",
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  align-items: center;",
    "  justify-content: space-between;",
    "  gap: 8px;",
    "  padding: 10px 14px;",
    "  border-radius: 12px;",
    "  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;",
    "  font-size: 13.5px;",
    isDark
      ? "  background: rgba(30, 41, 59, 0.92); border: 1px solid rgba(148, 163, 184, 0.22); color: #e2e8f0;"
      : "  background: #ffffff; border: 1px solid #e2e8f0; color: #0f172a; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);",
    "}",
    "#sharedSimNav .sim-nav-links {",
    "  display: flex;",
    "  flex-wrap: wrap;",
    "  align-items: center;",
    "  gap: 6px;",
    "}",
    "#sharedSimNav a {",
    "  text-decoration: none;",
    "  padding: 6px 11px;",
    "  border-radius: 8px;",
    "  font-weight: 600;",
    "  line-height: 1.3;",
    "  transition: background 0.15s, color 0.15s, border-color 0.15s;",
    isDark
      ? "  color: #cbd5e1; background: rgba(15, 23, 42, 0.45); border: 1px solid rgba(148, 163, 184, 0.18);"
      : "  color: #334155; background: #f8fafc; border: 1px solid #e2e8f0;",
    "}",
    "#sharedSimNav a:hover {",
    isDark
      ? "  background: rgba(56, 189, 248, 0.15); color: #f8fafc; border-color: rgba(56, 189, 248, 0.4);"
      : "  background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe;",
    "}",
    "#sharedSimNav a.is-home {",
    isDark
      ? "  color: #38bdf8;"
      : "  color: #1d4ed8;",
    "}",
    "#sharedSimNav a.is-active {",
    isDark
      ? "  background: linear-gradient(135deg, #0284c7, #4f46e5); color: #ffffff; border-color: transparent;"
      : "  background: #1d4ed8; color: #ffffff; border-color: #1d4ed8;",
    "}"
  ].join("\n");
  document.head.appendChild(style);

  var nav = document.createElement("nav");
  nav.id = "sharedSimNav";
  nav.setAttribute("aria-label", "Chuyển nhanh giữa các mô phỏng");

  var homeLink = document.createElement("a");
  homeLink.href = "index.html";
  homeLink.className = "is-home";
  homeLink.textContent = "← Trang chủ";
  nav.appendChild(homeLink);

  var linksWrap = document.createElement("div");
  linksWrap.className = "sim-nav-links";

  for (var j = 0; j < SIM_PAGES.length; j++) {
    var item = SIM_PAGES[j];
    var a = document.createElement("a");
    a.href = item.file;
    a.textContent = item.shortTitle;
    a.title = item.title;
    if (currentPage && item.file === currentPage.file) {
      a.className = "is-active";
      a.setAttribute("aria-current", "page");
    }
    linksWrap.appendChild(a);
  }

  nav.appendChild(linksWrap);

  var container = document.querySelector(".container");
  if (container) {
    var containerStyle = window.getComputedStyle(container);
    if (containerStyle.display !== "flex") {
      nav.style.marginBottom = "16px";
    }
    container.insertBefore(nav, container.firstChild);
  } else {
    nav.style.marginBottom = "16px";
    document.body.insertBefore(nav, document.body.firstChild);
  }
})();
