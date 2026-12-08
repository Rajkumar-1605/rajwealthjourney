export const brand = {
  name: 'Raj Wealth Journey',
  founder: 'Rajkumar Jittaaboyini',
  email: 'rajwealthjourney06@gmail.com',
  phone: '8790205590',
  whatsappNumber: '8790205590',
  consultationFee: 499,
  consultationDuration: '30 minutes',
  socials: {
    instagram: {
      label: 'Instagram',
      handle: '@rajwealthjourney',
      url: 'https://www.instagram.com/rajwealthjourney/',
    },
    telegram: {
      label: 'Telegram',
      handle: 'Raj Wealth Journey',
      url: 'https://t.me/rajwealthjourney',
    },
    youtube: {
      label: 'YouTube',
      handle: 'Raj Wealth Journey',
      url: 'https://youtube.com/@rajwealthjourney?si=zrq-Y1ehl1nkPi_K',
    },
  },
  disclaimer:
    'Content shared on Raj Wealth Journey is intended for educational and informational purposes only. It should not be considered investment advice or a recommendation to buy or sell securities. Investments in securities market are subject to market risks. Please conduct your own research. Raj Wealth Journey is not SEBI registered.',
}

export function getWhatsAppUrl(message) {
  const phone = brand.whatsappNumber.replace(/\D/g, '')
  const completeIndianNumber = /^\d{10}$/.test(phone) ? `91${phone}` : ''
  return `https://wa.me/${completeIndianNumber}?text=${encodeURIComponent(message)}`
}

export function getConsultationMessage() {
  return `Hi Raj, I would like to book a ${brand.consultationDuration} personal consultation. I understand the consultation fee is ₹${brand.consultationFee}. Please share the next steps.`
}
