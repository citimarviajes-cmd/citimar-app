// js/admin.js
// Panel admin para modelo por link: https://tudominio.com/?id=ABC123

let lastLink = "";

function $(id){ return document.getElementById(id); }

function generateId(){
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "";
  for(let i=0;i<6;i++) id += letters[Math.floor(Math.random()*letters.length)];
  return id;
}

function getBaseUrl(){
  return location.origin + location.pathname.replace(/admin\.html$/,"");
}

function buildTripData(){
  return {
    clientName: $("clientName").value.trim(),
    origin: $("origin").value.trim(),
    destination: $("destination").value.trim(),
    startDate: $("startDate").value,
    endDate: $("endDate").value,
    status: $("status").value.trim(),
    transportType: $("transportType").value,
    international: $("international").value === "true",
    hotel: {
      name: $("hotelName").value.trim() || "Hotel pendiente",
      checkIn: "15:00",
      checkOut: "12:00",
      appUrl: ""
    },
    flights: {
      outbound: {
        airline: $("airline").value.trim(),
        flightNumber: $("flightNumber").value.trim(),
        from: $("flightFrom").value.trim(),
        to: $("flightTo").value.trim(),
        date: $("flightDate").value,
        time: $("flightTime").value.trim(),
        statusUrl: $("statusUrl").value.trim()
      },
      return: {
  airline: $("returnAirline").value.trim(),
  flightNumber: $("returnFlightNumber").value.trim(),
  from: $("returnFrom").value.trim(),
  to: $("returnTo").value.trim(),
  date: $("returnDate").value,
  time: $("returnTime").value.trim(),
  statusUrl: $("returnStatusUrl").value.trim()
}
    },
   documents: [
  {
    key:"vuelos",
    title:"Vuelos · Pases de abordar",
    type:"PDF",
    status:$("docFlightsStatus").value,
    url:$("docFlightsUrl").value.trim()
  },
  {
    key:"traslados",
    title:"Traslados",
    type:"PDF",
    status:$("docTransfersStatus").value,
    url:$("docTransfersUrl").value.trim()
  },
  {
    key:"hospedaje",
    title:"Hospedaje",
    type:"PDF",
    status:$("docHotelStatus").value,
    url:$("docHotelUrl").value.trim()
  },
  {
    key:"tours",
    title:"Tours",
    type:"PDF",
    status:$("docToursStatus").value,
    url:$("docToursUrl").value.trim()
  }
],
    transfers: [],
    tours: [],
    messages: [
      "Revisa tu pasaporte/identificación.",
      "Haz check-in 24 h antes.",
      "Llega 3 h antes al aeropuerto."
    ],
    emergency: {
      hotelPhone:"Pendiente",
      airlinePhone:"Pendiente",
      insurancePhone:"Pendiente",
      embassyPhone:"Pendiente"
    }
  };
}

function refreshOutput(){
  const data = buildTripData();
  $("output").value = JSON.stringify(data, null, 2);
  return data;
}

function setLink(id){
  lastLink = `${getBaseUrl()}index.html?id=${encodeURIComponent(id)}`;
  $("clientLink").textContent = lastLink;
}

$("newIdBtn")?.addEventListener("click", () => {
  $("tripId").value = generateId();
  setLink($("tripId").value);
});

$("previewBtn")?.addEventListener("click", () => {
  const id = $("tripId").value.trim() || generateId();
  $("tripId").value = id;
  refreshOutput();
  setLink(id);
});

$("saveBtn")?.addEventListener("click", async () => {
  const id = $("tripId").value.trim() || generateId();
  $("tripId").value = id;

  const data = refreshOutput();
  setLink(id);

  if(!window.CITIMAR_CONFIG?.firebaseEnabled){
    alert("Firebase está desactivado en js/config.js. Se generó vista previa, pero no se guardó.");
    return;
  }

  try{
    await window.CitimarFirebase.saveTrip(id, data);
    alert("Viaje guardado correctamente.");
  }catch(err){
    console.error(err);
    alert("No se pudo guardar. Revisa Firebase/configuración.");
  }
});

$("copyLinkBtn")?.addEventListener("click", async () => {
  if(!lastLink) return alert("Primero genera un link.");
  await navigator.clipboard.writeText(lastLink);
  alert("Link copiado.");
});

$("openLinkBtn")?.addEventListener("click", () => {
  if(!lastLink) return alert("Primero genera un link.");
  window.open(lastLink, "_blank");
});

[
"clientName","origin","destination","startDate","endDate","status","transportType","hotelName",
"flightNumber","airline","flightFrom","flightTo","flightDate","flightTime","statusUrl",

"returnFlightNumber","returnAirline","returnFrom","returnTo","returnDate","returnTime","returnStatusUrl",

"docFlightsUrl","docFlightsStatus",
"docHotelUrl","docHotelStatus",
"docTransfersUrl","docTransfersStatus",
"docToursUrl","docToursStatus",

"international"
].forEach(id=>{
  $(id)?.addEventListener("input", refreshOutput);
  $(id)?.addEventListener("change", refreshOutput);
});

$("tripId").value = generateId();
setLink($("tripId").value);
refreshOutput();
