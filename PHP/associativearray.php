<?php
// Associative array example
// Definition: An associative array in PHP stores data as key-value pairs.
// Each key uniquely identifies a value, and both can be displayed using a foreach loop.

$student = [
    "name" => "Ram",
    "age" => 21,
    "course" => "BCA",
    "semester" => 3
];

foreach($student as $heading => $value){
    echo "<br> $heading : My $heading is $value";
}




$person1 = ["name" => "Ram", "age" => "30", "city" => "Kathmandu"];
$person2 = ["name" => "Sita", "age" => "20", "city" => "Pokhara"];

echo "<br> My name is " . $person1["name"] . " and I am " . $person1["age"] . " years old. I live in " . $person1["city"] . ".";
echo "<br> My name is " . $person2["name"] . " and I am " . $person2["age"] . " years old. I live in " . $person2["city"] . ".";

?>