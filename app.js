/* BLISS SPACE FRONT-END DEMO
   Booking and contact submissions are local demo interactions.
   Connect a secure backend/payment provider for real reservations. */

const hotels = [
  {id:"grand-palace",name:"The Grand Palace",city:"Indore",state:"Madhya Pradesh",price:4500,rating:"4.9",tag:"POPULAR",description:"Luxury rooms · Swimming pool",image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=85",images:["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200","https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900","https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900"],about:"An elegant city retreat with considered comforts, refined interiors and a welcoming atmosphere. The Grand Palace is a sample Bliss Space listing designed to demonstrate hotel discovery and booking.",amenities:["Swimming pool","Complimentary Wi-Fi","Restaurant","Air conditioning","Room service","Fitness centre"],rooms:[{name:"Deluxe Room",price:4500,detail:"King bed · City view · Breakfast option"},{name:"Executive Suite",price:6800,detail:"Separate lounge · Premium amenities"}]},
  {id:"royal-heritage",name:"Royal Heritage",city:"Bhopal",state:"Madhya Pradesh",price:3200,rating:"4.8",tag:"BEST VALUE",description:"Premium rooms · Restaurant",image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000&q=85",images:["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200","https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900","https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900"],about:"A comfortable and stylish base for discovering Bhopal. Royal Heritage combines warm hospitality with practical amenities and inviting spaces.",amenities:["Restaurant","Complimentary Wi-Fi","Air conditioning","24-hour reception","Parking","Room service"],rooms:[{name:"Classic Room",price:3200,detail:"Queen bed · City view"},{name:"Heritage Suite",price:5200,detail:"Lounge area · Premium amenities"}]},
  {id:"serene-lake",name:"Serene Lake Resort",city:"Udaipur",state:"Rajasthan",price:5800,rating:"5.0",tag:"LUXURY",description:"Lake view · Private balcony",image:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000&q=85",images:["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200","https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900","https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900"],about:"A tranquil resort-inspired escape with scenic views, relaxing spaces and a sense of occasion. Serene Lake Resort is a fictional sample property.",amenities:["Lake views","Infinity pool","Spa","Restaurant","Complimentary Wi-Fi","Private balcony"],rooms:[{name:"Lake View Room",price:5800,detail:"King bed · Private balcony"},{name:"Royal Suite",price:8900,detail:"Panoramic view · Sitting area"}]},
  {id:"amber-courtyard",name:"Amber Courtyard",city:"Jaipur",state:"Rajasthan",price:3900,rating:"4.7",tag:"CULTURE",description:"Heritage style · Courtyard dining",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",images:["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900"],about:"A design-led sample stay inspired by the colour and craft of Jaipur, with intimate shared spaces and thoughtful details.",amenities:["Courtyard","Restaurant","Wi-Fi","Air conditioning","Cultural experiences","Concierge"],rooms:[{name:"Courtyard Room",price:3900,detail:"Queen bed · Courtyard access"},{name:"Signature Suite",price:6100,detail:"Spacious suite · Lounge"}]},
  {id:"azure-coast",name:"Azure Coast Retreat",city:"Goa",state:"Goa",price:6200,rating:"4.9",tag:"BEACHSIDE",description:"Beach access · Open-air dining",image:"https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1000&q=85",images:["https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1200","https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=900","https://images.unsplash.com/photo-1578774204375-826dc5d996ed?w=900"],about:"A relaxed coastal-inspired sample retreat with bright spaces, outdoor lounging and easy access to the beach.",amenities:["Beach access","Outdoor pool","Restaurant","Wi-Fi","Garden","Airport transfers"],rooms:[{name:"Coastal Room",price:6200,detail:"King bed · Garden view"},{name:"Sea Breeze Suite",price:9200,detail:"Sea view · Private terrace"}]},
  {id:"pine-and-peak",name:"Pine & Peak Lodge",city:"Manali",state:"Himachal Pradesh",price:4800,rating:"4.8",tag:"MOUNTAIN",description:"Mountain views · Fireplace lounge",image:"https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000&q=85",images:["https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200","https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900","https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=900"],about:"A cosy mountain-inspired sample lodge with warm textures, peaceful views and spaces made for slowing down.",amenities:["Mountain views","Fireplace lounge","Restaurant","Wi-Fi","Heating","Guided walks"],rooms:[{name:"Mountain Room",price:4800,detail:"Queen bed · Valley view"},{name:"Peak Suite",price:7400,detail:"Fireplace · Panoramic balcony"}]}
];

const money = value => "₹" + Number(value).toLocaleString("en-IN");
const getHotel = id => hotels.find(h => h.id === id) || hotels[0];
const params = new URLSearchParams(location.search);
const todayISO = () => { const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };

function header(){
  const path=location.pathname.split("/").pop() || "index.html";
  const links=[["index.html","Home"],["hotels.html","Explore Hotels"],["about.html","About Us"],["contact.html","Contact"]];
  return `<header class="site-header"><div class="container nav-inner">
    <a class="brand" href="index.html">Bliss<span> Space.</span></a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="nav-links">${links.map(([href,label])=>`<a href="${href}" class="${path===href?"active":""}">${label}</a>`).join("")}</nav>
    <a class="button button-dark nav-cta" href="hotels.html">Find a stay ↗</a>
  </div></header>`;
}
function footer(){
  return `<footer class="site-footer"><div class="container">
    <div class="footer-top">
      <div class="footer-brand"><a class="brand" href="index.html">Bliss<span> Space.</span></a><p>Thoughtfully selected stays for journeys that deserve something special. Discover your next favourite place with Bliss Space.</p></div>
      <div class="footer-column"><h3>Explore</h3><a href="hotels.html">All hotels</a><a href="about.html">Our story</a><a href="contact.html">Get in touch</a></div>
      <div class="footer-column"><h3>Plan your stay</h3><a href="hotels.html">Find a hotel</a><a href="booking.html">Booking demo</a><a href="contact.html">Help & enquiries</a></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} Bliss Space. All rights reserved.</span><span>A premium hotel booking website concept · Demo project</span></div>
  </div></footer>`;
}
document.querySelectorAll("[data-site-header]").forEach(el=>el.innerHTML=header());
document.querySelectorAll("[data-site-footer]").forEach(el=>el.innerHTML=footer());

const menuButton=document.querySelector(".menu-toggle");
if(menuButton){
  menuButton.addEventListener("click",()=>{
    const nav=document.querySelector(".nav-links");
    const open=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.textContent=open?"×":"☰";
  });
}
window.addEventListener("scroll",()=>document.querySelector(".site-header")?.classList.toggle("scrolled",window.scrollY>10));

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target);}});
},{threshold:.12});
function observeReveals(){document.querySelectorAll(".reveal:not(.is-visible)").forEach(el=>revealObserver.observe(el));}
observeReveals();

function hotelCard(h){
  return `<article class="hotel-card reveal">
    <a href="hotel-details.html?id=${h.id}" class="hotel-card-image"><img src="${h.image}" alt="${h.name}" loading="lazy"><span class="hotel-badge">${h.tag}</span></a>
    <div class="hotel-card-body"><div class="hotel-location">${h.city.toUpperCase()}, INDIA</div><h3>${h.name}</h3><p class="hotel-description">${h.description}</p>
    <div class="hotel-card-bottom"><span class="hotel-price"><strong>${money(h.price)}</strong> / night</span><span class="hotel-rating">★ ${h.rating}</span></div>
    <a class="card-link" href="hotel-details.html?id=${h.id}">Discover stay <span>↗</span></a></div>
  </article>`;
}
const featured=document.querySelector("[data-featured-hotels]");
if(featured){featured.innerHTML=hotels.slice(0,3).map(hotelCard).join("");observeReveals();}

const homeSearch=document.getElementById("homeSearch");
if(homeSearch){
  const inDate=document.getElementById("homeCheckin"),outDate=document.getElementById("homeCheckout");
  inDate.min=todayISO();outDate.min=todayISO();
  inDate.addEventListener("change",()=>{outDate.min=inDate.value;if(outDate.value<=inDate.value)outDate.value="";});
  homeSearch.addEventListener("submit",e=>{
    e.preventDefault();
    const city=document.getElementById("homeDestination").value.trim();
    if(!inDate.value||!outDate.value||outDate.value<=inDate.value){document.getElementById("homeSearchMessage").textContent="Please choose valid check-in and check-out dates.";return;}
    const query=new URLSearchParams({q:city,checkin:inDate.value,checkout:outDate.value,guests:document.getElementById("homeGuests").value});
    location.href="hotels.html?"+query.toString();
  });
}

const hotelResults=document.getElementById("hotelResults");
if(hotelResults){
  const search=document.getElementById("hotelSearch"),city=document.getElementById("cityFilter"),price=document.getElementById("priceFilter");
  search.value=params.get("q")||"";
  function renderHotels(){
    const term=search.value.toLowerCase().trim(),selectedCity=city.value.toLowerCase(),max=Number(price.value);
    const filtered=hotels.filter(h=>(!term||h.name.toLowerCase().includes(term)||h.city.toLowerCase().includes(term))&&(!selectedCity||h.city.toLowerCase()===selectedCity)&&h.price<=max);
    hotelResults.innerHTML=filtered.map(hotelCard).join("");
    document.getElementById("resultCount").textContent=`Showing ${filtered.length} of ${hotels.length} stays`;
    document.getElementById("noHotels").classList.toggle("hidden",filtered.length!==0);
    observeReveals();
  }
  [search,city,price].forEach(el=>el.addEventListener(el===search?"input":"change",renderHotels));
  document.getElementById("clearFilters").addEventListener("click",()=>{search.value="";city.value="";price.value="999999";renderHotels();});
  renderHotels();
}

const detailRoot=document.getElementById("hotelDetail");
if(detailRoot){
  const hotel=getHotel(params.get("id"));
  document.title=`${hotel.name} | Bliss Space`;
  detailRoot.innerHTML=`
    <div class="breadcrumb"><a href="index.html">Home</a> / <a href="hotels.html">Hotels</a> / ${hotel.name}</div>
    <div class="detail-heading"><div><span class="eyebrow">${hotel.city.toUpperCase()}, ${hotel.state.toUpperCase()}</span><h1>${hotel.name}</h1><div class="detail-meta">★ ${hotel.rating} · Sample property · India</div></div><div class="detail-price"><strong>${money(hotel.price)}</strong><div class="muted">starting price / night</div></div></div>
    <div class="detail-gallery">${hotel.images.map((src,i)=>`<img src="${src}" alt="${hotel.name} view ${i+1}">`).join("")}</div>
    <div class="detail-content-grid"><div class="detail-copy"><span class="eyebrow">THE EXPERIENCE</span><h2>A stay to <em>remember.</em></h2><p>${hotel.about}</p><p>Explore the amenities and room options below. All property information and prices on this demonstration site are illustrative.</p>
      <h2 style="font-size:1.8rem;margin-top:35px">Thoughtful amenities</h2><div class="amenity-grid">${hotel.amenities.map(a=>`<div class="amenity">✧ &nbsp; ${a}</div>`).join("")}</div>
      <h2 style="font-size:1.8rem">Choose your room</h2>${hotel.rooms.map((r,i)=>`<div class="room-card"><div><h3>${r.name}</h3><p>${r.detail}</p></div><div><strong>${money(r.price)}</strong><div class="muted" style="font-size:.68rem">per night</div></div></div>`).join("")}
    </div><aside class="detail-book-card"><span class="eyebrow">MAKE IT YOURS</span><h3>Ready for a getaway?</h3><p>Choose your dates and guest details on the next step. This is a demo booking flow.</p><a class="button button-dark" href="booking.html?id=${hotel.id}">Book this stay <span>→</span></a></aside></div>`;
}

const bookingForm=document.getElementById("bookingForm");
if(bookingForm){
  const hotel=getHotel(params.get("id"));
  const summary=document.getElementById("summaryContent");
  summary.innerHTML=`<div class="summary-hotel"><img src="${hotel.image}" alt="${hotel.name}"><div><h3>${hotel.name}</h3><p>${hotel.city}, India</p><p>★ ${hotel.rating}</p></div></div><div class="summary-line"><span>Starting rate</span><strong>${money(hotel.price)} / night</strong></div><div class="summary-line"><span>Taxes & fees</span><span>Calculated in a real checkout</span></div><div class="summary-line summary-total"><span>Demo price</span><strong>${money(hotel.price)} / night</strong></div>`;
  const ci=document.getElementById("bookingCheckin"),co=document.getElementById("bookingCheckout");
  ci.min=todayISO();co.min=todayISO();
  ci.addEventListener("change",()=>{co.min=ci.value;if(co.value<=ci.value)co.value="";});
  const queryIn=params.get("checkin"),queryOut=params.get("checkout"),queryGuests=params.get("guests");
  if(queryIn)ci.value=queryIn;if(queryOut)co.value=queryOut;
  if(queryGuests)bookingForm.elements.guests.value=queryGuests;
  bookingForm.addEventListener("submit",e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(bookingForm).entries());
    const msg=document.getElementById("bookingMessage");
    if(!bookingForm.reportValidity())return;
    if(!data.checkin||!data.checkout||data.checkout<=data.checkin){msg.textContent="Please choose a check-out date after your check-in date.";return;}
    const nights=Math.round((new Date(data.checkout)-new Date(data.checkin))/86400000);
    if(nights<1){msg.textContent="Your stay must be at least one night.";return;}
    const total=nights*hotel.price;
    const reference="BS"+Math.random().toString(36).slice(2,8).toUpperCase();
    const booking={reference,hotel:hotel.name,guest:data.name,email:data.email,checkin:data.checkin,checkout:data.checkout,nights,guests:data.guests,total};
    try{localStorage.setItem("blissspaceLastDemoBooking",JSON.stringify(booking));}catch(err){}
    const confirmation=document.getElementById("bookingConfirmation");
    confirmation.classList.remove("hidden");
    confirmation.innerHTML=`<span class="eyebrow">DEMO CONFIRMATION</span><h2>Your trip is taking shape, ${data.name.split(" ")[0]}.</h2><p>Your sample booking for <strong>${hotel.name}</strong> has been created in this browser session. No payment was taken and no real reservation was made.</p><p class="confirmation-code">REFERENCE: ${reference}</p><p>${nights} night(s) · ${data.guests} guest(s) · Estimated demo total: <strong>${money(total)}</strong></p>`;
    confirmation.scrollIntoView({behavior:"smooth",block:"center"});
    bookingForm.reset();
  });
}

const contactForm=document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit",e=>{
    e.preventDefault();
    if(!contactForm.reportValidity())return;
    document.getElementById("contactMessage").textContent="Thank you! Your demo message passed validation. It has not been sent to a live inbox.";
    contactForm.reset();
  });
}
