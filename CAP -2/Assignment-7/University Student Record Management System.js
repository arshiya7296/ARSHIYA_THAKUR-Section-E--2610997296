
<!DOCTYPE html>
<html>
<head>
    <title>Student Record Management</title>
</head>

<body>

<script>

    // 1. Array of Objects
    let students = [
        {id: 1, name: "Rahul", marks: 85, attendance: 90},
        {id: 2, name: "Priya", marks: 75, attendance: 85},
        {id: 3, name: "Aman", marks: 55, attendance: 80},
        {id: 4, name: "Neha", marks: 92, attendance: 95},
        {id: 5, name: "Karan", marks: 65, attendance: 88}
    ];

    // 2. find() Method
    let student = students.find(s => s.id === 3);
    console.log("Student with ID 3:");
    console.log(student);

    // 3. map() Method
    let names = students.map(s => s.name);
    console.log("Student Names:");
    console.log(names);

    // 4. filter() Method
    let passedStudents = students.filter(s => s.marks >= 60);
    console.log("Students with 60 or More Marks:");
    console.log(passedStudents);

    // 5. forEach() Method
    console.log("Student Names and Marks:");

    students.forEach(s => {
        console.log(s.name, s.marks);
    });

    // 6. reduce() Method - Total Marks
    let totalMarks = students.reduce((total, s) => {
        return total + s.marks;
    }, 0);

    console.log("Total Marks:", totalMarks);

    // 7. reduce() Method - Average Marks
    let averageMarks = students.reduce((total, s) => {
        return total + s.marks;
    }, 0) / students.length;

    console.log("Average Marks:", averageMarks);

</script>

</body>
</html>
