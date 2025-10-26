// Conversion constants
const KM_TO_MILES_FACTOR = 0.621371;
const MILES_TO_KM_FACTOR = 1.60934;

// Fun facts about distances
const funFacts = [
    "The average walking speed is about 5 kilometers per hour (3.1 miles per hour).",
    "The distance from Earth to the Moon is about 384,400 kilometers (238,855 miles).",
    "The equatorial circumference of Earth is about 40,075 kilometers (24,901 miles).",
    "A marathon is 42.195 kilometers (26.219 miles) long.",
    "The speed of light is approximately 300,000 kilometers per second (186,282 miles per second).",
    "The longest highway in the world is the Pan-American Highway at about 30,000 kilometers (18,641 miles).",
    "The distance between New York and Los Angeles is about 4,500 kilometers (2,800 miles).",
    "The deepest point in the ocean, the Mariana Trench, is about 11 kilometers (6.8 miles) deep."
];

// Function to convert distance based on selected conversion type
function convertDistance() {
    const distanceInput = document.getElementById('distance').value;
    const selectedConversion = document.querySelector('input[name="conversion"]:checked').value;
    const resultElement = document.getElementById('result');
    const funFactElement = document.getElementById('funFact');
    
    // Check if input is valid
    if (distanceInput === '' || isNaN(distanceInput)) {
        alert('Please enter a valid number');
        return;
    }
    
    const distance = parseFloat(distanceInput);
    let result = '';
    
    // Perform conversion based on selected radio button
    if (selectedConversion === 'kmToMiles') {
        const miles = distance * KM_TO_MILES_FACTOR;
        result = `${distance} kilometers = ${miles.toFixed(2)} miles`;
    } else if (selectedConversion === 'milesToKm') {
        const km = distance * MILES_TO_KM_FACTOR;
        result = `${distance} miles = ${km.toFixed(2)} kilometers`;
    }
    
    // Display the result
    resultElement.textContent = result;
    
    // Show a random fun fact
    displayRandomFunFact();
}

// Function to display a random fun fact
function displayRandomFunFact() {
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    document.getElementById('funFact').textContent = funFacts[randomIndex];
}

/* 
This JavaScript file includes:
- Conversion constants for both directions (km to miles and miles to km)
- An array of fun facts about distances
- A function to convert the distance based on the selected conversion type
- A function to display a random fun fact
*/