export async function GET() {
  const baseUrl = 'https://taxivaradero.com'; // Cambia por tu dominio real
  
  const pages = [
    '',
    '/paquetes',
    '/reservar',
    '/blog'
  ];
  
  const languages = ['es', 'en', 'fr', 'ru'];
  
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`;

  // Generar URLs para cada página en cada idioma
  for (const page of pages) {
    for (const lang of languages) {
      const url = lang === 'es' ? `${baseUrl}${page}` : `${baseUrl}/${lang}${page}`;
      const priority = page === '' ? '1.0' : '0.8';
      
      sitemap += `
  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>`;
    
    // Agregar enlaces hreflang
    for (const altLang of languages) {
      const altUrl = altLang === 'es' ? `${baseUrl}${page}` : `${baseUrl}/${altLang}${page}`;
      sitemap += `
    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altUrl}" />`;
    }
    
    sitemap += `
  </url>`;
    }
  }

  sitemap += `
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}