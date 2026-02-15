# Spring Boot + React CRUD Application

A full-stack web application with a **Spring Boot** backend and **React** frontend. The backend exposes REST APIs for CRUD operations; the frontend consumes them and displays the data.

## Tech Stack

- **Backend:** Spring Boot 3, Spring Data JPA, H2 (in-memory DB), Jakarta Validation
- **Frontend:** React 18, Vite

## Project Structure

```
SpringbootwithReactCrudOperations/
├── pom.xml                          # Maven / Spring Boot
├── src/main/java/com/example/crud/
│   ├── CrudApplication.java
│   ├── config/WebConfig.java        # CORS for React
│   ├── controller/ItemController.java
│   ├── entity/Item.java
│   ├── repository/ItemRepository.java
│   └── service/ItemService.java
├── src/main/resources/application.properties
├── frontend/
│   ├── package.json
│   ├── vite.config.js               # Proxy /api to backend
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       └── api/itemService.js
└── README.md
```

## APIs

| Method | Endpoint        | Description        |
|--------|-----------------|--------------------|
| GET    | `/api/items`    | List all items     |
| GET    | `/api/items/{id}` | Get one item    |
| POST   | `/api/items`    | Create item        |
| PUT    | `/api/items/{id}` | Update item     |
| DELETE | `/api/items/{id}` | Delete item     |

## How to Run

### 1. Backend (Spring Boot)

From the project root:

```bash
./mvnw spring-boot:run
```

Or with Maven installed:

```bash
mvn spring-boot:run
```

Backend runs at **http://localhost:8080**. H2 console: http://localhost:8080/h2-console (JDBC URL: `jdbc:h2:mem:cruddb`, user: `sa`, password: empty).

### 2. Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**. Vite proxies `/api` to the backend, so the UI talks to the same origin.

## Usage

1. Open http://localhost:5173 in a browser.
2. **Create:** Enter name (and optional description), click **Create**.
3. **Read:** The list below shows all items from the API.
4. **Update:** Click **Edit** on an item, change fields, then **Update**.
5. **Delete:** Click **Delete** and confirm.

Data is stored in the H2 in-memory database and is reset when the Spring Boot application restarts.
