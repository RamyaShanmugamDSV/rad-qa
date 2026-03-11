---
title: 'API Reference: Temperature Conversion'
sidebar_label: Temperature Conversion
sidebar_position: 3
description: Reference example of how to document an API endpoint.
---

# API Reference: Temperature Conversion

:::info Example API Doc
This page is a **reference example** of how to document an API endpoint in your application. Use this structure as a starting point — replace the content with your own API's details.
:::

## Overview

The Temperature Conversion API converts between Celsius and Fahrenheit. It is implemented as a GraphQL endpoint using Apollo Server.

## Endpoint

| Environment | URL                                 |
| ----------- | ----------------------------------- |
| Development | `http://localhost:3006/api/graphql` |
| Production  | `<your-domain>/api/graphql`         |

**Playground:** Navigate to the endpoint in your browser to open the interactive Apollo Studio sandbox.

## Queries

### `toFahrenheit`

Converts a Celsius value to Fahrenheit.

**Input:**

| Field     | Type     | Required | Description            |
| --------- | -------- | -------- | ---------------------- |
| `celsius` | `Float!` | Yes      | Temperature in Celsius |

**Response:**

| Field        | Type    | Description     |
| ------------ | ------- | --------------- |
| `celsius`    | `Float` | Input value     |
| `fahrenheit` | `Float` | Converted value |

**Example:**

```graphql
query ToFahrenheit($celsius: Float!) {
    toFahrenheit(input: { celsius: $celsius }) {
        celsius
        fahrenheit
    }
}
```

```json
// Variables
{ "celsius": 0 }

// Response
{ "data": { "toFahrenheit": { "celsius": 0, "fahrenheit": 32 } } }
```

### `toCelsius`

Converts a Fahrenheit value to Celsius.

**Input:**

| Field        | Type     | Required | Description               |
| ------------ | -------- | -------- | ------------------------- |
| `fahrenheit` | `Float!` | Yes      | Temperature in Fahrenheit |

**Response:**

| Field        | Type    | Description     |
| ------------ | ------- | --------------- |
| `fahrenheit` | `Float` | Input value     |
| `celsius`    | `Float` | Converted value |

**Example:**

```graphql
query ToCelsius($fahrenheit: Float!) {
    toCelsius(input: { fahrenheit: $fahrenheit }) {
        celsius
        fahrenheit
    }
}
```

```json
// Variables
{ "fahrenheit": 32 }

// Response
{ "data": { "toCelsius": { "celsius": 0, "fahrenheit": 32 } } }
```

## Client Usage

The app includes a pre-configured client using `graphql-request` with React Query:

```typescript
import { useQuery } from '@tanstack/react-query';

import { toFahrenheit, toCelsius } from './graphqlClient';

// In your React component
const { data, isLoading, error } = useQuery(toFahrenheit({ celsius: 100 }));
```

## Error Handling

GraphQL returns HTTP `200` even on errors. Check the `errors` array in the response:

```json
{
    "errors": [
        {
            "message": "Variable \"$celsius\" of required type \"Float!\" was not provided.",
            "extensions": { "code": "BAD_USER_INPUT" }
        }
    ]
}
```

| Error Code                  | Cause                              |
| --------------------------- | ---------------------------------- |
| `BAD_USER_INPUT`            | Missing or invalid input variables |
| `GRAPHQL_PARSE_FAILED`      | Malformed query syntax             |
| `GRAPHQL_VALIDATION_FAILED` | Unknown fields or type mismatches  |

## Source Files

| File                                   | Purpose                               |
| -------------------------------------- | ------------------------------------- |
| `app/api/graphql/schema.ts`            | GraphQL type definitions (SDL)        |
| `app/api/graphql/resolvers.ts`         | Query/mutation business logic         |
| `app/api/graphql/route.ts`             | Apollo Server + Next.js route handler |
| `app/graphql/graphqlClient.ts`         | Client-side query functions           |
| `app/graphql/TemperatureConverter.tsx` | Example React component               |
| `tests/graphql/graphql.spec.js`        | Playwright E2E tests                  |

## Testing

```bash
# Run GraphQL E2E tests
ENV="local" npm run test:e2e
```

Test files live in `tests/graphql/`.
