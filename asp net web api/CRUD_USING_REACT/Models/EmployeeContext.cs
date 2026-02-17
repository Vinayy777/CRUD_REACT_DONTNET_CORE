using Microsoft.EntityFrameworkCore;

namespace CRUD_USING_REACT.Models
{
    public class EmployeeContext: DbContext
    {
        public EmployeeContext(DbContextOptions<EmployeeContext> options):base(options)
        {
            
        }
        public DbSet<Employee> Employees { get; set; }
    }
}
