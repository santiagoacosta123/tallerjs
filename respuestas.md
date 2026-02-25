 Taller JavaScript Objetos – Respuestas

 1. Variables básicas
- let → alcance de bloque, no permite redeclaración  
- var → alcance de función, permite redeclaración  
- const → no permite reasignar pero sí modificar propiedades internas  
- `edad` es number 
- Una variable guarda un valor en memoria  

 2. Función con 5 números
- Una función es un bloque de código reutilizable  
- `return` devuelve un valor  
- Sin `return` la función devuelve undefined  

 3. Función con parámetros
- Parámetros son variables en la definición  
- Argumentos son los valores que se pasan  
- Parámetros = plantilla, argumentos = datos reales  

 4. Crear objeto persona
- Un objeto es una colección de pares clave–valor 
- Una propiedad es cada par clave–valor  
- Se accede con punto: `objeto.propiedad`  

 5. Agregar propiedad
- Se agrega con punto o corchetes  
- `const` permite modificar propiedades internas pero no reasignar  

6. Función con objeto sin desestructuración
- Enviamos el objeto completo para tener toda la información  
- Ventaja: flexibilidad y legibilidad  

7. Objeto estudiante notas
- Se accede a propiedad interna encadenando punto  

 8. Objeto carro propietario
- Se accede al nombre del propietario con `objeto.propietario.nombre`  

9. Función con objeto carro
- Si la propiedad no existe devuelve undefined  
- Validar datos evita errores y da robustez  

 10. Modificar propiedad
- Se modifica con punto o corchetes  
- Modificar cambia el original, copiar crea otro independiente  

 11. Desestructuración básica
- Desestructuración extrae propiedades en variables  
- Ventaja: código más limpio y claro  

12. Desestructuración objeto carro
- Si el nombre no coincide devuelve undefined  
- Se puede renombrar con `propiedad:nuevoNombre`  

 13. Desestructuración propietario
- Llaves dentro de llaves acceden a objetos internos  
- Anidamiento simplifica acceso a propiedades profundas  

 14. Parámetro desestructurado
- Desestructurar en parámetro extrae directamente propiedades  
- Ventaja: claridad y menos repetición  

15. Desestructuración en función propietario
- No se usa punto porque ya se extrajo en parámetro  
- Si no existe la propiedad devuelve undefined  

 16. Renombramiento
- Renombramiento asigna un nombre distinto a la variable  
- Útil para evitar conflictos y dar claridad  

 17. Copia con spread
- Spread copia propiedades de un objeto  
- La copia es superficial, no profunda  

 18. Copiar objeto anidado
- Se debe copiar también el objeto interno para independencia  
- Si no lo haces, los cambios afectan al original  

19. Desestructuración completa en función
- Desestructuración muy larga puede ser poco legible  
- Mejor dividirla en pasos si el objeto es complejo  
- Errores comunes: propiedades inexistentes, nombres mal escritos, exceso de anidamiento  
