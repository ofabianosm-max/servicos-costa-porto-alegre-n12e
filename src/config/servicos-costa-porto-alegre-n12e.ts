import { SiteConfigSchema } from '@/schemas/site.schema';

const config = SiteConfigSchema.parse({
  slug: 'servicos-costa-porto-alegre-n12e',
  niche: 'servicos',
  site: {
    name: 'Serviços Costa Especializados',
    url: 'https://servicos-costa-porto-alegre-n12e.pages.dev',
    title: 'Serviços Costa Especializados - Sua página profissional',
    description: 'Página profissional de Serviços Costa Especializados em Porto Alegre, RS.',
    ogImage: '/servicos-costa-porto-alegre-n12e/images/og-image.jpg',
    locale: 'pt_BR',
  },
  nap: {
    businessName: 'Serviços Costa Especializados',
    phone: '+5551999990000',
    whatsapp: '551999990000',
    email: 'contato@seudominio.com.br',
    address: {
      street: 'Rua Principal',
      number: '100',
      neighborhood: 'Centro',
      city: 'Porto Alegre',
      state: 'RS',
      zip: '90000-000',
      country: 'BR',
    },
    geo: { lat: -30.0, lng: -51.0 },
    openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-12:00'],
  },
  brand: {
    primaryColor: '#0D9488',
    secondaryColor: '#14B8A6',
    logoLight: '/servicos-costa-porto-alegre-n12e/images/logo-light.svg',
    logoDark: '/servicos-costa-porto-alegre-n12e/images/logo-dark.svg',
    fontFamily: 'Inter',
  },
  social: {
    instagram: 'https://instagram.com/servicos-costa-porto-alegre-n12e',
    facebook: 'https://facebook.com/servicos-costa-porto-alegre-n12e',
    google: 'https://maps.google.com/?place=servicos-costa-porto-alegre-n12e',
    linkedin: 'https://linkedin.com/company/servicos-costa-porto-alegre-n12e',
  },
  integrations: {
    whatsappCta: true,
  },
  sections: ['hero', 'services', 'benefits', 'testimonials', 'faq', 'cta', 'about', 'contact', 'footer'],
  nav: {
    ctaLabel: 'Fale Conosco',
    ctaUrl: 'https://wa.me/551999990000',
    navLinks: [
      { label: 'Serviços', anchor: '#services' },
      { label: 'Sobre', anchor: '#about' },
      { label: 'Depoimentos', anchor: '#testimonials' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Contato', anchor: '#contact' },
    ],
  },
});

export default config;
