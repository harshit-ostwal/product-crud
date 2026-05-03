# Product CRUD

A RESTful API for managing products, built with **Node.js**, **Express**, and **MongoDB (Mongoose)**. Supports full CRUD operations — Create, Read, Update, and Delete products.

---

## For the Reviewer

All API endpoints have been tested and the proof (screenshots) is attached below.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|---------------|--------------------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get a product by ID |
| POST | `/products` | Create a new product |
| PUT | `/products/:id` | Update a product by ID |
| DELETE | `/products/:id` | Delete a product by ID |
| DELETE | `/products` | Delete all products |

---

## Product Schema

| Field | Type | Required | Notes |
|-------------|--------|----------|-------------------------------|
| `title` | String | Yes | |
| `description` | String | No | |
| `category` | String | Yes | `MEN`, `WOMEN`, or `KIDS` |
| `price.amount` | Number | Yes | Default: `0` |
| `price.currency` | String | Yes | `INR` or `USD` |
| `stock` | Number | Yes | Default: `0` |

---

## Setup

**Install dependencies:**

```bash
bun install
```

**Run the server:**

```bash
bun run index.js
```

> Built with [Bun](https://bun.com) v1.3.11 — a fast all-in-one JavaScript runtime.

---

## Proof / Screenshots

![Postman](public/Postman.png)

![Create Product](public/Create%20Product.png)

![Get Products](public/Get%20Products.png)

![Get Product By ID](public/Get%20Product%20By%20ID.png)

![Update Product By ID](public/Update%20Product%20By%20ID.png)

![Delete Product By ID](public/Delete%20Product%20By%20ID.png)

![Delete All Products](public/Delete%20All%20Products.png)
