//var input = document.querySelector("button input");
//var buttons
//    = document.querySelectorAll("input #cot");
//var string = ""
//var arr = Array.from(buttons);
//    arr.forEach(element => {
//    element.addEventListener('click', (e) => {
//       string += e.target.value;
//        input.value=string
//    })
//})
//
//
const box = document.querySelector("#box");





function DEL() {
    box.value = box.value.slice(0, -1);
}
function coder(number) {
    box.value += number;
}



function moon() {
    var result = eval(box.value);
    box.value = result;

}
function code() {
    box.value = "";
}






//et string = "";
//et arr = Array.from(buttons);
//rr.forEach(button => {
//   button.addEventListener("click", function(e){
//       if (e.target.innerHTML == "=") {
//           string = eval(string);
//           box.value = string;
//       }
//       else if (e.target.innerHTML == "AC"){
//           string = "";
//           box.value = string;
//       }
//       else {
//           string += e.target.innerHTML;
//           box.value = string;
//       }
//   })
//)
//
//
//
//
//
//
//