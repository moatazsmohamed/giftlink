# Deployment guide

The capstone deploys three pieces: MongoDB + the backend on Kubernetes, the frontend on
IBM Cloud Code Engine, and the CI/CD workflow through GitHub Actions.

## 1. CI/CD with GitHub Actions

`.github/workflows/ci.yml` runs on every push to `main`:

- **backend job** - installs the dependencies and syntax-checks the Express app and routes.
- **frontend job** - installs the React dependencies and builds the production bundle.

## 2. Container images

```bash
docker build -t giftlink-backend:1 ./giftlink-backend
docker build -t giftlink-frontend:1 ./giftlink-frontend

docker tag giftlink-backend:1 us.icr.io/<namespace>/giftlink-backend:1
docker push us.icr.io/<namespace>/giftlink-backend:1
docker tag giftlink-frontend:1 us.icr.io/<namespace>/giftlink-frontend:1
docker push us.icr.io/<namespace>/giftlink-frontend:1
```

## 3. MongoDB + backend on Kubernetes

```bash
kubectl create secret generic giftlink-secret --from-literal=jwt-secret=<your-secret>
kubectl apply -f k8s/mongo.yaml
kubectl apply -f k8s/backend.yaml
kubectl get pods,services
```

## 4. Frontend on IBM Cloud Code Engine

```bash
ibmcloud login --apikey <API_KEY> -r us-south
ibmcloud ce project create --name giftlink
ibmcloud ce project select --name giftlink

ibmcloud ce application create --name giftlink-frontend \
  --image us.icr.io/<namespace>/giftlink-frontend:1 --port 80

ibmcloud ce application get --name giftlink-frontend
```

Open the application URL printed by the last command and verify:

- The gift list loads (the backend URL must be reachable from the browser).
- Searching and filtering return the matching gifts.
- The details page opens for a gift.
- Register, login and profile update work.

> Note: the frontend reads the backend URL from `REACT_APP_BACKEND_URL` at **build** time,
> so set it before `npm run build` / `docker build`:

```bash
REACT_APP_BACKEND_URL=https://<backend-url>
```
