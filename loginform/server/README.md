# Server Setup

## Environment Variables

Create a `.env` file in the server directory with the following variables:

```
MY_ACCESS_TOKEN=your_very_secure_access_token_secret_key_here_make_it_long_and_random
REFRESH_TOKEN=your_very_secure_refresh_token_secret_key_here_make_it_long_and_random
```

## Running the Server

```bash
npm start
```

The server will run on http://localhost:3000

## API Endpoints

- POST `/register` - Register a new user
- POST `/login` - Login user (returns JWT tokens)
- POST `/refresh` - Refresh access token
- GET `/dashboard` - Protected dashboard endpoint
- POST `/logout` - Logout user (clears cookies)
