import { z } from "zod"

const schema = z.object({
    name: z.string().min(1, "El nombre es obligatorio"),
    age: z.number().int().positive("La edad debe ser un número entero positivo"),
    email: z.string().email("El correo electrónico no es válido"),
    password: z.string().min(5, "La contraseña debe tener al menos 5 caracteres")
})

const user = {
    name: "Juan",
    age: 20,
}
try {
    schema.parse(user)
    console.log("Validación exitosa")
} catch (error) {
    console.error("Error de validación:", error.message)
}