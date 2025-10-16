using EmployeeApp.Domain.Entities;

namespace EmployeeApp.Domain.Interfaces;

public interface IEmployeeRepository
{
    Task<IEnumerable<Employee>> GetAllAsync(CancellationToken cancellationToken);
    Task<Employee?> GetByIdAsync(int id, CancellationToken cancellationToken);
    Task<Employee> AddAsync(Employee employee, CancellationToken cancellationToken);
    Task<bool> UpdateAsync(Employee employee, CancellationToken cancellationToken);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken);
}


