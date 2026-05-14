const admin = require('firebase-admin');



const { initializeApp, applicationDefault, cert } = require('firebase-admin/app');
const { getFirestore, Timestamp, FieldValue, Filter } = require('firebase-admin/firestore');

/////////////////////////////////////////
/////// FUNCTIONS //////////

// initializeApp();
// const db = getFirestore();


//////// LOCAL ////////////

const serviceAccount = require('../serviceAccountKey.json');
initializeApp({
  credential: cert(serviceAccount)
});
const db = getFirestore();

///////////////////////////////////////

async function saveTransaction(datajson) {
    const docRef = db.collection('transactions').doc();
    await docRef.set(datajson);
}

let datajson = {
    signature: 'x_signature',
    refPayco: 'x_ref_payco',
    transactionId: 'x_transaction_id',
    amount: 'x_amount',
    currency: 'x_currency_code',
    response: 'x_response',
    userId: 'x_extra1',
    planId: 'x_extra2',
};

async function updatePlan(email, newplan) {
  try {
    const snapshot = await db.collection('users')
      .where('email', '==', email)
      .get();

    if (snapshot.empty) {
      console.log('No matching documents.');
      return;
    }

    snapshot.forEach(async (doc) => {
      await doc.ref.update({ plan: newplan });
      console.log(`Updated document ${doc.id}`);
    });

  } catch (error) {
    console.error('Error updating plan:', error);
  }
}


// async function updateData(datajson) {
//     const docRef = db.collection('transactions').get()
//     await docRef.set(datajson);
// }


// saveTransaction(datajson).then(() => {
//     console.log('Data written successfully');
// }).catch((error) => {
//     console.error('Error writing data:', error);
// });

// async function updateData(docRef, datajson) {
//     await docRef.update(datajson);
// }

// email1 = 'jhonamaya18@hotmail.com';
// newplan1 = '2';

// updatePlan(email1, newplan1).then(() => {
//     console.log('Data written successfully');
// }).catch((error) => {
//     console.error('Error writing data:', error);
// });



module.exports = {
    saveTransaction,
    updatePlan,


};