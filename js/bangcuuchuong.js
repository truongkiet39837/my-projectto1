function printBCC(){

    let n = Number(document.getElementById("txtSo").value);

    let html = "";

    html += "<h2>KẾT QUẢ</h2>";

    html += "<hr>";

    html += "<div class='bang'>";

    html += "<h3>Bảng cửu chương " + n + "</h3>";

    for(let i = 1; i <= 10; i++){

        html += "<p>" + n + " × " + i + " = <b>" + (n*i) + "</b></p>";

    }

    html += "</div>";

    document.getElementById("result").innerHTML = html;

}