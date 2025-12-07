/**
 * @file collections/Users.ts
 * @description Esta es la colección de "Users" (Usuarios) para el CMS.
 *
 * @functionality
 * - **Autenticación**: Habilita el sistema de autenticación de Payload (`auth: true`),
 *   lo que significa que gestiona el registro, inicio de sesión y manejo de sesiones.
 * - **Punto de Partida para la API**: Automáticamente crea endpoints REST y GraphQL
 *   para operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre los usuarios.
 * - **Panel de Administración**: Define cómo se muestran los usuarios en el panel
 *   de administración, usando el email como el título principal (`useAsTitle: 'email'`).
 *
 * @relation_with_cms
 * Es una colección fundamental. Sin ella, no habría control de acceso ni gestión de
 * usuarios para el panel de administración. Cualquier otra colección que necesite
 * relacionar contenido con un autor o propietario se vinculará a esta.
 *
 * @gateway_content_perspective
 * Para un "gateway-content", esta colección es la base de la seguridad. Puedes usar
 * sus endpoints para:
 *   1. Gestionar el acceso a otras APIs o microservicios.
 *   2. Implementar un sistema de Single Sign-On (SSO) si es necesario.
 *   3. Vincular datos agregados de otros servicios a un usuario específico en Payload.
 */
import type { CollectionConfig } from 'payload/types'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
