const API = "http://10.69.4.8:3000/v1/";
const KEY = "123";

async function post(depar, arriv, duraH, duraM, price) {
	const reponse = await fetch(API + "trips", {
		method: "POST",
		headers: {
			Authorization: "Bearer " + KEY,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			departure: depar,
			arrival: arriv,
			durationHours: duraH,
			durationMinutes: duraM,
			price: price,
		}),
	});
	const data = await reponse.json();
	return data;
}

async function get(departure, arrival = "", page = 1) {
	const reponse = await fetch(
		API +
			"trips" +
			`?departure=${departure}` +
			`&page=${page}` +
			`&arrival=${arrival}`,
		{
			headers: {
				method: "GET",
				Authorization: "Bearer " + KEY,
				"content-type": "application.json",
			},
		},
	);
	const data = await reponse.json();
	return data;
}

async function set_more_trips(depard, arriver = "") {
	let data = await get(depard, arriver, $page);
	if (data.length == 0) {
		$page = 0;
		data = await get(depard, arriver, $page);
	}
	$page++;

	for (let i = 0; i < data.length; i++) {
		const card = create_card(
			data[i].departure,
			data[i].arrival,
			data[i].durationHours,
			data[i].durationMinutes,
			data[i].price,
			data[i].cover,
			data[i].arrival,
		);
		$trips_list.appendChild(card);
	}
	$btn.classList.remove("btn-hidden");
}

function create_card(start, end, hour, minute, price, img_src, img_alt) {
	const svg_travel = `<svg width="17" height="60" viewBox="0 0 17 60" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z" fill="#001536" /></svg>`;
	const svg_ = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z" fill="white" /></svg>`;
	const card = document.createElement("div");
	const card_img = document.createElement("img");
	const card_content = document.createElement("div");
	const content_route = document.createElement("div");
	const route_routing = document.createElement("div");
	const routing_citie = document.createElement("div");
	const p_start = document.createElement("p");
	const p_end = document.createElement("p");
	const route_duration = document.createElement("div");
	const p_durrer = document.createElement("p");
	const p_value_durrer = document.createElement("p");

	const hr = document.createElement("hr");

	const content_append = document.createElement("div");
	const append_price = document.createElement("div");
	const h6 = document.createElement("h6");
	const span = document.createElement("span");
	const h3_price = document.createElement("h3");
	const h3 = document.createElement("h3");
	const append_btn = document.createElement("btn");

	card.classList.add("trips-card");
	card_img.classList.add("trips-card-img");
	card_content.classList.add("trips-card-content");
	content_route.classList.add("trips-card-route");
	route_routing.classList.add("trips-card-routing");
	routing_citie.classList.add("trips-card-cities");
	route_duration.classList.add("trips-card-duration");
	content_append.classList.add("trips-card-append");
	append_price.classList.add("trips-card-price");
	append_btn.classList.add("btn");
	append_btn.classList.add("trips-btn");

	card_img.src = img_src;
	card_img.alt = img_alt;

	p_start.textContent = start;
	p_end.textContent = end;
	p_durrer.textContent = "Durée";
	p_value_durrer.textContent = hour + " h " + minute;
	h6.textContent = "Dès";
	h3_price.textContent = Math.floor(price);
	h3.textContent = "€";

	span.textContent +=
		"," + (price - Math.floor(price)).toFixed(2).toString().split(".")[1];
	span.prepend(h3_price);
	span.appendChild(h3);

	append_btn.innerHTML = svg_;
	route_routing.innerHTML = svg_travel;

	card.append(card_img, card_content);
	card_content.append(content_route, content_append);
	content_route.append(route_routing, route_duration);
	route_routing.appendChild(routing_citie);
	routing_citie.append(p_start, p_end);
	route_duration.append(p_durrer, p_value_durrer);
	content_append.append(append_price, append_btn);
	append_price.append(h6, span);

	return card;
}

const $trips_list = document.querySelector("#trips-list");
const $add_trips = document.querySelector("#add-trips");
const $dialog = document.querySelector("dialog");
const $trips = document.querySelector("#trips");
const $btn = document.querySelector("#more-trips");
const $search_form = document.querySelector("#search-form");
const $trips_form = document.querySelector("#trips-form");

let $page = 1;
let $departure = "";
let $arrival = "";

$trips_form.addEventListener("submit", async (e) => {
	e.preventDefault();
	$dialog.close();
	const Fdata = new FormData(e.target);
	const depart_ = Fdata.get("departure");
	const arrival_ = Fdata.get("arrival");
	const price_ = Fdata.get("price");
	const hour_ = Fdata.get("durationhours");
	const minute_ = Fdata.get("durationminutes");

	const data = await post(
		depart_,
		arrival_,
		parseInt(hour_),
		parseInt(minute_),
		parseInt(price_),
	);

	e.target.reset();
});

$search_form.addEventListener("submit", (e) => {
	e.preventDefault();

	const Fdata = new FormData($search_form);
	$departure = Fdata.get("departure");
	$arrival = Fdata.get("arrival");

	$trips_list.innerHTML = "";
	set_more_trips($departure, $arrival);
});

$btn.addEventListener("click", async () => {
	await set_more_trips($departure, $arrival);
});

$add_trips.addEventListener("click", () => {
	$dialog.showModal();
});

document.addEventListener("DOMContentLoaded", async () => {
	console.log("Hello world " + document.location);
});
