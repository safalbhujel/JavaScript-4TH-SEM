<?php
// We can create arrays in PHP using the array() function or the shorthand [] syntax. Here are some examples:

//Example of creating an indexed array using the array() function

// Index arrays are arrays where each value is accessed using a numeric index starting from 0 then sequentially increasing by 1 for each value in the array.

$fruits = array("apple", "banana", "orange");
echo $fruits[0]; // Outputs: apple
echo "<br> My favorite fruit is " . $fruits[1]. " and i don't like " .$fruits[2] ." at all"; // Outputs: My favorite fruit is banana


//Example of creating an indexed array using the shorthand [] syntax
$numbers = ["one", "two", "three"];

$cars = ["Toyota", "Honda", "Ford", "BMW", "Mercedes"];
echo "<br> My fav car brand is <br> " .$cars[2];

foreach($cars as $car){
    echo "<br> I like " . $car;
}
?>