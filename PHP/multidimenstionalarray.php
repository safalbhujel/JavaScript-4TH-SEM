<?php
// Multidimensional array: an array that contains other arrays.

// Define a two-dimensional array of student details.

$students = [
    ["Name" => "Rahul", "Age" => 20, "Course" => "BCA"],
    ["Name" => "Priya", "Age" => 21, "Course" => "BBA"],
    ["Name" => "Amit", "Age" => 19, "Course" => "BIT"]
];
 foreach($students as $student){
    foreach($student as $details){
        echo "<br>" .$details;
    }
    echo "<br>";
 }









$people = [
    ["Name" => "Rahul", "Age" => 20, "Course" => "BCA"],
    ["Name" => "Priya", "Age" => 21, "Course" => "BCA"],
    ["Name" => "Amit", "Age" => 19, "Course" => "BCA"]
];

// Access data using the outer array index and the inner array key.
for ($i = 0; $i < count($people); $i++) {
    echo "Name: " . $people[$i]["Name"] . "<br>";
    echo "Age: " . $people[$i]["Age"] . "<br>";
    echo "Course: " . $people[$i]["Course"] . "<br><br>";
}
?>
