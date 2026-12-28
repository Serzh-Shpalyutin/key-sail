# KeySail — landing page

Официальная посадочная страница KeySail: https://serzh-shpalyutin.github.io/key-sail/

Статический сайт на HTML, CSS и небольшом JavaScript, GitHub Pages из ветки main. Исходники приложения и его релизы: https://github.com/Serzh-Shpalyutin/KeySail

Кнопки скачивания получают URL DMG и SHA-256 через публичный API последнего обычного релиза. Если API недоступен или JavaScript выключен, ссылка ведёт на Releases/latest. На странице нет сторонних скриптов, аналитики или дополнительных зависимостей.

Локальный предпросмотр: `python3 -m http.server 8080`. Не запускайте скачанные DMG без проверки источника и контрольной суммы. Код сайта и фирменная графика — MIT.
