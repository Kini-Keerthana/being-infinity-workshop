var arr = [{
    "image": "john.png",
    "name": "John Doe ",
    "gender": "Male"
}, {
    "image": "jane.png",
    "name": "Jane Doe",
    "gender": "Female"
}]
var currId = 1;

function toggleUser() {
    currId = (currId + 1) % arr.length;
    var imageElement = document.getElementById("user-image");
    var nameElement = document.getElementById("user-name");
    var genderElement = document.getElementById("user-gender");

    imageElement.src = arr[currId].image;
    nameElement.innerHTML = arr[currId].name;
    genderElement.innerHTML = arr[currId].gender;
}

function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var imageElement = document.getElementById("user-image");
            var nameElement = document.getElementById("user-name");
            var genderElement = document.getElementById("user-gender");
            imageElement.src = data.results[0].picture.large;
            nameElement.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            genderElement.innerHTML = data.results[0].gender;
        })
        .catch(function(error) {
            console.log('Error fetching random user:', error);
        });
}

function myRandomUser() {
    fetch("/api/users/randomuser")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var imageElement = document.getElementById("user-image");
            var nameElement = document.getElementById("user-name");
            var genderElement = document.getElementById("user-gender");
            imageElement.src = data.image;
            nameElement.innerHTML = data.name;
            genderElement.innerHTML = data.gender;
        })
        .catch(function(error) {
            console.log('Error fetching my random user:', error);
        });
}