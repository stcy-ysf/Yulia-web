import type { LanguageCode, ServiceCategory, ServiceItem } from '../types/site';

export interface ServicesSectionTranslations {
  kicker: string;
  heading: string;
  subtitle: string;
  intro: string;
  categories: Record<ServiceCategory, string>;
  inquireCta: string;
  bottomPrompt: string;
  bottomCta: string;
  items: ServiceItem[];
}

export const SERVICES_TRANSLATIONS: Record<LanguageCode, ServicesSectionTranslations> = {
  pt: {
    kicker: 'Apoio Personalizado · Portugal',
    heading: 'Serviços Jurídicos e Administrativos',
    subtitle:
      'Soluções personalizadas para particulares, famílias, profissionais e empresas em Portugal.',
    intro:
      'Disponibilizamos serviços especializados de apoio jurídico-administrativo, imigração e relocalização, com acompanhamento personalizado junto das entidades públicas e privadas em Portugal.',
    categories: {
      all: 'Todos os Serviços',
      residency: 'Apoio e Imigração',
      tax: 'Finanças, SS, IMT e IRN',
      business: 'AL, Empresas e Contratos',
      documents: 'Traduções e Legalização',
    },
    inquireCta: 'Pedir informação',
    bottomPrompt: 'Precisa de orientação para identificar o procedimento ideal para o seu caso?',
    bottomCta: 'Marcar Consulta',
    items: [
      {
        id: 'apoio-juridico-administrativo',
        number: '01',
        category: 'residency',
        title: 'Apoio Jurídico-Administrativo',
        subItems: [
          {
            title: 'Consulta Inicial e Análise do Processo',
            tag: 'MAIS PROCURADO',
            description:
              'Consultas presenciais no escritório de Faro ou por videochamada, para analisar cada situação, identificar necessidades e definir as melhores etapas de acompanhamento.',
          },
          {
            title: 'Representação e Acompanhamento perante Entidades Públicas',
            description:
              'Preparação, submissão e acompanhamento de procedimentos administrativos junto da AIMA, Finanças, Segurança Social, IMT, IRN, Câmaras Municipais, Conservatórias e outras entidades competentes.',
          },
        ],
      },
      {
        id: 'imigracao-vistos-nacionalidade',
        number: '02',
        category: 'residency',
        title: 'Imigração, Vistos e Nacionalidade',
        subItems: [
          {
            title: 'Autorizações de Residência',
            tag: 'ESSENCIAL',
            description:
              'Preparação documental e acompanhamento de pedidos, renovações e outros procedimentos relacionados com a residência legal em Portugal, junto da AIMA.',
          },
          {
            title: 'Relocalização em Portugal',
            tag: 'INTERNACIONAL',
            description:
              'Acompanhamento personalizado de cidadãos estrangeiros, famílias, reformados, investidores, nómadas digitais e profissionais que pretendem estabelecer-se em Portugal.',
          },
          {
            title: 'Nacionalidade Portuguesa',
            tag: 'NACIONALIDADE',
            description:
              'Análise preliminar de elegibilidade, organização documental e acompanhamento administrativo de processos de nacionalidade portuguesa.',
          },
          {
            title: 'Preparação de Processos para Vistos Consulares',
            tag: 'CONSULAR',
            description:
              'Preparação e organização de documentação para vistos D1, D2, D3, D4, D7 e D8, bem como vistos de acompanhamento e reunião familiar.',
          },
        ],
      },
      {
        id: 'fiscalidade-autoridade-tributaria',
        number: '03',
        category: 'tax',
        title: 'Fiscalidade e Autoridade Tributária',
        subItems: [
          {
            title: 'Acompanhamento de Procedimentos Fiscais',
            description:
              'Apoio administrativo junto da Autoridade Tributária e Aduaneira, incluindo:',
            bullets: [
              'Atualização de dados e morada fiscal;',
              'Acompanhamento fiscal de residentes e não residentes;',
              'Apoio em IRS e obrigações declarativas;',
              'Abertura, alteração e cessação de atividade profissional;',
              'Emissão e gestão de recibos verdes;',
              'Submissão e acompanhamento de declarações trimestrais;',
              'Acompanhamento de notificações e processos fiscais.',
            ],
          },
        ],
      },
      {
        id: 'seguranca-social-prestacoes',
        number: '04',
        category: 'tax',
        title: 'Segurança Social e Prestações Sociais',
        subItems: [
          {
            title: 'Acompanhamento de Processos junto da Segurança Social',
            description:
              'Apoio na preparação, submissão e acompanhamento de pedidos de prestações e outros procedimentos, incluindo:',
            bullets: [
              'Pensões de velhice e reforma;',
              'Pensões de sobrevivência;',
              'Pedidos de subsídio de desemprego e doença;',
              'Subsídios parentais e prestações de maternidade e paternidade;',
              'Abono de família e apoios familiares;',
              'Outras prestações e apoios sociais;',
              'Consulta e regularização da situação contributiva;',
              'Gestão de processos através da Segurança Social Direta;',
              'Acompanhamento de requerimentos, notificações e pedidos de documentação.',
            ],
          },
        ],
      },
      {
        id: 'imt-documentacao-automovel',
        number: '05',
        category: 'tax',
        title: 'IMT e Documentação Automóvel',
        subItems: [
          {
            title: 'Acompanhamento de Processos junto do IMT',
            description:
              'Apoio administrativo em procedimentos relacionados com cartas de condução e documentação automóvel:',
            bullets: [
              'Troca de cartas de condução estrangeiras por portuguesas;',
              'Alteração e atualização de dados relativos a títulos de condução;',
              'Averbamentos em cartas de condução;',
              'Emissão e renovação de títulos de condução;',
              'Outros procedimentos administrativos junto do IMT.',
            ],
          },
        ],
      },
      {
        id: 'registos-irn-documentacao-civil',
        number: '06',
        category: 'tax',
        title: 'Registos, IRN e Documentação Civil',
        subItems: [
          {
            title: 'Serviços junto do IRN – Instituto dos Registos e do Notariado',
            description:
              'Acompanhamento administrativo de procedimentos de registo civil e documentação oficial:',
            bullets: [
              'Registos de nascimento em Portugal;',
              'Registo automóvel;',
              'Transcrição de registos estrangeiros, quando aplicável;',
              'Pedidos de certidões de nascimento e outros documentos oficiais;',
              'Processos de nacionalidade portuguesa;',
              'Acompanhamento de procedimentos junto das Conservatórias.',
            ],
          },
        ],
      },
      {
        id: 'alojamento-local-turismo',
        number: '07',
        category: 'business',
        title: 'Alojamento Local (AL) e Atividade Turística',
        subItems: [
          {
            title: 'Apoio Administrativo ao Alojamento Local',
            tag: 'ALOJAMENTO',
            description:
              'Acompanhamento de proprietários e investidores portugueses e estrangeiros em procedimentos relacionados com Alojamento Local:',
            bullets: [
              'Registo de estabelecimentos de Alojamento Local;',
              'Preparação e organização documental;',
              'Alteração e atualização de registos;',
              'Acompanhamento junto das Câmaras Municipais;',
              'Comunicação de alterações e cessação de atividade;',
              'Apoio no cumprimento de obrigações administrativas;',
              'Acompanhamento de proprietários não residentes em Portugal.',
            ],
          },
        ],
      },
      {
        id: 'empresas-negocios',
        number: '08',
        category: 'business',
        title: 'Empresas e Negócios',
        subItems: [
          {
            title: 'Apoio à Constituição de Empresas',
            tag: 'CHAVE-NA-MÃO',
            description:
              'Acompanhamento administrativo na constituição de sociedades, organização documental, registo comercial e procedimentos necessários ao início de atividade.',
          },
          {
            title: 'Apoio Administrativo Continuado a Empresas',
            tag: 'CORPORATIVO',
            description:
              'Serviços de apoio administrativo, pontual ou continuado, para empresas, empresários, investidores e startups em Portugal.',
          },
          {
            title: 'Apoio a Empresas e Trabalhadores Estrangeiros',
            description:
              'Acompanhamento documental e administrativo na integração e contratação de trabalhadores estrangeiros, incluindo organização de documentação laboral e procedimentos de imigração.',
          },
          {
            title: 'RCBE',
          },
        ],
      },
      {
        id: 'contratos-documentacao-laboral',
        number: '09',
        category: 'business',
        title: 'Contratos e Documentação Laboral',
        subItems: [
          {
            title: 'Elaboração e Preparação de Contratos',
            description:
              'Apoio na preparação e organização documental de contratos e documentos de natureza laboral, comercial e particular, incluindo:',
            bullets: [
              'Contratos de trabalho;',
              'Contratos de prestação de serviços;',
              'Contratos de arrendamento;',
              'Contratos-promessa de compra e venda (CPCV);',
              'Outros contratos e documentos administrativos.',
            ],
          },
        ],
      },
      {
        id: 'traducao-apoio-linguistico',
        number: '10',
        category: 'documents',
        title: 'Serviços de Tradução e Apoio Linguístico',
        subItems: [
          {
            title: 'Traduções, Certificação e Acompanhamento Presencial',
            description:
              'Serviços de tradução e apoio linguístico para particulares, famílias e empresas, nacionais e internacionais:',
            bullets: [
              'Tradução de documentos pessoais, oficiais, jurídicos, administrativos e empresariais;',
              'Traduções certificadas, nos termos legalmente aplicáveis;',
              'Encaminhamento e acompanhamento de processos de certificação;',
              'Apoio linguístico presencial em reuniões e atendimentos;',
              'Acompanhamento junto de entidades públicas e privadas;',
              'Apoio linguístico em diligências judiciais e junto dos tribunais, nos termos legalmente permitidos;',
              'Apoio à comunicação entre cidadãos estrangeiros e instituições portuguesas.',
            ],
          },
        ],
      },
      {
        id: 'legalizacao-certificacao-documentos',
        number: '11',
        category: 'documents',
        title: 'Legalização e Certificação de Documentos',
        subItems: [
          {
            title: 'Legalização de Documentação Nacional e Internacional',
            description:
              'Acompanhamento de procedimentos de legalização, autenticação e formalização de documentos para utilização em Portugal e no estrangeiro:',
            bullets: [
              'Apostila da Haia;',
              'Legalização de documentos nacionais e estrangeiros;',
              'Reconhecimento e certificação de assinaturas;',
              'Autenticação de documentos e cópias;',
              'Certificação de traduções;',
              'Preparação documental para embaixadas e consulados;',
              'Encaminhamento junto de notários, Conservatórias e entidades competentes;',
              'Documentação para processos de imigração, vistos, nacionalidade e registos civis.',
            ],
          },
        ],
      },
    ],
  },

  en: {
    kicker: 'Personal Support · Portugal',
    heading: 'Legal and Administrative Services',
    subtitle:
      'Tailored solutions for individuals, families, professionals, and businesses in Portugal.',
    intro:
      'We provide specialized legal-administrative, immigration, and relocation support, with personalized guidance before public and private entities in Portugal.',
    categories: {
      all: 'All Services',
      residency: 'Advisory & Immigration',
      tax: 'Tax, Social, IMT & IRN',
      business: 'AL, Business & Contracts',
      documents: 'Translations & Legalization',
    },
    inquireCta: 'Inquire about service',
    bottomPrompt: 'Need guidance identifying the right administrative path for your case?',
    bottomCta: 'Book a Consultation',
    items: [
      {
        id: 'apoio-juridico-administrativo',
        number: '01',
        category: 'residency',
        title: 'Legal-Administrative Support',
        subItems: [
          {
            title: 'Initial Consultation and Case Analysis',
            tag: 'MOST REQUESTED',
            description:
              'In-person consultations at our Faro office or by video call to assess your situation, identify needs, and define the best steps forward.',
          },
          {
            title: 'Representation and Follow-Up before Public Authorities',
            description:
              'Preparation, submission, and follow-up of administrative procedures before AIMA, Finanças, Social Security, IMT, IRN, Municipal Councils, Civil Registries, and other competent authorities.',
          },
        ],
      },
      {
        id: 'imigracao-vistos-nacionalidade',
        number: '02',
        category: 'residency',
        title: 'Immigration, Visas and Nationality',
        subItems: [
          {
            title: 'Residence Permits',
            tag: 'ESSENTIAL',
            description:
              'Document preparation and follow-up for initial applications, renewals, and other procedures related to legal residency in Portugal before AIMA.',
          },
          {
            title: 'Relocation to Portugal',
            tag: 'INTERNATIONAL',
            description:
              'Personalized support for foreign citizens, families, retirees, investors, digital nomads, and professionals relocating to Portugal.',
          },
          {
            title: 'Portuguese Nationality',
            tag: 'NATIONALITY',
            description:
              'Preliminary eligibility review, document organization, and administrative follow-up for Portuguese citizenship applications.',
          },
          {
            title: 'Consular Visa File Preparation',
            tag: 'CONSULAR',
            description:
              'Preparation and organization of documentation for D1, D2, D3, D4, D7, and D8 visas, as well as accompanying family and family reunification visas.',
          },
        ],
      },
      {
        id: 'fiscalidade-autoridade-tributaria',
        number: '03',
        category: 'tax',
        title: 'Taxation and Tax Authority',
        subItems: [
          {
            title: 'Tax Procedure Support',
            description:
              'Administrative assistance before the Portuguese Tax and Customs Authority (Finanças), including:',
            bullets: [
              'Updating tax records and fiscal address;',
              'Tax compliance support for residents and non-residents;',
              'Personal income tax (IRS) and filing obligations support;',
              'Opening, amending, and closing self-employed activity;',
              'Issuing and managing green receipts (recibos verdes);',
              'Submission and tracking of quarterly declarations;',
              'Follow-up on tax notices and ongoing tax files.',
            ],
          },
        ],
      },
      {
        id: 'seguranca-social-prestacoes',
        number: '04',
        category: 'tax',
        title: 'Social Security and Social Benefits',
        subItems: [
          {
            title: 'Social Security Case Support',
            description:
              'Assistance with preparing, filing, and tracking benefit claims and other procedures, including:',
            bullets: [
              'Old-age and retirement pensions;',
              'Survivor pensions;',
              'Unemployment and sickness benefit applications;',
              'Parental, maternity, and paternity benefits;',
              'Family allowance and family support benefits;',
              'Other social benefits and allowances;',
              'Contribution record verification and regularization;',
              'Case management via Segurança Social Direta;',
              'Follow-up on petitions, notifications, and document requests.',
            ],
          },
        ],
      },
      {
        id: 'imt-documentacao-automovel',
        number: '05',
        category: 'tax',
        title: 'IMT and Vehicle Documentation',
        subItems: [
          {
            title: 'IMT Case Support',
            description:
              'Administrative assistance for driving licenses and vehicle documentation procedures:',
            bullets: [
              'Exchanging foreign driving licenses for Portuguese licenses;',
              'Amending and updating driving license records;',
              'Endorsements and annotations on driving licenses;',
              'Issuance and renewal of driving licenses;',
              'Other administrative procedures before the IMT.',
            ],
          },
        ],
      },
      {
        id: 'registos-irn-documentacao-civil',
        number: '06',
        category: 'tax',
        title: 'Registries, IRN and Civil Documentation',
        subItems: [
          {
            title: 'Services before IRN – Institute of Registries and Notary',
            description:
              'Administrative follow-up for civil registration and official documentation procedures:',
            bullets: [
              'Birth registrations in Portugal;',
              'Vehicle registration;',
              'Transcription of foreign civil records, where applicable;',
              'Requests for birth certificates and other official records;',
              'Portuguese nationality procedures;',
              'Follow-up of proceedings before Civil Registry Offices (Conservatórias).',
            ],
          },
        ],
      },
      {
        id: 'alojamento-local-turismo',
        number: '07',
        category: 'business',
        title: 'Local Lodging (AL) and Tourism Activity',
        subItems: [
          {
            title: 'Administrative Support for Local Lodging (AL)',
            tag: 'HOSPITALITY',
            description:
              'Support for Portuguese and international property owners and investors in Local Lodging (Alojamento Local) procedures:',
            bullets: [
              'Registration of Local Lodging (AL) establishments;',
              'Document preparation and organization;',
              'Updating and amending existing registrations;',
              'Coordination with Municipal Councils (Câmaras Municipais);',
              'Reporting modifications and cessation of activity;',
              'Support with ongoing administrative compliance;',
              'Dedicated guidance for non-resident property owners in Portugal.',
            ],
          },
        ],
      },
      {
        id: 'empresas-negocios',
        number: '08',
        category: 'business',
        title: 'Companies and Business',
        subItems: [
          {
            title: 'Company Formation Support',
            tag: 'TURNKEY',
            description:
              'Administrative guidance for incorporating companies, organizing documentation, commercial registration, and launch procedures.',
          },
          {
            title: 'Ongoing Corporate Administrative Support',
            tag: 'CORPORATE',
            description:
              'One-off or continuous administrative support services for companies, entrepreneurs, investors, and startups in Portugal.',
          },
          {
            title: 'Support for Companies and Foreign Workers',
            description:
              'Document and administrative support for hiring and onboarding foreign employees, including labor documentation and immigration procedures.',
          },
          {
            title: 'RCBE',
          },
        ],
      },
      {
        id: 'contratos-documentacao-laboral',
        number: '09',
        category: 'business',
        title: 'Contracts and Labor Documentation',
        subItems: [
          {
            title: 'Drafting and Preparation of Contracts',
            description:
              'Assistance in preparing and organizing labor, commercial, and private contracts and administrative documents, including:',
            bullets: [
              'Employment contracts;',
              'Service provision agreements;',
              'Lease and rental agreements;',
              'Promissory purchase and sale agreements (CPCV);',
              'Other contracts and administrative documents.',
            ],
          },
        ],
      },
      {
        id: 'traducao-apoio-linguistico',
        number: '10',
        category: 'documents',
        title: 'Translation Services and Language Support',
        subItems: [
          {
            title: 'Translations, Certification and In-Person Support',
            description:
              'Translation and language assistance for individuals, families, and businesses, both domestic and international:',
            bullets: [
              'Translation of personal, official, legal, administrative, and corporate documents;',
              'Certified translations in accordance with applicable legal requirements;',
              'Coordination and follow-up of certification processes;',
              'In-person linguistic support during meetings and appointments;',
              'Accompaniment before public and private institutions;',
              'Language assistance in court proceedings and judicial appointments, where legally permitted;',
              'Communication support between foreign citizens and Portuguese institutions.',
            ],
          },
        ],
      },
      {
        id: 'legalizacao-certificacao-documentos',
        number: '11',
        category: 'documents',
        title: 'Document Legalization and Certification',
        subItems: [
          {
            title: 'Legalization of National and International Documents',
            description:
              'Guidance through legalization, authentication, and formalization of documents for use in Portugal and abroad:',
            bullets: [
              'Hague Apostille;',
              'Legalization of national and foreign documents;',
              'Signature recognition and certification;',
              'Authentication of documents and copies;',
              'Certification of translations;',
              'Document preparation for embassies and consulates;',
              'Referral and coordination with notaries, Conservatórias, and competent authorities;',
              'Documentation for immigration, visas, nationality, and civil registry processes.',
            ],
          },
        ],
      },
    ],
  },

  ru: {
    kicker: 'Персональная поддержка · Португалия',
    heading: 'Юридические и административные услуги',
    subtitle:
      'Индивидуальные решения для частных лиц, семей, специалистов и компаний в Португалии.',
    intro:
      'Мы предоставляем специализированные услуги юридико-административного сопровождения, иммиграции и релокации с персональной поддержкой в государственных и частных органах Португалии.',
    categories: {
      all: 'Все услуги',
      residency: 'Поддержка и иммиграция',
      tax: 'Налоги, SS, IMT и IRN',
      business: 'AL, бизнес и договоры',
      documents: 'Переводы и легализация',
    },
    inquireCta: 'Уточнить по услуге',
    bottomPrompt: 'Нужна помощь в выборе оптимального административного маршрута для вашего случая?',
    bottomCta: 'Записаться на консультацию',
    items: [
      {
        id: 'apoio-juridico-administrativo',
        number: '01',
        category: 'residency',
        title: 'Юридико-административная поддержка',
        subItems: [
          {
            title: 'Первичная консультация и анализ дела',
            tag: 'ПОПУЛЯРНОЕ',
            description:
              'Очные консультации в офисе в Фару или по видеосвязи для анализа вашей ситуации, определения потребностей и выработки оптимального плана действий.',
          },
          {
            title: 'Представительство и сопровождение в государственных органах',
            description:
              'Подготовка, подача и ведение административных процедур в AIMA, Finanças, Segurança Social, IMT, IRN, муниципалитетах (Câmaras Municipais), органах ЗАГС и реестрах (Conservatórias) и других компетентных учреждениях.',
          },
        ],
      },
      {
        id: 'imigracao-vistos-nacionalidade',
        number: '02',
        category: 'residency',
        title: 'Иммиграция, визы и гражданство',
        subItems: [
          {
            title: 'Виды на жительство',
            tag: 'БАЗОВОЕ',
            description:
              'Подготовка документов и сопровождение при подаче заявлений, продлении и других процедурах, связанных с легальным проживанием в Португалии, в AIMA.',
          },
          {
            title: 'Релокация в Португалию',
            tag: 'МЕЖДУНАРОДНОЕ',
            description:
              'Персональное сопровождение иностранных граждан, семей, пенсионеров, инвесторов, цифровых кочевников и специалистов, планирующих переезд в Португалию.',
          },
          {
            title: 'Гражданство Португалии',
            tag: 'ГРАЖДАНСТВО',
            description:
              'Предварительная оценка оснований, организация пакета документов и административное сопровождение процедур получения португальского гражданства.',
          },
          {
            title: 'Подготовка досье на консульские визы',
            tag: 'КОНСУЛЬСКОЕ',
            description:
              'Подготовка и структурирование документов на визы D1, D2, D3, D4, D7 и D8, а также визы сопровождения и воссоединения семьи.',
          },
        ],
      },
      {
        id: 'fiscalidade-autoridade-tributaria',
        number: '03',
        category: 'tax',
        title: 'Налогообложение и налоговая служба',
        subItems: [
          {
            title: 'Сопровождение налоговых процедур',
            description:
              'Административная поддержка в Налоговой и таможенной службе (Finanças), включая:',
            bullets: [
              'Обновление персональных данных и налогового адреса;',
              'Налоговое сопровождение резидентов и нерезидентов;',
              'Помощь с декларациями IRS и отчётными обязательствами;',
              'Открытие, изменение и закрытие профессиональной деятельности;',
              'Выставление и ведение recibos verdes;',
              'Подача и контроль квартальных деклараций;',
              'Сопровождение налоговых уведомлений и процессов.',
            ],
          },
        ],
      },
      {
        id: 'seguranca-social-prestacoes',
        number: '04',
        category: 'tax',
        title: 'Социальное страхование и пособия',
        subItems: [
          {
            title: 'Сопровождение дел в Segurança Social',
            description:
              'Помощь в подготовке, подаче и отслеживании заявлений на пособия и другие процедуры, включая:',
            bullets: [
              'Пенсии по старости и выслуге лет;',
              'Пенсии по потере кормильца;',
              'Заявления на пособия по безработице и болезни;',
              'Родительские пособия, выплаты по материнству и отцовству;',
              'Семейные пособия (abono de família) и меры поддержки семьи;',
              'Иные социальные выплаты и пособия;',
              'Проверка и урегулирование статуса взносов;',
              'Ведение дел через портал Segurança Social Direta;',
              'Сопровождение заявлений, уведомлений и запросов документов.',
            ],
          },
        ],
      },
      {
        id: 'imt-documentacao-automovel',
        number: '05',
        category: 'tax',
        title: 'IMT и автомобильная документация',
        subItems: [
          {
            title: 'Сопровождение процедур в IMT',
            description:
              'Административная помощь по вопросам водительских удостоверений и автомобильной документации:',
            bullets: [
              'Обмен иностранных водительских прав на португальские;',
              'Изменение и обновление данных водительского удостоверения;',
              'Внесение отметок (averbamentos) в водительские права;',
              'Выдача и продление водительских удостоверений;',
              'Другие административные процедуры в IMT.',
            ],
          },
        ],
      },
      {
        id: 'registos-irn-documentacao-civil',
        number: '06',
        category: 'tax',
        title: 'Реестры, IRN и гражданская документация',
        subItems: [
          {
            title: 'Услуги в IRN – Институте реестров и нотариата',
            description:
              'Административное сопровождение актов гражданского состояния и официальных документов:',
            bullets: [
              'Регистрация рождения в Португалии;',
              'Регистрация транспортных средств;',
              'Транскрипция иностранных актов гражданского состояния, если применимо;',
              'Получение свидетельств о рождении и иных официальных справок;',
              'Процедуры получения гражданства Португалии;',
              'Сопровождение дел в Conservatórias.',
            ],
          },
        ],
      },
      {
        id: 'alojamento-local-turismo',
        number: '07',
        category: 'business',
        title: 'Alojamento Local (AL) и туристическая деятельность',
        subItems: [
          {
            title: 'Административная поддержка по Alojamento Local',
            tag: 'ALOJAMENTO',
            description:
              'Сопровождение португальских и иностранных собственников и инвесторов по вопросам Alojamento Local:',
            bullets: [
              'Регистрация объектов Alojamento Local;',
              'Подготовка и систематизация документации;',
              'Изменение и актуализация регистрационных данных;',
              'Взаимодействие с муниципалитетами (Câmaras Municipais);',
              'Уведомление об изменениях и прекращении деятельности;',
              'Помощь в соблюдении административных требований;',
              'Сопровождение собственников-нерезидентов в Португалии.',
            ],
          },
        ],
      },
      {
        id: 'empresas-negocios',
        number: '08',
        category: 'business',
        title: 'Компании и бизнес',
        subItems: [
          {
            title: 'Поддержка при открытии компаний',
            tag: 'ПОД КЛЮЧ',
            description:
              'Административное сопровождение регистрации компаний, подготовка документов, коммерческий реестр и процедуры запуска деятельности.',
          },
          {
            title: 'Постоянная административная поддержка бизнеса',
            tag: 'КОРПОРАТИВНОЕ',
            description:
              'Разовые и постоянные услуги административного сопровождения для компаний, предпринимателей, инвесторов и стартапов в Португалии.',
          },
          {
            title: 'Поддержка компаний и иностранных сотрудников',
            description:
              'Документальное и административное сопровождение при найме и интеграции иностранных работников, включая трудовые документы и иммиграционные процедуры.',
          },
          {
            title: 'RCBE',
          },
        ],
      },
      {
        id: 'contratos-documentacao-laboral',
        number: '09',
        category: 'business',
        title: 'Договоры и трудовая документация',
        subItems: [
          {
            title: 'Подготовка и оформление договоров',
            description:
              'Помощь в подготовке и документальном оформлении трудовых, коммерческих и частных договоров, включая:',
            bullets: [
              'Трудовые договоры;',
              'Договоры оказания услуг;',
              'Договоры аренды;',
              'Предварительные договоры купли-продажи (CPCV);',
              'Иные договоры и административные документы.',
            ],
          },
        ],
      },
      {
        id: 'traducao-apoio-linguistico',
        number: '10',
        category: 'documents',
        title: 'Услуги перевода и языковая поддержка',
        subItems: [
          {
            title: 'Переводы, заверение и личное сопровождение',
            description:
              'Услуги перевода и языковой поддержки для частных лиц, семей и компаний — национальных и международных:',
            bullets: [
              'Перевод личных, официальных, юридических, административных и корпоративных документов;',
              'Заверенные переводы в соответствии с законодательными требованиями;',
              'Организация и сопровождение процедур сертификации;',
              'Очная языковая поддержка на встречах и приёмах;',
              'Сопровождение в государственных и частных организациях;',
              'Языковая помощь на судебных заседаниях и в судах в рамках закона;',
              'Помощь в коммуникации между иностранными гражданами и португальскими учреждениями.',
            ],
          },
        ],
      },
      {
        id: 'legalizacao-certificacao-documentos',
        number: '11',
        category: 'documents',
        title: 'Легализация и заверение документов',
        subItems: [
          {
            title: 'Легализация национальных и иностранных документов',
            description:
              'Сопровождение процедур легализации, заверения и оформления документов для использования в Португалии и за рубежом:',
            bullets: [
              'Апостиль Гаагской конвенции;',
              'Легализация португальских и иностранных документов;',
              'Удостоверение и заверение подписей;',
              'Заверение документов и копий;',
              'Сертификация переводов;',
              'Подготовка документов для посольств и консульств;',
              'Взаимодействие с нотариусами, Conservatórias и компетентными органами;',
              'Документация для иммиграции, виз, гражданства и актов гражданского состояния.',
            ],
          },
        ],
      },
    ],
  },

  uk: {
    kicker: 'Персональна підтримка · Португалія',
    heading: 'Юридичні та адміністративні послуги',
    subtitle:
      'Персоналізовані рішення для приватних осіб, сімей, фахівців і компаній у Португалії.',
    intro:
      'Ми надаємо спеціалізовані послуги юридично-адміністративного супроводу, імміграції та релокації з індивідуальною підтримкою в державних і приватних установах Португалії.',
    categories: {
      all: 'Усі послуги',
      residency: 'Підтримка та імміграція',
      tax: 'Податки, SS, IMT та IRN',
      business: 'AL, бізнес і договори',
      documents: 'Переклади та легалізація',
    },
    inquireCta: 'Запитати про послугу',
    bottomPrompt: 'Потрібна допомога, щоб визначити найкращий адміністративний шлях для вашої справи?',
    bottomCta: 'Записатися на консультацію',
    items: [
      {
        id: 'apoio-juridico-administrativo',
        number: '01',
        category: 'residency',
        title: 'Юридично-адміністративна підтримка',
        subItems: [
          {
            title: 'Первинна консультація та аналіз справи',
            tag: 'НАЙПОПУЛЯРНІШЕ',
            description:
              'Очні консультації в офісі у Фару або по відеозв’язку для аналізу кожної ситуації, визначення потреб і планування найкращих етапів супроводу.',
          },
          {
            title: 'Представництво та супровід у державних органах',
            description:
              'Підготовка, подання та супровід адміністративних процедур у AIMA, Finanças, Segurança Social, IMT, IRN, муніципалітетах (Câmaras Municipais), органах реєстрації (Conservatórias) та інших компетентних установах.',
          },
        ],
      },
      {
        id: 'imigracao-vistos-nacionalidade',
        number: '02',
        category: 'residency',
        title: 'Імміграція, візи та громадянство',
        subItems: [
          {
            title: 'Дозволи на проживання',
            tag: 'ОСНОВНЕ',
            description:
              'Підготовка документів і супровід заяв, подовжень та інших процедур, пов’язаних із легальним проживанням у Португалії, в AIMA.',
          },
          {
            title: 'Релокація до Португалії',
            tag: 'МІЖНАРОДНЕ',
            description:
              'Персональний супровід іноземних громадян, сімей, пенсіонерів, інвесторів, цифрових кочівників і фахівців, які планують переїзд до Португалії.',
          },
          {
            title: 'Громадянство Португалії',
            tag: 'ГРОМАДЯНСТВО',
            description:
              'Попередня оцінка підстав, організація документів та адміністративний супровід процесів отримання португальського громадянства.',
          },
          {
            title: 'Підготовка документів на консульські візи',
            tag: 'КОНСУЛЬСЬКЕ',
            description:
              'Підготовка та організація документації для віз D1, D2, D3, D4, D7 і D8, а також віз супроводу й возз’єднання сім’ї.',
          },
        ],
      },
      {
        id: 'fiscalidade-autoridade-tributaria',
        number: '03',
        category: 'tax',
        title: 'Оподаткування та податкова служба',
        subItems: [
          {
            title: 'Супровід податкових процедур',
            description:
              'Адміністративна підтримка у Податковій та митній службі (Finanças), зокрема:',
            bullets: [
              'Оновлення даних і податкової адреси;',
              'Податковий супровід резидентів і нерезидентів;',
              'Допомога з IRS та деклараційними зобов’язаннями;',
              'Відкриття, зміна та припинення професійної діяльності;',
              'Оформлення та ведення recibos verdes;',
              'Подання та супровід квартальних декларацій;',
              'Супровід повідомлень і податкових проваджень.',
            ],
          },
        ],
      },
      {
        id: 'seguranca-social-prestacoes',
        number: '04',
        category: 'tax',
        title: 'Соціальне страхування та виплати',
        subItems: [
          {
            title: 'Супровід справ у Segurança Social',
            description:
              'Допомога в підготовці, поданні та супроводі заяв на соціальні виплати й інші процедури, зокрема:',
            bullets: [
              'Пенсії за віком та пенсійне забезпечення;',
              'Пенсії у зв’язку з втратою годувальника;',
              'Заяви на допомогу по безробіттю та тимчасовій непрацездатності;',
              'Батьківські допомоги, виплати по материнству та батьківству;',
              'Сімейна допомога (abono de família) та підтримка сімей;',
              'Інші соціальні виплати та допомоги;',
              'Перевірка та врегулювання статусу внесків;',
              'Ведення справ через Segurança Social Direta;',
              'Супровід запитів, повідомлень і подання документів.',
            ],
          },
        ],
      },
      {
        id: 'imt-documentacao-automovel',
        number: '05',
        category: 'tax',
        title: 'IMT та автомобільна документація',
        subItems: [
          {
            title: 'Супровід процесів у IMT',
            description:
              'Адміністративна підтримка у процедурах щодо посвідчень водія та автомобільної документації:',
            bullets: [
              'Обмін іноземних посвідчень водія на португальські;',
              'Зміна та оновлення даних у водійських документах;',
              'Внесення відміток (averbamentos) до посвідчення водія;',
              'Видача та подовження посвідчень водія;',
              'Інші адміністративні процедури в IMT.',
            ],
          },
        ],
      },
      {
        id: 'registos-irn-documentacao-civil',
        number: '06',
        category: 'tax',
        title: 'Реєстри, IRN та цивільна документація',
        subItems: [
          {
            title: 'Послуги в IRN – Інституті реєстрів і нотаріату',
            description:
              'Адміністративний супровід процедур цивільної реєстрації та офіційних документів:',
            bullets: [
              'Реєстрація народження в Португалії;',
              'Реєстрація автомобілів;',
              'Транскрипція іноземних записів, коли це застосовно;',
              'Запити на свідоцтва про народження та інші офіційні документи;',
              'Процедури набуття громадянства Португалії;',
              'Супровід процедур у Conservatórias.',
            ],
          },
        ],
      },
      {
        id: 'alojamento-local-turismo',
        number: '07',
        category: 'business',
        title: 'Alojamento Local (AL) та туристична діяльність',
        subItems: [
          {
            title: 'Адміністративна підтримка Alojamento Local',
            tag: 'ALOJAMENTO',
            description:
              'Супровід португальських та іноземних власників і інвесторів у процедурах, пов’язаних із Alojamento Local:',
            bullets: [
              'Реєстрація об’єктів Alojamento Local;',
              'Підготовка та організація документації;',
              'Зміна та оновлення реєстраційних даних;',
              'Супровід у муніципалітетах (Câmaras Municipais);',
              'Повідомлення про зміни та припинення діяльності;',
              'Допомога у виконанні адміністративних зобов’язань;',
              'Супровід власників-нерезидентів у Португалії.',
            ],
          },
        ],
      },
      {
        id: 'empresas-negocios',
        number: '08',
        category: 'business',
        title: 'Компанії та бізнес',
        subItems: [
          {
            title: 'Підтримка у створенні компаній',
            tag: 'ПІД КЛЮЧ',
            description:
              'Адміністративний супровід реєстрації товариств, організація документів, комерційний реєстр і процедури початку діяльності.',
          },
          {
            title: 'Постійна адміністративна підтримка бізнесу',
            tag: 'КОРПОРАТИВНЕ',
            description:
              'Разові або постійні послуги адміністративного супроводу для компаній, підприємців, інвесторів і стартапів у Португалії.',
          },
          {
            title: 'Підтримка компаній та іноземних працівників',
            description:
              'Документальний та адміністративний супровід інтеграції й працевлаштування іноземних працівників, включно з трудовою документацією та імміграційними процедурами.',
          },
          {
            title: 'RCBE',
          },
        ],
      },
      {
        id: 'contratos-documentacao-laboral',
        number: '09',
        category: 'business',
        title: 'Договори та трудова документація',
        subItems: [
          {
            title: 'Складання та підготовка договорів',
            description:
              'Допомога в підготовці та документальній організації трудових, комерційних і приватних договорів, зокрема:',
            bullets: [
              'Трудові договори;',
              'Договори про надання послуг;',
              'Договори оренди;',
              'Попередні договори купівлі-продажу (CPCV);',
              'Інші договори та адміністративні документи.',
            ],
          },
        ],
      },
      {
        id: 'traducao-apoio-linguistico',
        number: '10',
        category: 'documents',
        title: 'Послуги перекладу та мовна підтримка',
        subItems: [
          {
            title: 'Переклади, засвідчення та особистий супровід',
            description:
              'Послуги перекладу та мовної підтримки для приватних осіб, сімей і компаній — національних та міжнародних:',
            bullets: [
              'Переклад особистих, офіційних, юридичних, адміністративних і корпоративних документів;',
              'Засвідчені переклади відповідно до чинних правових вимог;',
              'Координація та супровід процедур сертифікації;',
              'Очна мовна підтримка на зустрічах і прийомах;',
              'Супровід у державних і приватних установах;',
              'Мовна підтримка в судових засіданнях і судах у межах, дозволених законом;',
              'Сприяння комунікації між іноземними громадянами та португальськими установами.',
            ],
          },
        ],
      },
      {
        id: 'legalizacao-certificacao-documentos',
        number: '11',
        category: 'documents',
        title: 'Легалізація та засвідчення документів',
        subItems: [
          {
            title: 'Легалізація національних і міжнародних документів',
            description:
              'Супровід процедур легалізації, автентифікації та оформлення документів для використання в Португалії та за кордоном:',
            bullets: [
              'Апостиль Гаазької конвенції;',
              'Легалізація національних та іноземних документів;',
              'Засвідчення підписів;',
              'Автентифікація документів і копій;',
              'Засвідчення перекладів;',
              'Підготовка документів для посольств і консульств;',
              'Взаємодія з нотаріусами, Conservatórias та компетентними органами;',
              'Документація для процесів імміграції, віз, громадянства та цивільних реєстрів.',
            ],
          },
        ],
      },
    ],
  },
};
