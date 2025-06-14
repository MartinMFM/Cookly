const functions = require("firebase-functions");
const admin = require("firebase-admin");

// Inicializar Firebase Admin SDK
admin.initializeApp();

/**
 * Cloud Function para eliminar usuarios de Firebase Authentication
 * Solo puede ser llamada por usuarios administradores
 */
exports.deleteUserFromAuth = functions.https.onCall(async (data, context) => {
  // Verificar que el usuario esté autenticado
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "El usuario debe estar autenticado"
    );
  }

  // Verificar que el usuario sea administrador
  try {
    const userRecord = await admin.auth().getUser(context.auth.uid);
    const userDoc = await admin
      .firestore()
      .collection("users")
      .doc(context.auth.uid)
      .get();

    if (!userDoc.exists || !userDoc.data().isAdmin) {
      throw new functions.https.HttpsError(
        "permission-denied",
        "Solo los administradores pueden eliminar usuarios"
      );
    }
  } catch (error) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "Error verificando permisos de administrador"
    );
  }

  // Obtener datos del usuario a eliminar
  const { uid, email } = data;

  if (!uid || !email) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Se requiere UID y email del usuario"
    );
  }

  // Verificar que no se elimine a sí mismo
  if (uid === context.auth.uid) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "No puedes eliminar tu propia cuenta"
    );
  }

  try {
    // Eliminar usuario de Firebase Authentication
    await admin.auth().deleteUser(uid);

    console.log(
      `Usuario ${email} (${uid}) eliminado exitosamente de Authentication`
    );

    return {
      success: true,
      message: `Usuario ${email} eliminado exitosamente de Authentication`,
      uid: uid,
    };
  } catch (error) {
    console.error("Error eliminando usuario de Authentication:", error);

    if (error.code === "auth/user-not-found") {
      // El usuario ya no existe en Authentication, esto está bien
      return {
        success: true,
        message: `Usuario ${email} ya no existe en Authentication`,
        uid: uid,
      };
    }

    throw new functions.https.HttpsError(
      "internal",
      `Error eliminando usuario: ${error.message}`
    );
  }
});

/**
 * Cloud Function para obtener todos los usuarios (solo para admins)
 */
exports.getAllUsers = functions.https.onCall(async (data, context) => {
  // Verificar autenticación y permisos de admin
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "El usuario debe estar autenticado"
    );
  }

  try {
    const userDoc = await admin
      .firestore()
      .collection("users")
      .doc(context.auth.uid)
      .get();

    if (!userDoc.exists || !userDoc.data().isAdmin) {
      throw new functions.https.HttpsError(
        "permission-denied",
        "Solo los administradores pueden acceder a esta función"
      );
    }
  } catch (error) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "Error verificando permisos de administrador"
    );
  }

  try {
    const listUsersResult = await admin.auth().listUsers();
    const users = listUsersResult.users.map((user) => ({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      disabled: user.disabled,
      emailVerified: user.emailVerified,
      creationTime: user.metadata.creationTime,
      lastSignInTime: user.metadata.lastSignInTime,
    }));

    return { users };
  } catch (error) {
    console.error("Error obteniendo usuarios:", error);
    throw new functions.https.HttpsError(
      "internal",
      `Error obteniendo usuarios: ${error.message}`
    );
  }
});
