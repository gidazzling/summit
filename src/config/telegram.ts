// Telegram configuration
export const TELEGRAM_CONFIG = {
  username: 'Summitet', // Replace with your actual Telegram username
  tiktokUsername: 'summit.et' // Replace with your actual TikTok username
};

export const createTelegramOrderUrl = (productName: string, price: number, productUrl: string, imageUrl: string, size?: string, color?: string) => {
  const message = `Hi! I'd like to order the ${productName}%0A%0APrice: $${price}%0ASize: ${size || 'Not selected'}%0AColor: ${color || 'Not selected'}%0A%0AProduct Link: ${productUrl}%0A%0AFirst Image: ${imageUrl}`;
  
  return `https://t.me/${TELEGRAM_CONFIG.username}?text=${message}`;
};

export const createTelegramContactUrl = (name: string, message: string) => {
  const telegramMessage = `Hi Summit Team!%0A%0AName: ${name}%0A%0AMessage: ${message}`;
  
  return `https://t.me/${TELEGRAM_CONFIG.username}?text=${telegramMessage}`;
};