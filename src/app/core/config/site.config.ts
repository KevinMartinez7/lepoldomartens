export const SITE_CONFIG: {
  brandName: string;
  profession: string;
  tagline: string;
  whatsappNumber: string;
  whatsappMessage: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  registration: string;
  siteUrl: string;
  socialLinks: { instagram: string; linkedin: string; facebook: string };
} = {
  brandName: 'Leopoldo Martens',
  profession: 'Abogado',
  tagline: 'Asesoramiento jurídico claro, estratégico y personalizado.',
  whatsappNumber: '5492215926483',
  whatsappMessage:
    'Hola, quisiera realizar una consulta jurídica con el Dr. Leopoldo Martens.',
  phone: '+54 9 2215 92-6483',
  email: 'PENDIENTE_DE_COMPLETAR',
  address: 'Sarmiento 46',
  city: 'Tandil',
  province: 'Buenos Aires',
  registration: 'PENDIENTE_DE_COMPLETAR',
  siteUrl: 'https://PENDIENTE_DE_COMPLETAR',
  socialLinks: {
    instagram: '',
    linkedin: '',
    facebook: '',
  },
};

export type SiteConfig = typeof SITE_CONFIG;
