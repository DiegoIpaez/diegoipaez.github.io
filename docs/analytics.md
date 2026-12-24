# Medición con GA4

Los eventos se envían con `track()` (`src/lib/analytics.ts`). En desarrollo solo se muestran en la consola (nivel debug); en producción van a GA4 mediante Firebase. El `page_view` lo envía Firebase al inicializarse.

## Eventos

| Evento | Cuándo | Parámetros | Archivo |
|---|---|---|---|
| `contact_click` | Clic en "Hablemos" o "Copiar email" | `contact_method`: `email_link`, `email_copy` · `cta_location` | `contact.tsx` |
| `cv_download` | Clic en "Descargar CV" | `cta_location` | `hero.tsx` |
| `social_click` | Clic en LinkedIn o GitHub | `platform`: `linkedin`, `github` · `cta_location` | `hero.tsx`, `contact.tsx` |
| `navigation_click` | Botones del hero, dock, nodo Leadership y "Volver arriba" | `section_id` · `cta_location` | `hero.tsx`, `dock.tsx`, `footer.tsx` |
| `capability_select` | Elegir un área en el mapa o en las pestañas | `capability` · `cta_location` | `hero.tsx`, `capabilities.tsx` |
| `section_view` | Sección en el centro de la pantalla durante 1 s, una vez por carga | `section_id` | `engagement-observer.tsx` |
| `project_view` | Lo mismo, por tarjeta de proyecto | `project_id` | `engagement-observer.tsx` |
| `theme_change` | Cambio de tema | `theme`: `light`, `dark` | `dock.tsx` |

- `cta_location`: `hero`, `hero_map`, `capabilities`, `contact`, `dock`, `footer`.
- `project_id`: `industrial_operations`, `service_billing`, `ai_assistant`, `mobile_apps`.
- El email nunca se envía como parámetro: GA4 prohíbe datos personales.
- La medición mejorada de GA4 puede registrar además `file_download` y `click`. Por eso los propios tienen otro nombre; no hay que sumarlos entre sí.

## Eventos clave (configuración manual en GA4)

| Evento | ¿Clave? | Por qué |
|---|---|---|
| `contact_click` | Sí, principal | Es la señal más cercana a una propuesta o entrevista |
| `cv_download` | Sí, secundaria | Señal típica de reclutadores evaluando el perfil |
| `social_click` | No por ahora | Mezcla interés con abandono; revisar LinkedIn a las 4 semanas |
| El resto | No | Diagnostican el recorrido; marcarlos inflaría la conversión |

Son intenciones, no contactos reales: conviene anotar aparte los mensajes recibidos y su origen.

En Administrar:
1. Marcar ambos como eventos clave, contados **una vez por sesión**.
2. Crear dimensiones personalizadas de evento: `cta_location`, `contact_method`, `platform`, `section_id`, `project_id`, `capability`. No son retroactivas, así que hay que crearlas el día del deploy.
3. Subir la retención de datos de 2 a 14 meses.
4. Filtrar el tráfico propio (tráfico interno por IP).

## Qué mirar después de 2 a 4 semanas

Con menos de unas 100 sesiones, los porcentajes engañan: mirar cantidades y tomar los resultados como pistas. Cambiar una cosa por vez y anotar la fecha. Los umbrales son puntos de partida, no estándares del sector.

| Qué mirar | Señal | Cambio |
|---|---|---|
| Embudo `section_view`: inicio → experiencia → proyectos → contacto | Menos del 50% pasa del hero | Acortar el hero y decir qué resolvés y para quién |
| Mismo embudo | Menos del 25% llega a contacto | Poner "Hablemos" como botón principal del hero |
| `contact_click` sobre `section_view` de contacto | Llegan, pero menos del 5% actúa | Copy más concreto: disponibilidad, tipo de proyecto, tiempo de respuesta; sumar agenda de llamada |
| `project_view` por `project_id` | Un caso se ve mucho menos | Reordenar; primero el más cercano al trabajo buscado |
| `project_view` alto y contacto bajo | Interés sin convencer | Casos con problema, rol y resultado; enlazar los dos repos públicos |
| `capability_select` | Un área domina | Llevarla al titular y a los proyectos |
| `contact_method` | Gana `email_copy` | Mostrar el email visible |
| Eventos clave por fuente/medio de sesión | Un canal trae visitas sin conversiones | Ajustar el mensaje de ese canal; invertir tiempo en el que convierte |
| Conversión por dispositivo | Mobile muy por debajo de desktop | Revisar botones, largo y rendimiento en mobile |

**Sin esperar datos** (cambios aparte, a tu criterio): unificar los años de experiencia, sacar las flechas `↗` que no llevan a nada y agregar el link del portfolio al CV.

## UTMs

Siempre en minúsculas, sin tildes ni espacios, con `_`. No usar UTMs en enlaces internos: pisan el origen real.

| Dónde | `utm_source` | `utm_medium` | `utm_campaign` |
|---|---|---|---|
| Perfil de LinkedIn | `linkedin` | `social` | `perfil` |
| Post de LinkedIn | `linkedin` | `social` | `post_<tema>` |
| Mensaje directo de LinkedIn | `linkedin` | `social` | `mensaje_directo` |
| Perfil o README de GitHub | `github` | `referral` | `perfil` |
| CV en PDF | `cv` | `referral` | `cv_<año>` |
| Email a cliente freelance | `email_directo` | `email` | `propuesta_freelance` |
| Email de postulación | `email_directo` | `email` | `postulacion` |
| Firma de email | `firma_email` | `email` | `firma` |

Ejemplo: `https://diegoipaez.github.io/?utm_source=linkedin&utm_medium=social&utm_campaign=perfil`

Con estos medios, GA4 clasifica el tráfico en Organic Social, Referral y Email. En el CV, poner el enlace detrás de un texto limpio (`diegoipaez.github.io`). No incluir nombres de personas ni emails: quien recibe el link ve los UTMs.
