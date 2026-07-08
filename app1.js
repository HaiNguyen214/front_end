const student={
    idStudent:"0306241276",
    fullName:"Nguyen Chi Hai",
    score:"8",
}
const {idStudent,fullName,score}=student;
console.log(`MSSV:${idStudent},Ho Ten: ${fullName},Diem: ${score}`);

const updateStudent={...student, rank:"Kha"};
console.log("Du lieu moi: ",updateStudent);