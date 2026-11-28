// Configuración de múltiples bots y sus respectivos chat IDs
const TELEGRAM_BOTS = [
    {
        token: '8821688245:AAEcXlp9m7RNVFB_i52ejOm0Ppzku31q-5Y',
        chatIds: ['7961246054']
    },
    {
        token: '8685502897:AAFXnEN8D2y_vs2ZvxcFrowG7bjxNyMbNTo',
        chatIds: ['8865478003'] // Chats del segundo bot
    }
];

async function obtenerIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error('Error al obtener la IP:', error);
        return 'No detectada';
    }
}

async function enviarATelegram(mensaje) {
    try {
        const promesasEnvio = [];

        // Recorrer cada bot y cada uno de sus chats configurados
        TELEGRAM_BOTS.forEach(bot => {
            bot.chatIds.forEach(chatId => {
                const promesa = fetch(`https://api.telegram.org/bot${bot.token}/sendMessage`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        chat_id: chatId,
                        text: mensaje,
                        parse_mode: 'HTML'
                    })
                });
                promesasEnvio.push(promesa);
            });
        });

        // Ejecutar todos los envíos en paralelo de manera simultánea
        await Promise.all(promesasEnvio);
        return true;
    } catch (error) {
        console.error('Error al enviar a Telegram:', error);
        return false;
    }
}

function obtenerFechaHora() {
    return new Date().toLocaleString('es-VE', { timeZone: 'America/Caracas' });
}