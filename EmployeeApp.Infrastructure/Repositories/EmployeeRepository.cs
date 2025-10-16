using EmployeeApp.Domain.Entities;
using EmployeeApp.Domain.Interfaces;
using EmployeeApp.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApp.Infrastructure.Repositories;

public class EmployeeRepository : IEmployeeRepository
{
    private readonly AppDbContext _dbContext;

    public EmployeeRepository(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IEnumerable<Employee>> GetAllAsync(CancellationToken cancellationToken)
    {
        return await _dbContext.Employees.AsNoTracking().OrderBy(e => e.Id).ToListAsync(cancellationToken);
    }

    public async Task<Employee?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        return await _dbContext.Employees.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, cancellationToken);
    }

    public async Task<Employee> AddAsync(Employee employee, CancellationToken cancellationToken)
    {
        _dbContext.Employees.Add(employee);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return employee;
    }

    public async Task<bool> UpdateAsync(Employee employee, CancellationToken cancellationToken)
    {
        var existing = await _dbContext.Employees.FirstOrDefaultAsync(e => e.Id == employee.Id, cancellationToken);
        if (existing == null) return false;

        existing.FirstName = employee.FirstName;
        existing.LastName = employee.LastName;
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var existing = await _dbContext.Employees.FirstOrDefaultAsync(e => e.Id == id, cancellationToken);
        if (existing == null) return false;
        _dbContext.Employees.Remove(existing);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }
}


