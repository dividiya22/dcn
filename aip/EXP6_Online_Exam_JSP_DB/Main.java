public class Main { 
    public static void main(String[] args) { 
  
        StudentDAO dao = new StudentDAO(); 
  
        // offline simulation 
        Student s = dao.getStudent(101); 
  
        if (s != null) { 
            System.out.println("Student Mark List"); 
            System.out.println("-----------------------"); 
            System.out.println("Name : " + s.getName()); 
            System.out.println("Register No : " + s.getRegNo()); 
            System.out.println("Marks : " + s.getMark()); 
            System.out.println(s.getMark() >= 50 ? "Result : PASS" : "Result : FAIL"); 
        } else { 
            System.out.println("Student not found!"); 
        } 
    } 
} 
