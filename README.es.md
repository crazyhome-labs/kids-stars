# ⭐ Kids Stars

**Una tabla de estrellas divertida para niños, dentro de Home Assistant.**

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md)

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Validate](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml/badge.svg)](https://github.com/crazyhome-labs/kids-stars/actions/workflows/validate.yml)
[![Downloads](https://img.shields.io/github/downloads/crazyhome-labs/kids-stars/total?label=downloads&color=7c5cff)](https://github.com/crazyhome-labs/kids-stars/releases)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-☕-FFDD00)](https://www.buymeacoffee.com/crazyhomelabs)

Da estrellas por las tareas, quita algunas por portarse mal, deja que las gasten en una tienda de premios — y cada semana, un resumen al estilo *Spotify Wrapped*.

![La tarjeta en una tablet de pared (niños de prueba)](docs/screenshot.png)

> 💛 **Kids Stars es gratuito y de código abierto.** Si te ayuda en casa, un café mantiene vivo el proyecto: nuevas funciones, traducciones y correcciones.
>
> <a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## ✨ Funciones

- 👧👦 **Tantos niños como quieras** – nombre, emoji, **foto** o imagen de la persona de Home Assistant y un color.
- 🟢🔴 **Botones totalmente personalizables** – buenas acciones que suman, malas que restan. Cada botón puede ser para **todos o solo algunos niños**. 29 tareas listas en español, inglés, francés y alemán.
- 🎁 **Tienda de premios** – premios con imagen y precio; los niños ven lo que pueden comprar.
- 🏅 **Insignias** – bronce, plata, oro, diamante, cohete y corona según todas las estrellas ganadas.
- ⚙️ **Modo padres en la tarjeta** – añadir, editar, ordenar y eliminar niños, tareas y premios, subir fotos — protegido con el PIN.
- 🔐 **PIN pensado para tablets compartidas** – los niños lo ven todo pero no pueden darse estrellas. Teclado integrado, cuentas de padres sin PIN, desbloqueo de unos minutos.
- 🎉 **Hecho para niños** – animaciones, confeti, 6 temas, sonidos y felicitaciones por voz opcionales.
- 🎬 **Resumen semanal** – estadísticas, título de "campeón de", mejor día, insignias, duelo familiar y línea de tiempo.
- 🔄 **Reinicio semanal automático**, un **sensor por niño**, servicios y eventos. **100 % local.**

## 📦 Instalación

### HACS (recomendado)
1. HACS → ⋮ → **Repositorios personalizados** → añade `https://github.com/crazyhome-labs/kids-stars` como **Integración**.
2. Busca **Kids Stars**, descárgala y **reinicia Home Assistant**.
3. **Ajustes → Dispositivos y servicios → Añadir integración → Kids Stars**: escribe los nombres de los niños y un PIN de padres.

### Manual
Copia `custom_components/kids_stars` en `config/custom_components` y reinicia Home Assistant.

## 🧩 Añadir la tarjeta

La tarjeta se registra sola. Crea una vista de tipo **Panel**, añade una tarjeta y busca **Kids Stars** – todo se ajusta en el editor visual:

```yaml
type: custom:kids-stars-card
theme: space
sounds: true
voice: false
```

| Opción | Descripción |
|---|---|
| `title` | Título personalizado |
| `theme` | `default`, `space`, `dino`, `princess`, `football`, `ocean` |
| `mode` | `full` (tabla) o `recap` (solo resumen) |
| `sounds` | Efectos de sonido (`true`/`false`) |
| `voice` | Felicitaciones por voz (`true`/`false`) |
| `demo` | Modo demo: niños ficticios y semana de ejemplo, no se guarda nada |

**Abrir el resumen automáticamente:** añade `#kids-stars-recap` a la URL del panel.

## ⚙️ Personalizar

Toca **⚙️ Padres** en la tarjeta (PIN en la tablet) para gestionar niños, tareas y tienda. Las reglas están en **Ajustes → Dispositivos y servicios → Kids Stars → Configurar**.

> 💡 **Consejo:** da a la tablet su propio usuario de Home Assistant **sin permisos de administrador** y marca tus cuentas como *cuentas de padres*.

## 🤖 Servicios y eventos

| Service | |
|---|---|
| `kids_stars.apply_task` | `kid`, `task_id`, optional `pin` |
| `kids_stars.adjust_points` | `kid`, `points` (+/-), `reason` |
| `kids_stars.undo` | |
| `kids_stars.unlock` / `kids_stars.lock` | |
| `kids_stars.reset_week` | |

Events: `kids_stars_points_changed` (`kid`, `task`, `points`, `balance`, `by_parent`) · `kids_stars_week_reset` (`scores`).

Ejemplo – notificación al móvil cuando se dan estrellas desde la tablet:

```yaml
triggers:
  - trigger: event
    event_type: kids_stars_points_changed
    event_data:
      by_parent: false
actions:
  - action: notify.mobile_app_my_phone
    data:
      title: "⭐ {{ trigger.event.data.kid }}"
      message: "{{ trigger.event.data.task }} ({{ trigger.event.data.points }}) → {{ trigger.event.data.balance }} ⭐"
```

## 🌍 Traducciones

English, Français, Deutsch, Español – ¡se agradecen más idiomas!

## ☕ Apoyar

Kids Stars se desarrolla en mi tiempo libre. Si a tu familia le gusta, un café es la mejor forma de dar las gracias y apoyar nuevas funciones. 💛

<a href="https://www.buymeacoffee.com/crazyhomelabs" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="50"></a>

## 📄 License

MIT
