using EmployeeApp.Application.Interfaces;
using EmployeeApp.Domain.Entities;
using EmployeeApp.Domain.Interfaces;

namespace EmployeeApp.Application.Services;

public class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _employeeRepository;

    public EmployeeService(IEmployeeRepository employeeRepository)
    {
        _employeeRepository = employeeRepository;
    }

    public Task<IEnumerable<Employee>> GetEmployeesAsync(CancellationToken cancellationToken)
        => _employeeRepository.GetAllAsync(cancellationToken);

    public Task<Employee?> GetEmployeeAsync(int id, CancellationToken cancellationToken)
        => _employeeRepository.GetByIdAsync(id, cancellationToken);

    public Task<Employee> CreateEmployeeAsync(Employee employee, CancellationToken cancellationToken)
        => _employeeRepository.AddAsync(employee, cancellationToken);

    public Task<bool> UpdateEmployeeAsync(Employee employee, CancellationToken cancellationToken)
        => _employeeRepository.UpdateAsync(employee, cancellationToken);

    public Task<bool> DeleteEmployeeAsync(int id, CancellationToken cancellationToken)
        => _employeeRepository.DeleteAsync(id, cancellationToken);
}


