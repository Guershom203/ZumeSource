// =====================================================
// GOOGLE MAPS – PCM CONSTRUCTION
// Professional Blue Theme + Interactive Animated Features
// =====================================================

let map;
let markers = [];
let infoWindows = [];
let markerCluster;

// ================= INIT MAP =================
function initMap() {
    // ---------- LOCATIONS ----------
    const locations = [
        {
            name: "Johannesburg Office",
            position: { lat: -26.2465, lng: 28.0457 },
            address: "209 Risi Avenue, Linmeyer, Johannesburg",
            phone: "+27 69 284 8308",
            icon: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
        },
        {
            name: "Pretoria Office",
            position: { lat: -25.7479, lng: 28.2293 },
            address: "135 Celliers Street, Sunnyside, Pretoria",
            phone: "+27 69 284 8308",
            icon: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
        }
    ];

    // ---------- MAP OPTIONS ----------
    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 7,
        center: locations[0].position,
        mapTypeControl: false,
        fullscreenControl: true,
        streetViewControl: false,
        zoomControl: true,
        styles: blueMapStyle(),
        gestureHandling: "greedy",
        tilt: 45
    });

    const bounds = new google.maps.LatLngBounds();

    // ---------- CREATE MARKERS WITH DROP & STAGGER ANIMATION ----------
    locations.forEach((location, index) => {
        setTimeout(() => {
            const marker = new google.maps.Marker({
                position: location.position,
                map: map,
                title: location.name,
                icon: location.icon,
                animation: google.maps.Animation.DROP
            });

            markers.push(marker);
            bounds.extend(marker.position);

            // ---------- INFO WINDOW WITH FADE & SLIDE ----------
            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div class="custom-iw" style="opacity:0; transform: translateY(20px); transition: all 0.4s ease;">
                        <h3 style="margin:0; color:#003366;">${location.name}</h3>
                        <p style="margin:5px 0; color:#004080;">${location.address}</p>
                        <p style="margin:5px 0; color:#004080;">📞 ${location.phone}</p>
                        <a href="https://www.google.com/maps/dir/?api=1&destination=${location.position.lat},${location.position.lng}" 
                           target="_blank" 
                           style="color:#00CED1; font-weight:bold; text-decoration:none;">
                            Get Directions
                        </a>
                    </div>
                `
            });

            infoWindows.push(infoWindow);

            // ---------- CLICK EVENT WITH ANIMATION ----------
            marker.addListener("click", () => {
                closeAllInfoWindows();
                map.panTo(marker.getPosition());
                map.setZoom(12);
                infoWindow.open(map, marker);
                animateMarker(marker);
                fadeInInfoWindow(infoWindow);
                pulseMarker(marker);
            });

            // ---------- HOVER EFFECT ----------
            marker.addListener("mouseover", () => marker.setAnimation(google.maps.Animation.BOUNCE));
            marker.addListener("mouseout", () => marker.setAnimation(null));

        }, index * 400);
    });

    // ---------- CLUSTER MARKERS ----------
    markerCluster = new MarkerClusterer(map, markers, {
        imagePath: 'https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/m',
        gridSize: 60,
        maxZoom: 15
    });

    map.fitBounds(bounds);

    // ---------- MAP CLICK CLOSE INFO ----------
    map.addListener("click", closeAllInfoWindows);

    // ---------- RESPONSIVE RESIZE ----------
    window.addEventListener("resize", () => map.fitBounds(bounds));
}

// ================= CLOSE INFO WINDOWS =================
function closeAllInfoWindows() {
    infoWindows.forEach(info => info.close());
}

// ================= MARKER BOUNCE ANIMATION =================
function animateMarker(marker) {
    marker.setAnimation(google.maps.Animation.BOUNCE);
    setTimeout(() => marker.setAnimation(null), 1400);
}

// ================= INFO WINDOW FADE-IN =================
function fadeInInfoWindow(infoWindow) {
    const container = document.querySelectorAll(".gm-style-iw")[document.querySelectorAll(".gm-style-iw").length - 1];
    if (!container) return;
    container.style.opacity = 0;
    container.style.transform = "translateY(20px)";
    let opacity = 0;
    const fade = setInterval(() => {
        if (opacity >= 1) {
            container.style.opacity = 1;
            container.style.transform = "translateY(0)";
            clearInterval(fade);
        } else {
            opacity += 0.05;
            container.style.opacity = opacity;
            container.style.transform = `translateY(${20 - 20 * opacity}px)`;
        }
    }, 20);
}

// ================= MARKER PULSE EFFECT =================
function pulseMarker(marker) {
    const originalIcon = marker.getIcon();
    const pulseIcon = {
        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
        scaledSize: new google.maps.Size(48, 48)
    };
    marker.setIcon(pulseIcon);
    setTimeout(() => marker.setIcon(originalIcon), 800);
}

// ================= PROFESSIONAL BLUE MAP STYLE =================
function blueMapStyle() {
    return [
        { elementType: "geometry", stylers: [{ color: "#e1f0ff" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#003366" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#b3e0ff" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#cfe6ff" }] },
        { featureType: "poi", elementType: "geometry", stylers: [{ color: "#d6ecff" }] },
        { featureType: "poi.business", elementType: "labels.text.fill", stylers: [{ color: "#003366" }] },
        { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#004080" }] },
        { featureType: "transit.line", elementType: "geometry", stylers: [{ color: "#a3d2ff" }] }
    ];
}

// ================= OPTIONAL CONTROLS =================
function focusJohannesburg() { map.panTo({ lat: -26.2465, lng: 28.0457 }); map.setZoom(12); }
function focusPretoria() { map.panTo({ lat: -25.7479, lng: 28.2293 }); map.setZoom(12); }
function resetMap() { map.setCenter({ lat: -26.2465, lng: 28.0457 }); map.setZoom(7); }

// ================= MAP READY CHECK =================
document.addEventListener("DOMContentLoaded", () => {
    console.log("PCM Construction Professional Blue Map Script Loaded with Interactive Animations");
});
