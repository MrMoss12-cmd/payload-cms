/**
 * @file collections/Posts.ts
 * @description Define la colección "Posts", que representa las entradas de un blog o
 * un feed de noticias.
 *
 * @functionality
 * - **Almacenamiento de Contenido**: El propósito principal es guardar el contenido
 *   principal del sitio, como artículos. Tiene un campo de título (`title`).
 * - **Componente de UI Personalizado**: Utiliza un campo de tipo `ui` para inyectar
 *   un componente React personalizado (`AlertBox`) directamente en la vista de edición
 *   del post en el panel de administración. Esto es útil para mostrar mensajes,
 *   instrucciones o visualizaciones a los editores de contenido.
 * - **API de Contenido**: Al igual que todas las colecciones, genera endpoints
 *   automáticos para obtener, crear y modificar posts, lo que permite que un
 *   frontend (como una página de blog) consuma estos datos.
 *
 * @relation_with_cms
 * Esta es una colección de contenido típica. En un proyecto real, se le añadirían más
 * campos (como `content`, `author`, `status`, `tags`, etc.). El campo `author`
 * probablemente se relacionaría con la colección `Users`.
 *
 * @gateway_content_perspective
 * La colección `Posts` es un ejemplo perfecto de una "fuente de contenido".
 * - **Servicio de Contenido**: Tu API Gateway (`gateway-api`) puede exponer los
 *   endpoints de esta colección para que los consuman diferentes clientes (web, móvil).
 * - **Agregación**: Puedes extender esta colección con campos que no se editan en
 *   Payload, sino que se rellenan a través de hooks que llaman a tus otros
 *   microservicios. Por ejemplo, un campo `metrics` podría obtenerse de un
 *   servicio de analíticas cada vez que se solicita un post a través de la API.
 */
import AlertBox from '@/components/AlertBox'
import type { CollectionConfig } from 'payload/types'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'alertBox',
      type: 'ui',
      admin: {
        components: {
          Field: AlertBox,
        },
      },
    },
  ],
}
