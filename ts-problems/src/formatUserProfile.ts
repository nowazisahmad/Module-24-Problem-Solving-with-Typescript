// type User = {
//     name: string,
//     age: number,
//     city: string,
// }

interface User {
    name: string,
    age: number,
    city: string,
}

const formatUserProfile = (user: User): String => {
    return `${user.name} is ${user.age} years old and lives in ${user.city}.`
}

console.log(formatUserProfile({
    name: "Rakib",
    age: 36,
    city: "Mymensingh"
}))