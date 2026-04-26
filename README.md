# Citimar Travel App - Modelo por link personalizado

## Nuevo flujo

El cliente NO necesita usuario ni contraseña.

La agencia crea un viaje desde `admin.html`, se guarda en Firestore como:

```txt
trips/ABC123
```

Y se comparte:

```txt
https://tudominio.com/index.html?id=ABC123
```

`index.html` lee el ID de la URL, busca ese viaje en Firebase y muestra solo esos datos.

## Archivos

- `index.html` → app del cliente.
- `admin.html` → panel básico para crear viaje y generar link.
- `css/styles.css` → diseño.
- `js/app.js` → lógica del cliente + carga por `?id=`.
- `js/admin.js` → lógica del panel.
- `js/config.js` → credenciales y activación de Firebase.
- `js/firebase.js` → conexión Firestore.

## No se usa por ahora

- Login
- Usuarios
- Contraseñas
- Firebase Auth

## Próximo paso

1. Crear proyecto Firebase.
2. Crear Firestore.
3. Pegar configuración en `js/config.js`.
4. Cambiar `firebaseEnabled: false` a `firebaseEnabled: true`.
5. Probar guardar viaje desde `admin.html`.
