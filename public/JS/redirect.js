document.addEventListener('DOMContentLoaded', function () {

    const app = firebase.app();
    console.log(app);

})

// Redirect for Account button on index.html
function userLogInIndex() {

    var user = firebase.auth().currentUser;
    console.log(user);

    if (user) {
        // User is signed in.
        window.location.href = "./HTML/User Account/account.html"
        $("#account").html(user.displayName)

    } else {
        // No user is signed in.
        window.location.href = "./HTML/User Account/log_In.html"
    }
};

// Redirect for Cart button on index.html
function userCartIndex() {

    var user = firebase.auth().currentUser;
    console.log(user);

    if (user) {
        // User is signed in.
        window.location.href = "./HTML/User Account/cart.html"
        $("#account").html(user.displayName)
    } else {
        // No user is signed in.
        window.location.href = "./HTML/User Account/log_In.html"
    }
};

// Redirect for Account button for other pages
function userLogIn() {

    var user = firebase.auth().currentUser;
    console.log(user);

    if (user) {
        // User is signed in.
        window.location.href = "../../HTML/User Account/account.html"

    } else {
        // No user is signed in.
        window.location.href = "../../HTML/User Account/log_In.html"
    }
};

// Redirect for Account button for other pages
function userCart() {

    var user = firebase.auth().currentUser;
    console.log(user);

    if (user) {
        // User is signed in.
        window.location.href = "../../HTML/User Account/cart.html"
    } else {
        // No user is signed in.
        window.location.href = "../../HTML/User Account/log_In.html"
    }
};

// Redirect to Registration Page
function redirectReg() {
    window.location.href = "./registration.html";
}

function redirectLog() {
    window.location.href = "./log_in.html";
}
