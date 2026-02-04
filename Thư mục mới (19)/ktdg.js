let students = "Quý, Nam, Lan, Hùng, Nam";
let studentList = students.split(", ");
console.log(studentList);
studentList.reverse();
console.log(studentList);
/*không làm thay đổi mảng gốc*/
if (studentList.includes("Lan")) {
    console.log("Có tên Lan trong danh sách");
} else {
    console.log("Không có tên Lan trong danh sách");
}
let index = studentList.indexOf("Nam");
console.log("Vị trí của Nam trong danh sách là: " + index);