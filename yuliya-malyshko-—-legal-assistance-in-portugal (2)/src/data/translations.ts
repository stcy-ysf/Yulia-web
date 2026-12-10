import type {
  LanguageCode,
  ReviewItem,
  SectionId,
  SpokenLanguageEntry,
} from '../types/site';
import type { ValidationMessages } from '../utils/validation';
import {
  SERVICES_TRANSLATIONS,
  type ServicesSectionTranslations,
} from './servicesData';

export interface SiteTranslations {
  brandName: string;
  brandSubtitle: string;
  nav: Record<SectionId, string>;
  languageSelectorLabel: string;
  mobileMenuOpen: string;
  mobileMenuClose: string;
  hero: {
    sloganLine1: string;
    sloganLine2: string;
    cta: string;
    portraitAlt: string;
  };
  home: {
    kicker: string;
    title: string;
    subtitle: string;
    aboutCard: {
      kicker: string;
      heading: string;
      role: string;
      paragraphs: string[];
      experienceValue: string;
      experienceLabel: string;
      filesValue: string;
      filesLabel: string;
    };
    approachCard: {
      kicker: string;
      heading: string;
      body: string;
      cta: string;
    };
    languagesBox: {
      kicker: string;
      heading: string;
      description: string;
      items: SpokenLanguageEntry[];
    };
  };
  services: ServicesSectionTranslations;
  reviews: {
    kicker: string;
    heading: string;
    subtitle: string;
    verifiedBadge: string;
    prevLabel: string;
    nextLabel: string;
    goToReviewLabel: string;
    items: ReviewItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    officeInfoHeading: string;
    locationLabel: string;
    locationLine1: string;
    locationLine2: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    whatsappCta: string;
    mapOfficeTitle: string;
    mapOfficeSubtitle: string;
    viewOnGoogleMaps: string;
    formHeading: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      generalSubject: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      successHeading: string;
      successBody: string;
      submittedSubjectLabel: string;
      sendAnother: string;
    };
    validation: ValidationMessages;
  };
  footer: {
    copyright: string;
    contactLink: string;
  };
}

export const LANGUAGE_LABELS: Record<LanguageCode, { short: string; full: string }> = {
  en: { short: 'EN', full: 'English' },
  pt: { short: 'PT', full: 'Português' },
  ru: { short: 'RU', full: 'Русский' },
  uk: { short: 'UK', full: 'Українська' },
};

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en: {
    brandName: 'Yuliya Malyshko',
    brandSubtitle: 'Legal Assistance · Portugal',
    nav: {
      home: 'Home',
      services: 'Legal Services',
      reviews: 'Reviews',
      contact: 'Contact',
    },
    languageSelectorLabel: 'Select language',
    mobileMenuOpen: 'Open navigation menu',
    mobileMenuClose: 'Close navigation menu',
    hero: {
      sloganLine1: 'We Turn Bureaucracy',
      sloganLine2: 'Into Peace of Mind',
      cta: 'Book a Consultation',
      portraitAlt: 'Studio portrait of Yuliya Malyshko, Senior Legal Assistant in Portugal',
    },
    home: {
      kicker: 'Professional Background',
      title: 'Dedicated Legal Assistance in Portugal',
      subtitle:
        'Technical rigor, efficiency and close personal dedication for your relocation and administrative needs.',
      aboutCard: {
        kicker: 'About Me',
        heading: 'Yuliya Malyshko',
        role: 'Legal Assistance & Relocation · Faro, Portugal',
        paragraphs: [
          'My office provides personalized, rigorous, and transparent guidance across immigration processes, visa applications, residence permits, document regularization, and a wide range of administrative procedures in Portugal.',
          'I offer specialized support in preparing, organizing, and managing files before Portugal’s principal public authorities, including AIMA (Agency for Integration, Migration and Asylum), the Tax and Customs Authority (Finanças), Social Security, the Institute for Mobility and Transport (IMT), and the Institute of Registries and Notary (IRN), among other Public Administration bodies.',
          'Services also cover tax and administrative matters, vehicle documentation, driving licenses, civil registries and notarial acts, as well as document translation and certified translation services in full compliance with applicable legal requirements.',
          'Every file is handled with professionalism, confidentiality, and close attention to detail, ensuring individualized support designed to simplify bureaucratic procedures and facilitate your personal and professional integration in Portugal.',
        ],
        experienceValue: '8+',
        experienceLabel: 'Years of experience',
        filesValue: '980+',
        filesLabel: 'Files prepared',
      },
      approachCard: {
        kicker: 'Our Approach',
        heading: 'Support at every step',
        body: 'Assistance with visa applications, residence permits, tax registration and administrative procedures involving AIMA, Finanças and Social Security.',
        cta: 'Explore services',
      },
      languagesBox: {
        kicker: 'Communication',
        heading: 'We speak your language',
        description:
          'Discuss your situation in the language you feel most comfortable with.',
        items: [
          { code: 'en', name: 'English', nativeName: 'English', level: 'Fluent' },
          { code: 'ru', name: 'Russian', nativeName: 'Русский', level: 'Native' },
          { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', level: 'Native' },
          { code: 'pt', name: 'Portuguese', nativeName: 'Português', level: 'Fluent' },
        ],
      },
    },
    services: SERVICES_TRANSLATIONS.en,
    reviews: {
      kicker: 'Client Voices',
      heading: 'Reviews',
      subtitle: 'A space for experiences shared by clients.',
      verifiedBadge: 'Verified Client',
      prevLabel: 'Previous review',
      nextLabel: 'Next review',
      goToReviewLabel: 'View review',
      items: [
        {
          id: 'michal',
          quote:
            'In 2016, I turned to Yuliya for assistance in obtaining residency in Portugal. The entire process went smoothly and professionally, and thanks to her support I received a positive decision—and now, years later, I have just received Portuguese citizenship, which is an especially meaningful milestone for me and a wonderful culmination of this entire journey.\n\nI am very satisfied with our cooperation and wholeheartedly recommend working with Yuliya to anyone who needs professional support with legalizing their stay in Portugal.',
          author: 'Michał Rokicki',
          role: 'Residency & Citizenship Client',
          location: 'Portugal',
          service: 'Residency & Citizenship',
          originalLanguage: 'Review in Polish',
          initials: 'MR',
        },
        {
          id: 'residency-uk',
          quote:
            'I would like to sincerely thank you for your professionalism, promptness, and support at every stage of obtaining my residency. All legal matters, translations, and required procedures were organized efficiently and to the highest standard.\n\nI especially appreciate the attention to detail and willingness to help and answer every question. Throughout the entire process, I felt calm and in reliable hands.\n\nThis is truly a case where it is better not to spend your own nerves, time, and energy, but to trust competent professionals who know their craft.\n\nI wholeheartedly recommend your services! Once again, thank you so much for your professional work!',
          author: 'Private Client',
          role: 'Residence Permit Applicant',
          location: 'Portugal',
          service: 'Residency & Translations',
          originalLanguage: 'Review in Ukrainian',
          initials: 'PC',
        },
        {
          id: 'legal-pt',
          quote:
            'We strongly recommend Yuliya Malyshko’s services. Her attention to detail and deep knowledge of the subject contribute significantly to her clients’ satisfaction. Excellent work, Yuliya!',
          author: 'Private Client',
          role: 'Legal Advisory Client',
          location: 'Portugal',
          service: 'Legal & Administrative Support',
          originalLanguage: 'Review in Portuguese',
          initials: 'PC',
        },
        {
          id: 'translation-en',
          quote:
            'Working with Yuliya was a great experience. She translated my documents quickly, accurately, and professionally. I truly appreciated her attention to detail, reliability, and friendly approach. Highly recommended!',
          author: 'Private Client',
          role: 'Document Translation Client',
          location: 'Portugal',
          service: 'Document Translation',
          originalLanguage: 'Review in English',
          initials: 'PC',
        },
      ],
    },
    contact: {
      kicker: 'Get in Touch',
      heading: 'Contact',
      subtitle: 'Tell us a little about your situation and the support you need.',
      officeInfoHeading: 'Office Information',
      locationLabel: 'Location in Portugal',
      locationLine1: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Portugal',
      locationLine2: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Algarve, Portugal',
      phoneLabel: 'Direct Phone & WhatsApp',
      phone: '+351 937 308 447',
      emailLabel: 'Contact Email',
      emailValue: 'contacto@yuliyamalyshko-legal.com',
      hoursLabel: 'Working Hours',
      hoursValue: 'Monday to Friday: 09:00 – 18:00 (Lisbon Time)',
      whatsappCta: 'WhatsApp',
      mapOfficeTitle: 'Faro Office (Algarve)',
      mapOfficeSubtitle: 'Avenida 5 de Outubro, n.º 17 · Faro',
      viewOnGoogleMaps: 'View on Google Maps',
      formHeading: 'Send an Inquiry',
      form: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        subject: 'Subject',
        subjectPlaceholder: 'e.g. D7 Visa, NIF Registration, AIMA Renewal',
        generalSubject: 'General Relocation Consultation',
        message: 'Message',
        messagePlaceholder:
          'Share a brief overview of your visa, residency, tax, or administrative inquiry...',
        submit: 'Send Inquiry',
        successHeading: 'Inquiry Received',
        successBody:
          'Thank you for reaching out. Your message has been recorded and our office in Faro will respond within one business day.',
        submittedSubjectLabel: 'Subject',
        sendAnother: 'Send Another Inquiry',
      },
      validation: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please share a brief description of your inquiry.',
        messageTooShort: 'Please include at least 10 characters so we can prepare a helpful reply.',
      },
    },
    footer: {
      copyright: '© 2026 Yuliya Malyshko · Portugal',
      contactLink: 'Contact',
    },
  },

  pt: {
    brandName: 'Yuliya Malyshko',
    brandSubtitle: 'Assistência Jurídica · Portugal',
    nav: {
      home: 'Início',
      services: 'Serviços Jurídicos',
      reviews: 'Avaliações',
      contact: 'Contacto',
    },
    languageSelectorLabel: 'Selecionar idioma',
    mobileMenuOpen: 'Abrir menu de navegação',
    mobileMenuClose: 'Fechar menu de navegação',
    hero: {
      sloganLine1: 'Transformamos a Burocracia',
      sloganLine2: 'em Tranquilidade',
      cta: 'Marcar Consulta',
      portraitAlt: 'Retrato de estúdio de Yuliya Malyshko, Assistente Jurídica em Portugal',
    },
    home: {
      kicker: 'Percurso Profissional',
      title: 'Assistência Jurídica Dedicada em Portugal',
      subtitle:
        'Rigor técnico, eficiência e dedicação pessoal próxima para as suas necessidades de relocalização e administração.',
      aboutCard: {
        kicker: 'Sobre Mim',
        heading: 'Yuliya Malyshko',
        role: 'Assistência Jurídica e Relocalização · Faro, Portugal',
        paragraphs: [
          'O meu escritório disponibiliza um acompanhamento personalizado, rigoroso e transparente em processos de imigração, pedidos de vistos, autorizações de residência, regularização documental e diversos procedimentos administrativos em Portugal.',
          'Presto apoio especializado na preparação, organização e acompanhamento de processos junto das principais entidades públicas, nomeadamente a AIMA (Agência para a Integração, Migrações e Asilo), a Autoridade Tributária e Aduaneira (Finanças), a Segurança Social, o Instituto da Mobilidade e dos Transportes (IMT) e o Instituto dos Registos e do Notariado (IRN), entre outras entidades da Administração Pública.',
          'Os serviços incluem ainda apoio em matérias fiscais e administrativas, documentação automóvel, cartas de condução, registos e atos notariais, bem como serviços de tradução e certificação de traduções de documentos, de acordo com os requisitos legais aplicáveis.',
          'Cada processo é tratado com profissionalismo, confidencialidade e especial atenção ao detalhe, assegurando um acompanhamento individualizado e orientado para simplificar procedimentos burocráticos e facilitar a integração pessoal e profissional em Portugal.',
        ],
        experienceValue: '8+',
        experienceLabel: 'Anos de experiência',
        filesValue: '980+',
        filesLabel: 'Processos preparados',
      },
      approachCard: {
        kicker: 'A Nossa Abordagem',
        heading: 'Apoio em cada etapa',
        body: 'Assistência em pedidos de visto, autorizações de residência, registos fiscais e procedimentos administrativos junto da AIMA, Finanças e Segurança Social.',
        cta: 'Explorar serviços',
      },
      languagesBox: {
        kicker: 'Comunicação',
        heading: 'Falamos o seu idioma',
        description:
          'Converse sobre a sua situação no idioma em que se sente mais confortável.',
        items: [
          { code: 'en', name: 'English', nativeName: 'English', level: 'Fluente' },
          { code: 'ru', name: 'Русский', nativeName: 'Русский', level: 'Nativo' },
          { code: 'uk', name: 'Українська', nativeName: 'Українська', level: 'Nativo' },
          { code: 'pt', name: 'Português', nativeName: 'Português', level: 'Fluente' },
        ],
      },
    },
    services: SERVICES_TRANSLATIONS.pt,
    reviews: {
      kicker: 'Vozes de Clientes',
      heading: 'Avaliações',
      subtitle: 'Um espaço para experiências partilhadas pelos nossos clientes.',
      verifiedBadge: 'Cliente Verificado',
      prevLabel: 'Avaliação anterior',
      nextLabel: 'Avaliação seguinte',
      goToReviewLabel: 'Ver avaliação',
      items: [
        {
          id: 'michal',
          quote:
            'Em 2016, recorri à Yuliya para obter ajuda no processo de autorização de residência em Portugal. Todo o processo decorreu de forma eficiente e profissional e, graças ao seu apoio, obtive uma decisão favorável — e agora, anos depois, acabo de receber a cidadania portuguesa, um momento particularmente importante para mim e o melhor desfecho para todo este percurso.\n\nEstou muito satisfeito com a nossa colaboração e recomendo vivamente trabalhar com a Yuliya a quem precisar de apoio profissional em questões relacionadas com a legalização da residência em Portugal.',
          author: 'Michał Rokicki',
          role: 'Cliente de Residência e Nacionalidade',
          location: 'Portugal',
          service: 'Residência e Nacionalidade',
          originalLanguage: 'Avaliação em polaco',
          initials: 'MR',
        },
        {
          id: 'residency-uk',
          quote:
            'Quero agradecer sinceramente o profissionalismo, a rapidez e o acompanhamento em cada etapa do processo da minha autorização de residência. Todas as questões jurídicas, traduções e procedimentos necessários foram organizados com qualidade e eficácia.\n\nValorizo especialmente a atenção ao detalhe e a disponibilidade para ajudar e esclarecer todas as dúvidas. Durante todo o processo, senti-me tranquila e em mãos seguras.\n\nEste é exatamente o tipo de situação em que vale muito mais não desgastar os próprios nervos, tempo e energia, mas sim confiar em profissionais competentes que dominam o seu trabalho.\n\nRecomendo sem hesitar! Mais uma vez, muito obrigada pelo seu trabalho profissional!',
          author: 'Cliente Particular',
          role: 'Processo de Autorização de Residência',
          location: 'Portugal',
          service: 'Residência e Traduções',
          originalLanguage: 'Avaliação em ucraniano',
          initials: 'CP',
        },
        {
          id: 'legal-pt',
          quote:
            'Recomendamos vivamente os serviços da Yuliya Malyshko. A sua atenção ao detalhe e o seu profundo conhecimento da matéria contribuem significativamente para a satisfação dos seus clientes. Excelente trabalho, Yuliya!',
          author: 'Cliente Particular',
          role: 'Acompanhamento Jurídico',
          location: 'Portugal',
          service: 'Apoio Jurídico-Administrativo',
          originalLanguage: 'Avaliação em português',
          initials: 'CP',
        },
        {
          id: 'translation-en',
          quote:
            'Trabalhar com a Yuliya foi uma excelente experiência. Traduziu os meus documentos de forma rápida, rigorosa e profissional. Apreciei verdadeiramente a sua atenção ao detalhe, fiabilidade e trato cordial. Recomendo vivamente!',
          author: 'Cliente Particular',
          role: 'Serviço de Tradução',
          location: 'Portugal',
          service: 'Tradução de Documentos',
          originalLanguage: 'Avaliação em inglês',
          initials: 'CP',
        },
      ],
    },
    contact: {
      kicker: 'Entre em Contacto',
      heading: 'Contacto',
      subtitle: 'Conte-nos um pouco sobre a sua situação e o apoio de que precisa.',
      officeInfoHeading: 'Informações do Escritório',
      locationLabel: 'Localização em Portugal',
      locationLine1: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Portugal',
      locationLine2: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Algarve, Portugal',
      phoneLabel: 'Telefone Direto e WhatsApp',
      phone: '+351 937 308 447',
      emailLabel: 'Email de Contacto',
      emailValue: 'contacto@yuliyamalyshko-legal.com',
      hoursLabel: 'Horário de Atendimento',
      hoursValue: 'Segunda a Sexta: 09:00 – 18:00 (Hora de Lisboa)',
      whatsappCta: 'WhatsApp',
      mapOfficeTitle: 'Escritório de Faro (Algarve)',
      mapOfficeSubtitle: 'Avenida 5 de Outubro, n.º 17 · Faro',
      viewOnGoogleMaps: 'Ver no Google Maps',
      formHeading: 'Enviar Mensagem',
      form: {
        name: 'Nome',
        namePlaceholder: 'O seu nome completo',
        email: 'Email',
        emailPlaceholder: 'voce@exemplo.pt',
        subject: 'Assunto',
        subjectPlaceholder: 'ex. Visto D7, Registo NIF, Renovação AIMA',
        generalSubject: 'Consulta Geral de Relocalização',
        message: 'Mensagem',
        messagePlaceholder:
          'Descreva brevemente o seu pedido de visto, residência, registo fiscal ou assunto administrativo...',
        submit: 'Enviar Pedido',
        successHeading: 'Pedido Recebido',
        successBody:
          'Obrigado pelo seu contacto. A sua mensagem foi registada e o nosso escritório em Faro responderá no prazo de um dia útil.',
        submittedSubjectLabel: 'Assunto',
        sendAnother: 'Enviar Novo Pedido',
      },
      validation: {
        nameRequired: 'Por favor, indique o seu nome.',
        emailRequired: 'Por favor, indique o seu endereço de email.',
        emailInvalid: 'Por favor, introduza um endereço de email válido.',
        messageRequired: 'Por favor, descreva brevemente o seu pedido.',
        messageTooShort: 'Introduza pelo menos 10 caracteres para podermos preparar uma resposta útil.',
      },
    },
    footer: {
      copyright: '© 2026 Yuliya Malyshko · Portugal',
      contactLink: 'Contacto',
    },
  },

  ru: {
    brandName: 'Yuliya Malyshko',
    brandSubtitle: 'Юридическая помощь · Португалия',
    nav: {
      home: 'Главная',
      services: 'Юридические услуги',
      reviews: 'Отзывы',
      contact: 'Контакты',
    },
    languageSelectorLabel: 'Выбрать язык',
    mobileMenuOpen: 'Открыть меню навигации',
    mobileMenuClose: 'Закрыть меню навигации',
    hero: {
      sloganLine1: 'Мы превращаем бюрократию',
      sloganLine2: 'в спокойствие',
      cta: 'Записаться на консультацию',
      portraitAlt: 'Студийный портрет Юлии Малышко, юридического ассистента в Португалии',
    },
    home: {
      kicker: 'Профессиональный опыт',
      title: 'Профессиональная юридическая помощь в Португалии',
      subtitle:
        'Техническая точность, эффективность и личная вовлечённость для вашего переезда и административных задач.',
      aboutCard: {
        kicker: 'Обо мне',
        heading: 'Юлия Малышко',
        role: 'Юридическая помощь и релокация · Фару, Португалия',
        paragraphs: [
          'Мой офис предоставляет персонализированное, точное и прозрачное сопровождение в вопросах иммиграции, оформления виз, видов на жительство, легализации документов и различных административных процедур в Португалии.',
          'Я оказываю специализированную поддержку в подготовке, организации и ведении дел в ключевых государственных органах, включая AIMA (Агентство по интеграции, миграции и убежищу), Налоговую и таможенную службу (Finanças), Службу социального страхования (Segurança Social), Институт мобильности и транспорта (IMT) и Институт реестров и нотариата (IRN), а также другие ведомства государственной администрации.',
          'Услуги также охватывают налоговые и административные вопросы, автомобильную документацию, водительские удостоверения, регистрационные и нотариальные действия, а также переводы и заверение переводов документов в полном соответствии с действующими законодательными требованиями.',
          'Каждое дело ведётся профессионально, конфиденциально и с особым вниманием к деталям, обеспечивая индивидуальное сопровождение для упрощения бюрократических процедур и комфортной личной и профессиональной интеграции в Португалии.',
        ],
        experienceValue: '8+',
        experienceLabel: 'Лет опыта',
        filesValue: '980+',
        filesLabel: 'Подготовленных дел',
      },
      approachCard: {
        kicker: 'Наш подход',
        heading: 'Поддержка на каждом шаге',
        body: 'Помощь с визами, видами на жительство, налоговыми регистрациями и административными процедурами в AIMA, Finanças и Social Security.',
        cta: 'Смотреть услуги',
      },
      languagesBox: {
        kicker: 'Коммуникация',
        heading: 'Мы говорим на вашем языке',
        description:
          'Обсудите вашу ситуацию на языке, на котором вам наиболее комфортно общаться.',
        items: [
          { code: 'en', name: 'English', nativeName: 'English', level: 'Свободно' },
          { code: 'ru', name: 'Русский', nativeName: 'Русский', level: 'Родной' },
          { code: 'uk', name: 'Українська', nativeName: 'Українська', level: 'Родной' },
          { code: 'pt', name: 'Português', nativeName: 'Português', level: 'Свободно' },
        ],
      },
    },
    services: SERVICES_TRANSLATIONS.ru,
    reviews: {
      kicker: 'Голоса клиентов',
      heading: 'Отзывы',
      subtitle: 'Пространство для впечатлений и историй наших клиентов.',
      verifiedBadge: 'Проверенный клиент',
      prevLabel: 'Предыдущий отзыв',
      nextLabel: 'Следующий отзыв',
      goToReviewLabel: 'Показать отзыв',
      items: [
        {
          id: 'michal',
          quote:
            'В 2016 году я обратился к Юлии за помощью в получении вида на жительство в Португалии. Весь процесс прошёл слаженно и профессионально, и благодаря её поддержке я получил положительное решение, а теперь, спустя годы, получил португальское гражданство — это особенно важный для меня момент и прекрасное завершение всего этого пути.\n\nЯ очень доволен сотрудничеством и однозначно рекомендую работу с Юлией каждому, кому нужна профессиональная поддержка в вопросах легализации пребывания в Португалии.',
          author: 'Michał Rokicki',
          role: 'Вид на жительство и гражданство',
          location: 'Португалия',
          service: 'ВНЖ и гражданство',
          originalLanguage: 'Отзыв на польском',
          initials: 'MR',
        },
        {
          id: 'residency-uk',
          quote:
            'Хочу искренне поблагодарить за профессионализм, оперативность и сопровождение на каждом этапе оформления моей резиденции. Все юридические вопросы, переводы и необходимые процедуры были организованы качественно и быстро.\n\nОсобенно ценю внимательность к деталям и готовность помочь и ответить на все вопросы. На протяжении всего процесса я чувствовала себя спокойно и в надёжных руках.\n\nЭто именно тот случай, когда лучше не тратить собственные нервы, время и силы, а довериться компетентным людям, которые знают своё дело.\n\nОднозначно рекомендую! Ещё раз огромное спасибо за вашу профессиональную работу!',
          author: 'Частный клиент',
          role: 'Оформление вида на жительство',
          location: 'Португалия',
          service: 'Резиденция и переводы',
          originalLanguage: 'Отзыв на украинском',
          initials: 'ЧК',
        },
        {
          id: 'legal-pt',
          quote:
            'Мы горячо рекомендуем услуги Юлии Малышко. Её внимание к деталям и глубокое знание своего дела в значительной степени способствуют удовлетворённости клиентов. Отличная работа, Юлия!',
          author: 'Частный клиент',
          role: 'Юридическое сопровождение',
          location: 'Португалия',
          service: 'Юридическая и административная помощь',
          originalLanguage: 'Отзыв на португальском',
          initials: 'ЧК',
        },
        {
          id: 'translation-en',
          quote:
            'Сотрудничество с Юлией оставило прекрасные впечатления. Она перевела мои документы быстро, точно и профессионально. Я искренне оценил её внимание к деталям, надёжность и доброжелательный подход. Очень рекомендую!',
          author: 'Частный клиент',
          role: 'Перевод документов',
          location: 'Португалия',
          service: 'Перевод документов',
          originalLanguage: 'Отзыв на английском',
          initials: 'ЧК',
        },
      ],
    },
    contact: {
      kicker: 'Связаться с нами',
      heading: 'Контакты',
      subtitle: 'Расскажите немного о вашей ситуации и какая поддержка вам нужна.',
      officeInfoHeading: 'Информация об офисе',
      locationLabel: 'Адрес в Португалии',
      locationLine1: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Portugal',
      locationLine2: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Algarve, Portugal',
      phoneLabel: 'Телефон и WhatsApp',
      phone: '+351 937 308 447',
      emailLabel: 'Электронная почта',
      emailValue: 'contacto@yuliyamalyshko-legal.com',
      hoursLabel: 'Часы работы',
      hoursValue: 'Понедельник – Пятница: 09:00 – 18:00 (время Лиссабона)',
      whatsappCta: 'WhatsApp',
      mapOfficeTitle: 'Офис в Фару (Алгарве)',
      mapOfficeSubtitle: 'Avenida 5 de Outubro, n.º 17 · Faro',
      viewOnGoogleMaps: 'Открыть в Google Maps',
      formHeading: 'Отправить запрос',
      form: {
        name: 'Имя',
        namePlaceholder: 'Ваше имя и фамилия',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        subject: 'Тема',
        subjectPlaceholder: 'Например: Виза D7, оформление NIF, продление AIMA',
        generalSubject: 'Общая консультация по релокации',
        message: 'Сообщение',
        messagePlaceholder:
          'Кратко опишите ваш вопрос по визе, ВНЖ, налогам или документам...',
        submit: 'Отправить запрос',
        successHeading: 'Запрос получен',
        successBody:
          'Спасибо за обращение. Ваша заявка принята — офис в Фару ответит в течение одного рабочего дня.',
        submittedSubjectLabel: 'Тема',
        sendAnother: 'Отправить ещё запрос',
      },
      validation: {
        nameRequired: 'Пожалуйста, укажите ваше имя.',
        emailRequired: 'Пожалуйста, укажите email.',
        emailInvalid: 'Пожалуйста, введите корректный адрес email.',
        messageRequired: 'Пожалуйста, добавьте краткое описание вопроса.',
        messageTooShort: 'Введите минимум 10 символов, чтобы мы могли подготовить точный ответ.',
      },
    },
    footer: {
      copyright: '© 2026 Yuliya Malyshko · Португалия',
      contactLink: 'Контакты',
    },
  },

  uk: {
    brandName: 'Yuliya Malyshko',
    brandSubtitle: 'Юридична допомога · Португалія',
    nav: {
      home: 'Головна',
      services: 'Юридичні послуги',
      reviews: 'Відгуки',
      contact: 'Контакти',
    },
    languageSelectorLabel: 'Обрати мову',
    mobileMenuOpen: 'Відкрити меню навігації',
    mobileMenuClose: 'Закрити меню навігації',
    hero: {
      sloganLine1: 'Ми перетворюємо бюрократію',
      sloganLine2: 'на спокій',
      cta: 'Записатися на консультацію',
      portraitAlt: 'Студійний портрет Юлії Малишко, юридичного асистента в Португалії',
    },
    home: {
      kicker: 'Професійний досвід',
      title: 'Професійна юридична допомога в Португалії',
      subtitle:
        'Технічна точність, ефективність та особиста залученість для вашого переїзду й адміністративних потреб.',
      aboutCard: {
        kicker: 'Про мене',
        heading: 'Юлія Малишко',
        role: 'Юридична допомога та релокація · Фару, Португалія',
        paragraphs: [
          'Мій офіс надає персоналізований, ретельний і прозорий супровід у процесах імміграції, оформлення віз, дозволів на проживання, легалізації документів та різноманітних адміністративних процедур у Португалії.',
          'Я надаю спеціалізовану підтримку в підготовці, організації та супроводі справ в основних державних органах, зокрема в AIMA (Агентство з інтеграції, міграції та притулку), Податковій і митній службі (Finanças), Службі соціального страхування (Segurança Social), Інституті мобільності та транспорту (IMT) та Інституті реєстрів і нотаріату (IRN), а також в інших установах державної адміністрації.',
          'Послуги також охоплюють податкові та адміністративні питання, автомобільну документацію, посвідчення водія, реєстраційні та нотаріальні дії, а також послуги перекладу й засвідчення перекладів документів відповідно до чинних правових вимог.',
          'Кожна справа ведеться професійно, конфіденційно та з особливою увагою до деталей, забезпечуючи індивідуальний супровід для спрощення бюрократичних процедур і легкої особистої та професійної інтеграції в Португалії.',
        ],
        experienceValue: '8+',
        experienceLabel: 'Років досвіду',
        filesValue: '980+',
        filesLabel: 'Підготовлених справ',
      },
      approachCard: {
        kicker: 'Наш підхід',
        heading: 'Підтримка на кожному кроці',
        body: 'Допомога з візами, дозволами на проживання, податковою реєстрацією та адміністративними процедурами в AIMA, Finanças і Social Security.',
        cta: 'Переглянути послуги',
      },
      languagesBox: {
        kicker: 'Комунікація',
        heading: 'Ми говоримо вашою мовою',
        description:
          'Обговоріть свою ситуацію мовою, якою вам найзручніше спілкуватися.',
        items: [
          { code: 'en', name: 'English', nativeName: 'English', level: 'Вільно' },
          { code: 'ru', name: 'Русский', nativeName: 'Русский', level: 'Рідна' },
          { code: 'uk', name: 'Українська', nativeName: 'Українська', level: 'Рідна' },
          { code: 'pt', name: 'Português', nativeName: 'Português', level: 'Вільно' },
        ],
      },
    },
    services: SERVICES_TRANSLATIONS.uk,
    reviews: {
      kicker: 'Голоси клієнтів',
      heading: 'Відгуки',
      subtitle: 'Простір для досвіду та історій наших клієнтів.',
      verifiedBadge: 'Перевірений клієнт',
      prevLabel: 'Попередній відгук',
      nextLabel: 'Наступний відгук',
      goToReviewLabel: 'Переглянути відгук',
      items: [
        {
          id: 'michal',
          quote:
            'У 2016 році я звернувся до Юлії по допомогу в отриманні резиденції в Португалії. Весь процес пройшов злагоджено та професійно, і завдяки її підтримці я отримав позитивне рішення, а тепер, через роки, щойно отримав португальське громадянство — для мене це особливо важливий момент і водночас чудове завершення всього цього шляху.\n\nЯ дуже задоволений співпрацею й однозначно рекомендую звертатися до Юлії кожному, хто потребує професійної підтримки у питаннях легалізації перебування в Португалії.',
          author: 'Michał Rokicki',
          role: 'Резиденція та громадянство',
          location: 'Португалія',
          service: 'Резиденція та громадянство',
          originalLanguage: 'Відгук польською',
          initials: 'MR',
        },
        {
          id: 'residency-uk',
          quote:
            'Хочу щиро подякувати за професіоналізм, оперативність та супровід на кожному етапі оформлення моєї резиденції. Усі юридичні питання, переклади та необхідні процедури були організовані якісно й швидко.\n\nОсобливо ціную уважність до деталей та готовність допомогти й відповісти на всі запитання. Протягом процесу я почувалася спокійно і в надійних руках.\n\nЦе саме той випадок, коли краще не витрачати власні нерви, час і сили, а довіритися компетентним людям, які знають свою справу.\n\nОднозначно рекомендую! Ще раз величезне дякую за вашу професійну роботу!',
          author: 'Приватна клієнтка',
          role: 'Оформлення дозволу на проживання',
          location: 'Португалія',
          service: 'Резиденція та переклади',
          originalLanguage: 'Відгук українською',
          initials: 'ПК',
        },
        {
          id: 'legal-pt',
          quote:
            'Ми щиро рекомендуємо послуги Юлії Малишко. Її уважність до деталей і глибоке знання справи суттєво сприяють задоволеності клієнтів. Чудова робота, Юліє!',
          author: 'Приватний клієнт',
          role: 'Юридичний супровід',
          location: 'Португалія',
          service: 'Юридична та адміністративна допомога',
          originalLanguage: 'Відгук португальською',
          initials: 'ПК',
        },
        {
          id: 'translation-en',
          quote:
            'Співпраця з Юлією залишила чудові враження. Вона переклала мої документи швидко, точно та професійно. Я щиро оцінив її уважність до деталей, надійність і доброзичливий підхід. Щиро рекомендую!',
          author: 'Приватний клієнт',
          role: 'Переклад документів',
          location: 'Португалія',
          service: 'Переклад документів',
          originalLanguage: 'Відгук англійською',
          initials: 'ПК',
        },
      ],
    },
    contact: {
      kicker: 'Зв’язатися з нами',
      heading: 'Контакти',
      subtitle: 'Розкажіть трохи про вашу ситуацію та яка підтримка вам потрібна.',
      officeInfoHeading: 'Інформація про офіс',
      locationLabel: 'Адреса в Португалії',
      locationLine1: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Portugal',
      locationLine2: 'Avenida 5 de Outubro, n.º 17, 8000-077 Faro, Algarve, Portugal',
      phoneLabel: 'Прямий телефон і WhatsApp',
      phone: '+351 937 308 447',
      emailLabel: 'Електронна пошта',
      emailValue: 'contacto@yuliyamalyshko-legal.com',
      hoursLabel: 'Години роботи',
      hoursValue: 'Понеділок – П’ятниця: 09:00 – 18:00 (час Лісабона)',
      whatsappCta: 'WhatsApp',
      mapOfficeTitle: 'Офіс у Фару (Алгарве)',
      mapOfficeSubtitle: 'Avenida 5 de Outubro, n.º 17 · Faro',
      viewOnGoogleMaps: 'Відкрити в Google Maps',
      formHeading: 'Надіслати запит',
      form: {
        name: 'Ім’я',
        namePlaceholder: 'Ваше ім’я та прізвище',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        subject: 'Тема',
        subjectPlaceholder: 'Наприклад: Віза D7, оформлення NIF, подовження AIMA',
        generalSubject: 'Загальна консультація з релокації',
        message: 'Повідомлення',
        messagePlaceholder:
          'Коротко опишіть питання щодо візи, посвідки на проживання, податків чи документів...',
        submit: 'Надіслати запит',
        successHeading: 'Запит отримано',
        successBody:
          'Дякуємо за звернення. Ваше повідомлення зафіксовано — офіс у Фару відповість протягом одного робочого дня.',
        submittedSubjectLabel: 'Тема',
        sendAnother: 'Надіслати ще один запит',
      },
      validation: {
        nameRequired: 'Будь ласка, вкажіть ваше ім’я.',
        emailRequired: 'Будь ласка, вкажіть адресу email.',
        emailInvalid: 'Будь ласка, введіть коректну адресу email.',
        messageRequired: 'Будь ласка, додайте короткий опис запиту.',
        messageTooShort: 'Введіть щонайменше 10 символів, щоб ми підготували змістовну відповідь.',
      },
    },
    footer: {
      copyright: '© 2026 Yuliya Malyshko · Португалія',
      contactLink: 'Контакти',
    },
  },
};
