# Customer Approval System - CRUD Learning Project

A comprehensive React + TypeScript project to learn CRUD operations, state management with Context API, and complex workflows including approval/rejection flows.

## Project Structure

```
src/
├── pages/
│   ├── dashboard/
│   ├── customer-details/
│   ├── edit-customer/
│   ├── approval-success/
│   └── rejection-details/
├── services/
│   └── mockData.ts
├── context/
│   └── CustomerContext.tsx
├── types/
│   └── index.ts
├── components/
│   └── common components
├── App.tsx
└── index.tsx
```

## Key Features

- **Dashboard with Tabs**: All / Approved / Rejected customers
- **Customer Details Page**: View individual customer information
- **Approval Workflow**: Approve → Verification popup → Success screen
- **Rejection Workflow**: Reject → Edit/Reject options → Conditional flow
- **Edit Page**: Modify customer details with redirection
- **Auto-delete**: Removes rejected customers after 24 hours
- **Mock Data**: Services folder with customer mock data

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

The app runs on `http://localhost:3000`

### Building

```bash
npm run build
```

## Architecture & Data Flow

### Context API Structure
Global state for:
- All customers
- Approved customers
- Rejected customers
- Current customer in view
- UI modals and notifications

### Page Structure
Each page follows this pattern:
- `[name].page.tsx` - UI/JSX component
- `[name].page.controller.tsx` - Business logic and state management
- `[name].page.style.tsx` - Styled components and theme
- `[name].page.type.ts` - TypeScript interfaces and types

### Data Flow
1. Services layer provides mock data
2. Context API manages global state
3. Controllers handle logic and navigation
4. Components render UI
5. User interactions trigger state updates and navigation

## Learning Objectives

- Understanding CRUD operations with React
- Implementing approval/rejection workflows
- Navigation and redirection patterns
- Context API for state management
- Component composition and code organization
- Mock data management
- TypeScript interfaces and types

## Development Patterns

### Approval Flow
```
Dashboard → Customer Details → Approve Button
→ Verification Popup → Confirm/Cancel
→ Success Screen → Back to Dashboard
```

### Rejection Flow
```
Dashboard → Customer Details → Reject Button
→ Edit/Reject Popup → Edit: Go to Edit Page
                      → Reject: Update rejected count & remove after 24h
```

## Notes

- Mock data stored in `services/mockData.ts`
- All state managed through Context API
- TypeScript for type safety
- Chakra UI for consistent styling
- Clean file organization for scalability
