# Creator's Platform API – Postman Guide

This guide explains how to use the Postman collection to test the Creator's Platform API.

---

## 1. Requirements

Make sure the following are installed:

* Node.js
* Postman Desktop App

---

## 2. Run the Backend Server

Navigate to the backend project folder in terminal:

```
cd creators-platform-api
```

Install dependencies:

```
npm install
```

Start server:

```
npm start
```

Server will run at:

```
http://localhost:5000
```

---

## 3. Import Postman Files

### Import Collection

1. Open Postman
2. Click **Import**
3. Select file:

```
creators-platform.postman_collection.json
```

---

### Import Environment

1. Click **Import**
2. Select file:

```
local-development.postman_environment.json
```

---

## 4. Select Environment

In the top-right corner of Postman:

Select:

```
Local Development
```

---

## 5. Environment Variables

The environment contains the following variables:

| Variable  | Description                       | Example               |
| --------- | --------------------------------- | --------------------- |
| baseURL   | Base URL of API                   | http://localhost:5000 |
| authToken | Stores login token automatically  | saved automatically   |
| postId    | ID of post used for update/delete | 1                     |

---

## 6. Folder Structure

The Postman collection is organized into the following folders:

### Health

Contains API health check request.

### Auth

Contains authentication endpoints:

* Register User
* Login User

### Posts

Contains CRUD operations for posts:

* Get All Posts
* Create Post
* Update Post
* Delete Post

---

## 7. Order to Run Requests

Run requests in the following order:

1. Health Check
2. Register User
3. Login User
4. Create Post
5. Get All Posts
6. Update Post
7. Delete Post

---

## 8. Authentication

All protected routes require authentication using Bearer Token.

Authorization header format:

```
Authorization: Bearer {{authToken}}
```

The token is automatically saved after successful Register or Login request using a Postman test script.

---

## 9. Test Scripts

Test scripts are included to verify:

* Correct status codes
* Token exists in response
* API responses are successful

Example test:

```
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```

---

## 10. Notes

* The API uses in-memory storage (no database).
* Data will reset when server restarts.
* Make sure the server is running before sending requests.
* Ensure environment "Local Development" is selected in Postman.

---

## 11. Troubleshooting

### Error: ECONNREFUSED

Make sure backend server is running:

```
npm start
```

### Token not saved

Run Register or Login request again.

### Unauthorized error

Check Authorization header:

```
Bearer {{authToken}}
```

---

Creator's Platform API is now ready for testing using Postman.
Conclusion

The Creator's Platform API Postman collection provides a structured and efficient way to test all backend endpoints. Using environment variables such as {{baseURL}} and {{authToken}} makes the requests reusable and easy to manage across different environments.

The collection is organized into logical folders (Health, Auth, Posts), making it simple to follow the correct testing flow. Automated test scripts validate important aspects such as response status codes and the presence of authentication tokens, ensuring the API behaves as expected.

By following the recommended execution order, users can quickly verify that authentication works correctly and that CRUD operations for posts function properly. This setup improves development workflow, reduces manual effort, and ensures consistency in API testing.

Overall, the Postman collection serves as a reliable tool for validating the functionality of the Creator's Platform API and can be easily extended for future features.