/**
 * @file components/AlertBox.tsx
 * @description Este es un componente React personalizado diseñado para ser inyectado
 * en el panel de administración de Payload.
 *
 * @functionality
 * - **Renderiza una Alerta**: Muestra un cuadro de alerta estático con un título y
 *   una descripción. En este caso, le pide al editor de contenido que añada un
 *   título apropiado.
 * - **Uso de Componentes de UI**: Demuestra cómo se pueden construir componentes
 *   personalizados para Payload utilizando una librería de componentes de UI, en este
 *   caso ShadCN UI (`@/components/ui/alert`).
 * - **Inyección en el Admin**: Este componente se importa en la colección `Posts` y
 *   se asigna a un campo de tipo `ui`. Payload se encarga de renderizarlo en la
 *   vista de edición del post.
 *
 * @relation_with_cms
 * Este es un ejemplo de cómo extender la interfaz de usuario del panel de
 * administración de Payload. No almacena datos, sino que mejora la experiencia
 * del usuario (UX) para los editores de contenido. Puedes crear componentes
*    similares para mostrar guías, validaciones en tiempo real, vistas previas o
*    incluso para interactuar con APIs de terceros directamente desde la pantalla de edición.
 *
 * @gateway_content_perspective
 * Aunque este componente específico es solo para el panel de administración, el
 * concepto es muy potente. Podrías crear componentes que:
 *   - Muestren datos en tiempo real de tus otros microservicios (por ejemplo,
 *     el estado de un pedido o el stock de un producto).
 *   - Permitan a los editores de contenido disparar acciones en otros sistemas
 *     (por ejemplo, "Publicar en redes sociales" o "Invalidar caché").
 *   - Proporcionen una interfaz para buscar y vincular contenido de otros
 *     servicios directamente en Payload.
 */
import React from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

const AlertBox: React.FC = () => {
  return (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>Please add an appropriate title.</AlertDescription>
    </Alert>
  )
}

export default AlertBox
