/* =========================
   HOSPITAL CARDS + DESTINATION
========================= */

async function loadHospitals() {

    try {

        const response =
            await fetch(`${API}/hospitals`);

        const hospitals =
            await response.json();

        document.getElementById(
            "hospitalCount"
        ).textContent = hospitals.length;


        hospitalSelect.innerHTML = `
            <option value="">
                Choose Hospital
            </option>
        `;


        hospitals.forEach(hospital => {

            const option =
                document.createElement("option");

            option.value = hospital.id;

            option.textContent =
                `${hospital.name} — ${hospital.type}`;

            hospitalSelect.appendChild(option);
        });


        hospitalCards.innerHTML = "";


        hospitals.forEach(hospital => {

            const card =
                document.createElement("div");

            card.className = "hospital-card";

            card.innerHTML = `

                <div class="hospital-image-small">
                    🏥
                </div>

                <h4>
                    ${hospital.name}
                </h4>

                <p>
                    📍 ${hospital.address}
                </p>

                <p>
                    ☎️ ${hospital.phone || "Not available"}
                </p>

                <div class="hospital-actions">

                    <a
                        class="small-btn"
                        href="tel:${hospital.phone || ""}"
                    >
                        📞 Call
                    </a>

                    <a
                        class="small-btn"
                        href="${hospital.map_url}"
                        target="_blank"
                    >
                        📍 Map
                    </a>

                </div>

                <button
                    class="destination-btn"
                    onclick="
                        getDirections(
                            ${hospital.latitude},
                            ${hospital.longitude},
                            '${hospital.name.replace(/'/g, "\\'")}'
                        )
                    "
                >
                    🧭 Get Destination
                </button>

            `;

            hospitalCards.appendChild(card);
        });

    } catch (error) {

        console.error(error);

        showToast(
            "Unable to load hospital data."
        );
    }
}


/* =========================
   GET DESTINATION
========================= */

function getDirections(
    latitude,
    longitude,
    hospitalName
) {

    if (!navigator.geolocation) {

        showToast(
            "Your browser does not support GPS."
        );

        openGoogleMaps(
            latitude,
            longitude
        );

        return;
    }


    showToast(
        "📍 Finding your current location..."
    );


    navigator.geolocation.getCurrentPosition(

        position => {

            const userLatitude =
                position.coords.latitude;

            const userLongitude =
                position.coords.longitude;


            const googleMapsURL =
                `https://www.google.com/maps/dir/?api=1` +
                `&origin=${userLatitude},${userLongitude}` +
                `&destination=${latitude},${longitude}` +
                `&travelmode=driving`;


            window.open(
                googleMapsURL,
                "_blank"
            );


            showToast(
                `🧭 Directions to ${hospitalName}`
            );
        },


        error => {

            console.error(error);

            showToast(
                "GPS permission unavailable. Opening hospital location."
            );


            openGoogleMaps(
                latitude,
                longitude
            );
        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}


/* =========================
   OPEN HOSPITAL LOCATION
========================= */

function openGoogleMaps(
    latitude,
    longitude
) {

    const url =
        `https://www.google.com/maps/search/?api=1` +
        `&query=${latitude},${longitude}`;

    window.open(
        url,
        "_blank"
    );
}
