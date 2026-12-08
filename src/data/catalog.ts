// Contenido extraído del catálogo de servicios de Eqon Legal (PDF).
export type Step = { title: string; detail: string };
export type Service = { code: string; slug: string; area: string; title: string; audience: string; fees: string; officialFee: string; scope: string; steps: Step[]; documents: string[] };
export type Area = { slug: string; prefix: string; name: string; authority: string; description: string };

export const areas: Area[] = [
  {
    "slug": "propiedad-intelectual",
    "prefix": "PI",
    "name": "Propiedad Intelectual",
    "authority": "SENADI",
    "description": "Protección integral de activos intangibles, identidad comercial, creaciones y desarrollos tecnológicos en Ecuador."
  },
  {
    "slug": "corporativo",
    "prefix": "CO",
    "name": "Corporativo, Societario y Contractual",
    "authority": "Supercias / SRI",
    "description": "Creación, estructuración, contratación mercantil, gobierno corporativo y acompañamiento legal continuo para negocios en Ecuador."
  },
  {
    "slug": "derecho-digital",
    "prefix": "DT",
    "name": "Derecho Digital y Protección de Datos",
    "authority": "LOPDP",
    "description": "Soluciones jurídicas especializadas para negocios digitales, comercio electrónico y empresas de tecnología."
  },
  {
    "slug": "movilidad-visados",
    "prefix": "MV",
    "name": "Movilidad Internacional y Visados",
    "authority": "Ecuador – España",
    "description": "Asesoría jurídica migratoria, estructuración de expedientes y gestión consular para empresas, profesionales y particulares."
  },
  {
    "slug": "familia",
    "prefix": "DF",
    "name": "Derecho de Familia y Notarial",
    "authority": "Ecuador",
    "description": "Resolución ágil de procesos familiares con representación local y soporte especializado para residentes en el exterior."
  }
];

export const services: Service[] = [
  {
    "code": "PI-01",
    "slug": "pi-01",
    "area": "PI",
    "title": "Búsqueda Fonética y Análisis de Viabilidad Registral",
    "audience": "Emprendedores, Pymes y Empresas antes de lanzar o registrar una marca",
    "fees": "$60 – $90 USD",
    "officialFee": "~$16 USD (Tasa SENADI)",
    "scope": "Auditoría previa en las bases de datos oficiales del SENADI para determinar si existen signos idénticos o similares registrados o en trámite que puedan obstaculizar el registro de la marca, evitando pérdidas de tiempo y tasas oficiales.",
    "steps": [
      {
        "title": "Recepción de datos",
        "detail": "El cliente envía el nombre propuesto, logotipo (si aplica) y descripción de productos o servicios."
      },
      {
        "title": "Clasificación de Niza",
        "detail": "Determinación técnica de las clases internacionales en las que debe protegerse el negocio."
      },
      {
        "title": "Búsqueda oficial y análisis jurídico",
        "detail": "Rastreo de antecedentes fonéticos, gráficos y conceptuales en el sistema del SENADI."
      },
      {
        "title": "Entrega de Informe de Viabilidad (48 a 72 horas)",
        "detail": "Dictamen escrito con porcentaje de probabilidad de éxito y recomendaciones de ajuste si existen riesgos."
      }
    ],
    "documents": [
      "Denominación exacta de la marca o signo a consultar.",
      "Logotipo en formato JPG o PNG (en caso de marcas mixtas o figurativas).",
      "Detalle claro de los productos o servicios que se comercializarán bajo esa marca."
    ]
  },
  {
    "code": "PI-02",
    "slug": "pi-02",
    "area": "PI",
    "title": "Registro de Marca (Signo Distintivo)",
    "audience": "Emprendedores, Pymes y Empresas Consolidadas",
    "fees": "$250 – $300 USD (por clase)",
    "officialFee": "~$208 USD ($104 USD con certificado MIPYME)",
    "scope": "Gestión integral del procedimiento administrativo ante el SENADI para obtener el título de propiedad exclusiva sobre una marca (denominativa, mixta, figurativa o tridimensional) por un período renovable de 10 años en todo el Ecuador.",
    "steps": [
      {
        "title": "Validación y estrategia",
        "detail": "Confirmación de viabilidad y selección estratégica de clases de Niza."
      },
      {
        "title": "Presentación telemática",
        "detail": "Ingreso de la solicitud en el casillero virtual del SENADI y generación de comprobante de tasa."
      },
      {
        "title": "Examen de forma y publicación",
        "detail": "Seguimiento hasta la publicación del extracto en la Gaceta de la Propiedad Intelectual (plazo de 30 días hábiles para oposiciones de terceros)."
      },
      {
        "title": "Examen de registrabilidad y resolución",
        "detail": "Monitoreo continuo hasta la emisión de la resolución favorable y descarga del Título de Registro."
      }
    ],
    "documents": [
      "Persona Natural: Copia de cédula de ciudadanía o pasaporte y RUC (si posee).",
      "Persona Jurídica: RUC de la compañía, copia de cédula y nombramiento vigente del Representante Legal.",
      "Logotipo en alta resolución (formato JPG, mínimo 500x500 px) si la marca incluye elementos gráficos.",
      "Autorización o poder simple firmado electrónicamente (formato provisto por el estudio).",
      "Opcional: Certificado de Registro Único de MIPYMES vigente (permite acceder al 50% de descuento en la tasa oficial)."
    ]
  },
  {
    "code": "PI-03",
    "slug": "pi-03",
    "area": "PI",
    "title": "Registro de Derechos de Autor y Software",
    "audience": "Empresas Tech, Desarrolladores, Agencias y Creadores de Contenido",
    "fees": "$180 – $350 USD",
    "officialFee": "~$12 – $24 USD (Tasa SENADI)",
    "scope": "Inscripción declarativa ante la Dirección Nacional de Derecho de Autor y Derechos Conexos del SENADI para proteger código fuente, aplicaciones móviles, plataformas SaaS, obras literarias, manuales corporativos y diseños.",
    "steps": [
      {
        "title": "Clasificación de la obra",
        "detail": "Identificación del tipo de obra (programa de ordenador, obra literaria, artística o base de datos) y titularidad (autor individual u obra por encargo)."
      },
      {
        "title": "Preparación del depósito digital",
        "detail": "Compilación técnica del código fuente, memoria descriptiva o ejemplar de la obra."
      },
      {
        "title": "Ingreso telemático y pago de tasa",
        "detail": "Presentación en la plataforma del SENADI y seguimiento administrativo."
      },
      {
        "title": "Emisión de certificado",
        "detail": "Entrega del certificado oficial de inscripción que sirve como prueba plena de autoría y fecha cierta."
      }
    ],
    "documents": [
      "Cédula/pasaporte del autor y, si la titularidad pertenece a una empresa, RUC y nombramiento del representante legal.",
      "Contrato de cesión de derechos o contrato laboral/de desarrollo por encargo (cuando el titular es una empresa distinta al programador/autor).",
      "Para Software: Extracto del código fuente (primeras y últimas páginas), manual de usuario y breve memoria descriptiva de funcionamiento.",
      "Para otras obras: Archivo digital completo de la obra en formato PDF, audio o video según corresponda."
    ]
  },
  {
    "code": "PI-04",
    "slug": "pi-04",
    "area": "PI",
    "title": "Oposiciones, Contestaciones y Defensa de Marca",
    "audience": "Empresas con marcas registradas o solicitantes que reciben objeciones",
    "fees": "$450 – $900+ USD",
    "officialFee": "Variable según acción/recurso (~$50– $120 USD)",
    "scope": "Defensa jurídica especializada frente a terceros que intenten registrar marcas idénticas o confundibles en la Gaceta del SENADI, así como contestación técnica a oposiciones o recursos administrativos de apelación/reposición.",
    "steps": [
      {
        "title": "Análisis jurídico-comparativo",
        "detail": "Estudio doctrinario y jurisprudencial (Tribunal de Justicia de la Comunidad Andina) sobre riesgo de confusión."
      },
      {
        "title": "Redacción de escrito fundamentado",
        "detail": "Elaboración de demanda de oposición, contestación o recurso administrativo."
      },
      {
        "title": "Sustanciación y prueba",
        "detail": "Presentación telemática, evacuación de pruebas de uso o notoriedad y alegatos."
      },
      {
        "title": "Seguimiento hasta resolución",
        "detail": "Vigilancia del expediente hasta obtener el fallo administrativo."
      }
    ],
    "documents": [
      "Datos del expediente en conflicto (número de trámite o registro en el SENADI).",
      "Pruebas de uso previo, publicidad, facturación o posicionamiento de la marca en el mercado (cuando aplique).",
      "Poder o autorización firmada electrónicamente para representar al titular en el procedimiento."
    ]
  },
  {
    "code": "PI-05",
    "slug": "pi-05",
    "area": "PI",
    "title": "Contratos de Licencia de Uso, Franquicia o Cesión de PI",
    "audience": "Empresas en expansión, Franquiciantes y Startups",
    "fees": "$250 – $500 USD",
    "officialFee": "~$24 USD (Inscripción en SENADI)",
    "scope": "Estructuración contractual para autorizar a terceros el uso comercial de una marca o software a cambio de regalías (licencia/franquicia) o transferir definitivamente la titularidad de un activo intangible (cesión), incluyendo su inscripción obligatoria para efectos frente a terceros.",
    "steps": [
      {
        "title": "Definición comercial",
        "detail": "Levantamiento de condiciones económicas (regalías, territorio, exclusividad, plazo y control de calidad)."
      },
      {
        "title": "Redacción del contrato a medida",
        "detail": "Elaboración del instrumento jurídico adaptado a la normativa ecuatoriana y comunitaria (Decisión 486)."
      },
      {
        "title": "Firma electrónica de las partes",
        "detail": "Coordinación de firmas digitales entre cedente/licenciante y cesionario/licenciatario."
      },
      {
        "title": "Inscripción ante el SENADI",
        "detail": "Registro del acto modificatorio para asegurar su validez frente a terceros."
      }
    ],
    "documents": [
      "Títulos de registro o certificados de solicitud de las marcas/obras objeto del contrato.",
      "Documentos habilitantes (RUC, cédulas y nombramientos) de ambas partes contratantes.",
      "Detalle de condiciones comerciales acordadas (porcentaje de regalías, duración, territorio y exclusividad)."
    ]
  },
  {
    "code": "CO-01",
    "slug": "co-01",
    "area": "CO",
    "title": "Constitución de Sociedad por Acciones Simplificada (S.A.S.)",
    "audience": "Emprendedores, Startups, Consultores y Pymes",
    "fees": "$300 – $500 USD",
    "officialFee": "$0 USD (Trámite 100% web Supercias)",
    "scope": "Creación ágil y 100% digital de una compañía S.A.S. sin necesidad de escritura pública notarial ni capital mínimo obligatorio. Ideal para operar formalmente, levantar inversión o blindar el patrimonio personal de los socios.",
    "steps": [
      {
        "title": "Reunión de estructuración (30 min)",
        "detail": "Definición de objeto social, porcentaje accionarial, administradores y reglas de gobierno."
      },
      {
        "title": "Reserva de denominación",
        "detail": "Verificación y aprobación del nombre en el portal de la Superintendencia de Compañías."
      },
      {
        "title": "Redacción de estatutos a medida",
        "detail": "Elaboración del documento constitutivo adaptado al giro del negocio (evitando plantillas genéricas)."
      },
      {
        "title": "Firma electrónica e inscripción",
        "detail": "Firma digital de los accionistas, carga en Supercias, emisión de nombramientos y habilitación de RUC en el SRI."
      }
    ],
    "documents": [
      "Cédulas de identidad y papeletas de votación (o pasaportes) de todos los accionistas y administradores.",
      "Certificado de firma electrónica vigente en Ecuador de cada interviniente (indispensable para el trámite remoto).",
      "Planilla de servicio básico (luz, agua o internet) del domicilio tributario donde operará la compañía.",
      "Tres (3) opciones de nombre para la empresa y detalle de distribución del capital social."
    ]
  },
  {
    "code": "CO-02",
    "slug": "co-02",
    "area": "CO",
    "title": "Constitución de Compañía Limitada (Cía. Ltda.) o Sociedad Anónima (S.A.)",
    "audience": "Medianas y Grandes Empresas, Proyectos Regulados o Consorcios",
    "fees": "$600 – $1,000 USD",
    "officialFee": "Variable (Gastos notariales + Registro Mercantil)",
    "scope": "Constitución formal mediante escritura pública e inscripción en el Registro Mercantil para empresas que requieren estructuras societarias tradicionales, participación en licitaciones específicas o sectores regulados.",
    "steps": [
      {
        "title": "Diseño societario",
        "detail": "Definición de capital suscrito/pagado, órganos de administración y restricciones de transferencia de participaciones/acciones."
      },
      {
        "title": "Reserva de nombre y minuta",
        "detail": "Aprobación de denominación en Supercias y redacción de minuta de constitución."
      },
      {
        "title": "Otorgamiento notarial e inscripción",
        "detail": "Coordinación de firma en notaría, inscripción en el Registro Mercantil y emisión de nombramientos."
      },
      {
        "title": "Activación tributaria",
        "detail": "Obtención de RUC ante el SRI y apertura de libros sociales."
      }
    ],
    "documents": [
      "Cédulas y papeletas de votación (o pasaportes) de socios/accionistas y representantes legales.",
      "Si un socio es persona jurídica: RUC, nombramiento del representante y acta de junta autorizando la participación.",
      "Planilla de servicio básico del domicilio de la compañía.",
      "Detalle de aportes de capital (numerario o especie) y 3 opciones de denominación."
    ]
  },
  {
    "code": "CO-03",
    "slug": "co-03",
    "area": "CO",
    "title": "Actos Societarios, Actas de Junta y Nombramientos",
    "audience": "Pymes y Empresas Consolidadas",
    "fees": "$50 – $200 USD (por acto)",
    "officialFee": "~$25 – $50 USD (Registro Mercantil / Supercias)",
    "scope": "Elaboración e inscripción de actos societarios necesarios para la operatividad diaria: renovación o cambio de Gerente General/Presidente, cesión de acciones, aumentos de capital, reformas de estatutos o apertura de sucursales.",
    "steps": [
      {
        "title": "Revisión de estatutos vigentes",
        "detail": "Verificación de quórums, convocatorias y facultades según el estatuto social de la empresa."
      },
      {
        "title": "Redacción de convocatoria, acta y nombramiento",
        "detail": "Preparación formal de los documentos societarios conforme a la Ley de Compañías."
      },
      {
        "title": "Firma e inscripción",
        "detail": "Gestión de firmas electrónicas y registro ante la Supercias o el Registro Mercantil correspondiente."
      },
      {
        "title": "Actualización de RUC",
        "detail": "Trámite de actualización de representante legal ante el SRI."
      }
    ],
    "documents": [
      "RUC de la compañía y copia de la escritura de constitución / últimas reformas.",
      "Nombramientos vigentes de los administradores actuales.",
      "Cédula y papeleta de votación de los nuevos administradores o cesionarios (según el acto).",
      "Firma electrónica del Presidente/Secretario de la Junta y del nuevo representante legal."
    ]
  },
  {
    "code": "CO-04",
    "slug": "co-04",
    "area": "CO",
    "title": "Contratos Mercantiles, Civiles y Comerciales a Medida",
    "audience": "Emprendedores, Pymes y Grandes Empresas",
    "fees": "$200 – $550 USD (según complejidad)",
    "officialFee": "$0 USD (Firma electrónica) / Variable si requiere notaría",
    "scope": "Redacción, revisión y negociación de contratos empresariales para blindar las operaciones comerciales y prevenir incumplimientos: prestación de servicios, suministro, distribución comercial, agencia, compraventa mercantil, arrendamiento comercial, comisión, joint venture y convenios de pago.",
    "steps": [
      {
        "title": "Levantamiento comercial y de riesgos",
        "detail": "Identificación de obligaciones clave, plazos, formas de pago, garantías, penalidades por incumplimiento y jurisdicción/arbitraje."
      },
      {
        "title": "Redacción o auditoría contractual",
        "detail": "Elaboración del contrato a medida (o revisión con control de cambios de contratos recibidos de terceros) conforme al Código de Comercio y Código Civil ecuatoriano."
      },
      {
        "title": "Ronda de ajustes y negociación",
        "detail": "Incorporación de observaciones comerciales hasta lograr la versión definitiva."
      },
      {
        "title": "Suscripción digital o notarial",
        "detail": "Coordinación de firma electrónica con plena validez probatoria (o reconocimiento de firmas en notaría si las partes lo requieren)."
      }
    ],
    "documents": [
      "Documentos habilitantes de las partes contratantes (RUC, cédulas y nombramientos de representantes legales).",
      "Resumen de condiciones comerciales acordadas (objeto, alcance, honorarios/precios, cronograma, garantías y vigencia).",
      "En caso de revisión: Borrador del contrato enviado por la contraparte en formato editable (Word)."
    ]
  },
  {
    "code": "CO-05",
    "slug": "co-05",
    "area": "CO",
    "title": "Pactos de Socios y Acuerdos de Confidencialidad (NDA)",
    "audience": "Startups, Empresas Familiares y Alianzas Comerciales",
    "fees": "$200 – $500 USD",
    "officialFee": "$0 USD (Firma electrónica)",
    "scope": "Instrumentos privados para prevenir conflictos entre fundadores o socios (vesting, permanencia, valoración de salida, resolución de bloqueos) y proteger información confidencial, know-how o bases de datos en negociaciones.",
    "steps": [
      {
        "title": "Diagnóstico de riesgos entre socios",
        "detail": "Entrevista confidencial para identificar escenarios críticos (salida de un socio, entrada de inversores, reparto de utilidades)."
      },
      {
        "title": "Redacción de cláusulas de blindaje",
        "detail": "Estructuración de mecanismos de resolución de conflictos, no competencia y confidencialidad."
      },
      {
        "title": "Revisión y negociación",
        "detail": "Ajustes con los intervinientes hasta alcanzar consenso."
      },
      {
        "title": "Suscripción digital",
        "detail": "Firma electrónica de todos los socios o partes involucradas."
      }
    ],
    "documents": [
      "Estatutos sociales de la compañía y cuadro actual de participación accionarial.",
      "Cédulas/pasaportes de los socios o datos de las empresas firmantes.",
      "Detalle de acuerdos comerciales, aportes intelectuales o roles operativos de cada socio."
    ]
  },
  {
    "code": "CO-06",
    "slug": "co-06",
    "area": "CO",
    "title": "Cumplimiento Corporativo Anual (Junta Ordinaria y Libros)",
    "audience": "Pymes y Empresas Consolidadas",
    "fees": "$150 – $350 USD",
    "officialFee": "$0 USD",
    "scope": "Regularización y cumplimiento obligatorio anual exigido por la Ley de Compañías (primer trimestre de cada año): celebración de Junta General Ordinaria para aprobación de balances, informes de administración y actualización de libros sociales.",
    "steps": [
      {
        "title": "Auditoría documental previa",
        "detail": "Revisión del estado de cumplimiento en el portal de Supercias y libros societarios."
      },
      {
        "title": "Preparación del expediente anual",
        "detail": "Redacción de convocatoria, acta de junta ordinaria, lista de asistentes y expediente; e informe del Gerente General."
      },
      {
        "title": "Actualización de libros",
        "detail": "Asiento en el Libro de Actas y Libro de Acciones y Accionistas."
      },
      {
        "title": "Reporte a Supercias",
        "detail": "Verificación de carga de información societaria anual."
      }
    ],
    "documents": [
      "Estados financieros del ejercicio fiscal cerrado e informe del Gerente General/Comisario.",
      "Nombramientos vigentes y nómina actualizada de socios/accionistas.",
      "Acceso al portal de la Superintendencia de Compañías (clave institucional)."
    ]
  },
  {
    "code": "DT-01",
    "slug": "dt-01",
    "area": "DT",
    "title": "Cumplimiento de Protección de Datos (LOPDP) y Textos Web",
    "audience": "E-commerce, Apps, Clínicas, Colegios y Empresas que manejan bases de datos",
    "fees": "$150 – $400 USD",
    "officialFee": "$0 USD",
    "scope": "Adecuación legal a la Ley Orgánica de Protección de Datos Personales (LOPDP) de Ecuador para evitar sanciones administrativas. Incluye redacción de Políticas de Privacidad, Términos y Condiciones de uso, cláusulas de consentimiento y avisos legales.",
    "steps": [
      {
        "title": "Mapeo de flujo de datos",
        "detail": "Identificación de qué datos personales recopila la web, app o empresa, cómo los almacena y con quién los comparte."
      },
      {
        "title": "Redacción de instrumentos legales",
        "detail": "Elaboración de Política de Privacidad, Política de Cookies, Términos y Condiciones y cláusulas de consentimiento informado."
      },
      {
        "title": "Implementación operativa",
        "detail": "Guía para colocar los checkboxes de aceptación y canales de ejercicio de derechos ARCO."
      },
      {
        "title": "Entrega de kit de cumplimiento",
        "detail": "Documentos listos para publicar y protocolos internos básicos."
      }
    ],
    "documents": [
      "URL del sitio web, aplicación móvil o descripción del flujo de captación de clientes.",
      "RUC y datos de contacto del responsable del tratamiento de datos de la empresa.",
      "Detalle de herramientas de terceros utilizadas (pasarelas de pago, CRM, email marketing, analytics)."
    ]
  },
  {
    "code": "DT-02",
    "slug": "dt-02",
    "area": "DT",
    "title": "Contratos Tecnológicos (Desarrollo de Software, SaaS y Cesión)",
    "audience": "Agencias de Desarrollo, Startups SaaS y Empresas que contratan tecnología",
    "fees": "$300 – $550 USD",
    "officialFee": "$0 USD (Firma electrónica)",
    "scope": "Blindaje contractual para proyectos tecnológicos: contratos de desarrollo de software a medida, términos de suscripción SaaS, acuerdos de nivel de servicio (SLA) y cláusulas expresas de titularidad sobre el código fuente.",
    "steps": [
      {
        "title": "Levantamiento técnico-comercial",
        "detail": "Definición de entregables, hitos de pago, propiedad intelectual del código, mantenimiento y soporte."
      },
      {
        "title": "Redacción del contrato",
        "detail": "Elaboración del acuerdo protegiendo los derechos de explotación y limitando responsabilidades."
      },
      {
        "title": "Revisión y ajustes",
        "detail": "Adecuación tras feedback comercial del cliente."
      },
      {
        "title": "Suscripción electrónica",
        "detail": "Firma digital con plena validez probatoria conforme a la Ley de Comercio Electrónico."
      }
    ],
    "documents": [
      "Propuesta técnica o alcance del proyecto de software (hitos, plazos y forma de pago).",
      "Documentos habilitantes (RUC, cédulas y nombramientos) de las partes.",
      "Definición de si el código fuente será cedido al cliente o licenciado bajo modalidad SaaS."
    ]
  },
  {
    "code": "MV-01",
    "slug": "mv-01",
    "area": "MV",
    "title": "Visas de Residencia Temporal y Permanente en Ecuador (e-VISAS)",
    "audience": "Extranjeros, Inversionistas, Nómadas Digitales, Profesionales y Familiares",
    "fees": "$250 – $550 USD (+ $150– $250 por dependiente)",
    "officialFee": "~$50 USD (Solicitud) + ~$270– $400 USD (Otorgamiento)",
    "scope": "Gestión telemática integral ante el Ministerio de Relaciones Exteriores y Movilidad Humana (plataforma e-VISAS) para la obtención de visas de residencia en Ecuador (Profesional, Inversionista, Rentista, Nómada Digital, Amparo Familiar o Residencia Permanente) y orden de cedulación.",
    "steps": [
      {
        "title": "Evaluación migratoria",
        "detail": "Análisis del perfil del solicitante para determinar la categoría de visa más favorable según la Ley Orgánica de Movilidad Humana."
      },
      {
        "title": "Validación documental",
        "detail": "Revisión técnica de apostillas, vigencias y traducciones oficiales al español."
      },
      {
        "title": "Carga en plataforma e-VISAS",
        "detail": "Creación de perfil, ingreso digital de documentos y generación de órdenes de pago de tasas."
      },
      {
        "title": "Subsanación y emisión",
        "detail": "Seguimiento de observaciones de Cancillería, coordinación de entrevista (si aplica) y entrega de visa electrónica + orden de cédula."
      }
    ],
    "documents": [
      "Pasaporte vigente con al menos seis (6) meses de validez y sello de ingreso regular al país (si aplica dentro de Ecuador).",
      "Certificado de antecedentes penales del país de origen o de residencia de los últimos 5 años, debidamente apostillado o legalizado (vigencia máxima de 180 días).",
      "Acreditación de medios de vida lícitos en Ecuador (certificados bancarios, contrato laboral, RUC o respaldo de ingresos remotos según categoría).",
      "Documento específico de la categoría: Título universitario apostillado y registrado en SENESCYT (Visa Profesional), acta de matrimonio apostillada (Amparo), o certificado de inversión/escritura (Inversionista)."
    ]
  },
  {
    "code": "MV-02",
    "slug": "mv-02",
    "area": "MV",
    "title": "Asesoría y Armado de Expediente: Visado Schengen Corta Estancia (España)",
    "audience": "Ciudadanos ecuatorianos que viajan por Turismo, Negocios o Visita Familiar (hasta 90 días)",
    "fees": "$100 – $200 USD (Paquetes familiares con descuento)",
    "officialFee": "~$99 USD (90 € tasa consular) + tarifa servicio BLS",
    "scope": "Preparación jurídica y documental rigurosa para maximizar las probabilidades de aprobación ante el Consulado General de España (vía BLS International en Quito o Guayaquil), estructurando la acreditación de solvencia económica y arraigo en Ecuador.",
    "steps": [
      {
        "title": "Auditoría de perfil y arraigo",
        "detail": "Evaluación de solvencia financiera, vínculos laborales/patrimoniales en Ecuador y propósito del viaje."
      },
      {
        "title": "Gestión de cita y formularios",
        "detail": "Reserva de turno en BLS International y llenado técnico del formulario oficial Schengen."
      },
      {
        "title": "Estructuración de carpeta documental",
        "detail": "Redacción de carta explicativa de viaje, verificación de reservas, seguro médico y soportes financieros."
      },
      {
        "title": "Preparación pre-cita",
        "detail": "Revisión final del expediente físico ordenado conforme a la lista de verificación consular antes de la toma de biométricos."
      }
    ],
    "documents": [
      "Pasaporte vigente (con validez mínima de 3 meses posteriores a la fecha prevista de salida del espacio Schengen y al menos 2 páginas en blanco).",
      "Fotografía reciente tamaño carné (fondo blanco) y copia de cédula de ciudadanía ecuatoriana.",
      "Seguro médico de viaje internacional con cobertura mínima de 30.000 € (repatriación y asistencia médica) sin deducible.",
      "Itinerario de vuelo ida y vuelta, y reserva de alojamiento o Carta de Invitación expedida por la Policía Nacional en España.",
      "Solvencia y arraigo: Roles de pago, certificado laboral, RUC/declaraciones SRI, estados de cuenta bancarios de los últimos 3 a 6 meses y títulos de propiedad (si posee)."
    ]
  },
  {
    "code": "MV-03",
    "slug": "mv-03",
    "area": "MV",
    "title": "Visados de Larga Duración para España (Estudios, Nómada Digital / Teletrabajo o No Lucrativa)",
    "audience": "Estudiantes de Posgrado, Teletrabajadores Internacionales y Residentes",
    "fees": "$150 – $350 USD (según complejidad)",
    "officialFee": "~$90 – $110 USD (Tasa consular)",
    "scope": "Acompañamiento jurídico especializado para tramitar autorizaciones de estancia por estudios superiores, visado de teletrabajador de carácter internacional (Ley de Startups / Nómada Digital) o residencia no lucrativa en España, con soporte coordinado tanto en Ecuador como en España.",
    "steps": [
      {
        "title": "Planificación migratoria",
        "detail": "Verificación de requisitos legales, cálculo de medios económicos exigidos (IPREM / SMI) y cronograma de vigencias documentales."
      },
      {
        "title": "Gestión de apostillas y certificados",
        "detail": "Guía para obtención de antecedentes penales apostillados, certificado médico internacional y traducciones juradas."
      },
      {
        "title": "Armado integral del expediente",
        "detail": "Llenado de impresos nacionales (EX / solicitud de visado), verificación de seguro médico privado sin copagos y cartas de motivación."
      },
      {
        "title": "Seguimiento consular y post-llegada",
        "detail": "Preparación para la cita ante el Consulado de España y orientación inicial para la toma de huellas (TIE) en España."
      }
    ],
    "documents": [
      "Pasaporte completo y vigente (mínimo 1 año de validez).",
      "Certificado de antecedentes penales de Ecuador (y de países donde haya residido los últimos 5 años) debidamente apostillado.",
      "Certificado médico oficial acreditando no padecer enfermedades con repercusión de salud pública conforme al Reglamento Sanitario Internacional (2005).",
      "Póliza de seguro médico privado contratada con aseguradora autorizada en España, sin carencias, sin copagos y con cobertura completa.",
      "Acreditación de fondos económicos exigidos (certificados bancarios, becas o contratos) y documento habilitante: Carta de admisión de centro educativo autorizado en España (Estudios) o contrato laboral/mercantil + autorización de teletrabajo y certificado de Seguridad Social (Nómada Digital)."
    ]
  },
  {
    "code": "DF-01",
    "slug": "df-01",
    "area": "DF",
    "title": "Divorcio por Mutuo Acuerdo (Vía Notarial o Judicial / Desde el Exterior)",
    "audience": "Cónyuges en común acuerdo residentes en Ecuador o en el extranjero",
    "fees": "$300 – $550 USD (sin hijos) | $450 – $800 USD (con hijos menores)",
    "officialFee": "~$150 – $220 USD (Tasa notarial) / $0 USD (Vía judicial)",
    "scope": "Tramitación rápida de disolución del vínculo matrimonial cuando existe acuerdo entre ambos cónyuges. Si uno o ambos residen fuera de Ecuador, gestionamos el divorcio mediante Poder Especial apostillado sin necesidad de viajar al país.",
    "steps": [
      {
        "title": "Levantamiento de acuerdo",
        "detail": "Definición de términos de disolución y, si existen hijos menores o dependientes, acuerdo previo de tenencia, régimen de visitas y pensión alimenticia (mediación o judicial)."
      },
      {
        "title": "Redacción de petición y poderes",
        "detail": "Elaboración de la petición de divorcio y del texto de Poder Especial (en caso de cónyuges en el exterior)."
      },
      {
        "title": "Audiencia única",
        "detail": "Comparecencia presencial en Notaría o Unidad Judicial en Ecuador mediante nuestro equipo de procuradores."
      },
      {
        "title": "Inscripción y marginación",
        "detail": "Obtención del acta notarial o sentencia ejecutoriada y marginación en el Registro Civil."
      }
    ],
    "documents": [
      "Acta o partida íntegra de matrimonio actualizada emitida por el Registro Civil del Ecuador.",
      "Copias de cédulas de ciudadanía y papeletas de votación (o pasaportes) de ambos cónyuges.",
      "Si existen hijos menores o dependientes: Partidas de nacimiento de los hijos y comprobantes de ingresos (roles de pago/RUC) para fijar la pensión alimenticia.",
      "En caso de residir en el exterior: Poder Especial otorgado ante Consulado de Ecuador o notario local debidamente apostillado (texto provisto por el estudio)."
    ]
  },
  {
    "code": "DF-02",
    "slug": "df-02",
    "area": "DF",
    "title": "Divorcio Contencioso (Por Causal, sin acuerdo del otro cónyuge)",
    "audience": "Particulares que requieren disolver el matrimonio de forma unilateral",
    "fees": "$700 – $1,500+ USD (según complejidad probatoria)",
    "officialFee": "Variable (Gastos de citación / publicaciones por prensa si aplica)",
    "scope": "Patrocinio judicial integral ante las Unidades Judiciales de Familia, Mujer, Niñez y Adolescencia en Ecuador para obtener el divorcio por cualquiera de las causales previstas en el Código Civil (ej. abandono injustificado por más de seis meses).",
    "steps": [
      {
        "title": "Análisis de causal y estrategia probatoria",
        "detail": "Evaluación de hechos, pruebas documentales y testimoniales disponibles."
      },
      {
        "title": "Presentación de demanda",
        "detail": "Redacción de demanda y comparecencia mediante procuración judicial en Ecuador."
      },
      {
        "title": "Citación y audiencia única",
        "detail": "Gestión de citación al cónyuge demandado, evacuación de pruebas en audiencia y obtención de sentencia."
      },
      {
        "title": "Marginación registral",
        "detail": "Inscripción de la sentencia ejecutoriada en el Registro Civil para actualización del estado civil."
      }
    ],
    "documents": [
      "Acta íntegra de matrimonio actualizada y partidas de nacimiento de hijos menores (si los hubiere).",
      "Cédula de ciudadanía del cónyuge demandante y datos de ubicación del demandado (o declaración de imposibilidad de determinar domicilio).",
      "Pruebas que acrediten la causal invocada (certificados de movimientos migratorios, declaraciones juramentadas, documentos o lista de testigos).",
      "Procuración judicial otorgada a favor del abogado patrocinador."
    ]
  }
];

export const servicesByArea = (prefix: string) => services.filter((s) => s.area === prefix);
export const findArea = (slug: string) => areas.find((a) => a.slug === slug);
export const findService = (slug: string) => services.find((s) => s.slug === slug);
