function NhapThongTin() {

    let hoTen = prompt("Nhập họ và tên:");
    let namSinh = Number(prompt("Nhập năm sinh:"));

    const namHienTai = new Date().getFullYear();

    if (namSinh < 1900 || namSinh > namHienTai) {
        alert("Năm sinh không hợp lệ!");
        return;
    }

    let tuoi = namHienTai - namSinh;

    let loai = "";

    if (tuoi < 18) {
        loai = "Chưa đủ 18 tuổi";
    }
    else if (tuoi <= 30) {
        loai = "Thanh niên";
    }
    else if (tuoi <= 60) {
        loai = "Người trưởng thành";
    }
    else {
        loai = "Người cao tuổi";
    }

    document.getElementById("ThongTin").innerHTML =
        "<b>Họ và tên:</b> " + hoTen + "<br>" +
        "<b>Tuổi:</b> " + tuoi + "<br>" +
        "<b>Phân loại:</b> " + loai;

}