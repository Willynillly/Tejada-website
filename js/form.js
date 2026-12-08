const eventForm = document.getElementById("eventForm");
const eventStatus = document.getElementById("formStatus");
const eventSendBtn = document.getElementById("sendbtn");

if (eventForm) {
    emailjs.init({publicKey: "0oRPaq-bRYBX4alkH"});

    eventForm.addEventListener("submit", function(event) {
        event.preventDefault();

        eventSendBtn.disabled = true;
        eventStatus.textContent = "Sending Your Registration";

        const data = new FormData(eventForm);



    const params = {
        topic: "Valentine's reading partner registration",
        from_name: data.get("from_name"),
        from_email: data.get("from_email"),
        favoriteGenre: data.get("favoriteGenre"),
        message:
            (data.get("message") || "(none)")
    };

    emailjs.send("service_gqk66xe", "template_f7ieflq", params)
        .then(function () {
            eventStatus.textContent = "Registration received! We'll match you soon.";
            eventForm.reset();
        })
        .catch(function (error) {
            console.error("EmailJS error:", error);
            eventStatus.textContent = "Sorry, your registration could not be sent. Please try again.";
        })
        .finally(function () {
            eventSendBtn.disabled = false;
        });
});
}

