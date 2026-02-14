function setLanguage(lang){
  localStorage.setItem("language", lang);
  window.location.href="welcome.html";
}

function t(en,fil){
  return localStorage.getItem("language")==="fil"?fil:en;
}

function saveTicket(e){
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const ageInput = document.getElementById("age");
  const addressInput = document.getElementById("address");
  const emailInput = document.getElementById("email");

  if(!nameInput || !ageInput || !addressInput || !emailInput) return;

  const user={
    name:nameInput.value,
    age:ageInput.value,
    address:addressInput.value,
    email:emailInput.value
  };

  localStorage.setItem("userData",JSON.stringify(user));
  window.location.href="service.html";
}

function selectService(service,prefix){
  localStorage.setItem("serviceName",service);
  const id=prefix+Math.floor(1000+Math.random()*9000);
  localStorage.setItem("uniqueID",id);
  window.location.href="schedule.html";
}

function loadReceipt(){
  const receiptTitle = document.getElementById("receiptTitle");
  const receiptDetails = document.getElementById("receiptDetails");

  if (!receiptTitle || !receiptDetails) return;

  const user = JSON.parse(localStorage.getItem("userData"));

  receiptTitle.innerText = t("Appointment Successful!",
  "Matagumpay ang Appointment!");

  receiptDetails.innerHTML = `
  <p><strong>ID:</strong> ${localStorage.getItem("uniqueID")}</p>
  <p><strong>Name:</strong> ${user?.name || ""}</p>
  <p><strong>Address:</strong> ${user?.address || ""}</p>
  <p><strong>Email:</strong> ${user?.email || ""}</p>
  <p><strong>Service:</strong> ${localStorage.getItem("serviceName")}</p>
  <p><strong>Date:</strong> ${localStorage.getItem("appointmentDate")}</p>
  <p><strong>Time:</strong> ${localStorage.getItem("appointmentTime")}</p>
  `;
}

function newBooking(){
  localStorage.clear();
}

document.addEventListener("DOMContentLoaded", function () {

  const days = document.querySelectorAll(".day");
  const times = document.querySelectorAll(".time");

  if(days.length === 0 && times.length === 0) return;

  let selectedDate = null;
  let selectedTime = null;

  days.forEach(function(day){
    day.addEventListener("click", function(){
      days.forEach(d => d.classList.remove("selected"));
      this.classList.add("selected");
      selectedDate = this.textContent;
    });
  });

  times.forEach(function(time){
    time.addEventListener("click", function(){
      times.forEach(t => t.classList.remove("selected"));
      this.classList.add("selected");
      selectedTime = this.textContent;
    });
  });

  window.proceed = function(){
    if(!selectedDate || !selectedTime){
      alert("Please select both date and time.");
      return;
    }

    localStorage.setItem("appointmentDate", selectedDate);
    localStorage.setItem("appointmentTime", selectedTime);

    window.location.href = "receipt.html";
  };

});
