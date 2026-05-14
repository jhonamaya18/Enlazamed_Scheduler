/**
 * ============================================================================
 * Firebase Cloud Function - Verify Expired Plans
 * ----------------------------------------------------------------------------
 * Esta función se ejecuta automáticamente todos los días a las 00:00
 * (hora Colombia) y verifica qué usuarios tienen planes vencidos.
 *
 * Si la fecha de vencimiento (date2) corresponde al día anterior,
 * el plan del usuario se actualiza automáticamente a 0.
 *
 * Requisitos:
 * - Firebase Functions v2
 * - Firestore
 * - Campo "date2" almacenado como Timestamp o Date válido
 * ============================================================================
 */

const { onSchedule } = require("firebase-functions/v2/scheduler");
const logger = require("firebase-functions/logger");

const admin = require("firebase-admin");

// Evita reinicializar la app en hot reloads
if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

/**
 * ----------------------------------------------------------------------------
 * verifyPlans
 * ----------------------------------------------------------------------------
 * Ejecuta diariamente a las 00:00 hora Colombia.
 *
 * Cron:
 * ┌───────────── minuto (0)
 * │ ┌─────────── hora (0)
 * │ │ ┌───────── día del mes (*)
 * │ │ │ ┌─────── mes (*)
 * │ │ │ │ ┌───── día de la semana (*)
 * │ │ │ │ │
 * │ │ │ │ │
 * 0 0 * * *
 * ----------------------------------------------------------------------------
 */
exports.verifyPlans = onSchedule(
  {
    schedule: "0 0 * * *",
    timeZone: "America/Bogota",
    region: "us-central1", // Puedes cambiarla si deseas
    memory: "256MiB",
  },

  async () => {
    logger.info("⏰ Iniciando verificación de planes...");

    try {
      /**
       * ============================================================
       * Obtener rango completo del día anterior
       * ============================================================
       */

      const yesterday = new Date();

      // Retroceder 1 día
      yesterday.setDate(yesterday.getDate() - 1);

      // Inicio del día
      yesterday.setHours(0, 0, 0, 0);

      // Fin del día
      const yesterdayEnd = new Date(yesterday);
      yesterdayEnd.setHours(23, 59, 59, 999);

      logger.info(
        `📅 Buscando planes vencidos entre:
        ${yesterday.toISOString()}
        y
        ${yesterdayEnd.toISOString()}`
      );

      /**
       * ============================================================
       * Buscar usuarios cuyo plan venció ayer
       * ============================================================
       */

      const snapshot = await db
        .collection("users")
        .where("date2", ">=", yesterday)
        .where("date2", "<=", yesterdayEnd)
        .get();

      if (snapshot.empty) {
        logger.info("✅ No hay usuarios para actualizar.");
        return;
      }

      logger.info(`👥 Usuarios encontrados: ${snapshot.size}`);

      /**
       * ============================================================
       * Actualizar usuarios usando batch
       * ============================================================
       */

      const batch = db.batch();

      snapshot.forEach((doc) => {
        const data = doc.data();

        logger.info(
          `⬇️ Plan vencido detectado:
          userId=${doc.id}
          email=${data.email}`
        );

        batch.update(doc.ref, {
          plan: 0,
        });
      });

      await batch.commit();

      logger.info(`✅ ${snapshot.size} usuarios actualizados correctamente.`);

    } catch (error) {
      logger.error("❌ Error en verifyPlans:", error);
    }
  }
);