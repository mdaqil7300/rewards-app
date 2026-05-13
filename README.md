# Customer Rewards Application

## Features

- Reward points calculation
- Customer dropdown
- Month/year filter
- Pagination
- Loading state
- Error handling
- Mock API simulation
- Unit testing
- Logging using pino

## Tech Stack

- Angular 19
- RxJS
- Jasmine/Karma
- Pino Logger

## Install Dependencies

```bash
npm install
```

## Run Application

```bash
ng serve
```

## Run Unit Tests

```bash
ng test
```

## Build Application

```bash
ng build
```

## Folder Structure

## Folder Structure

```txt
src/app
│
├── components
│ │
│ ├── customer-list
│ │ ├── customer-list.component.ts
│ │ ├── customer-list.component.html
│ │ └── customer-list.component.css
│ │
│ ├── filters
│ │ ├── filters.component.ts
│ │ ├── filters.component.html
│ │ └── filters.component.css
│ │
│ ├── rewards-summary
│ │ ├── rewards-summary.component.ts
│ │ ├── rewards-summary.component.html
│ │ └── rewards-summary.component.css
│ │
│ └── transaction-table
│ ├── transaction-table.component.ts
│ ├── transaction-table.component.html
│ └── transaction-table.component.css
│
├── constants
│ └── app.constants.ts
│
├── logger
│ └── logger.ts
│
├── models
│ └── transaction.model.ts
│
├── services
│ └── reward.service.ts
│
├── utils
│ ├── reward.utils.ts
│ └── reward.utils.spec.ts
│
├── app.component.ts
├── app.component.html
├── app.component.css
└── app.config.ts

public/data
│
└── transactions.json
```

## Folder Explanation

### components

Contains reusable UI components like:

- Customer dropdown
- Filters
- Rewards summary
- Transaction table

### services

Contains business logic and API handling.

- transaction.service.ts → fetches mock transaction data
- reward.service.ts → calculates reward points

### models

Contains TypeScript interfaces/models used across the application.

### utils

Contains helper functions and unit test files.

- reward.utils.ts → reward calculation logic
- reward.utils.spec.ts → unit test cases

### constants

Contains reusable static constants like:

- Months list
- Years list

### logger

Contains pino logger configuration for application logging.

### assets/data

Contains mock JSON transaction dataset used for simulating API calls.

## Reward Logic

2 points for every dollar above 100

1 point for every dollar between 50 and 100

Example:
120 = 90 points

---

# Application Screenshots

## Home Page

![Home Page](./screenshots/home-page.png)

---

## Unit Test Success

![Unit Test](./screenshots/unit-test.png)
