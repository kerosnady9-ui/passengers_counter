let countEL = document.getElementById("count-el")
let saveEL = document.getElementById("save-el")
let count = 0
console.log(count)
function increment() {
	count = count + 1
	countEL.innerText = count
}

function decrement() {
	count = count - 1
	countEL.innerText = count
	
}

function save() {
	console.log(count)
	saveEL.innerText += countEL.innerText + "-" 
}