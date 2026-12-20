document.addEventListener("DOMContentLoaded", function () {

    const danhSachMon = document.querySelectorAll(".mon-item");
    const nutLoc = document.querySelectorAll("#bo-loc-mon button");
    const noiDungGio = document.getElementById("noi-dung-gio-hang");
    const soLuongGio = document.getElementById("so-luong-gio");
    const tongTienGio = document.getElementById("tong-tien-gio");
    const khungThongBao = document.getElementById("khung-thong-bao-noi");

    let gioHang = [];

    try {
        gioHang = JSON.parse(localStorage.getItem("gioHangNAU")) || [];
        if (!Array.isArray(gioHang)) gioHang = [];
    } catch (e) {
        gioHang = [];
    }
    function dinhDangTien(tien) {
        return Number(tien).toLocaleString("vi-VN") + "đ";
    }
    function luuGioHang() {
        localStorage.setItem("gioHangNAU", JSON.stringify(gioHang));
    }
    function hienThongBao(noiDung, loai = "success") {
        const thongBao = document.createElement("div");
        thongBao.className = "thong-bao" + (loai === "loi" ? " loi" : "");
        thongBao.textContent = noiDung;
        khungThongBao.appendChild(thongBao);

        setTimeout(function () {
            thongBao.remove();
        }, 3000);
    }
    function themVaoGio(nutBam, muaNgay) {
        const id = nutBam.dataset.id;
        const ten = nutBam.dataset.ten;
        const gia = Number(nutBam.dataset.gia);
        const anh = nutBam.dataset.anh;

        if (!id || !ten || gia <= 0) {
            hienThongBao("Thông tin món ăn không hợp lệ!", "loi");
            return;
        }

        const monTonTai = gioHang.find(function (mon) {
            return mon.id === id;
        });

        if (monTonTai) {
            monTonTai.soLuong++;
        } else {
            gioHang.push({
                id: id,
                ten: ten,
                gia: gia,
                anh: anh,
                soLuong: 1
            });
        }

        capNhatGioHang();

        if (muaNgay) {
            hienThongBao("Đã thêm " + ten + " vào giỏ hàng!");
            moGioHang();
        } else {
            hienThongBao("Đã thêm " + ten + " vào giỏ hàng thành công!");
        }
    }
    function capNhatGioHang() {
        noiDungGio.innerHTML = "";

        let tongSoLuong = 0;
        let tongTien = 0;

        gioHang.forEach(function (mon, index) {
            tongSoLuong += mon.soLuong;
            tongTien += mon.gia * mon.soLuong;

            const dong = document.createElement("div");
            dong.className = "d-flex align-items-center gap-2 border-bottom py-3";

            const anh = document.createElement("img");
            anh.src = mon.anh;
            anh.alt = mon.ten;
            anh.className = "anh-gio-hang";
            anh.onerror = function () {
                this.src = "https://placehold.co/100x100?text=Mon";
            };

            const thongTin = document.createElement("div");
            thongTin.className = "flex-grow-1";

            const ten = document.createElement("h6");
            ten.className = "fw-bold mb-1";
            ten.textContent = mon.ten;

            const gia = document.createElement("div");
            gia.className = "text-danger fw-bold";
            gia.textContent = dinhDangTien(mon.gia);

            const soLuong = document.createElement("div");
            soLuong.className = "d-flex align-items-center gap-2 mt-2";

            const nutGiam = document.createElement("button");
            nutGiam.type = "button";
            nutGiam.className = "btn btn-sm btn-outline-secondary";
            nutGiam.textContent = "-";
            nutGiam.dataset.index = index;
            nutGiam.classList.add("nut-giam-sl");

            const hienSoLuong = document.createElement("span");
            hienSoLuong.textContent = mon.soLuong;

            const nutTang = document.createElement("button");
            nutTang.type = "button";
            nutTang.className = "btn btn-sm btn-outline-secondary";
            nutTang.textContent = "+";
            nutTang.dataset.index = index;
            nutTang.classList.add("nut-tang-sl");

            soLuong.append(nutGiam, hienSoLuong, nutTang);
            thongTin.append(ten, gia, soLuong);

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "btn btn-sm btn-outline-danger nut-xoa-mon";
            nutXoa.innerHTML = '<i class="bi bi-trash"></i>';
            nutXoa.dataset.index = index;

            dong.append(anh, thongTin, nutXoa);
            noiDungGio.appendChild(dong);
        });

        if (gioHang.length === 0) {
            noiDungGio.innerHTML = `
                <div class="text-center text-muted py-5">
                    <i class="bi bi-cart-x display-1"></i>
                    <h5 class="mt-3">Giỏ hàng đang trống!</h5>
                    <p>Hãy chọn món ăn bạn yêu thích.</p>
                </div>
            `;
        }

        soLuongGio.textContent = tongSoLuong;
        tongTienGio.textContent = dinhDangTien(tongTien);

        luuGioHang();
    }
    function moGioHang() {
        const gio = document.getElementById("nganKeoGioHang");
        bootstrap.Offcanvas.getOrCreateInstance(gio).show();
    }
    nutLoc.forEach(function (nut) {
        nut.addEventListener("click", function () {
            const loaiChon = this.dataset.loai;

            nutLoc.forEach(function (button) {
                button.classList.remove("btn-warning", "fw-bold");
                button.classList.add("btn-outline-dark");
            });

            this.classList.remove("btn-outline-dark");
            this.classList.add("btn-warning", "fw-bold");

            danhSachMon.forEach(function (mon) {
                if (loaiChon === "tat-ca" || mon.dataset.loai === loaiChon) {
                    mon.classList.remove("d-none");
                } else {
                    mon.classList.add("d-none");
                }
            });
        });
    });
    document.addEventListener("click", function (e) {

        const nutThem = e.target.closest(".nut-them-gio");
        if (nutThem) {
            themVaoGio(nutThem, false);
            return;
        }

        const nutMua = e.target.closest(".nut-mua-ngay");
        if (nutMua) {
            themVaoGio(nutMua, true);
            return;
        }

        const nutTang = e.target.closest(".nut-tang-sl");
        if (nutTang) {
            const index = Number(nutTang.dataset.index);
            if (gioHang[index]) {
                gioHang[index].soLuong++;
                capNhatGioHang();
            }
            return;
        }

        const nutGiam = e.target.closest(".nut-giam-sl");
        if (nutGiam) {
            const index = Number(nutGiam.dataset.index);
            if (gioHang[index]) {
                gioHang[index].soLuong--;
                if (gioHang[index].soLuong <= 0) {
                    gioHang.splice(index, 1);
                }
                capNhatGioHang();
            }
            return;
        }

        const nutXoa = e.target.closest(".nut-xoa-mon");
        if (nutXoa) {
            const index = Number(nutXoa.dataset.index);
            if (gioHang[index]) {
                const tenMon = gioHang[index].ten;
                gioHang.splice(index, 1);
                capNhatGioHang();
                hienThongBao("Đã xóa " + tenMon + " khỏi giỏ hàng!");
            }
        }
    });
    document.getElementById("nut-thanh-toan").addEventListener("click", function () {
        if (gioHang.length === 0) {
            hienThongBao("Giỏ hàng đang trống, hãy chọn món trước!", "loi");
            return;
        }

        const tongTien = gioHang.reduce(function (tong, mon) {
            return tong + mon.gia * mon.soLuong;
        }, 0);

        const soMon = gioHang.reduce(function (tong, mon) {
            return tong + mon.soLuong;
        }, 0);

        gioHang = [];
        capNhatGioHang();

        bootstrap.Offcanvas.getOrCreateInstance(
            document.getElementById("nganKeoGioHang")
        ).hide();

        hienThongBao(
            "Mua hàng thành công! Bạn đã mua " + soMon +
            " món. Tổng tiền: " + dinhDangTien(tongTien)
        );
    });
    document.getElementById("nut-xoa-gio").addEventListener("click", function () {
        if (gioHang.length === 0) {
            hienThongBao("Giỏ hàng đang trống!", "loi");
            return;
        }

        gioHang = [];
        capNhatGioHang();
        hienThongBao("Đã xóa toàn bộ giỏ hàng!");
    });
    capNhatGioHang();

});