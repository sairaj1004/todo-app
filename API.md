# API Documentation

## Base URL

http://localhost:5000

---

## Get All Todos

### Request

```http
GET /todos
```

### Response

```json
[
  {
    "id": 1,
    "title": "Learn React",
    "description": "Practice React Routing",
    "completed": false
  }
]
```

---

## Get Single Todo

### Request

```http
GET /todos/:id
```

Example:

```http
GET /todos/1
```

---

## Create Todo

### Request

```http
POST /todos
```

Body:

```json
{
  "title": "Learn React",
  "description": "Practice React Routing"
}
```

---

## Update Todo

### Request

```http
PUT /todos/:id
```

Body:

```json
{
  "title": "Learn React Updated",
  "description": "Updated Description",
  "completed": true
}
```

---

## Delete Todo

### Request

```http
DELETE /todos/:id
```

Deletes the selected todo.
