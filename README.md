# Customer Approval System - CRUD Learning Project

A React + TypeScript app that demonstrates a customer approval workflow with state management, page-level controllers, and mock services.

## Project Overview

This project is built using:
- React 18
- TypeScript
- Chakra UI
- React Router v6
- Context API for global state

The application allows you to:
- view all customers
- approve or reject customers
- edit customer details
- track approval/rejection workflows
- manage mock customer data via service files

## Standard Project Structure

```
Customer-Approval-System/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── theme/
│   └── types/
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.node.json
└── README.md
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm start
```

Open the browser at `http://localhost:3000`.

### Create production build

```bash
npm run build
```

## Architecture

### Context and state

The application uses a single context provider in `src/context/CustomerContext.tsx` to manage:
- customer list
- approved customers
- rejected customers
- active customer details
- modal and notification state

### Page pattern

Each page follows a consistent 4-file pattern:
- `*.page.tsx` – renders the UI
- `*.page.controller.tsx` – handles page logic and data management
- `*.page.style.tsx` – contains styles and layout helpers
- `*.page.type.ts` – exports types/interfaces for the page

### Services

Mock service modules live in `src/services/` and provide:
- customer data
- validation helpers
- response messages
- workflow utilities

Services are imported into controller files and used to keep page logic clean.

## App Workflows

### Approval workflow

1. Open Dashboard
2. Select a customer
3. Click **Approve**
4. Confirm in modal
5. See approval success

### Rejection workflow

1. Open Dashboard
2. Select a customer
3. Click **Reject**
4. Choose **Edit** or **Reject**
5. Rejected customers are managed separately

### Edit workflow

1. Open customer details
2. Click **Edit**
3. Modify details
4. Save and return to the appropriate page

## Running and Testing

- `npm install` to install dependencies
- `npm start` to run locally
- `npm run build` to create production output

### Common checks

- Ensure `package.json` is present
- Ensure `src/` contains app code
- Do not commit `node_modules/`, `build/`, or `.env` files

## Notes

- The extra guide documents have been consolidated into this single `README.md`.
- This repo now follows a cleaner standard structure.
- Keep documentation simple and focused in one file for this project.
