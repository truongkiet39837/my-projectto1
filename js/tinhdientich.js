function Test(){

    let chieudai;
    let chieurong;

    do{

        chieudai = Number(prompt("Nhập chiều dài (cm):"));

        chieurong = Number(prompt("Nhập chiều rộng (cm):"));

        if(chieurong > chieudai){

            alert("Chiều dài phải lớn hơn hoặc bằng chiều rộng!");

        }

    }while(chieurong > chieudai);

    let hinh = "";
    let dientich = 0;

    if(chieudai == chieurong){

        hinh = "Hình vuông";

        dientich = chieudai * chieudai;

    }
    else{

        hinh = "Hình chữ nhật";

        dientich = chieudai * chieurong;

    }

    document.getElementById("hinh").innerHTML =
    "Đây là: <b>" + hinh + "</b>";

    document.getElementById("dientich").innerHTML =
    "Diện tích là: <b>" + dientich + " cm²</b>";

}