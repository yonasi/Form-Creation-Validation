/**
 * Asynchronously fetches user data from a public API and displays the names.
 */
async function fetchUserData() {
    // Define the API URL:
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // Select the Data Container Element:
    const dataContainer = document.getElementById('api-data');

    // Fetch Data Using try-catch:
    try {
        // Fetch data asynchronously
        const response = await fetch(apiUrl);

        // Check for HTTP errors (e.g., 404, 500)
        if (!response.ok) {
            // Throw an error if the response status is not successful
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Convert the response to JSON
        const users = await response.json();

        // Clear the Loading Message:
        dataContainer.innerHTML = '';

        // Create and Append User List:
        const userList = document.createElement('ul');

        // Loop through the users array
        users.forEach(user => {
            // Create a <li> element
            const listItem = document.createElement('li');
            
            // Set the text content of the <li> to the user’s name
            listItem.textContent = user.name;
            
            // Append the <li> to userList
            userList.appendChild(listItem);
        });

        // Append userList to dataContainer
        dataContainer.appendChild(userList);

    } catch (error) {
        // Error Handling:
        console.error('Fetching user data failed:', error);
        
        // Clear the container content
        dataContainer.innerHTML = ''; 
        
        // Display the error message
        dataContainer.textContent = 'Failed to load user data.';
        dataContainer.style.color = '#dc3545'; // Optional: Set color to red for error
    }
}

// Invoke fetchUserData on DOMContentLoaded:
// This ensures the function runs only after the HTML structure is fully loaded.
document.addEventListener('DOMContentLoaded', function() {
    fetchUserData();
});