export const UserService = {
    getUsers() {
        return Promise.resolve([
            { id: 1, nombre: 'Juan', apellido: 'Perez', email: 'juan@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 2, nombre: 'Maria', apellido: 'Garcia', email: 'maria@mail.com', password: '********', rol: { name: 'Administrador', code: 'ADMIN' } },
            { id: 3, nombre: 'Carlos', apellido: 'Rodriguez', email: 'carlos@mail.com', password: '********', rol: { name: 'Usuario', code: 'USER' } },
            { id: 4, nombre: 'Ana', apellido: 'Martinez', email: 'ana@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 5, nombre: 'Luis', apellido: 'Gonzalez', email: 'luis@mail.com', password: '********', rol: { name: 'Usuario', code: 'USER' } },
            { id: 6, nombre: 'Patricia', apellido: 'Sanchez', email: 'patricia@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 7, nombre: 'Miguel', apellido: 'Torres', email: 'miguel@mail.com', password: '********', rol: { name: 'Usuario', code: 'USER' } },
            { id: 8, nombre: 'Laura', apellido: 'Ramirez', email: 'laura@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 9, nombre: 'Roberto', apellido: 'Flores', email: 'roberto@mail.com', password: '********', rol: { name: 'Administrador', code: 'ADMIN' } },
            { id: 10, nombre: 'Carmen', apellido: 'Diaz', email: 'carmen@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 11, nombre: 'Jorge', apellido: 'Morales', email: 'jorge@mail.com', password: '********', rol: { name: 'Usuario', code: 'USER' } },
            { id: 12, nombre: 'Sofia', apellido: 'Castro', email: 'sofia@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 13, nombre: 'Diego', apellido: 'Ortiz', email: 'diego@mail.com', password: '********', rol: { name: 'Usuario', code: 'USER' } },
            { id: 14, nombre: 'Paula', apellido: 'Vargas', email: 'paula@mail.com', password: '********', rol: { name: 'Estudiante', code: 'STUDENT' } },
            { id: 15, nombre: 'Fernando', apellido: 'Ruiz', email: 'fernando@mail.com', password: '********', rol: { name: 'Administrador', code: 'ADMIN' } }
        ]);
    }
};