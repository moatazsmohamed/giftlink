<!-- project-profile:20261227:start -->
<p align="center"><img src="docs/project-profile.svg" alt="GiftLink: Share gifts. Find a new home for them." width="100%" /></p>

<div align="center">

**A gift-sharing web application built as an IBM Full-Stack JavaScript capstone.**

[Architecture and deployment](docs/deployment.md) · [User stories](docs/user-stories.md) · [Frontend](giftlink-frontend/) · [Backend](giftlink-backend/)

</div>

## Project profile

Educational full-stack project with a React frontend, Express/MongoDB API and a separate sentiment-analysis service.

- Browse, search, filter and view gift listings
- Account registration, login and profile-update routes
- Backend REST API and independent sentiment endpoint
- React, Node.js, Express and MongoDB

**Repository status:** Course capstone • local development and deployment notes are documented; not a commercial service.

<!-- project-profile:20261227:end -->

---

# GiftLink - Full Stack Capstone

Final project for the IBM Full-Stack JavaScript Developer professional certificate
(course: *JavaScript Full Stack Capstone Project*).

GiftLink is a gift-sharing web application: users browse gifts, search and filter them, open a
gift's details and manage their profile.

## Architecture

| Part | Folder | Port | Description |
| --- | --- | --- | --- |
| Backend API | `giftlink-backend` | 3060 | Node.js/Express REST API backed by MongoDB |
| Frontend | `giftlink-frontend` | 3000 | React single-page application (Create React App) |
| Sentiment service | `sentiment` | 3000/3010 | Express microservice that scores the sentiment of a sentence |

### Backend endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/gifts` | List every gift |
| GET | `/api/gifts/:id` | One gift by id |
| POST | `/api/gifts` | Add a gift |
| GET | `/api/search?name=&category=&condition=&age_years=` | Filter gifts |
| POST | `/api/auth/register` | Register (name, email, password) |
| POST | `/api/auth/login` | Login, returns a JWT |
| PUT | `/api/auth/update` | Update the profile (Bearer token) |

### Sentiment service

`POST /sentiment` with `{ "sentence": "..." }` returns
`{ "sentimentScore": <number>, "sentiment": "positive|neutral|negative" }`.

## Run locally

Requirements: Node.js, npm and MongoDB running on `mongodb://127.0.0.1:27017`.

```bash
# 1. Backend
cd giftlink-backend
npm install
# .env: MONGO_URL=mongodb://127.0.0.1:27017  and  JWT_SECRET=<your secret>
npm start            # http://localhost:3060

# 2. Frontend
cd giftlink-frontend
npm install
# .env: REACT_APP_BACKEND_URL=http://localhost:3060
npm start            # http://localhost:3000

# 3. Sentiment service
cd sentiment
npm install
node index.js        # http://localhost:3000/sentiment
```

The gift data is seeded automatically from `giftlink-backend/util/import-mongo/gifts.json`
the first time the backend starts.

## Deployment

See `docs/deployment.md` for the container and deployment steps (GitHub Actions CI/CD,
Kubernetes for the backend, IBM Cloud Code Engine for the frontend).

## Local integration review

Use a disposable database and accounts. Check list/search/detail, register/login, profile updates with and without a session, and the sentiment response separately. The backend and frontend need distinct listening ports if the sentiment service is run alongside them. Check the actual workflow output in [Actions](https://github.com/moatazsmohamed/giftlink/actions); this course project is not a production security certification.
