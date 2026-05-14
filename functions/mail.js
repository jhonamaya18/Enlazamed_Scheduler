const nodemailer = require("nodemailer");


function sendEmail(email, subject,text){
  console.log('Enviando email a:', email);
  const transporter = nodemailer.createTransport({
    service: "gmail",
    // // host: 'smtp-mail.outlook.com',
    // host: 'smtp.gmail.com',
    // // port: 587,//hotmail
    // port: 465, //gmail
    // secure: false,
    auth: {
        user: 'delmasenfarmaceutico@gmail.com',
        pass: 'aowm kflt bwyp ylqm',//pass: 'Delmasenhas2025',
    },
  });
  console.log('transporter created');
  const mailOptions = {
    from: 'delmasenfarmaceutico@gmail.com',
    to: 'jhonwars1999@gmail.com',
    subject: 'Error in web scraping code',

  };
  console.log('mailOptions created');
  mailOptions['to'] = email,
  mailOptions['subject'] = subject;
  if (subject === "Plan delmasen adquirido!") {
    console.log('Plan reconocido:', text);
    mailOptions['html'] = `
      <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>🎉 ¡Gracias por tu compra!</h2>
      <p>Hola,</p>
      <p>Has adquirido el <strong>plan ${text}</strong> correctamente.</p>
      <p>📅 <strong>Fecha inicio:</strong> ${new Date().toLocaleDateString()}</p>
      <p>📅 <strong>Fecha fin:</strong> ${new Date(new Date().setDate(new Date().getDate() + 30)).toLocaleDateString('es-CO')}</p>
      <p>Tu acceso está ahora activo. ¡Esperamos que disfrutes del servicio!</p>
      <br>
      <p>Si tienes alguna duda, puedes escribirnos a <a hhref="mailto:delmasenfarmaceutico@gmail.com">delmasenfarmaceutico@gmail.com</a></p>
      <p style="margin-top: 30px;">Saludos,<br><strong>El equipo de Delmasen</strong></p>
      </div>
      `;
  }
  else {
    console.log('compra de productos: ', text);
    mailOptions['html'] = `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>🎉 ¡Gracias por tu compra!</h2>
      <p>Hola,</p>
      <p>Hemos recibido tu pedido con éxito. A continuación, encontrarás un resumen de tu compra:</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <thead>
          <tr>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">Producto</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">Cantidad</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">Precio Unitario</th>
            <th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          <!-- Aquí se insertan dinámicamente las filas de productos -->
          ${productos.map(p => `
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">${p.nombre}</td>
              <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${p.cantidad}</td>
              <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${p.precio.toFixed(2)}</td>
              <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${(p.cantidad * p.precio).toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">Total</td>
            <td style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">
              $${productos.reduce((total, p) => total + p.cantidad * p.precio, 0).toFixed(2)}
            </td>
          </tr>
        </tfoot>
      </table>

      <p style="margin-top: 20px;">📅 <strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>

      <p style="margin-top: 20px;">Si tienes alguna duda, puedes escribirnos a 
        <a href="mailto:delmasenfarmaceutico@gmail.com">delmasenfarmaceutico@gmail.com</a>
      </p>

      <p style="margin-top: 30px;">Saludos,<br><strong>El equipo de Delmasen</strong></p>
    </div>`
  }

  transporter.sendMail(mailOptions, function(error, info){
    if (error) {
      console.log('Error:'+error);
    } else {
      console.log('Email sent: ' + info.response);
    }
});
}

// if (selector == 'plan') {
//     mailOptions['subject'] = 'Plan creado';
//     mailOptions.html = `
//     <div style="font-family: Arial, sans-serif; color: #333;">
//     <h2>🎉 ¡Gracias por tu compra!</h2>
//     <p>Hola,</p>
//     <p>Has adquirido el <strong>plan ${selector}</strong> correctamente.</p>
//     <p>📅 <strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>
//     <p>Tu acceso está ahora activo. ¡Esperamos que disfrutes del servicio!</p>
//     <br>
//     <p>Si tienes alguna duda, puedes escribirnos a <a href="mailto:soporte@delmasen.com">soporte@delmasen.com</a></p>
//     <p style="margin-top: 30px;">Saludos,<br><strong>El equipo de Delmasen</strong></p>
//   </div>
// `;

    // mailOptions['text'] = 'gracias por comprar el plan'+ selector;
    // transporter.sendMail(mailOptions, function(error, info){
    //     if (error) {
    //         console.log('Error:'+error);
    //     } else {
    //         console.log('Email sent: ' + info.response);
    //     }
    // });
// }


module.exports = {
    sendEmail,
}