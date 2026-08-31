class Student {
    constructor(name, age, grades) {
        this.name = name;
        this.age = age;
        this.grades = grades;
    }

    average() {
        let sum = 0;

        for (let grade of this.grades) {
            sum += grade;
        }

        return sum / this.grades.length;
    }

    maxGrade() {
        return Math.max(...this.grades);
    }
}

let student1 = new Student("Ali", 20, [60, 80, 70, 50, 90, 95]);

let student2 = new Student("Aydan", 22, [70, 85, 65, 90, 75, 80]);

let student3 = new Student("Malik", 19, [95, 88, 90, 92, 85, 100]);

console.log(student1);
console.log("Ali orta bal:", student1.average());
console.log("Ali ən yüksək bal:", student1.maxGrade());

console.log(student2);
console.log("Aydan orta bal:", student2.average());
console.log("Aydan ən yüksək bal:", student2.maxGrade());

console.log(student3);
console.log("Malik orta bal:", student3.average());
console.log("Malik ən yüksək bal:", student3.maxGrade());