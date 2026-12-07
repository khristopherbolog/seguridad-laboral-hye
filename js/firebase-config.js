/* ================================================================
   CONFIGURACIÓN DE FIREBASE — MiMenú
   ================================================================
   INSTRUCCIONES:
   1. Ve a https://console.firebase.google.com
   2. Crea un proyecto nuevo (ej: "mimenupanama")
   3. Ve a Configuración del proyecto → Tus apps → Web (</>)
   4. Registra la app y copia los valores aquí abajo
   5. En Firebase: activa Authentication (Email/Password)
   6. En Firebase: crea una base de datos Firestore
   7. En Firestore: copia las reglas de seguridad de REGLAS.md

   PARA HACERTE ADMIN MAESTRO:
   Después de tu primer login, crea manualmente en Firestore
   la colección "admins" con un documento cuyo ID sea tu UID.
   El UID lo ves en Authentication → Users de Firebase Console.
   ================================================================ */

const FIREBASE_CONFIG = {
  apiKey:            "AIzaSyBtunoGRj7hisLPZP-4FayveAdk-t_qEP8",
  authDomain:        "mimenu-a5ddb.firebaseapp.com",
  projectId:         "mimenu-a5ddb",
  storageBucket:     "mimenu-a5ddb.firebasestorage.app",
  messagingSenderId: "54440643032",
  appId:             "1:54440643032:web:a08adc0fe625e740a50aad"
};

/* NO MODIFIQUES DEBAJO DE ESTA LÍNEA */
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }
}
