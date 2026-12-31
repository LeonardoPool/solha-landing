/**
 * SOLHÁ Residencial — Registro Centralizado de Recursos Visuales y Enlaces
 *
 * Todas las fotografías, ilustraciones del mapa, posters y texturas han sido
 * localizadas en public/images/ para eliminar dependencia del CDN de Framer.
 *
 * Los 3 videos MP4 permanecen referenciados por su URL original (12.5 MB,
 * 360 MB y 54.4 MB respectivamente) para no exceder límites de Git; pueden
 * optimizarse/transcodificarse en la Etapa 6 si el proyecto incorpora CDN/media.
 */

export const SOLHA_IMAGES = {
  brand: {
    favicon: "/images/brand/favicon.png",
    noiseGrain: "/images/brand/noise-grain.gif",
  },
  hero: {
    homeCoast: {
      src: "/images/hero/home-coast.png",
      width: 2048,
      height: 1767,
      alt: "Vista aérea de la costa y manglares de Dzidzantún, Yucatán",
    },
    inversionBeach: {
      src: "/images/hero/inversion-beach.webp",
      width: 1150,
      height: 2048,
      alt: "Vista aérea de playa con palmeras en la costa yucateca",
    },
  },
  posters: {
    video1Sunset: "/images/posters/video-1-sunset.png",
    video2Nature: "/images/posters/video-2-nature.png",
    video3Beach: "/images/posters/video-3-beach.png",
  },
  map: {
    base: "/images/map/yucatan-base.webp",
    roadsMask: "/images/map/yucatan-roads-mask.png",
    pointsOverlay: "/images/map/yucatan-points-overlay.webp",
  },
  footer: {
    sunsetBirds: "/images/footer/sunset-birds.jpg",
    inversionCoast: "/images/footer/inversion-coast.webp",
  },
  gallery: [
    {
      id: "gallery-01",
      src: "/images/gallery/01-coast-mangroves.jpg",
      width: 757,
      height: 828,
      alt: "Vista aérea de la costa turquesa y manglares cerca de Solhá",
    },
    {
      id: "gallery-02",
      src: "/images/gallery/02-solha-residencial.jpg",
      width: 1024,
      height: 572,
      alt: "Solhá Residencial sobre la selva costera de Yucatán",
    },
    {
      id: "gallery-03",
      src: "/images/gallery/03-lujo-en-la-calma.jpg",
      width: 1024,
      height: 575,
      alt: "Orilla de playa en calma con frase El lujo está en la calma",
    },
    {
      id: "gallery-04",
      src: "/images/gallery/04-dzidzantun-jungle.jpg",
      width: 736,
      height: 833,
      alt: "Trazo aéreo de lotes residenciales en Dzidzantún, Yucatán",
    },
    {
      id: "gallery-05",
      src: "/images/gallery/05-masterplan-strip.jpg",
      width: 933,
      height: 352,
      alt: "Vista aérea del masterplan de lotes de Solhá",
    },
  ],
  cotizador: {
    masterplanReference: {
      src: "/images/cotizador/masterplan-reference.jpg",
      width: 1200,
      height: 792,
      alt: "Masterplan de lotes de Solhá Residencial en Dzidzantún, Yucatán",
    },
  },
} as const;

export const SOLHA_VIDEOS = {
  sunset: {
    src: "https://cdn.pixabay.com/video/2016/07/26/4006-176282263_medium.mp4",
    poster: SOLHA_IMAGES.posters.video1Sunset,
  },
  nature: {
    src: "https://www.pexels.com/es-es/download/video/30219104/",
    poster: SOLHA_IMAGES.posters.video2Nature,
  },
  beach: {
    src: "https://cdn.pixabay.com/video/2021/04/29/72566-543910236_medium.mp4",
    poster: SOLHA_IMAGES.posters.video3Beach,
  },
} as const;

/**
 * Datos de contacto y enlaces externos con correcciones editoriales aprobadas en Etapa 2:
 * - "Términios y condiciones" -> "Términos y condiciones"
 * - "BenitoJuárez" -> "Benito Juárez"
 * - Todos los CTA "Cotizar ahora" -> "/cotizador"
 * - Footer mantiene "ventas@indomo.com" (discrepancia con "venta@indomo.com" en /contacto documentada).
 */
export const SOLHA_LINKS = {
  routes: {
    home: "/",
    cotizador: "/cotizador",
    mapa: "/#mapa",
    galeria: "/galeria",
    inversion: "/inversion",
    contacto: "/contacto",
    contactoForm: "/contacto#form",
  },
  external: {
    whatsapp: "https://walink.co/5mk5ce",
    googleMapsDevelopment: "https://maps.app.goo.gl/GA7qdZkXTbM1nRBQ6",
    googleMapsOfficeHero: "https://maps.app.goo.gl/rLhZ82AigYVHeZHN7",
    googleMapsOfficeFooter: "https://maps.app.goo.gl/yBjo2dCjJEHVtrSm8",
    googleMapsOfficeEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.308850479629!2d-89.62036622483551!3d21.020320280626883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f56770045f32d9d%3A0x84ce34db79465798!2sIndomo%20Desarrollos!5e0!3m2!1ses!2smx!4v1762790879912!5m2!1ses!2smx",
    facebook: "https://www.facebook.com/INDOMODESARROLLOS",
    instagram: "https://www.instagram.com/solha.mx/",
  },
  contact: {
    /** Dirección operativa confirmada en Footer */
    footerEmail: "ventas@indomo.com",
    /** Discrepancia original en Hero de /contacto (documentada hasta confirmación operativa) */
    contactHeroEmailOriginal: "venta@indomo.com",
    phoneDisplayFooter: "(999) 277 - 8110",
    phoneDisplayHero: "999 277 8110",
    addressFooter: "Calle 47 330 a por 50 y 52 Benito Juárez Norte 97119",
    addressHero: "Calle 47 330A por 50 y 52 Benito Juárez Norte 97119",
  },
  legal: {
    copyright: "2025 Indomo. All rights reserved.",
    termsLabel: "Términos y condiciones",
    privacyLabel: "Aviso de privacidad",
  },
} as const;
