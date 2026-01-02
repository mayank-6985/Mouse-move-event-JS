var cursur = document.querySelector(".cursor");
var main = document.querySelector(".main");

main.addEventListener("mousemove", function (gets) {
  cursur.style.left = gets.x + "px";
  cursur.style.top = gets.y + "px";
});
