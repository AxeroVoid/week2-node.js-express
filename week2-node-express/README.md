# Week 2 Node Express API

A simple API built with Node.js and Express for the Week 2 assignment.

## Requirements

- Node.js and npm installed
- A terminal or command prompt

## Setup

1. Download or clone this repository.
2. Open the project folder in your terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser to view the static home page.

The server uses `process.env.PORT` when a hosting platform supplies a port. It uses port `3000` locally if no `PORT` variable is set.

## API endpoints

### GET /api

Returns the API welcome message:

```text
My Week 2 API
```

### POST /user

Accepts JSON containing both `name` and `email`.

Example request body:

```json
{
  "name": "Ada",
  "email": "ada@example.com"
}
```

Example response:

```json
{
  "message": "Hello, Ada!",
  "user": {
    "name": "Ada",
    "email": "ada@example.com"
  }
}
```

If either field is missing or empty, the API returns HTTP `400`.

### GET /user/:id

Example: `GET http://localhost:3000/user/123`

Example response:

```json
{
  "message": "User 123 profile"
}
```

## Testing with curl

Test the welcome endpoint:

```bash
curl http://localhost:3000/api
```

Test the POST endpoint:

```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ada@example.com"}'
```

Test missing data (this should return HTTP 400):

```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada"}'
```

Test a user profile:

```bash
curl http://localhost:3000/user/123
```

## Middleware

A custom middleware logs the date/time, HTTP method, and request URL for each request.

## GitHub

Create a GitHub repository named `week2-node-express`, then run these commands from this project folder (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Build Week 2 Express API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/week2-node-express.git
git push -u origin main
```

Do not upload your `node_modules` folder or private `.env` file.
