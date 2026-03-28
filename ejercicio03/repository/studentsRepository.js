let students = [
    {
        id: 1,
        name: "Juan Pérez",
        grade: 20,
        age: 23,
        email: "juan.perez@ejemplo.com",
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 3.8,
        status: "Activo",
        admissionDate: "2022-03-01"
    },
    {
        id: 2,
        name: "Abel García",
        grade: 14,
        age: 21,
        email: "abel.garcia@ejemplo.com",
        phone: "+51 912345678",
        enrollmentNumber: "2025002",
        course: "Diseño y Desarrollo de Software C24",
        year: 2,
        subjects: ["Algoritmos", "Redes"],
        gpa: 2.9,
        status: "Activo",
        admissionDate: "2023-03-01"
    },
    {
        id: 3,
        name: "Paulo Torres",
        grade: 16,
        age: 22,
        email: "paulo.torres@ejemplo.com",
        phone: "+51 998877665",
        enrollmentNumber: "2025003",
        course: "Diseño y Desarrollo de Software C24",
        year: 2,
        subjects: ["Bases de Datos"],
        gpa: 3.2,
        status: "Inactivo",
        admissionDate: "2023-03-01"
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    student.id = students.length + 1;
    students.push(student);
    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

function getByStatus(status) {
    return students.filter(s => s.status === status);
}

function getByGrade(grade) {
    return students.filter(s => s.grade >= grade);
}

module.exports = { getAll, getById, create, update, remove, getByStatus, getByGrade };