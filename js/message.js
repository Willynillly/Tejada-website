message·JS
const EMAILJS_PUBLIC_KEY = "0oRPaq-bRYBX4alkH";
const EMAILJS_SERVICE_ID = "service_gqk66xe";
const EMAILJS_TEMPLATE_ID = "template_8cagnep";
 
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formstatus");
const sendBtn = document.getElementById("sendbtn");
 
if (contactForm) {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
 
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
 
        sendBtn.disabled = true;
        formStatus.textContent = "Sending your message...";
 
        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
            .then(function () {
                formStatus.textContent = "Message sent! We'll reply by email soon.";
                contactForm.reset();
            })
            .catch(function (error) {
                console.error("EmailJS error:", error);
                formStatus.textContent = "Sorry, the message could not be sent. Please try again.";
            })
            .finally(function () {
                sendBtn.disabled = false;
            });
    });
}