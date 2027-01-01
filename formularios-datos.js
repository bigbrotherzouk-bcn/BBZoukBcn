const BBZ_FORM_SCHEMA = {
  "asistente": [
    {
      "key": "pass",
      "id": 28510127,
      "title": "CHOOSE YOUR PASS",
      "section": "",
      "type": "radio",
      "required": true,
      "es": "Elige tu pase",
      "en": "Choose your pass",
      "options": [
        {
          "value": "COUPLE PASS",
          "es": "Couple Pass",
          "en": "Couple Pass"
        },
        {
          "value": "INDIVIDUAL PASS",
          "es": "Individual Pass",
          "en": "Individual Pass"
        },
        {
          "value": "EXCLUSIVE PASS",
          "es": "Exclusive Pass",
          "en": "Exclusive Pass"
        }
      ],
      "other": false
    },
    {
      "key": "couple_leader_name",
      "id": 1753243492,
      "title": "Name / Nombre Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "Nombre",
      "en": "First name",
      "options": [],
      "other": false
    },
    {
      "key": "couple_leader_surname",
      "id": 1174909137,
      "title": "Surname / Apellidos  Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "Apellidos",
      "en": "Surname",
      "options": [],
      "other": false
    },
    {
      "key": "couple_leader_dni",
      "id": 1871195399,
      "title": "Passport / DNI (required by Spanish Tax Authority)  Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "DNI o pasaporte",
      "en": "Passport or ID",
      "options": [],
      "other": false
    },
    {
      "key": "couple_leader_phone",
      "id": 394478196,
      "title": "WhatsApp number.\nStay connected and receive important event information via WhatsApp. \n(+with country code)  Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "WhatsApp (con prefijo de país)",
      "en": "WhatsApp (with country code)",
      "options": [],
      "other": false
    },
    {
      "key": "couple_leader_social",
      "id": 1177356145,
      "title": "Social media profile: \nLink to your social media profile or \"none\"  Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "Perfil de redes sociales (o indica que no tienes)",
      "en": "Social media profile (or enter none)",
      "options": [],
      "other": false
    },
    {
      "key": "couple_leader_country",
      "id": 61284283,
      "title": "Country \nYour country of residence (not your nationality) Leader",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "País de residencia",
      "en": "Country of residence",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_name",
      "id": 352563388,
      "title": "Name / Nombre Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "Nombre",
      "en": "First name",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_surname",
      "id": 974259453,
      "title": "Surname / Apellidos  Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "Apellidos",
      "en": "Surname",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_dni",
      "id": 1527259691,
      "title": "Passport / DNI (required by Spanish Tax Authority)  Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "DNI o pasaporte",
      "en": "Passport or ID",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_phone",
      "id": 2041193555,
      "title": "WhatsApp number.\nStay connected and receive important event information via WhatsApp. \n(+with country code) Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "WhatsApp (con prefijo de país)",
      "en": "WhatsApp (with country code)",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_social",
      "id": 82010707,
      "title": "Social media profile: \nLink to your social media profile or \"none\"  Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": false,
      "es": "Perfil de redes sociales (o indica que no tienes)",
      "en": "Social media profile (or enter none)",
      "options": [],
      "other": false
    },
    {
      "key": "couple_follower_country",
      "id": 921679991,
      "title": "Country \nYour country of residence (not your nationality) Follower",
      "section": "COUPLE PASS",
      "type": "text",
      "required": true,
      "es": "País de residencia",
      "en": "Country of residence",
      "options": [],
      "other": false
    },
    {
      "key": "couple_diet",
      "id": 208040657,
      "title": "Special diet request / Dietas especiales Leader &  Follower",
      "section": "COUPLE PASS",
      "type": "checkbox",
      "required": false,
      "es": "Dietas especiales",
      "en": "Special dietary requirements",
      "options": [
        {
          "value": "Vegetarian / Vegetariano",
          "es": "Vegetariano",
          "en": "Vegetarian"
        },
        {
          "value": "Vegan / Vegano",
          "es": "Vegano",
          "en": "Vegan"
        },
        {
          "value": "Celiac / Celiaco",
          "es": "Celíaco",
          "en": "Celiac"
        },
        {
          "value": "Gluten intolerance / Intolerancia al gluten",
          "es": "Intolerancia al gluten",
          "en": "Gluten intolerance"
        },
        {
          "value": "Lactose Intolerance / Lactosa",
          "es": "Intolerancia a la lactosa",
          "en": "Lactose intolerance"
        }
      ],
      "other": true
    },
    {
      "key": "couple_roommates",
      "id": 1551023509,
      "title": "Your roommate(s) (leave it blank If you don't know yet) / \nIndica con quien te gustaría compartir bungalow. (Si no sabes con quién puedes dejarlo en blanco)",
      "section": "COUPLE PASS",
      "type": "paragraph",
      "required": false,
      "es": "¿Con quién te gustaría compartir bungalow?",
      "en": "Who would you like to share your bungalow with?",
      "options": [],
      "other": false
    },
    {
      "key": "couple_promo",
      "id": 152959149,
      "title": "Promotion code / Código de promoción (MAYUS)",
      "section": "COUPLE PASS",
      "type": "paragraph",
      "required": false,
      "es": "Código de promoción (mayúsculas)",
      "en": "Promotion code (uppercase)",
      "options": [],
      "other": false
    },
    {
      "key": "individual_role",
      "id": 245385898,
      "title": "Role / Rol",
      "section": "INDIVIDUAL",
      "type": "radio",
      "required": true,
      "es": "Rol de baile",
      "en": "Dance role",
      "options": [
        {
          "value": "Leader",
          "es": "Leader",
          "en": "Leader"
        },
        {
          "value": "Follower",
          "es": "Follower",
          "en": "Follower"
        }
      ],
      "other": false
    },
    {
      "key": "individual_name",
      "id": 512760228,
      "title": "Name / Nombre ",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": true,
      "es": "Nombre",
      "en": "First name",
      "options": [],
      "other": false
    },
    {
      "key": "individual_surname",
      "id": 1762633630,
      "title": "Surname / Apellidos",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": true,
      "es": "Apellidos",
      "en": "Surname",
      "options": [],
      "other": false
    },
    {
      "key": "individual_dni",
      "id": 878900365,
      "title": "Passport / DNI (required by Spanish Tax Authority)",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": true,
      "es": "DNI o pasaporte",
      "en": "Passport or ID",
      "options": [],
      "other": false
    },
    {
      "key": "individual_phone",
      "id": 1290918454,
      "title": "WhatsApp number.\nStay connected and receive important event information via WhatsApp. \n(+with country code)",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": true,
      "es": "WhatsApp (con prefijo de país)",
      "en": "WhatsApp (with country code)",
      "options": [],
      "other": false
    },
    {
      "key": "individual_social",
      "id": 1907862543,
      "title": "Social media profile: \nLink to your social media profile or \"none\"  ",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": false,
      "es": "Perfil de redes sociales (o indica que no tienes)",
      "en": "Social media profile (or enter none)",
      "options": [],
      "other": false
    },
    {
      "key": "individual_country",
      "id": 737392505,
      "title": "Country \nYour country of residence (not your nationality) ",
      "section": "INDIVIDUAL",
      "type": "text",
      "required": true,
      "es": "País de residencia",
      "en": "Country of residence",
      "options": [],
      "other": false
    },
    {
      "key": "individual_diet",
      "id": 934005499,
      "title": "Special diet request / Dietas especiales",
      "section": "INDIVIDUAL",
      "type": "checkbox",
      "required": false,
      "es": "Dietas especiales",
      "en": "Special dietary requirements",
      "options": [
        {
          "value": "Vegetarian / Vegetariano",
          "es": "Vegetariano",
          "en": "Vegetarian"
        },
        {
          "value": "Vegan / Vegano",
          "es": "Vegano",
          "en": "Vegan"
        },
        {
          "value": "Celiac / Celiaco",
          "es": "Celíaco",
          "en": "Celiac"
        },
        {
          "value": "Gluten intolerance / Intolerancia al gluten",
          "es": "Intolerancia al gluten",
          "en": "Gluten intolerance"
        },
        {
          "value": "Lactose Intolerance / Lactosa",
          "es": "Intolerancia a la lactosa",
          "en": "Lactose intolerance"
        }
      ],
      "other": true
    },
    {
      "key": "individual_roommates",
      "id": 1295913536,
      "title": "Your roommate(s) (leave it blank If you don't know yet) / \nIndica con quien te gustaría compartir bungalow. (Si no sabes con quién puedes dejarlo en blanco)",
      "section": "INDIVIDUAL",
      "type": "paragraph",
      "required": false,
      "es": "¿Con quién te gustaría compartir bungalow?",
      "en": "Who would you like to share your bungalow with?",
      "options": [],
      "other": false
    },
    {
      "key": "individual_promo",
      "id": 1555715124,
      "title": "Promotion code / Código de promoción (MAYUS)",
      "section": "INDIVIDUAL",
      "type": "paragraph",
      "required": false,
      "es": "Código de promoción (mayúsculas)",
      "en": "Promotion code (uppercase)",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_name",
      "id": 383286198,
      "title": "Name / Nombre Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "Nombre",
      "en": "First name",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_surname",
      "id": 1517171950,
      "title": "Surname / Apellidos  Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": false,
      "es": "Apellidos",
      "en": "Surname",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_dni",
      "id": 397792281,
      "title": "Passport / DNI (required by Spanish Tax Authority)  Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "DNI o pasaporte",
      "en": "Passport or ID",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_phone",
      "id": 177636099,
      "title": "WhatsApp number.\nStay connected and receive important event information via WhatsApp. \n(+with country code)  Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "WhatsApp (con prefijo de país)",
      "en": "WhatsApp (with country code)",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_social",
      "id": 1996967414,
      "title": "Social media profile: \nLink to your social media profile or \"none\"  Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "Perfil de redes sociales (o indica que no tienes)",
      "en": "Social media profile (or enter none)",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_leader_country",
      "id": 650530238,
      "title": "Country \nYour country of residence (not your nationality) Leader",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "País de residencia",
      "en": "Country of residence",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_name",
      "id": 2088683944,
      "title": "Name / Nombre Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "Nombre",
      "en": "First name",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_surname",
      "id": 1873479335,
      "title": "Surname / Apellidos  Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": false,
      "es": "Apellidos",
      "en": "Surname",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_dni",
      "id": 403293954,
      "title": "Passport / DNI (required by Spanish Tax Authority)  Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "DNI o pasaporte",
      "en": "Passport or ID",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_phone",
      "id": 1702743671,
      "title": "WhatsApp number.\nStay connected and receive important event information via WhatsApp. \n(+with country code) Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "WhatsApp (con prefijo de país)",
      "en": "WhatsApp (with country code)",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_social",
      "id": 1000024894,
      "title": "Social media profile: \nLink to your social media profile or \"none\"  Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": false,
      "es": "Perfil de redes sociales (o indica que no tienes)",
      "en": "Social media profile (or enter none)",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_follower_country",
      "id": 584030289,
      "title": "Country \nYour country of residence (not your nationality) Follower",
      "section": "EXCLUSIVE",
      "type": "text",
      "required": true,
      "es": "País de residencia",
      "en": "Country of residence",
      "options": [],
      "other": false
    },
    {
      "key": "exclusive_diet",
      "id": 665723337,
      "title": "Special diet request / Dietas especiales Leader &  Follower",
      "section": "EXCLUSIVE",
      "type": "checkbox",
      "required": false,
      "es": "Dietas especiales",
      "en": "Special dietary requirements",
      "options": [
        {
          "value": "Vegetarian / Vegetariano",
          "es": "Vegetariano",
          "en": "Vegetarian"
        },
        {
          "value": "Vegan / Vegano",
          "es": "Vegano",
          "en": "Vegan"
        },
        {
          "value": "Celiac / Celiaco",
          "es": "Celíaco",
          "en": "Celiac"
        },
        {
          "value": "Gluten intolerance / Intolerancia al gluten",
          "es": "Intolerancia al gluten",
          "en": "Gluten intolerance"
        },
        {
          "value": "Lactose Intolerance / Lactosa",
          "es": "Intolerancia a la lactosa",
          "en": "Lactose intolerance"
        }
      ],
      "other": true
    },
    {
      "key": "exclusive_upgrade",
      "id": 1518307271,
      "title": "Would you like to upgrade your Exclusive Pass?  ",
      "section": "EXCLUSIVE",
      "type": "radio",
      "required": true,
      "es": "¿Quieres mejorar tu Exclusive Pass?",
      "en": "Would you like to upgrade your Exclusive Pass?",
      "options": [
        {
          "value": "Double bed — Included in the price.",
          "es": "Cama doble — Incluida en el precio.",
          "en": "Double bed — Included in the price."
        },
        {
          "value": "Double bed + sleeping loft — Extra 50€ per bungalow (25€ per person)",
          "es": "Cama doble + altillo para dormir — 50 € extra por bungalow (25 € por persona)",
          "en": "Double bed + sleeping loft — Extra €50 per bungalow (€25 per person)"
        }
      ],
      "other": false
    },
    {
      "key": "exclusive_promo",
      "id": 1974093479,
      "title": "Promotion code / Código de promoción (MAYUS)",
      "section": "EXCLUSIVE",
      "type": "paragraph",
      "required": false,
      "es": "Código de promoción (mayúsculas)",
      "en": "Promotion code (uppercase)",
      "options": [],
      "other": false
    },
    {
      "key": "consent",
      "id": 476526749,
      "title": "I agree that the BBZ organization can use my personal information for booking and management purposes / \nPermito que la organización utilice mis datos personales para la reserva y gestión del alojamiento.",
      "section": "Sección sin título",
      "type": "checkbox",
      "required": true,
      "es": "Autorizo a la organización BBZ a utilizar mis datos personales para la reserva y gestión del alojamiento.",
      "en": "I agree that BBZ may use my personal information for booking and accommodation management.",
      "options": [
        {
          "value": "Yes",
          "es": "Sí",
          "en": "Yes"
        }
      ],
      "other": false
    }
  ],
  "voluntario": [
    {
      "key": "full_name",
      "id": 1706361712,
      "title": "Full name / Nombre y apellidos",
      "section": "",
      "type": "text",
      "required": true,
      "es": "Nombre y apellidos",
      "en": "Full name",
      "options": [],
      "other": false
    },
    {
      "key": "social",
      "id": 1792511869,
      "title": "Instagram or Facebook - Share your username or profile link. If you don’t have either, just let us know.\nInstagram o Facebook - Déjanos tu usuario o el enlace a tu perfil. Si no tienes, indícalo.",
      "section": "",
      "type": "text",
      "required": true,
      "es": "Instagram o Facebook (usuario o enlace; si no tienes, indícalo)",
      "en": "Instagram or Facebook (username or link; if you have neither, let us know)",
      "options": [],
      "other": false
    },
    {
      "key": "attended",
      "id": 1193058438,
      "title": "Have you attended any previous editions of Big Brother Zouk? \n ¿Has venido a alguna edición de Big Brother Zouk?",
      "section": "",
      "type": "checkbox",
      "required": true,
      "es": "¿Has venido a alguna edición de Big Brother Zouk?",
      "en": "Have you attended any previous editions of Big Brother Zouk?",
      "options": [
        {
          "value": "Yes / Sí",
          "es": "Sí",
          "en": "Yes"
        },
        {
          "value": "No, this would be my first time! / No, ¡sería mi primera vez!",
          "es": "No, ¡sería mi primera vez!",
          "en": "No, this would be my first time!"
        }
      ],
      "other": false
    },
    {
      "key": "editions",
      "id": 2104665649,
      "title": "If yes, which edition(s)? /\nSi has venido, ¿a cuál o cuáles?",
      "section": "",
      "type": "checkbox",
      "required": false,
      "es": "¿A qué ediciones has asistido?",
      "en": "Which editions have you attended?",
      "options": [
        {
          "value": "2021",
          "es": "2021",
          "en": "2021"
        },
        {
          "value": "2022",
          "es": "2022",
          "en": "2022"
        },
        {
          "value": "2023",
          "es": "2023",
          "en": "2023"
        },
        {
          "value": "2024",
          "es": "2024",
          "en": "2024"
        },
        {
          "value": "2025",
          "es": "2025",
          "en": "2025"
        },
        {
          "value": "2026",
          "es": "2026",
          "en": "2026"
        }
      ],
      "other": false
    },
    {
      "key": "spanish",
      "id": 1711474333,
      "title": "Do you speak Spanish? \n¿Hablas español?",
      "section": "",
      "type": "checkbox",
      "required": true,
      "es": "¿Hablas español?",
      "en": "Do you speak Spanish?",
      "options": [
        {
          "value": "Yes, fluently / Sí, con fluidez",
          "es": "Sí, con fluidez",
          "en": "Yes, fluently"
        },
        {
          "value": "I can communicate, but I’m not fluent / Puedo comunicarme, aunque no lo hablo con fluidez",
          "es": "Puedo comunicarme, aunque no lo hablo con fluidez",
          "en": "I can communicate, but I’m not fluent"
        },
        {
          "value": "No",
          "es": "No",
          "en": "No"
        }
      ],
      "other": false
    },
    {
      "key": "languages",
      "id": 1268721454,
      "title": "What other languages do you speak? \n¿Qué otros idiomas hablas?",
      "section": "",
      "type": "text",
      "required": false,
      "es": "¿Qué otros idiomas hablas?",
      "en": "What other languages do you speak?",
      "options": [],
      "other": false
    },
    {
      "key": "contribution",
      "id": 2106153091,
      "title": "What would you like to bring to the team? -\nTell us about your skills, what you’re good at and which tasks you’d enjoy helping with: reception, organisation, participant support, setup, photos and videos… We’d love to hear your ideas!\n¿Qué te gustaría aportar al equipo?- \nCuéntanos tus habilidades, qué se te da bien y en qué tareas te gustaría ayudar: recepción, organización, apoyo a participantes, montaje, fotos y vídeos… ¡Nos encantará conocer tus ideas!",
      "section": "",
      "type": "paragraph",
      "required": true,
      "es": "¿Qué te gustaría aportar al equipo? Cuéntanos tus habilidades y las tareas en las que te gustaría ayudar.",
      "en": "What would you like to bring to the team? Tell us about your skills and the tasks you would enjoy helping with.",
      "options": [],
      "other": false
    },
    {
      "key": "experience",
      "id": 832056598,
      "title": "Do you have experience volunteering or working at zouk events?\nIf so, tell us which events and what your responsibilities were. Experience at other types of events is also welcome!\n¿Tienes experiencia como voluntario/a o trabajando en eventos de zouk?\nSi es así, cuéntanos en cuáles y qué tareas hacías. ¡También nos interesa tu experiencia en otro tipo de eventos!",
      "section": "",
      "type": "paragraph",
      "required": false,
      "es": "¿Tienes experiencia como voluntario/a o trabajando en eventos de zouk u otros eventos? Cuéntanos cuáles y tus responsabilidades.",
      "en": "Do you have experience volunteering or working at zouk or other events? Tell us which events and your responsibilities.",
      "options": [],
      "other": false
    },
    {
      "key": "other",
      "id": 1795713796,
      "title": "Is there anything else you’d like to share with us? \n¿Hay algo más que quieras contarnos?",
      "section": "",
      "type": "paragraph",
      "required": false,
      "es": "¿Hay algo más que quieras contarnos?",
      "en": "Is there anything else you would like to share?",
      "options": [],
      "other": false
    }
  ]
};
