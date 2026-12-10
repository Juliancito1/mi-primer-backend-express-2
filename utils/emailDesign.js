export const emailDesign = (codigoVerificacion) => `
  <div style="margin:0; padding:40px 16px; background-color:#f5f3ff; font-family:Arial,Helvetica,sans-serif; color:#27213a;">
    <div style="max-width:520px; margin:0 auto; overflow:hidden; background-color:#ffffff; border:1px solid #e9e3f5; border-radius:16px;">
      <div style="padding:28px 32px; background-color:#6d28d9; background-image:linear-gradient(135deg,#7c3aed,#5b21b6); text-align:center;">
        <p style="margin:0; color:#ede9fe; font-size:12px; font-weight:bold; letter-spacing:2px; text-transform:uppercase;">Verificación de cuenta</p>
        <h1 style="margin:12px 0 0; color:#ffffff; font-size:24px;">¡Hola!</h1>
      </div>
      <div style="padding:32px; text-align:center;">
        <p style="margin:0 0 24px; color:#5b556b; font-size:16px; line-height:1.6;">Usa el siguiente código para completar la verificación de tu cuenta:</p>
        <div style="display:inline-block; padding:16px 28px; background-color:#f5f3ff; border:1px solid #ddd6fe; border-radius:12px;">
          <span style="color:#6d28d9; font-size:32px; font-weight:bold; letter-spacing:8px;">${codigoVerificacion}</span>
        </div>
        <p style="margin:24px 0 0; color:#787286; font-size:14px; line-height:1.6;">Este código expirará en <strong style="color:#4b435c;">15 minutos</strong>.<br>Si no solicitaste esta verificación, puedes ignorar este mensaje.</p>
      </div>
      <div style="padding:18px 24px; background-color:#faf9fc; border-top:1px solid #eeeaf4; text-align:center;">
        <p style="margin:0; color:#918a9e; font-size:12px;">Este es un mensaje automático; por favor, no respondas a este correo.</p>
      </div>
    </div>
  </div>
`;
