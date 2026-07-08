const data = [
  {name:"Oishi Snack Tôm Cay", qty:32, price:8000},
  {name:"Lay's Khoai Tây Original", qty:28, price:12000},
  {name:"Poca Bắp Rang Bơ", qty:22, price:10000},
  {name:"Kinh Đô Bánh Quy Cosy", qty:30, price:15000},
  {name:"Oreo Chocolate", qty:35, price:12000},
  {name:"KitKat Mini", qty:24, price:10000},
  {name:"Vinamilk Sữa Tươi 100%", qty:40, price:10000},
  {name:"TH True Milk Socola", qty:26, price:12000},
  {name:"Coca-Cola Original", qty:38, price:10000},
  {name:"Pepsi Black", qty:33, price:10000},
  {name:"7Up Lemon Lime", qty:29, price:10000},
  {name:"Sting Dâu", qty:27, price:10000},
  {name:"Mirinda Cam", qty:31, price:10000},
  {name:"Number One Energy", qty:25, price:12000},
  {name:"Revive Nước Khoáng", qty:40, price:8000}
];

const body = document.getElementById("body");
const totalBox = document.getElementById("total");

let total = 0;

data.forEach(i => {
  const sum = i.qty * i.price;
  total += sum;

  body.innerHTML += `
    <tr>
      <td>${i.name}</td>
      <td>${i.qty}</td>
      <td>${i.price.toLocaleString()} VND</td>
      <td>VND</td>
      <td class="money">${sum.toLocaleString()} VND</td>
    </tr>
  `;
});

totalBox.innerHTML =
  "💰 Tổng tiền: " + total.toLocaleString() + " VND";