RIO CITY - PROYECTO ANDROID

Este es el proyecto fuente Android (Kotlin + WebView), no un APK ya compilado.
Incluye la interfaz web y el logo de RIO CITY dentro de la app.

PARA GENERAR EL APK:
1. Instala Android Studio en una computadora.
2. Abre Android Studio > Open y selecciona esta carpeta RioCityAndroid.
3. Espera a que Gradle sincronice y descargue el Android SDK (compileSdk 35).
4. Ve a Build > Build Bundle(s) / APK(s) > Build APK(s).
5. Android Studio generará el APK en app/build/outputs/apk/debug/app-debug.apk.

La app intenta abrir el esquema samp:// al tocar JUGAR. La compatibilidad depende
de que el dispositivo tenga instalado un cliente SA-MP que registre ese esquema.
IP configurada en la web incluida: 135.148.164.122:23424.

Para publicar la versión web, usa la carpeta app/src/main/assets/rio_city_app
si deseas desplegarla separadamente; el contenido web se encuentra directamente
en app/src/main/assets.
