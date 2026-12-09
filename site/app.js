const services = [
{
name:"Employee Portal",
status:"Operational",
update:"Sign-in and navigation are working normally."
},
{
name:"Payments API",
status:"Degraded",
update:"Payment confirmations may take longer than usual."
},
{
name:"Notification Service",
status:"Outage",
update:"Email notifications are temporarily unavailable."
}
];

const table = document.getElementById("serviceTable");
const filter = document.getElementById("statusFilter");

function displayServices(status="All statuses") {

table.innerHTML="";

let filtered = services;

if(status !== "All statuses"){
filtered = services.filter(service => service.status === status);
}

if(filtered.length === 0){
document.getElementById("emptyMessage").innerText =
"No services match this status.";
return;
}

document.getElementById("emptyMessage").innerText="";

filtered.forEach(service => {

table.innerHTML += `
<tr>
<td>${service.name}</td>
<td>${service.status}</td>
<td>${service.update}</td>
</tr>
`;
});
}

displayServices();

filter.addEventListener("change", () => {
displayServices(filter.value);
});

document
.getElementById("incident-form")
.addEventListener("submit", function(e){

e.preventDefault();

const service =
document.getElementById("service").value;

const summary =
document.getElementById("summary").value.trim();

let valid = true;

document.getElementById("serviceError").innerText="";
document.getElementById("summaryError").innerText="";
document.getElementById("message").innerText="";

if(service === ""){
document.getElementById("serviceError").innerText =
"Select a service";
valid = false;
}

if(summary.length < 10 || summary.length > 120){
document.getElementById("summaryError").innerText =
"Summary must be 10-120 characters";
valid = false;
}

if(valid){
document.getElementById("message").innerText =
`Demo report accepted for ${service}`;

document.getElementById("incident-form").reset();
}
});