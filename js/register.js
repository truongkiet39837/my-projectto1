// JavaScript trang đăng ký

document.querySelector("form").addEventListener("submit", function(e){

    e.preventDefault();

    const password=document.querySelectorAll("input[type='password']");

    if(password[0].value!==password[1].value){

        alert("Mật khẩu xác nhận không khớp!");

        return;
    }

    alert("Đăng ký thành công!");
});