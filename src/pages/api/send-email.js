import { Resend } from 'resend';

export const POST = async ({ request }) => {
  console.log('Recibida solicitud de envío de correo');
  
  try {
    // Verificar que request es válido
    if (!request || !request.json) {
      console.error('Solicitud inválida o sin método json');
      return new Response(
        JSON.stringify({ error: 'Solicitud inválida' }), 
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Obtener y validar los datos del formulario
    let formData;
    try {
      formData = await request.json();
      console.log('Datos recibidos:', formData);
    } catch (jsonError) {
      console.error('Error al parsear JSON:', jsonError);
      return new Response(
        JSON.stringify({ error: 'Error al procesar los datos del formulario' }), 
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    const { name, email, route, date, passengers } = formData;
    
    // Validar que todos los campos necesarios estén presentes
    if (!name || !email || !route || !date || !passengers) {
      console.error('Faltan campos obligatorios:', { name, email, route, date, passengers });
      return new Response(
        JSON.stringify({ error: 'Todos los campos son obligatorios' }), 
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Usar la API key directamente (para pruebas)
    const apiKey = 're_XHfbv2Mp_3hCX5zDrzWWxtMfwp7b1tU1Y';
    console.log('Inicializando Resend con API key');
    
    const resend = new Resend(apiKey);
    
    // Mapear los valores de ruta a nombres legibles
    const routeNames = {
      'varadero-habana': 'Varadero - La Habana',
      'varadero-matanzas': 'Varadero - Matanzas',
      'tour-completo': 'Tour Completo'
    };
    
    const routeName = routeNames[route] || route;
    
    console.log('Enviando correo a:', 'norieltextusa@gmail.com');
    
    // Enviar el correo electrónico
    try {
      const { data, error } = await resend.emails.send({
        from: 'Reservas Reparto Taxi Service <onboarding@resend.dev>',
        to: ['norieltextusa@gmail.com'],
        reply_to: email,
        subject: `Nueva Reserva de Taxi: ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h1 style="color: #e53e3e; text-align: center;">Nueva Reserva de Taxi</h1>
            <div style="background-color: #f7fafc; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
              <p><strong>Nombre:</strong> ${name}</p>
              <p><strong>Correo:</strong> ${email}</p>
              <p><strong>Ruta:</strong> ${routeName}</p>
              <p><strong>Fecha:</strong> ${date}</p>
              <p><strong>Pasajeros:</strong> ${passengers}</p>
            </div>
            <p style="text-align: center; color: #718096; font-size: 14px;">
              Este es un correo automático generado por el sistema de reservas de Reparto Taxi Service.
            </p>
          </div>
        `
      });
      
      if (error) {
        console.error('Error al enviar correo con Resend:', error);
        return new Response(
          JSON.stringify({ error: `Error al enviar el correo: ${error.message}` }), 
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      
      console.log('Correo enviado con éxito, ID:', data?.id);
      return new Response(
        JSON.stringify({ message: 'Correo enviado con éxito', id: data?.id }), 
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } catch (resendError) {
      console.error('Excepción al usar Resend:', resendError);
      return new Response(
        JSON.stringify({ error: `Error en el servicio de correo: ${resendError.message}` }), 
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
  } catch (error) {
    console.error('Error general en el endpoint:', error);
    return new Response(
      JSON.stringify({ error: `Error en el servidor: ${error.message}` }), 
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
