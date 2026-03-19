const renderPage = (users) => `
<!DOCTYPE html>
<html>
<head><title>My K8s MVC App</title></head>
<body>
    <h1>User List</h1>
    <ul>
        ${users.map(u => `<li>${u.firstName} ${u.lastName}</li>`).join('')}
    </ul>
    
    <h2>Add New User</h2>
    <!-- The form sends a POST request to /add -->
    <form action="/add" method="POST">
        <label>First Name:</label>
        <input type="text" name="firstName" required />
        <br/><br/>
        <label>Last Name:</label>
        <input type="text" name="lastName" required />
        <br/><br/>
        <button type="submit">Submit</button>
    </form>
</body>
</html>
`;

export default renderPage;