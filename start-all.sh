#!/bin/bash

# Start Users Service
npx nest start users-service &
USERS_PID=$!

# Start Products Service
npx nest start products-service &
PRODUCTS_PID=$!

# Start Orders Service
npx nest start orders-service &
ORDERS_PID=$!

# Wait for subgraphs to be ready
echo "Waiting for subgraphs to start..."
sleep 15

# Start Gateway
npx nest start gateway-service &
GATEWAY_PID=$!

echo "All services started."
echo "Users PID: $USERS_PID"
echo "Products PID: $PRODUCTS_PID"
echo "Orders PID: $ORDERS_PID"
echo "Gateway PID: $GATEWAY_PID"

# Trap SIGINT to kill all background processes
trap "kill $USERS_PID $PRODUCTS_PID $ORDERS_PID $GATEWAY_PID; exit" SIGINT

wait
