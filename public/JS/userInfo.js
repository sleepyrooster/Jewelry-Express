document.addEventListener('DOMContentLoaded', function () {

    const app = firebase.app();
    console.log(app);
    user();

})

function user() {

    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
          // User is signed in.
          var name, email, photoUrl, uid, emailVerified;
          name = user.displayName;
          email = user.email;
          photoUrl = user.photoURL;
          emailVerified = user.emailVerified;
          uid = user.uid;
  
          if (user) {
              $("#account").html(name)
          }
          else {
              $("#account").html("Log In")
          }
        } else {
          // No user is signed in.
        }
      });
}

