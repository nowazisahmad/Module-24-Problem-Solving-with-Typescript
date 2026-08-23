"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const getStudentResult = (student) => {
    const marks = student.marks;
    const totalmarks = marks.reduce((sum, mark) => sum + mark, 0);
    const average = totalmarks / marks.length;
    const result = average >= 40 ? "Passed" : "Failed";
    const finalresult = {
        name: student.name,
        average: average,
        result: result,
    };
    return finalresult;
};
console.log(getStudentResult({
    name: "Rafi",
    marks: [80, 75, 90, 85]
}));
console.log(getStudentResult({
    name: "Nabil",
    marks: [30, 35, 40, 25]
}));
//# sourceMappingURL=getStudentResult.js.map