const NameInput = document.getElementById("input-name");
const NameLogin = document.getElementById("log-in");
const PassInput = document.getElementById("password");
const PassAgain = document.getElementById("password-again");
const buttonEl = document.getElementsByClassName("btn")[0];

buttonEl.addEventListener("click", (e) => {
  e.preventDefault();
  let valieName = true
  if (NameInput.value.trim() == ""){
    alert("tên không được để trống !")
    valieName = false
  }

  let valiLogin = true
  if (NameLogin.value.trim() == ""){
    alert("tên đăng nhập  không được để trống !");
    valiLogin = false
  } else if (NameLogin.value.length < 4){
     alert("tên đăng nhập ít nhất 4 kí tự !")
  }
  let valipass = true  
  if (PassInput.value.trim() == ""){
    alert("mật khẩu không được để trống !")
    valipass = false
  } else if (PassInput.value.length < 6){
    alert("mật khẩu ít nhất phải có 6 kí tự ")
  }

  if (PassAgain.value == ""){
    alert("xác nhận mật khẩu không được để trống !")
  } else if (PassInput.value !== PassAgain.value){
    alert("bắt buộc mật khẩu và xác nhận mật khẩu phải giống nhau !")
    return;
  }



if (valieName == true && valiLogin == true && valipass == true ){
    let obj = {
        fullname: NameInput.value,
        username: NameLogin.value,
        passWord: PassInput.value,
    }
    localStorage.setItem("users", JSON.stringify(obj))
    NameInput.value = ""
    NameLogin.value = ""
    PassInput.value = ""
    PassAgain.value = ""
    alert("đăng kí thành công !")
}

});