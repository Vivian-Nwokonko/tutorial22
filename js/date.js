let val;

const today = new Date(); 
 //if you dont specify anything within the bracket it will
 //read todays date on the console

let birthday = new Date('9-10-1981 11:25:00');
//11 25 00 indicates hours, minutes and seconds
birthday = new Date('Septemer 10 1981');
birthday = new Date('9/10/1981');
//above are other methods of representing date


val = today.getMonth();
//just to let you know that moths start counting from 0, jan is 0
//feb is 1, march is 2

val = today.getDate();
val = today.getDay();
val = today.getFullYear();
val = today.getHours();
val = today.getSeconds();
val = today.getMinutes();
val = today.getMilliseconds();
val = today.getTime();



//console.log(typeof val)

//typeof is used to determine what kind of a data type
//you are working with, recall that date is an object but if you want to convert it
//to another data type, it is done as below

// val = today.toString(); ==this is how you convert it to a string


// console.log(val); ==if you want to access the information on today unhighlight this console



//YOU can actually reset a given time. lets say as above we have a given date already which is 9/10/1981
//and you want to change the month, year or day. this is how it is done as below
//recall that the variable name that is housing the date 9/10/1981 is  birthday

birthday.setMonth(2);   
//this is used to change the month

birthday.setDate(12);
birthday.setFullYear(1985);
birthday.setHours(3);
birthday.setMinutes(30);
birthday.setSeconds(25);



console.log(birthday);
