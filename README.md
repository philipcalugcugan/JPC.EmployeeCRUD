# Employee CRUD Application

A full-stack web application for managing employee records, built with .NET 9 Web API and Angular 20. This project demonstrates Clean Architecture principles with a modern, responsive frontend.

## Architecture Overview

This project follows **Clean Architecture** (also known as Onion Architecture) with clear separation of concerns across four main layers:

```
EmployeeApp.sln
├── EmployeeApp.API/          # Presentation Layer (Web API)
├── EmployeeApp.Application/  # Application Layer (Business Logic)
├── EmployeeApp.Domain/       # Domain Layer (Entities & Interfaces)
└── EmployeeApp.Infrastructure/ # Infrastructure Layer (Data Access)
```

### Design Patterns Used

- **Repository Pattern**: Abstracts data access logic through `IEmployeeRepository`
- **Dependency Injection**: Used throughout the application for loose coupling
- **CQRS-like Service Layer**: Application services handle business operations
- **Clean Architecture**: Clear separation between layers with dependency inversion

## Technologies Used

### Backend (.NET 9)

- **.NET 9** - Latest .NET framework
- **ASP.NET Core Web API** - RESTful API framework
- **Entity Framework Core** - ORM for data access
- **In-Memory Database** - For development and testing
- **Swagger/OpenAPI** - API documentation
- **CORS** - Cross-origin resource sharing

### Frontend (Angular 20)

- **Angular 20** - Latest Angular framework
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **Angular Signals** - Modern state management
- **Angular Material** (implied) - UI components
- **HTTP Client** - API communication

## In-Memory Database

This project uses **Entity Framework Core In-Memory Database** for data persistence:

- **Purpose**: Perfect for development, testing, and demos
- **Behavior**: Data is stored in memory and lost when the application restarts
- **Seeding**: Automatically seeds 3 sample employees on startup
- **Configuration**: Set up in `Program.cs` with `UseInMemoryDatabase("EmployeeDb")`

### Sample Data

The application comes pre-loaded with:

- John Doe (ID: 1)
- Jane Smith (ID: 2)
- Alice Johnson (ID: 3)

## Getting Started

### Prerequisites

- **.NET 9 SDK** - [Download here](https://dotnet.microsoft.com/download/dotnet/9.0)
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Angular CLI** - Install with `npm install -g @angular/cli`

### Backend Setup

1. **Navigate to the API directory:**

   ```bash
   cd EmployeeApp.API
   ```

2. **Restore dependencies:**

   ```bash
   dotnet restore
   ```

3. **Run the API:**

   ```bash
   dotnet run
   ```

   The API will be available at:

   - **API Base URL**: `https://localhost:5000` or `http://localhost:5000`
   - **Swagger UI**: `https://localhost:5000/swagger`

### Frontend Setup

1. **Navigate to the client directory:**

   ```bash
   cd EmployeeApp.Client
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   ng serve
   ```

   The Angular app will be available at:

   - **Frontend URL**: `http://localhost:4200`

## API Endpoints

| Method | Endpoint              | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | `/api/employees`      | Get all employees        |
| GET    | `/api/employees/{id}` | Get employee by ID       |
| POST   | `/api/employees`      | Create new employee      |
| PUT    | `/api/employees/{id}` | Update existing employee |
| DELETE | `/api/employees/{id}` | Delete employee          |

### Example API Usage

```bash
# Get all employees
curl -X GET "https://localhost:5000/api/employees"

# Create new employee
curl -X POST "https://localhost:5000/api/employees" \
  -H "Content-Type: application/json" \
  -d '{"firstName": "Bob", "lastName": "Wilson"}'

# Update employee
curl -X PUT "https://localhost:5000/api/employees/1" \
  -H "Content-Type: application/json" \
  -d '{"id": 1, "firstName": "John", "lastName": "Doe Updated"}'

# Delete employee
curl -X DELETE "https://localhost:5000/api/employees/1"
```

## Features

- ✅ **Create** new employees
- ✅ **Read** employee list and individual records
- ✅ **Update** existing employee information
- ✅ **Delete** employees
- ✅ **Real-time UI updates** using Angular signals
- ✅ **Responsive design** for mobile and desktop
- ✅ **Form validation** and error handling
- ✅ **Modal dialogs** for editing
- ✅ **RESTful API** with proper HTTP status codes

## Project Structure

```
EmployeeApp/
├── EmployeeApp.API/                 # Web API Layer
│   ├── Controllers/
│   │   └── EmployeesController.cs   # REST API endpoints
│   ├── Program.cs                   # Application startup & DI
│   └── appsettings.json            # Configuration
├── EmployeeApp.Application/         # Business Logic Layer
│   ├── Interfaces/
│   │   └── IEmployeeService.cs     # Service contracts
│   └── Services/
│       └── EmployeeService.cs      # Business logic implementation
├── EmployeeApp.Domain/              # Domain Layer
│   ├── Entities/
│   │   └── Employee.cs             # Domain entity
│   └── Interfaces/
│       └── IEmployeeRepository.cs  # Repository contract
├── EmployeeApp.Infrastructure/      # Data Access Layer
│   ├── Data/
│   │   └── AppDbContext.cs         # EF Core context
│   └── Repositories/
│       └── EmployeeRepository.cs   # Data access implementation
└── EmployeeApp.Client/              # Angular Frontend
    ├── src/app/
    │   ├── components/
    │   │   └── employees/          # Employee management components
    │   ├── services/
    │   │   └── employee.service.ts # HTTP service
    │   └── app.ts                  # Main app component
    └── package.json               # Frontend dependencies
```

## Development Notes

- **CORS Configuration**: Configured to allow all origins for development
- **Database Seeding**: Automatically seeds sample data on first run
- **Error Handling**: Proper HTTP status codes and error responses
- **Async/Await**: All operations are asynchronous for better performance
- **Cancellation Tokens**: Used throughout for proper request cancellation

## Screenshots

_Add your application screenshots here to showcase the UI_

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Troubleshooting

### Common Issues

1. **Port conflicts**: If ports 5000 or 4200 are in use, update the configuration files
2. **CORS errors**: Ensure the API is running before starting the frontend
3. **Database issues**: The in-memory database resets on each restart

### Getting Help

- Check the [Swagger documentation](https://localhost:5000/swagger) for API details
- Review the browser console for frontend errors
- Check the API logs for backend issues
