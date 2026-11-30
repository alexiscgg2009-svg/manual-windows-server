import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'es-ES',
  title: 'Windows Server 2022',
  description: 'Manual de administración',
  base: '/manual-windows-server/',

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Active Directory', link: '/active-directory' },
      { text: 'Usuarios', link: '/usuarios' },
      { text: 'GPOs', link: '/gpos' }
    ],

    sidebar: [
      {
        text: 'Administración del dominio',
        items: [
          { text: 'Active Directory', link: '/active-directory' },
          { text: 'Usuarios', link: '/usuarios' }
        ]
      },
      {
        text: 'Seguridad y políticas',
        items: [
          { text: 'GPOs', link: '/gpos' }
        ]
      }
    ]
  }
})