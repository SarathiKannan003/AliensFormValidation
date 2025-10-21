//const pattern = /(?=.*(\p{P}|\p{Emoji})).+/u;

// document.getElementById("submit").addEventListener("click", (e) => {
//   e.preventDefault();
//   const input = document.getElementById("userInput").value;
//   const result = document.getElementById("result");

//   if (pattern.test(input)) {
//     result.textContent = "✅ Valid! It contains emoji or punctuation.";
//     result.style.color = "green";
//   } else {
//     result.textContent = "❌ Invalid! Must contain at least one emoji or punctuation mark.";
//     result.style.color = "red";
//   }
// });

const dateInput = document.getElementById("dateInput");

const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0'); 
const dd = String(today.getDate()).padStart(2, '0');
const minDate = `${yyyy}-${mm}-${dd}`;
dateInput.min = minDate;

document.getElementById("submit").addEventListener("submit", (e) => {
  e.preventDefault();
  const selected = new Date(dateInput.value);

  if (selected < today.setHours(0,0,0,0)) {
    alert("❌ The selected date cannot be in the past.");
  } 
});