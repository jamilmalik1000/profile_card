// Remove require() lines as they are for Node.js
let url = "https://api.github.com/users/jamilmalik1000";
let xhr = new XMLHttpRequest();

// Get the element reference. This must be in the browser.
const description = document.getElementById("description");

// 1. Set the handler
xhr.onload = function() {
    if (this.status == 200) {
        const response = this.responseText;
        const data = JSON.parse(response);
        const bio = data.bio;
        
        console.log(bio);
        
        // 2. Assign the value to the HTML element
        description.innerText = bio;

    } else {
        console.log("Request fail", this.status);
    }
}

// 3. Open the request (only once)
xhr.open("GET", url);

// 4. Send the request
xhr.send();

console.log("Request sent. Waiting for response...");