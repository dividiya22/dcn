<%@ page import="StudentDAO, Student" %> 
<html> 
<body> 
<h2>Student Mark List</h2> 
  
<% 
    int reg = Integer.parseInt(request.getParameter("regNo")); 
    StudentDAO dao = new StudentDAO(); 
    Student s = dao.getStudent(reg); 
  
    if (s != null) { 
%> 
        Name: <%= s.getName() %> <br> 
        Register No: <%= s.getRegNo() %> <br> 
        Marks: <%= s.getMark() %> <br> 
<% 
    } else {  
%> 
        Student Not Found 
<% 
    } 
%> 
  
</body> 
</html> 
