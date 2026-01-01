let rentData = {};
const roomType = document.getElementById("roomType");
const district = document.getElementById("district");

fetch("data/kaohsiung-rent.json")
.then(res => res.json())
.then(data => {
  rentData = data;
  loadDistricts();
});

function loadDistricts(){
  district.innerHTML = "";
  Object.keys(rentData[roomType.value]).forEach(d=>{
    district.innerHTML += `<option>${d}</option>`;
  });
  calc();
}

function calc(){
  const d = district.value;
  const ageIndex = document.getElementById("age").selectedIndex;
  const gov = rentData[roomType.value][d][ageIndex];

  document.getElementById("govRent").innerText =
    `高雄市政府規定最高租金：NT$ ${gov}（上限 29,000 元）`;

  const total =
    (+parking.value || 0) +
    (+management.value || 0) +
    (+market.value || 0);

  document.getElementById("total").innerText =
    `總月租：NT$ ${total}`;
}

roomType.addEventListener("change", loadDistricts);
["district","age","parking","management","market"]
.forEach(id=>{
  document.getElementById(id).addEventListener("change", calc);
});

function takeShot(){
  html2canvas(document.getElementById("card"), {scale:2})
  .then(canvas=>{
    const a = document.createElement("a");
    a.download = "五泰房屋社會住宅報價.png";
    a.href = canvas.toDataURL();
    a.click();
  });
}
