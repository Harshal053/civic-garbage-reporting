# Civic Garbage Reporting Application

## Overview
The Civic Garbage Reporting application is designed to allow citizens to report garbage-related issues in their local area. The application provides a user-friendly interface for submitting reports, viewing existing reports, and managing report statuses.

## Features
- Create new garbage reports with location and description.
- Retrieve a list of all submitted reports.
- Delete reports that are no longer relevant.

## Project Structure
```
civic-garbage-reporting
├── src
│   ├── app.ts
│   ├── controllers
│   │   └── reportController.ts
│   ├── models
│   │   └── report.ts
│   ├── routes
│   │   └── reportRoutes.ts
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd civic-garbage-reporting
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the application:
   ```
   npm start
   ```
2. Access the application at `http://localhost:3000`.

## API Endpoints
- `POST /reports`: Create a new garbage report.
- `GET /reports`: Retrieve all garbage reports.
- `DELETE /reports/:id`: Delete a specific garbage report by ID.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License.