// Hệ thống dữ liệu chi tiết của từng sản phẩm linh kiện máy tính
const productsData = {
    "cpu-i9": {
        title: "CPU Intel Core i9-14900K (Up To 6.0GHz, 24 Nhân 32 Luồng)",
        currentPrice: "15.500.000VNĐ",
        oldPrice: "16.999.000VNĐ",
       image: "../assets/images/bootstrap/cpu.jpg",
        desc: "Intel Core i9-14900K là bộ vi xử lý đầu bảng thế hệ thứ 14 mang đến hiệu năng đa nhiệm tuyệt đỉnh với kiến trúc lai (hybrid). Sở hữu tốc độ xung nhịp boost lên đến 6.0GHz, đây là lựa chọn tối thượng cho các game thủ hardcore, streamer và những nhà sáng tạo nội dung chuyên nghiệp cần xử lý khối lượng công việc khổng lồ.",
        specs: [
            "<strong>Socket:</strong> LGA 1700",
            "<strong>Số nhân/luồng:</strong> 24 Nhân (8 P-core + 16 E-core) / 32 Luồng",
            "<strong>Xung nhịp:</strong> Cơ bản 3.2GHz, Tối đa 6.0GHz",
            "<strong>Bộ nhớ đệm:</strong> 36MB Intel Smart Cache",
            "<strong>Hỗ trợ RAM:</strong> DDR5 5600 MT/s | DDR4 3200 MT/s",
            "<strong>Điện năng tiêu thụ:</strong> Cơ bản 125W - Tối đa 253W",
            "Hàng chính hãng Intel (Bảo hành 36 tháng)"
        ]
    },
    "vga-rtx4090": {
        title: "Card Màn Hình ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X",
        currentPrice: "56.990.000VNĐ",
        oldPrice: "59.500.000VNĐ",
       image: "../assets/images/bootstrap/card.jpg",
        desc: "ASUS ROG Strix GeForce RTX 4090 24GB mang ý nghĩa hoàn toàn mới cho cụm từ 'thống trị'. Từ trong ra ngoài, mọi chi tiết trên card đều tạo không gian cho GPU vận hành thoải mái và đạt hiệu năng đỉnh cao nhờ kiến trúc NVIDIA Ada Lovelace siêu hiệu quả, kết hợp hệ thống tản nhiệt buồng hơi mới cực mát.",
        specs: [
            "<strong>Bộ nhớ đồ họa:</strong> 24GB GDDR6X",
            "<strong>Băng thông bộ nhớ:</strong> 384-bit",
            "<strong>Xung nhịp tăng tốc:</strong> 2640 MHz (OC mode)",
            "<strong>Cổng kết nối:</strong> 2 x HDMI 2.1a, 3 x DisplayPort 1.4a",
            "<strong>Nguồn khuyến cáo:</strong> Từ 1000W trở lên (Cáp nguồn mới 16-pin)",
            "<strong>Hệ thống tản nhiệt:</strong> 3 quạt Axial-tech và thiết kế tản nhiệt dày 3.5-slot",
            "Hàng chính hãng ASUS (Bảo hành 36 tháng)"
        ]
    },
    "ram-corsair": {
        title: "RAM Corsair Dominator Platinum RGB 32GB (2x16GB) DDR5 6000MHz",
        currentPrice: "4.250.000VNĐ",
        oldPrice: "4.800.000VNĐ",
        image: "../assets/images/bootstrap/ram.jpg",
        desc: "Đẩy giới hạn hệ thống của bạn lên một tầm cao mới với bộ nhớ DDR5 tối tân. RAM Corsair Dominator Platinum sở hữu thiết kế lớp giáp nhôm đúc sang trọng, hệ thống LED CAPELLIX 12 vùng độc lập cực sáng và khả năng ép xung XMP 3.0 cực đỉnh nhờ các chip nhớ (IC) được sàng lọc kỹ càng.",
        specs: [
            "<strong>Loại RAM:</strong> DDR5 Desktop Memory (Dành cho máy tính bàn)",
            "<strong>Dung lượng:</strong> 32GB (Bộ Kit gồm 2 thanh x 16GB)",
            "<strong>Tốc độ (Speed Bus):</strong> 6000MHz",
            "<strong>Độ trễ (Latency):</strong> CL36 (36-38-38-76)",
            "<strong>Điện áp vận hành:</strong> 1.35V",
            "<strong>Hỗ trợ profile:</strong> Intel XMP 3.0 bật cấu hình ép xung một chạm",
            "Hàng chính hãng Corsair (Bảo hành 36 tháng)"
        ]
    }
};

document.addEventListener("DOMContentLoaded", function() {
    // Lấy các thẻ bọc giao diện lớn
    const listView = document.getElementById("product-list-view");
    const detailView = document.getElementById("product-detail-view");
    
    // Lấy các phần tử cần thay đổi dữ liệu bên trong vùng Chi tiết
    const detailImg = document.getElementById("detail-img");
    const detailTitle = document.getElementById("detail-title");
    const detailCurrentPrice = document.getElementById("detail-current-price");
    const detailOldPrice = document.getElementById("detail-old-price");
    const detailDesc = document.getElementById("detail-desc");
    const detailSpecs = document.getElementById("detail-specs");
    
    const btnBack = document.getElementById("btn-back");

    // Lắng nghe sự kiện click trên tất cả nút "Chi Tiết" của các card sản phẩm
    const buttons = document.querySelectorAll(".btn-detail");
    buttons.forEach(button => {
        button.addEventListener("click", function(e) {
            e.stopPropagation(); // Ngăn chặn nổi bọt sự kiện
            
            const productCard = this.closest(".product-card");
            const productId = productCard.getAttribute("data-id");
            const productInfo = productsData[productId];

            if (productInfo) {
                // Bước 1: Thay thế toàn bộ text/img của vùng Chi tiết theo sản phẩm được bấm
                detailImg.src = productInfo.image;
                detailTitle.textContent = productInfo.title;
                detailCurrentPrice.textContent = productInfo.currentPrice;
                detailOldPrice.textContent = productInfo.oldPrice;
                detailDesc.textContent = productInfo.desc;

                // Xóa danh sách kỹ thuật cũ và dựng danh sách mới dựa trên vòng lặp
                detailSpecs.innerHTML = "";
                productInfo.specs.forEach(spec => {
                    const li = document.createElement("li");
                    li.innerHTML = spec;
                    detailSpecs.appendChild(li);
                });

                // Bước 2: Ẩn danh sách sản phẩm (Trang chủ) và Hiển thị trang chi tiết lên
                listView.classList.add("d-none");     // Thêm class ẩn của Bootstrap
                detailView.classList.remove("d-none"); // Gỡ class ẩn để hiển thị

                // Bước 3: Đưa màn hình cuộn mượt lên trên cùng đầu trang
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    });

    // Lắng nghe sự kiện click nút "Quay lại danh sách"
    btnBack.addEventListener("click", function() {
        // Thực hiện đảo ngược lại trạng thái giao diện ban đầu
        detailView.classList.add("d-none");
        listView.classList.remove("d-none");

        // Cuộn màn hình lên đầu danh sách sản phẩm
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});