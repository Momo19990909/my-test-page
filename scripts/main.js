const myHeading = document.querySelector("h1");
const myImage = document.querySelector("img");
myImage.onclick = function(){
	const mySrc = myImage.getAttribute("src");
	if (mySrc === "images/firefox (1).jpg") {
		myImage.setAttribute("src","images/firefox (2).jpg")
	} else {
		myImage.setAttribute("src","images/firefox (1).jpg")
	}
};

let myButton = document.querySelector("button");

function setUsername() {
	const myName = prompt("please enter your name.");
	if (!myName) {
		setUsername();
	} else {
		console.log("内容：", myName);
		localStorage.setItem("name", myName);
		myHeading.textContent = `Mozilla is cool, ${myName}`;
	}
}

if (!localStorage.getItem("name")) {
	setUsername();
} else {
	const storedName = localStorage.getItem("name");
	myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.onclick = function(){
	setUsername();
}