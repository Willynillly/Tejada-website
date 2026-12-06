const eventForm = document.getElementById("contactForm");
const eventStatus = document.getElementById("formstatus");
const eventSendBtn = document.getElementById("sendbtn");
 
if (eventForm) {
    emailjs.init({publicKey: "0oRPaq-bRYBX4alkH"});

    eventForm.addEventListener("submit", function(event) {
        event.preventDefault();

        eventSendBtn.disabled = true;
        eventStatus.textContent = "Sending Your Registration";

        const data = new FormData(eventForm);



    const params = {
        from_name: data.get("from_name"),
        from_email: data.get("from_email"),
        topic: data.get("topic"),
        message:
               (data.get("message") || ("none"))
    };

    emailjs.send("service_gqk66xe", "template_8cagnep", params)
        .then(function () {
            eventStatus.textContent = "We Have Received Your Message.";
            eventForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS error:", error);
            eventStatus.textContent = "Sorry, your message was not sent. Please try again.";
        })
        .finally(function () {
            eventSendBtn.disabled = false;
        });
});
}