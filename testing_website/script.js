const checkSeatBtn = document.getElementById("checkSeatBtn");
const seatStatus = document.getElementById("seatStatus");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

checkSeatBtn.addEventListener("click", () => {
  const freeDesks = Math.floor(Math.random() * 6) + 1;
  seatStatus.textContent = `${freeDesks} window desk(s) open right now. Plug points working.`;
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const count = document.getElementById("guestCount").value;

  formMessage.textContent = `Got it, ${name}! Holding a spot for ${count} for the next 20 minutes.`;
  bookingForm.reset();
});