"""All portfolio content from Carla Cañete's CV — Spanish."""

PERSONAL_INFO = {
    "name": "Carla Cañete",
    "location": "Mataró, Barcelona",
    "email": "carlacapecha5.0@gmail.com",
    "linkedin": "https://www.linkedin.com/in/carla-cañete",
    "tagline": "Periodista | Creativa | Comunicación digital",
    "bio": "Me gusta comunicar, crear y conectar historias que viven y crecen en redes sociales",
}

EDUCATION = [
    {
        "title": "Máster en Periodismo Avanzado - Reporterismo",
        "institution": "Blanquerna",
        "year_range": "2023-2024",
    },
    {
        "title": "Grado en Comunicación Cultural",
        "institution": "Universitat de Girona",
        "year_range": "2020-2023",
    },
    {
        "title": "Radio Deportiva con Lluís Flaquer",
        "institution": "Radiofònics",
        "year_range": "2024",
    },
    {
        "title": "Nuevos Formatos y Distribución en Redes",
        "institution": "RTVE Instituto",
        "year_range": "2025",
    },
    {
        "title": "English Programme - Eastbourne",
        "institution": "East Sussex College",
        "year_range": "2019",
    },
]

EXPERIENCE = [
    {
        "title": "Agencia Creativa Fuego",
        "company": "Fuego Camina Conmigo",
        "year_range": "2025 - Actualidad",
        "description": "Ejecutiva de cuentas e intern en social media. Planificación y ejecución de estrategias en redes sociales, creación de contenido, copywriting y social listening.",
        "tags": ["Social Media", "Cuentas", "Copywriting"],
    },
    {
        "title": "Periodista Freelance",
        "company": "Varios medios",
        "year_range": "2025",
        "description": "Colaboración con el diario Ara, revista Gidona y creación de la revista Fútbol, en femenino (TFM).",
        "tags": ["Periodismo", "Reportajes", "Freelance"],
    },
    {
        "title": "Copywriter y Creación de Contenido",
        "company": "M00D",
        "year_range": "2021-2024",
        "description": "Comunicación y gestión de redes sociales de un proyecto sin ánimo de lucro destinado a la salud mental infantil y juvenil.",
        "tags": ["Copywriting", "Redes Sociales", "Social Impact"],
    },
    {
        "title": "Comunicación Corporativa",
        "company": "Ametller Origen",
        "year_range": "Feb-Jul 2024",
        "description": "Comunicación corporativa (Intern): comunicación interna, externa, gestión de redes y eventos.",
        "tags": ["Comunicación Corporativa", "Eventos", "Redes"],
    },
    {
        "title": "Sales Assistant",
        "company": "Adidas Halo",
        "year_range": "2022-2025",
        "description": "Atención y asesoramiento a los clientes, contribuyendo a una experiencia de compra óptima.",
        "tags": ["Retail", "Atención al Cliente"],
    },
    {
        "title": "Periodista",
        "company": "Diario El Punt Avui",
        "year_range": "2022",
        "description": "Redacción de noticias y cobertura de última hora (Prácticas).",
        "tags": ["Periodismo", "Redacción", "Noticias"],
    },
]

PROJECTS = [
    {
        "slug": "fuego-social-media",
        "title": "Fuego — Social Media",
        "category": "Social Media",
        "client": "Xibeca & Fútbol Mahou",
        "role": "Social Media Intern",
        "description": "Planificación y ejecución de estrategias en redes sociales. Creación de calendarios de contenido, social listening y análisis de tendencias, copywriting para redes sociales, creación de contenido visual (posts, reels, stories) y conocimiento de algoritmos de redes sociales.",
        "images": [
            "/static/images/projects/fuego-futbolmahou-phone.webp",
            "/static/images/projects/fuego-xibeca-phone.webp",
        ],
        "mockup_type": "phone",
        "tags": ["Social Media", "Content Creation", "Strategy"],
    },
    {
        "slug": "fuego-ejecutiva-cuentas",
        "title": "Fuego — Ejecutiva de Cuentas",
        "category": "Account Management",
        "client": "Decathlon",
        "role": "Ejecutiva de Cuentas (Intern)",
        "description": "Supervisión de la cuenta, trabajo en equipo, coordinación transversal y copywriting para uno de los clientes más importantes de la agencia.",
        "images": [
            "/static/images/projects/fuego-decathlon-linkedin.webp",
            "/static/images/projects/fuego-decathlon-ig.webp",
        ],
        "mockup_type": "phone",
        "tags": ["Account Management", "Copywriting", "Coordination"],
    },
    {
        "slug": "diari-ara-reportaje",
        "title": "Reportaje Pobreza Energética",
        "category": "Periodismo",
        "client": "Diari Ara",
        "role": "Periodista",
        "description": "Un millón y medio de catalanes sufren pobreza energética. \"Sin luz no puedes hacer nada, te alimentas de bocadillos\". Reportaje de investigación publicado el 10 de febrero de 2025.",
        "images": [
            "/static/images/projects/ara-reportaje-laptop.webp",
        ],
        "mockup_type": "laptop",
        "tags": ["Reportaje", "Investigación", "Periodismo Social"],
    },
    {
        "slug": "ametller-origen",
        "title": "Ametller Origen",
        "category": "Comunicación Corporativa",
        "client": "Ametller Origen",
        "role": "Comunicación Corporativa (Intern)",
        "description": "Comunicación interna, gestión de redes y creación de contenido, eventos y gestión de medios para una de las principales empresas de alimentación de Cataluña.",
        "images": [
            "/static/images/projects/ametller-ig-phone.webp",
            "/static/images/projects/ametller-articles.webp",
        ],
        "mockup_type": "phone",
        "tags": ["Comunicación Interna", "Contenido", "Eventos"],
    },
    {
        "slug": "capgros-reportaje",
        "title": "En Navidad, de primero, la compañía",
        "category": "Periodismo",
        "client": "Capgròs",
        "role": "Periodista",
        "description": "Reportaje sobre cómo se viven las navidades en la residencia Alarona de la Fundación El Maresme. Publicado el 2 de enero de 2024.",
        "images": [
            "/static/images/projects/capgros-reportaje-laptop.webp",
        ],
        "mockup_type": "laptop",
        "tags": ["Reportaje", "Social", "Navidad"],
    },
    {
        "slug": "m00d",
        "title": "M00D — Marca Social",
        "category": "Proyecto Personal",
        "client": None,
        "role": "Creadora y Copywriter",
        "description": "Este trabajo nace de una inquietud y de una convicción personal. La convicción de que podemos y debemos hacer cosas para intentar mejorar este mundo, y la inquietud que me generan los problemas relacionados con la salud mental de la población infantil y juvenil. Una campaña real de comunicación sobre una marca de ropa de estilo urbano, donde todos los beneficios económicos se destinan íntegramente a la Fundación para la Investigación de Sant Joan de Déu.",
        "images": [
            "/static/images/projects/m00d-ig-phone.webp",
            "/static/images/projects/m00d-sweatshirt.webp",
        ],
        "mockup_type": "phone",
        "tags": ["Social Impact", "Branding", "Salud Mental"],
    },
    {
        "slug": "revista-gool",
        "title": "Revista GOOL — Fútbol, en femenino",
        "category": "Proyecto Editorial",
        "client": None,
        "role": "Creadora y Periodista",
        "description": "Es hora de cambiar estos automatismos y estereotipos y reconocer que el fútbol, en su esencia más pura, no tiene, o no debería tener, género. A través de dar voz a periodistas de referencia en el fútbol femenino, analizar eventos destacados y el papel fundamental de los medios de comunicación, el reportaje pretende visibilizar la realidad de este deporte femenino.",
        "images": [
            "/static/images/projects/gool-magazine-1.webp",
            "/static/images/projects/gool-magazine-2.webp",
        ],
        "mockup_type": "magazine",
        "tags": ["Editorial", "Fútbol Femenino", "Igualdad"],
    },
    {
        "slug": "johan-cruyff",
        "title": "Un día en el Johan Cruyff",
        "category": "Fotoreportaje",
        "client": "Liga F",
        "role": "Fotógrafa",
        "description": "Fotoreportaje del ambiente y la pasión en el estadio Johan Cruyff durante un partido de la Liga F, mayo de 2024.",
        "images": [
            "/static/images/projects/johan-cruyff-1.webp",
            "/static/images/projects/johan-cruyff-2.webp",
            "/static/images/projects/johan-cruyff-3.webp",
            "/static/images/projects/johan-cruyff-4.webp",
            "/static/images/projects/johan-cruyff-5.webp",
        ],
        "mockup_type": "photo_grid",
        "tags": ["Fotografía", "Liga F", "Fútbol Femenino"],
    },
]
