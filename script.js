
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success, error);
} else {
    alert("Geolocation is not supported by this browser.");
}

function success(position) {

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;


    const apiUrl = `https://example-api.com/crops?lat=<span class="math-inline">\{latitude\}&lon\=</span>{longitude}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const cropSuggestions = data.crops; 
            updateCropSuggestionsList(cropSuggestions);
        })
        .catch(error => {
            console.error("Error fetching crop suggestions:", error);
        });

    
    fetchWeatherData(latitude, longitude);
    fetchSoilData(latitude, longitude);
}

function error(error) {
    console.error("Error obtaining location:", error);
}


function updateCropSuggestionsList(cropSuggestions) {
    const cropListElement = document.getElementById("crop-suggestions");
    cropListElement.innerHTML = ""; 

    cropSuggestions.forEach(crop => {
        const listItem = document.createElement("li");
        listItem.textContent = crop.name;
        listItem.addEventListener("click", () => {
         
            fetchCropGuide(crop.id);
        });
        cropListElement.appendChild(listItem);
    });
}


function fetchCropGuide(cropId) {
    const apiUrl = `https://example-api.com/guides/${cropId}`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const guide = data.guide; 

           
            updateCropGuideDisplay(guide);
        })
        .catch(error => {
            console.error("Error fetching crop guide:", error);
        });
}


function updateCropGuideDisplay(guide) {
  
}


