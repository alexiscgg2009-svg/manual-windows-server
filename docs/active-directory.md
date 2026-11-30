# Active Directory

## ¿Qué es Active Directory?

Active Directory permite administrar los usuarios, equipos y recursos de una red de forma centralizada.

## Instalación de Active Directory

1. Abrimos el Administrador del servidor.
2. Pulsamos en Agregar roles y características.
3. Seleccionamos Servicios de dominio de Active Directory.
4. Instalamos el servicio.
5. Promovemos el servidor a controlador de dominio.
6. Creamos un nuevo bosque y reiniciamos el servidor.

::: tip Recomendación
Es recomendable configurar una dirección IP estática antes de instalar Active Directory.
:::

## Administrador del servidor

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; align-items: center;">
  <img src="/capturas/active-directory.png" alt="Active Directory">
  <p>Desde el Administrador del servidor podemos comprobar que Active Directory está instalado y gestionar los servicios del dominio.</p>
</div>

## Instalación mediante PowerShell

```powershell
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools
```
