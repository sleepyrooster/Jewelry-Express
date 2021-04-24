$(document).ready(function(){
    // jQuery methods go here...
    const app = firebase.app();
      console.log(app);

  });

  $("#submitBtn").click(function(){        
    $("#myForm").submit(

      function(evt) {
        // Target the form elements by their ids
        // And build the form object like this using jQuery: 
        var formData = {
          
          "Email": $("#inputEmail").val(),
          "Full Name": $("#inputFullName").val(),
          "Password": $("#inputPassword").val(),
          "Telephone": $("#inputTel").val()
        }
      console.log(formData);

        evt.preventDefault(); //Prevent the default form submit action
        
        // You have formData here and can do this:
        firebase.initializeApp(config); //Initialize your firebase here passing your firebase account config object
        firebase.firestore().collection('user').set( formData ); // Adds the new form data to the list under formDataTree node
      },

      // Registration
      function registration() {
      
        var email = $("#inputEmail").val();
        var password = $("#inputPassword").val();
      
        firebase.auth().createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
          // Signed in           
          var user = userCredential.user;
        //  window.location.href = "../../index.html";
          console.log(user)
          // ...
        })
        .catch((error) => {
          var errorCode = error.code;
          var errorMessage = error.message;
          // ..
        });
      
      }

    ); // Submit the form   
});
          