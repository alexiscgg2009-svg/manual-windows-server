# Directivas de grupo (GPOs)

## ¿Qué es una GPO?

Una GPO permite establecer configuraciones y restricciones sobre los usuarios y equipos de un dominio.

## Crear una GPO

1. Abrimos el Administrador del servidor.
2. Entramos en Herramientas.
3. Seleccionamos Administración de directivas de grupo.
4. Seleccionamos una unidad organizativa.
5. Creamos y vinculamos una nueva GPO.
6. Editamos la configuración que queremos aplicar.

## Ejemplos de GPOs

- Cambiar el fondo de escritorio.
- Bloquear el panel de control.
- Restringir el acceso a determinadas aplicaciones.

::: warning Precaución
Es recomendable probar las directivas antes de aplicarlas a todos los usuarios del dominio.
:::

## Actualizar las directivas

```powershell
gpupdate /force
```

## Comprobar las directivas aplicadas

```powershell
gpresult /r
```
