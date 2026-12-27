// Function to fetch data from the API
async function fetchData() {
    try {
        // Show loading indicator
        document.getElementById('loading').style.display = 'block';

        // Fetch data from the API
        const response = await 
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                return Promise.reject('Network response was not ok');
            }
            return response.json(); // Parse the JSON response
        })
        .then(users => {
            renderData(users); // Display users data in table
        })
        .catch(error => {
            console.error('There was an error fetching the data:', error);
            alert('Failed to fetch data.');
        });       
     
    } catch (error) {
        // Handle errors
        console.error('There was a problem with the fetch operation:', error);
    } finally {
        // Hide loading indicator
        document.getElementById('loading').style.display = 'none';
    }
}

// Function to render data in the table
function renderData(data) {
    const dataBody = document.getElementById('dataBody');
    
    // Clear existing rows
    dataBody.innerHTML = '';

    // Add rows for each item
    data.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        `;
        dataBody.appendChild(row);
    });
}

// Call fetchData to get the data and render it
fetchData();
