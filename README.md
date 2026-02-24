# Distributed GraphQL System with NestJS

This project implements a scalable, distributed GraphQL architecture using **NestJS** and **Apollo Federation 2**. It demonstrates how to build independent subgraphs that are unified by a single Gateway, allowing for cross-service entity resolution and a unified API entry point.

## Architecture

The system consists of three subgraphs and one Gateway:

- **Users Service** (`:4001`): Manages user data (ID, username, email).
- **Products Service** (`:4002`): Manages the product catalog (ID, name, price).
- **Orders Service** (`:4003`): Manages transactions. It extends `User` and `Product` to resolve related data from their respective services.
- **Gateway** (`:4000`): The single entry point that orchestrates queries across all subgraphs.

```mermaid
graph TD
    Gateway[:4000] --> Users[:4001]
    Gateway --> Products[:4002]
    Gateway --> Orders[:4003]
```

## Features

- **Federated Schemas**: Independent subgraphs with their own schemas.
- **Cross-Service Relations**: Use of `@key` and `@resolveReference` for joining data.
- **Monorepo Design**: Services managed in a single project for development efficiency.
- **TypeScript Strict Mode**: Fully typed resolvers and entities.

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
$ npm install
```

### Running the System

You can start all services concurrently using the provided script:

```bash
$ chmod +x start-all.sh
$ ./start-all.sh
```

Alternatively, start services individually using the NestJS CLI:

```bash
$ npx nest start users-service
$ npx nest start products-service
$ npx nest start orders-service
$ npx nest start gateway-service
```

## Verification

Once all services are running, open your browser to `http://localhost:4000/graphql` and run the following query:

```graphql
query {
  orders {
    id
    user {
      username
      email
    }
    products {
      name
      price
    }
  }
}
```
