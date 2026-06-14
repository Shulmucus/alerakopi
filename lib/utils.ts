import { siteConfig } from './config';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppLink(
  cartItems: { id: string; name: string; quantity: number; weight: string; price: number }[],
  totalAmount: number
): string {
  let message = `Halo ${siteConfig.name},\n\nSaya ingin memesan:\n\n`;

  cartItems.forEach((item) => {
    message += `- ${item.name} ${item.weight} x${item.quantity}\n`;
  });

  message += `\nTotal: ${formatCurrency(totalAmount)}\n\n`;
  message += `Nama: \nAlamat: \n`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
