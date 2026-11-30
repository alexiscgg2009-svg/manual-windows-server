# Active Directory

## ¿Qué es Active Directory?

Active Directory es un servicio de Windows Server 2022 que permite administrar de forma centralizada los usuarios, equipos y recursos de una red.

## Instalación de Active Directory

1. Abrimos el Administrador del servidor.
2. Pulsamos en Agregar roles y características.
3. Seleccionamos Servicios de dominio de Active Directory.
4. Instalamos el servicio.
5. Promovemos el servidor a controlador de dominio.
6. Creamos un nuevo bosque y reiniciamos el servidor.

::: tip Recomendación
Antes de instalar Active Directory debemos configurar una dirección IP estática en el servidor.
:::

## Instalación mediante PowerShell

También podemos instalar el servicio utilizando el siguiente comando:

```powershell
Install-WindowsFeature AD-Domain-Services -IncludeManagementTools
```
## Administrador del servidor

<div class="dos-columnas">
  <img :src="$withBase('/capturas/active-directory.png')" alt="Active Directory">
  <div>
    Desde el Administrador del servidor podemos gestionar los servicios y comprobar que Active Directory está instalado correctamente.
  </div>
</div>

<style>
.dos-columnas {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  align-items: center;
}
</style>