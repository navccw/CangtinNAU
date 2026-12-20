document.addEventListener("DOMContentLoaded", function () {

  const cacNutTrang = document.querySelectorAll("#phan-trang .page-link");
  const cacTrang = document.querySelectorAll(".danh-sach-trang");

  cacNutTrang.forEach(function (nut) {
    nut.addEventListener("click", function () {
      const soTrang = this.getAttribute("data-so-trang");
      cacTrang.forEach(function (trang) {
        trang.classList.add("d-none");
      });
      document.getElementById("trang-" + soTrang).classList.remove("d-none");

      document.querySelectorAll("#phan-trang .page-item").forEach(function (li) {
        li.classList.remove("active");
      });
      this.parentElement.classList.add("active");
    });
  });

  const cacNutChuDe = document.querySelectorAll("#bo-loc-chu-de button");
  const oTimKiem = document.getElementById("o-tim-kiem");
  const tatCaBaiViet = document.querySelectorAll(".the-bai-viet");
  const khungPhanTrang = document.getElementById("khung-phan-trang");
  const thongBaoTrong = document.getElementById("khong-tim-thay");

  let chuDeHienTai = "tat-ca";

  function locBaiViet(chuDeChon, tuKhoa) {
    if (chuDeChon !== "tat-ca" || tuKhoa !== "") {
      cacTrang.forEach(function (t) {
        t.classList.remove("d-none");
      });
      khungPhanTrang.classList.add("d-none");
    } else {
      document.getElementById("trang-1").classList.remove("d-none");
      document.getElementById("trang-2").classList.add("d-none");
      khungPhanTrang.classList.remove("d-none");
      document.querySelectorAll("#phan-trang .page-item").forEach(function (li, index) {
        li.classList.toggle("active", index === 0);
      });
    }

    let soBaiHienThi = 0;

    tatCaBaiViet.forEach(function (bai) {
      const chuDeBai = bai.getAttribute("data-chu-de");
      const tieuDeBai = bai.querySelector(".card-title").textContent.toLowerCase();

      const khopChuDe = (chuDeChon === "tat-ca" || chuDeBai === chuDeChon);
      const khopTuKhoa = tieuDeBai.includes(tuKhoa.toLowerCase());

      if (khopChuDe && khopTuKhoa) {
        bai.classList.remove("d-none");
        soBaiHienThi++;
      } else {
        bai.classList.add("d-none");
      }
    });
    if (soBaiHienThi === 0) {
      thongBaoTrong.classList.remove("d-none");
    } else {
      thongBaoTrong.classList.add("d-none");
    }
  }
  cacNutChuDe.forEach(function (nut) {
    nut.addEventListener("click", function () {
      cacNutChuDe.forEach(function (b) {
        b.className = "btn btn-outline-dark btn-sm";
      });
      this.className = "btn btn-warning btn-sm fw-bold";

      chuDeHienTai = this.getAttribute("data-chu-de");
      locBaiViet(chuDeHienTai, oTimKiem.value.trim());
    });
  });
  oTimKiem.addEventListener("input", function () {
    locBaiViet(chuDeHienTai, this.value.trim());
  });
  const cacNutDocThem = document.querySelectorAll(".nut-doc-them");
  const bangChiTiet = new bootstrap.Modal(document.getElementById("bangChiTiet"));

  cacNutDocThem.forEach(function (nut) {
    nut.addEventListener("click", function (e) {
      e.preventDefault();

      const theCard = this.closest(".card");
      const linkAnh = theCard.querySelector("img").src;
      const tieuDe = theCard.querySelector(".card-title").textContent;
      const ngayDang = theCard.querySelector("small").textContent;
      const giaBan = this.getAttribute("data-gia");
      const noiDung = this.getAttribute("data-noi-dung");
      document.getElementById("anh-modal").src = linkAnh;
      document.getElementById("tieu-de-modal").textContent = tieuDe;
      document.getElementById("ngay-modal").textContent = ngayDang;
      document.getElementById("gia-modal").textContent = "Giá thực đơn: " + giaBan;
      document.getElementById("noi-dung-modal").textContent = noiDung;

      bangChiTiet.show();
    });
  });
  const formBinhLuan = document.getElementById("form-binh-luan");
  const danhSachBinhLuan = document.getElementById("danh-sach-binh-luan");

  formBinhLuan.addEventListener("submit", function (e) {
    e.preventDefault();

    const ten = document.getElementById("ten-nguoi-binh-luan").value.trim();
    const noiDung = document.getElementById("noi-dung-binh-luan").value.trim();

    if (ten === "" || noiDung === "") return;

    const binhLuanMoi = document.createElement("div");
    binhLuanMoi.className = "bg-warning-subtle p-3 rounded mb-2 border border-warning";
    binhLuanMoi.innerHTML = `
      <div class="d-flex justify-content-between">
        <strong class="small">${ten}</strong>
        <small class="text-muted">Vừa xong</small>
      </div>
      <p class="small mb-0 mt-1 text-dark">${noiDung}</p>
    `;

    danhSachBinhLuan.prepend(binhLuanMoi);
    formBinhLuan.reset();
  });

});
  const inputGopY = document.getElementById("input-gop-y-footer");
  const btnGopY = document.getElementById("btn-gop-y-footer");

  if (btnGopY && inputGopY) {
    btnGopY.addEventListener("click", function () {
      const tenMon = inputGopY.value.trim();

      if (tenMon === "") {
        alert("Vui lòng nhập tên món ăn bạn muốn góp ý!");
        inputGopY.focus();
        return;
      }

      alert('Cảm ơn bạn đã góp ý món "' + tenMon + '"! Căng tin NAU đã ghi nhận.');
      inputGopY.value = ""; // Xóa chữ trong ô sau khi gửi thành công
    });
  }