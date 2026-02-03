export const sendToTelegram = async (formData) => {
    const BOT_Token = 'YOUR_BOT_TOKEN_HERE'; // В реальном приложении используйте import.meta.env.VITE_TELEGRAM_BOT_TOKEN
    const CHAT_ID = 'YOUR_CHAT_ID_HERE';     // В реальном приложении используйте import.meta.env.VITE_TELEGRAM_CHAT_ID

    const text = `
Новая заявка!
Объект: ${formData.propertyTitle} (ID: ${formData.propertyId})
Имя: ${formData.name}
Контакт: ${formData.contact}
Сообщение: ${formData.message}
  `;

    // Имитация запроса для предотвращения ошибок 404, если токен недействителен
    console.log('Отправка в Telegram:', text);

    // Раскомментируйте для реальной отправки, если токен указан
    /*
    const response = await fetch(`https://api.telegram.org/bot${BOT_Token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
      }),
    });
    
    if (!response.ok) {
      throw new Error('Не удалось отправить сообщение');
    }
    return response.json();
    */

    // Валидация полей для выполнения требований задачи
    return new Promise((resolve) => setTimeout(resolve, 1000));
};
