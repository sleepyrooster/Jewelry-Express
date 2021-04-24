
$(document).ready(function(){

  // jQuery methods go here...
  const app = firebase.app();
    console.log(app);
});

function googleLogIn() {
    const provider = new firebase.auth.GoogleAuthProvider

    firebase.auth().signInWithPopup(provider).then(
        result => {
            const user = result.user;
            window.location.href = "../../index.html";
            console.log(user);
        }
    )
}

function logInUser() {

    var email = $("#inputEmail").val();
    var password = $("#inputPassword").val();
   
    firebase.auth().signInUserWithEmailAndPassword(email, password)
  .then((userCredential) => {
    // Signed in 
    var user = userCredential.user;
    window.location.href = "../../index.html";
    console.log(user)
    // ...
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    // ..
  });

}

function logOut() {
    firebase.auth().signOut().then(() => {
        // Sign-out successful.
        window.location.href = "../../index.html";
      }).catch((error) => {
        // An error happened.
        window.alert("Action cannot be processed at this time");
      });
}