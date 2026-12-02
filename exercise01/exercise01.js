let student = {
    id: 1,
    name: "Nguyễn Văn A",
    gender: "nam",
    age: 20,
    mark: 8
};
let newstudent = {
    id: 1,
    name: "Trần Văn B",
    gender: "nữ",
    age: 19,
    mark: 10
};
let students = [student,newstudent];
for(let i in students){
    console.log("Id:",students[i].id);
    console.log("Tên:",students[i].name);
    console.log("Giới tình:",students[i].gender);
    console.log("Tuổi:",students[i].age);
    console.log("Điểm:",students[i].mark);
};
let maxMark = students[0];
for(let i of students){
    if(i.mark > maxMark.mark){
        maxMark = i;
    }
};
console.log("Học sinh cao điểm nhất là:",maxMark)