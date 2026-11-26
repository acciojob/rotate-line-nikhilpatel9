const line = document.getElementById("line");
let ans = 0;
const time = setInterval(() => {
	ans = (ans + 2) % 360;
	line.style.transform = `rotate(${ans}deg)`;
}, 20);