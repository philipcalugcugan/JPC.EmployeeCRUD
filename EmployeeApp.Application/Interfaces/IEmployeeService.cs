using EmployeeApp.Domain.Entities;

namespace EmployeeApp.Application.Interfaces;

public interface IEmployeeService
{
    Task<IEnumerable<Employee>> GetEmployeesAsync(CancellationToken cancellationToken);
    Task<Employee?> GetEmployeeAsync(int id, CancellationToken cancellationToken);
    Task<Employee> CreateEmployeeAsync(Employee employee, CancellationToken cancellationToken);
    Task<bool> UpdateEmployeeAsync(Employee employee, CancellationToken cancellationToken);
    Task<bool> DeleteEmployeeAsync(int id, CancellationToken cancellationToken);
}


