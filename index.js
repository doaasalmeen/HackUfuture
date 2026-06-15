const numberOfStudents = parseInt(prompt("Enter the number of students"));
const student = [];
const sum = new Array(numberOfStudents).fill(0);
const avr = new Array(numberOfStudents).fill(0);
let grade;

for(let i = 0; i < numberOfStudents ; i++){
    student[i] = [];
    student[i][0] = prompt("Enter student name");
    console.log(`Enter the grades for ${student[i][0]}`);
    for(let j = 0 ; j < 5 ; j++){
        student[i][j+1] = parseInt(prompt(`Enter the grades for ${student[i][0]} ` + `\nEnter the grade of subject ${j+1}`));
        sum[i]+=student[i][j+1];
    }
    avr[i] = sum[i] / 5 ;
}
const studentName = prompt("Enter the name of student you are looking for...");
for(let i = 0; i < numberOfStudents ; i++){
    if(studentName === student[i][0]){
        if(avr[i] <= 100 && avr[i] >= 90){
            grade = 'Excellent/A';
        }else if(avr[i] < 90 && avr[i] >= 80){
            grade = 'Very Good/B';
        }else if(avr[i] < 80 && avr[i] >= 70){
            grade = 'Good/C';
        }else if(avr[i] < 70 && avr[i] >= 60){
            grade = 'Pass/D';
        }else if(avr[i] < 60){
            grade = 'Fail/F';
        }     
        console.log(`Student name is ${student[i][0]} \nThe sum of grades is ${sum[i]} \nThe average is ${avr[i]} \nThe grade is ${grade}`);
    }else 
        console.log("This student is not existing");
}
