// Задание 1
function greetUser(name: string): void {
    console.log(`Привет, ${name}!`)
}

greetUser('Alex')


// Задание 2
interface Person {
    name: string
    age: number
    city: string
}

function printPersonInfo(person: Person): void {
    console.log(`Имя: ${person.name}, Возраст: ${person.age}, Город: ${person.city}`)
}

printPersonInfo({ name: 'Alex', age: 23, city: 'Chicago' })


// Задание 3
function squareNumber(num: number): number {
    return num * num
}

console.log(squareNumber(5))


// Задание 4
function isEven(num: number): boolean {
    return num % 2 === 0
}

console.log(isEven(4))
console.log(isEven(7))


// Задание 5
interface Student {
    name: string
    grade: number
}

function printStudentInfo(student: Student): void {
    console.log(`Студент: ${student.name}, Оценка: ${student.grade}`)
}

printStudentInfo({ name: 'Алексей', grade: 2 })


// Задание 6
function logMessage(message: string): void {
    console.log(message)
}

logMessage('Это сообщение из функции logMessage')