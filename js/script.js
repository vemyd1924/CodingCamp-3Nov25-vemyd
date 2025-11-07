/// Display a welcome message when the page loads
welcomeMessage();

function welcomeMessage() {
    /// Prompt the user for their name
    let name = prompt("Please enter your name:");
   
    if (name != null) {

        /// Set the welcome message
        document.getElementById('welcome-speech').innerText = 'Hello ' + name + ', welcome to Vemy Company!';  
    }
}
/// --- Form Validation Section --- ///
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contactForm");
    if (!form) return; // Ensure the form exists

    const errorMessage = document.createElement("p");
    errorMessage.id = "errorMessage";
    errorMessage.style.color = "red";
    form.appendChild(errorMessage);

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        errorMessage.textContent = "";
        
        if (name === "") {
            errorMessage.textContent = "Name cannot be empty!";
            return;
        }

        const namePattern = /^[a-zA-Z\s]+$/;
        if (!name.match(namePattern)) {
            errorMessage.textContent = "Name can only contain letters and spaces!";
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            errorMessage.textContent = "Email is not valid!";
            return;
        }

        if (message.length < 10) {
            errorMessage.textContent = "Minimum message length is 10 characters!";
            return;
        }
        

        errorMessage.style.color = "green";
        errorMessage.textContent = "Message sent successfully!";
        form.reset();
    });
});