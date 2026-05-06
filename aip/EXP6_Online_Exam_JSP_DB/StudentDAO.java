public class StudentDAO { 
  
    // Simulating database record 
    public Student getStudent(int regNo) { 
  
        // Fake database values 
        if (regNo == 101) 
            return new Student("John Doe", 101, 89); 
  
        if (regNo == 102) 
            return new Student("Karthik", 102, 76); 
  
        if (regNo == 103) 
            return new Student("Varun", 103, 45); 
  
        return null; 
    } 
} 
