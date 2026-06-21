const bookingForm = document.getElementById("bookingForm");

if(bookingForm){

displayBookings();

bookingForm.addEventListener("submit", function(e){

e.preventDefault();

const customerName =
document.getElementById("customerName").value;

const consolePrice =
document.getElementById("console").value;

const hours =
document.getElementById("hours").value;

if(customerName === "" || consolePrice === "" || hours === ""){

alert("Please fill all fields");
return;

}

const total =
consolePrice * hours;

const booking = {

name: customerName,
consolePrice: consolePrice,
hours: hours,
total: total

};

let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];

bookings.push(booking);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

document.getElementById("summary").innerHTML =

`
Name: ${customerName}<br>
Hours: ${hours}<br>
Total Bill: Rs.${total}
`;

bookingForm.reset();

displayBookings();

});

}

function displayBookings(){

const history =
document.getElementById("bookingHistory");

if(!history) return;

let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];

history.innerHTML = "";

bookings.forEach((booking,index)=>{

history.innerHTML +=

`
<div class="booking-card">

<h3>${booking.name}</h3>

<p>Hours: ${booking.hours}</p>

<p>Total: Rs.${booking.total}</p>

<button
class="delete-btn"
onclick="deleteBooking(${index})">

Delete

</button>

</div>
`;

});

}

function deleteBooking(index){

let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];

bookings.splice(index,1);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

displayBookings();

}