// نغير الخلفية

let sun = document.querySelector("#sun");
let btnicon = document.querySelector(".icon");
let titleTexta = document.getElementById("titleText");
let myPageName=document.getElementById("myPageName")
btnicon.addEventListener("click", function () {
  if (sun.classList.contains("fa-sun")) {
    //تغير الاقيونة الي قمر
    sun.classList.remove("fa-sun");
    sun.classList.add("fa-moon");
    // تدوير الاقونة
    sun.style.transform = "rotate(180deg)";
    // الاوان الخلفية 
    document.body.style.backgroundColor = "black";
    btnicon.style.backgroundColor='#333'
    // الالوان النصوص
    titleTexta.classList.add("text-white-50");
    titleTexta.classList.remove("text-black-50");
    document.body.style.color = "#fff";

  } else {
    sun.classList.add("fa-sun");
    sun.classList.remove("fa-moon");
    document.body.style.backgroundColor = "#fff";
    btnicon.style.backgroundColor='rgba(255, 190, 51)'
    document.body.style.color = "#333";
    sun.style.transform = "rotate(0deg)";
    titleTexta.classList.remove("text-white-50");
    titleTexta.classList.add("text-black-50");
  }
});

/////////////////
let alert=document.getElementsByClassName('alert')[0]
let inputname = document.getElementById("name");
let url = document.getElementById("url");
let btn = document.getElementById("btn");
let Mytable = document.getElementsByClassName("table")[0];
let mySite;
alert.style.display='none'

if (localStorage.getItem("site") != null) {
  mySite = JSON.parse(localStorage.getItem("site"));
  displaydata();
} else {
  mySite = [];
}

function getsite() {
  if (inputname.value!==''&&rexg()==true){
    mySite.push({
      nameSite: inputname.value,
      url: url.value,
    });
    localStorage.setItem("site", JSON.stringify(mySite));
    console.log(mySite);
    clear();
    displaydata();
  }else if(inputname.value!=='' && rexg()==false){
      window.alert('this url is not true')
  }else if (inputname.value=='' &&rexg()==true){
    window.alert('didnt find name wesiteb')
    console.log('ss')
  }else{
    window.alert('plz compleat the form')
  }
}

function clear() {
  inputname.value = "";
  url.value = "";
}

function displaydata() {
  data = "";
  for (let i = 0; i < mySite.length; i++) {
    data += `
        <tr>
            <td>${i + 1}</td>
            <td id='myPageName'>${mySite[i].nameSite} </td>
            <td> <button  onclick='visit(${i})' class='btn btn-outline-info' id='visit'>Vist</button></td>
            <td> <button onclick='del(${i})' class='btn btn-outline-danger id='del'>del</button></td>
        </tr>
        `;
  }
  document.getElementsByClassName("table")[0].innerHTML = data;
}

function del(index) {
  mySite.splice(index, 1);
  localStorage.setItem("site", JSON.stringify(mySite));
  displaydata();
}

function visit(index) {
  window.open(mySite[index].url)
}

let rex = /^(https:\/\/|http:\/\/|WWW\.|www\.)[a-zA-Z0-9\.%]{2,}\.(com|org)$/
function rexg() {
  if (rex.test(url.value)) {
    url.classList.add("is-valid");
    url.classList.remove("is-invalid");
    alert.style.display='none'
    return true;
  } else {
    url.classList.add("is-invalid");
    url.classList.remove("is-valid");
    alert.style.display='block'

    return false;
  }
}

url.addEventListener("blur", rexg);