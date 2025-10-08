// 1. Initialize the Async Function
async function fetchUserData() {
    // 2. Define the API URL
    const apiUrl = 'https://jsonplaceholder.typicode.com/users';

    // 3. Select the Data Container Element
    const dataContainer = document.getElementById('api-data');

    try {
        // 4. Fetch Data Using try-catch
        const response = await fetch(apiUrl); // Fetch API data
        const users = await response.json();  // Convert to JSON

        // 5. Clear the Loading Message
        dataContainer.innerHTML = '';

        // 6. Create and Append User List
        const userList = document.createElement('ul'); // Create <ul>

        users.forEach(user => {
            const listItem = document.createElement('li'); // Create <li>
            listItem.textContent = user.name; // Set user name
            userList.appendChild(listItem);   // Append <li> to <ul>
        });

        dataContainer.appendChild(userList); // Append <ul> to container
    } catch (error) {
        // 7. Error Handling
        dataContainer.innerHTML = 'Failed to load user data.';
        console.error('Error fetching user data:', error);
    }
}

// 8. Invoke fetchUserData on DOMContentLoaded
document.addEventListener('DOMContentLoaded', fetchUserData);
