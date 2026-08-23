type Student ={
    name: string,
    marks: number[],
}
type Result ={
    name: string,
    average: number,
    result: string,
}
const  getStudentResult = (student: Student): Result =>{
    const marks:number[] = student.marks;
    const totalmarks:number = marks.reduce((sum, mark) => sum + mark, 0);
    const average:number = totalmarks/marks.length;
    const result:string = average >= 40 ? "Passed" : "Failed"

    const finalresult = {
        name: student.name,
        average: average,
        result: result,
    };
    return finalresult;
}

console.log(getStudentResult({
    name: "Rafi",
    marks: [80, 75, 90, 85]
}));
console.log(getStudentResult({
    name: "Nabil",
    marks: [30, 35, 40, 25]
}));