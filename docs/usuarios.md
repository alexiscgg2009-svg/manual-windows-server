# Gestión de usuarios y grupos

## Creación de usuarios

Active Directory permite crear cuentas de usuario para acceder a los recursos del dominio.

Para crear un usuario seguimos estos pasos:

1. Abrimos el Administrador del servidor.
2. Entramos en Herramientas.
3. Seleccionamos Usuarios y equipos de Active Directory.
4. Hacemos clic derecho sobre una unidad organizativa.
5. Seleccionamos Nuevo y Usuario.
6. Introducimos los datos y la contraseña.

::: info Información
Las unidades organizativas permiten organizar los usuarios y equipos por departamentos.
:::

## Crear un usuario mediante PowerShell

```powershell
New-ADUser -Name "Alumno01" -SamAccountName "alumno01"
```

## Grupos de usuarios

Los grupos permiten asignar permisos a varios usuarios de forma conjunta.

## Administración de usuarios y grupos

![Usuarios de Active Directory](/capturas/usuarios.png)

En esta captura podemos observar los usuarios y grupos de la unidad organizativa DptoSMR.