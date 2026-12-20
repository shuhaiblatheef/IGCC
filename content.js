// All page content for the IGCC site. Text is kept as published on indiagcc.ae;
// the About page adds sections from the IGCC company profile.
window.SITE = (() => {
  const WA = 'http://wa.link/jtqds8';
  const PROFILE = 'https://indiagcc.ae/wp-content/uploads/2025/06/COMPANY-PROFILE_PRINTABLE-1_compressed-1.pdf';

  const group = {
    t: 'group',
    h: 'Our Group of Companies',
    p: 'IGCC BUSINESS LOUNGE operates under the umbrella of TMG Global (Thameem Management Group) — a trusted name with a diversified portfolio across key industries in the UAE. As part of this strong foundation, we are supported by several successful ventures including Emirates Professional Business Center, specializing in corporate solutions; Emirates Classic, focused on administrative and consultancy services; Kozhikode Star Restaurant, known for its authentic cuisine; and Car Nation Perfumes, offering a wide selection of luxury fragrances.',
    items: [
      ['TMG Global', 'Thameem Management Group'],
      ['Emirates Professional Business Center', 'Corporate solutions'],
      ['Emirates Classic', 'Administrative & consultancy services'],
      ['Kozhikode Star Restaurant', 'Authentic cuisine'],
      ['Car Nation Perfumes', 'Luxury fragrances']
    ]
  };

  const servicesList = [
    ['BUSINESS SETUP', 'Start your business in Dubai with the right company structure and business licence. We assist entrepreneurs and investors with mainland and free zone company formation, business activity selection, trade licence applications, company registration and related documentation. Whether you are launching a new venture or expanding into the UAE market, our team helps simplify the business setup process.', '#business-setup', 'setup'],
    ['CORPORATE PRO SERVICES IN DUBAI', "Simplify your company's government procedures with our corporate PRO services in Dubai. We assist businesses with trade licence renewals, government transactions, establishment card processing, labour and immigration procedures, document clearing and other essential administrative requirements to help keep your business operations running smoothly.", '#pro-services', 'pro'],
    ['EMPLOYMENT & COMPANY VISA SERVICES', "Manage your company's workforce documentation with reliable employment and company visa assistance in Dubai. We support businesses with employee work visa applications, visa renewals, work permit coordination, Emirates ID processing, labour card requirements and related immigration documentation.", '#visa-services', 'visa'],
    ['GOLDEN VISA, INVESTOR & FAMILY VISA SERVICES', 'Explore UAE residency options with assistance for eligible investors, entrepreneurs, professionals and families. We help coordinate Golden Visa applications, investor and partner visa procedures, family sponsorship, dependent visa applications and the supporting documentation required for UAE residency.', '#golden-visa', 'golden'],
    ['DOCUMENT ATTESTATION SERVICES IN DUBAI', 'Get professional assistance with document attestation for use in the UAE. We help coordinate the attestation of Indian certificates, educational and degree certificates, birth and marriage certificates, and commercial documents, including the relevant authentication and MOFA attestation procedures.', '#document-attestation', 'doc'],
    ['VIRTUAL OFFICE & COMMERCIAL OFFICE SPACE', 'Find suitable office solutions to support your business operations in Dubai. Explore virtual office options and commercial office spaces based on your business activity, operational requirements and budget. Our team helps you understand the available options and relevant office requirements for your business setup.', '#contact', 'office']
  ];
  const servicesExtra = [
    ['TRADE MARK', "To effectively secure your brand's unique identity, trademark registration is essential. Our dedicated team offers comprehensive support and precise guidance throughout the entire trademark registration process in Dubai, making it seamless and stress-free for your business.", '#contact', 'tm'],
    ['DIGITAL MARKETING & ADVERTISING', 'Beyond mere presence, we empower your brand to truly thrive online. Our Digital Marketing & Advertising strategies are meticulously crafted to transform your social channels and online platforms into powerful engines for lead generation and deep audience engagement, driving measurable growth for your business.', '#contact', 'mkt'],
    ['LEGAL PAPERWORK SUPPORT', 'While all legal affairs are constituted and processed by government authorities, our team specializes in providing expert Legal Paperwork Support. We efficiently manage and facilitate all required documentation, ensuring your business meets every legal obligation with precision and ease in the UAE.', '#contact', 'legal'],
    ['VAT SERVICES', 'Navigating the complexities of Value-Added Tax (VAT) in the UAE is essential for every business. Our specialized VAT Services offer complete support, including registration, accurate return filing, and advisory, ensuring your full compliance and efficient tax management.', '#contact', 'vat'],
    ['INVESTMENT OPPORTUNITIES', "Dubai's vibrant economy offers immense investment opportunities for foreign enterprises. Establish your business here to capitalize on strategic growth prospects and flourish within a globally connected and highly supportive environment.", '#contact', 'invest']
  ];

  const pages = {
    /* ───────────────────────── HOME ───────────────────────── */
    home: {
      title: 'Business Setup in Dubai | PRO & Visa Services',
      blocks: [
        { t: 'homehero' },
        { t: 'marquee', items: ['TMG Global', 'Emirates Professional Business Center', 'Emirates Classic', 'Kozhikode Star Restaurant', 'Car Nation Perfumes', 'IGCC Business Lounge'] },
        {
          t: 'intro', id: 'setup-intro',
          h: 'Business Setup in Dubai, UAE',
          p: ['Start your business in Dubai with IGCC. We provide comprehensive business setup solutions, including mainland and free zone company formation, trade licence assistance, corporate PRO services and UAE visa processing.',
            'From obtaining your business licence to managing government transactions, employment visas and document attestation, our team helps entrepreneurs and established businesses navigate the essential processes of setting up and operating in the UAE.'],
          cta: ['BOOK A FREE CONSULTATION', WA],
          stats: [[20, '+', 'Years of legacy'], [2000, '+', 'Professionals across the group'], [14000, '+', 'Registered B2B agents']]
        },
        {
          t: 'formation',
          eyebrow: 'Mainland, Free Zone & Offshore Company Formation in Dubai',
          h: 'Types of Company Formation in UAE',
          p: 'Whether you are planning a Mainland, Free Zone or Offshore company, we help you understand the available options and identify a setup that aligns with your business objectives.',
          items: [
            ['Mainland', 'A Mainland company setup in Dubai allows businesses to serve customers across the UAE market, subject to their licensed activities and applicable regulations. IndiaGCC assists with business activity selection, trade licence applications, company registration and required government approvals.', '#mainland', 'mainland'],
            ['Freezone', 'Set up your company in a UAE Free Zone with access to business facilities, flexible licensing options and 100% foreign ownership in eligible structures. IndiaGCC helps you compare Free Zones, select suitable business activities and manage the registration process.', '#freezone', 'freezone'],
            ['Offshore', 'Set up an offshore company in the UAE to manage your international business operations with greater flexibility. UAE offshore company formation offers a practical structure for businesses looking to operate globally, hold assets and investments, and benefit from a business-friendly regulatory environment, confidentiality provisions, and applicable tax advantages.', '#offshore', 'offshore']
          ]
        },
        {
          t: 'journey', h: 'How to Set Up a Business in Dubai', intro: 'The business setup process in Dubai depends on your chosen jurisdiction, business activity and licence requirements. IGCC helps you navigate the key stages.',
          items: [
            ['Initial Consultation', 'Understand your business objectives, proposed activities and budget.', 'chat'],
            ['Choose Your Business Structure', 'Compare Mainland, Free Zone and Offshore options.', 'setup'],
            ['Select Business Activities', 'Identify the activities permitted under the relevant licence.', 'key'],
            ['Trade Name and Initial Approvals', 'Complete the applicable name reservation and approval procedures.', 'shield'],
            ['Documentation and Registration', 'Prepare and submit the required company documents.', 'doc'],
            ['Trade Licence Issuance', 'Complete the relevant registration and licensing requirements.', 'golden'],
            ['Visa and Additional Services', 'Proceed with eligible visa applications, office arrangements and other corporate formalities.', 'visa']
          ]
        },
        { t: 'finder' },
        {
          t: 'layer',
          eyebrow: 'OUR BUSINESS SETUP AND CORPORATE SERVICES IN DUBAI',
          h: 'Accelerate Your Business, Confidently.',
          p: ['At IGCC, we provide business setup and corporate support services to entrepreneurs, investors and established companies across the UAE. From mainland and free zone company formation to corporate PRO services, employment visa processing and document attestation, we simplify essential business procedures.',
            'Our team assists with company registration, trade licence applications, government transactions, residency documentation and other business requirements, providing guidance throughout your UAE business journey.'],
          nodes: ['Business Setup', 'PRO', 'Visas', 'Golden Visa', 'Attestation', 'Office Space'],
          items: servicesList
        },
        { t: 'booking' },
        {
          t: 'chairman', home: true, name: 'Mr Thameem Abubacker', role: 'Chairman', img: 'img/chairman.webp',
          p: ['Mr. Thameem Aboobacker is a visionary leader and the driving force behind IGCC Business Lounge. With many years of hands-on experience in the UAE’s ever-evolving business environment, he has built a strong reputation for delivering strategic direction, sustainable growth, and trusted consultancy solutions.',
            'As the founder of multiple successful ventures — including TMG (Thameem Management Group), Emirates Professional Business Center, Emirates Classic, Kozhikode Star Restaurant, and more — Mr. Thameem continues to play a pivotal role in empowering entrepreneurs and organizations to succeed.']
        },
        {
          t: 'profile',
          h: 'Empowering Business in the Emirates.',
          p: 'For a detailed insight into our capabilities and what drives our client partnerships, we invite you to download our Company Profile. Discover how IGCC is uniquely positioned to support your business goals in the UAE and GCC.',
          cta: ['Download Our Profile', PROFILE]
        },
        {
          t: 'about',
          eyebrow: 'ABOUT IGCC',
          h: 'INDIA GCC BUSINESS LOUNGE: Your Trusted Partner for Success in the GCC.',
          p: ['INDIA GCC BUSINESS LOUNGE is a comprehensive business solutions provider, dedicated to supporting entrepreneurs, startups, and established companies across the GCC. We offer a wide range of services including corporate setup, visa services, document clearing, tax consultancy, social media management, branding, and bookkeeping — all from one centralized platform.'],
          cta: ["Let's Talk", WA],
          img: 'img/meeting.webp'
        },
        group,
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['How much does it cost to set up a business in Dubai?', 'The cost of business setup in Dubai depends on several factors, including your chosen jurisdiction, business activity, licence type, visa requirements and office facilities. Mainland and free zone packages have different fee structures. India GCC Business Lounge helps you explore suitable options based on your business requirements and budget.'],
            ['What is the difference between mainland and free zone company setup in Dubai?', 'A mainland company allows businesses to operate across the UAE market, subject to applicable licensing regulations. A free zone company is registered within a designated free zone and benefits from jurisdiction-specific facilities and regulations. Free zones may offer 100% foreign ownership and other business advantages. The right option depends on your business activity, target market and operational needs.'],
            ['How can I renew my trade licence in Dubai?', 'To renew a trade licence in Dubai, businesses generally need to ensure their existing licence details are valid, meet applicable tenancy or office requirements and complete the relevant renewal procedures with the licensing authority. Additional approvals may be required depending on the business activity. IGCC provides trade licence renewal assistance and corporate PRO services to help businesses manage the process.'],
            ['What are corporate PRO services in Dubai?', 'Corporate PRO services in Dubai involve managing essential government transactions and administrative procedures for businesses. These services may include trade licence renewals, establishment card processing, labour and immigration transactions, employee visa procedures, document clearing and government approvals. Professional PRO assistance helps companies manage their regulatory and documentation requirements.'],
            ['How long does an employment visa take in Dubai?', 'The processing time for an employment visa in Dubai depends on the applicant’s circumstances, employer documentation, work permit approvals, medical fitness examination and immigration procedures. Timelines may vary depending on the relevant authorities and application requirements. Proper documentation and timely submission can help avoid unnecessary delays.'],
            ['How can I apply for a Golden Visa in the UAE?', 'You can apply for a UAE Golden Visa if you meet the eligibility requirements under an approved category, such as qualifying investors, entrepreneurs, specialised professionals and other eligible individuals. The application generally involves submitting supporting documents and evidence of eligibility to the relevant authorities. India GCC Business Lounge assists with Golden Visa application coordination and documentation.'],
            ['How can I sponsor my family in Dubai?', 'UAE residents who meet the applicable salary, accommodation and other eligibility requirements can sponsor eligible family members for residence visas. The process generally involves submitting passport copies, photographs, proof of relationship and other required documents. Depending on the circumstances, additional documents such as attested marriage or birth certificates may be necessary.'],
            ['Can Indian citizens start a business in Dubai?', 'Yes, Indian citizens can establish businesses in Dubai. Many business activities allow 100% foreign ownership, subject to applicable regulations. Indian entrepreneurs can choose between mainland and free zone company formation depending on their business objectives. India GCC Business Lounge assists with company registration, trade licence applications, documentation and related business setup procedures.']
          ]
        },
        { t: 'cta', h: 'Business Consultancy in Dubai, UAE', p: 'Take the first step towards a seamless business journey. Contact us for a free, personalized consultation to explore our comprehensive services tailored to your needs in the UAE.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── ABOUT ───────────────────────── */
    about: {
      title: 'About India GCC Business Lounge | Business Consultancy Dubai',
      blocks: [
        { t: 'pagehero', eyebrow: 'ABOUT IGCC – BUSINESS CONSULTANCY IN DUBAI', h: 'INDIA GCC BUSINESS LOUNGE: Your Trusted Partner for Success in the GCC.', p: 'India GCC Business Lounge (IGCC) works with entrepreneurs, investors and businesses looking to establish or grow their presence in the UAE. Based in Dubai, we provide business consultancy and corporate support services to help clients manage the practical requirements of starting and running a business.', cta: ["Let's Talk", WA] },
        {
          t: 'split', img: 'img/meeting.webp', h: 'Guiding you through every step',
          p: ['Setting up a company in the UAE involves several decisions, from choosing the right business structure and obtaining a trade licence to completing visa formalities and government documentation. We understand that these processes can be unfamiliar, particularly for those entering the UAE market for the first time. Our team works closely with clients to guide them through the necessary steps and help them understand their options.',
            'Our services cover mainland and free zone company formation, corporate PRO services, employment and residency visa assistance, Golden Visa support and document attestation. Whether you need help registering a new company, renewing a trade licence or handling employee documentation, we work to make the process easier to manage.',
            'We also work with Indian entrepreneurs interested in starting a business in Dubai, as well as investors and established companies looking for reliable corporate support in the UAE. Whatever stage your business is at, we are here to help you take the next step with greater clarity and confidence.']
        },
        { t: 'stats', items: [[20, '+', 'Years of legacy'], [2000, '+', 'Professionals across the group'], [14000, '+', 'Registered B2B agents']] },
        {
          t: 'cards', h: 'Vision, mission and strength', intro: 'From the IGCC company profile.', cols: 3, items: [
            ['Vision', 'IGCC Business Lounge envisions becoming the cornerstone of business innovation and excellence in the UAE, cultivating an environment rooted in integrity, collaboration, and forward-thinking. We are dedicated to empowering entrepreneurs, startups, and organizations to confidently navigate the evolving business landscape, ensuring their growth contributes to the region’s economic diversity.'],
            ['Mission', 'At IGCC Business Lounge, we strive to deliver exceptional experiences in travel and fintech, designed to inspire and connect our valued clients. By combining cutting-edge technology with personalized solutions, we place customer satisfaction at the core of everything we do. Our commitment to quality, reliability, and seamless service ensures a smooth journey — every step of the way.'],
            ['Our Strength', 'Though IGCC Business Lounge is a newly launched initiative, we stand on the strong foundation of our established mother companies — TMG (Thameem Management Group), Emirates Professional Business Center, Emirates Classic, and several other successful ventures. Backed by a workforce of over 2,000 professionals and a network of over 14,000 registered B2B agents, we are committed to delivering superior client experiences.']
          ]
        },
        {
          t: 'chairman', name: 'Mr Thameem Abubacker', role: 'Chairman', img: 'img/chairman.webp',
          p: ['Mr. Thameem Aboobacker is a visionary leader and the driving force behind IGCC Business Lounge. With many years of hands-on experience in the UAE’s ever-evolving business environment, he has built a strong reputation for delivering strategic direction, sustainable growth, and trusted consultancy solutions.',
            'As the founder of multiple successful ventures — including TMG (Thameem Management Group), Emirates Professional Business Center, Emirates Classic, Kozhikode Star Restaurant, and more — Mr. Thameem continues to play a pivotal role in empowering entrepreneurs and organizations to succeed.',
            'His forward-thinking mindset, combined with a deep understanding of regional and international markets, positions him as a respected figure in the UAE\'s competitive business landscape. Under his leadership, IGCC Business Lounge is committed to setting new standards in excellence, innovation, and client service.']
        },
        {
          t: 'legacy', big: '20', h: 'Years of Legacy',
          p: ['For over two decades, IGCC Business Lounge and its parent companies have proudly built a legacy rooted in trust, excellence, and relentless commitment to client success. What began as a vision to simplify business services has evolved into a powerful network of ventures that continue to shape the entrepreneurial landscape of the UAE and beyond.',
            'As part of an expanding group that includes TMG, Emirates Professional Business Center, Emirates Classic, and other successful enterprises, IGCC continues to evolve while staying true to the values that defined our foundation: professionalism, integrity, and innovation. The journey of 20 years is not just a milestone — it’s a promise of continued dedication, smarter solutions, and stronger partnerships in the years ahead.']
        },
        group,
        { t: 'cta', h: 'Business Consultancy in Dubai, UAE', p: 'Take the first step towards a seamless business journey. Contact us for a free, personalized consultation.', cta: ["Let's Talk", WA] }
      ]
    },

    /* ───────────────────────── BUSINESS SETUP ───────────────────────── */
    'business-setup': {
      title: 'Business Setup Services in Dubai, UAE | IGCC',
      blocks: [
        { t: 'pagehero', eyebrow: 'Business Setup', h: 'Business Setup Services in Dubai, UAE', p: 'Starting a business in Dubai offers opportunities for entrepreneurs, investors and established companies looking to enter the UAE market. However, choosing the right business structure, obtaining the appropriate trade licence and completing the registration process require careful planning.', cta: ['BOOK A FREE CONSULTATION', WA] },
        { t: 'prose', p: ['At IGCC, we provide business setup assistance in Dubai and across the UAE. From selecting the right jurisdiction and business activity to handling company registration, trade licence applications, and documentation, our team simplifies each step of establishing your business. Whether you are planning a Mainland, Free Zone or Offshore company, we help you understand the available options and identify a setup that aligns with your business objectives.'] },
        { t: 'formation', h: 'Types of Company Formation in UAE', items: null },
        {
          t: 'steps', h: 'How to Set Up a Business in Dubai', intro: 'The business setup process in Dubai depends on your chosen jurisdiction, business activity and licence requirements. IGCC helps you navigate the key stages.', items: [
            ['Initial Consultation', 'Understand your business objectives, proposed activities and budget.'],
            ['Choose Your Business Structure', 'Compare Mainland, Free Zone and Offshore options.'],
            ['Select Business Activities', 'Identify the activities permitted under the relevant licence.'],
            ['Trade Name and Initial Approvals', 'Complete the applicable name reservation and approval procedures.'],
            ['Documentation and Registration', 'Prepare and submit the required company documents.'],
            ['Trade Licence Issuance', 'Complete the relevant registration and licensing requirements.'],
            ['Visa and Additional Services', 'Proceed with eligible visa applications, office arrangements and other corporate formalities.']
          ]
        },
        { t: 'cta', h: 'Ready to start your company?', p: 'Talk to our team about the right jurisdiction, activity and licence for your business.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── MAINLAND ───────────────────────── */
    mainland: {
      title: 'Mainland Company Setup in Dubai | Business License – IGCC',
      blocks: [
        { t: 'pagehero', eyebrow: 'Business Setup · Mainland', h: 'Mainland Company Setup in Dubai, UAE', p: 'Starting a business in Dubai? A mainland company can be a suitable option if you plan to work with customers across the UAE, serve local businesses or expand your operations into different Emirates.', cta: ['BOOK A FREE CONSULTATION', WA] },
        { t: 'prose', p: ['India GCC Business Lounge helps entrepreneurs and investors with mainland company setup in Dubai, from selecting the right business activity and license type to completing registration and related documentation. Whether you are a first-time business owner or an established entrepreneur planning to enter the UAE market, our team can guide you through the company formation process, trade licence applications, visa procedures and other business requirements.'] },
        { t: 'split', img: 'img/skyline.webp', h: 'What Is a Mainland Company in Dubai?', p: ['A mainland company is a business registered with the relevant economic department outside the UAE’s designated free zones. In Dubai, mainland company registration and licensing are managed by the Dubai Department of Economy and Tourism (DET). One of the main advantages of mainland company formation is the ability to conduct business across the UAE market, subject to the company’s licensed activities and applicable regulations.', 'Mainland businesses can operate in a wide range of sectors, including trading, professional services, consultancy, construction and other commercial activities. The appropriate licence and legal structure depend on the nature of the business.'] },
        {
          t: 'cards', num: true, h: 'Benefits of Mainland Business Setup in Dubai', intro: 'A mainland business licence gives entrepreneurs flexibility when establishing and expanding their operations in Dubai. Some of the key advantages include:', items: [
            ['Access to the UAE Market', 'Mainland companies can conduct business with customers and organisations across Dubai and other Emirates, subject to their licensed activities and applicable requirements.'],
            ['100% Foreign Ownership for Eligible Activities', 'Many mainland business activities allow foreign investors to own 100% of their company without requiring a UAE national shareholder. Certain strategic activities may have additional ownership or approval requirements.'],
            ['Wide Range of Business Activities', 'Dubai offers different licensing options for businesses involved in trading, professional services, industrial operations and other sectors. This allows entrepreneurs to select a licence that matches their intended business activity.'],
            ['Opportunities to Work with Government and Private Organisations', 'Mainland companies can explore opportunities to work with private businesses and government entities, subject to the relevant tender, registration and licensing requirements.'],
            ['Flexibility to Grow Your Business', 'As your business develops, you may be able to expand your activities, hire employees, open branches or explore additional commercial opportunities, subject to the required approvals.']
          ]
        },
        {
          t: 'tabs', h: 'Types of Mainland Business Licences in Dubai', intro: 'Choosing the correct business licence is an important part of mainland company setup. The licence type depends on the activities you intend to carry out.', items: [
            ['Commercial License', 'A commercial licence is suitable for businesses involved in buying, selling and trading goods. It can cover activities such as general trading, retail, wholesale, import and export, depending on the approved business activities.'],
            ['Professional License', 'A professional licence is generally intended for service-based businesses and individuals offering specialised expertise. Examples include consultancy, management services, design, technical services and other professional activities.'],
            ['Industrial License', 'An industrial licence is intended for businesses involved in manufacturing, production, processing and other industrial activities. Depending on the business, additional approvals and facility requirements may apply.']
          ], outro: 'India GCC Business Lounge helps clients understand the available licensing options and identify a suitable licence based on their business plans.'
        },
        { t: 'checks', h: 'Who Should Choose a Mainland Setup?', intro: 'A Dubai Mainland company is ideal for businesses that:', items: ['Plan to conduct business directly with the local UAE market or government entities.', 'Require flexibility to operate across all Emirates.', 'Intend to tender for government contracts or large-scale projects.', 'Aim for direct retail sales, professional services, or manufacturing within the UAE.', 'Seek to establish a significant physical presence with varied office locations.'] },
        {
          t: 'steps', h: 'Mainland Company Formation Process in Dubai', intro: 'Setting up a mainland company involves several steps, and the exact requirements depend on the business activity and legal structure. Our team assists clients throughout the process.', items: [
            ['Business Activity Selection', 'Identify the activities you intend to carry out and check the relevant licensing requirements.'],
            ['Legal Structure Selection', 'Choose an appropriate legal structure based on the number of shareholders and business objectives.'],
            ['Trade Name Reservation', 'Select and reserve a business name in accordance with the applicable naming rules.'],
            ['Initial Approval', 'Obtain the required initial approval from the relevant authority.'],
            ['Documentation and Additional Approvals', 'Prepare the necessary documents and obtain any external approvals required for the chosen activity.'],
            ['Office Address and Tenancy Requirements', 'Arrange suitable premises and complete the relevant tenancy documentation where required.'],
            ['Trade Licence Issuance', 'Complete the registration requirements and obtain the mainland business licence.']
          ], outro: 'India GCC Business Lounge assists with documentation, application coordination and related government procedures to make the company registration process easier to manage.'
        },
        { t: 'checks', docs: true, h: 'Documents Required for Mainland Company Setup in Dubai', intro: 'The documents required for mainland company formation depend on the business activity, legal structure and shareholders involved. Commonly requested documents include:', items: ['Passport copies of shareholders and partners', 'UAE visa copies, if applicable', 'Emirates ID copies, for UAE residents', 'Proposed trade names', 'Details of the intended business activities', 'Passport-size photographs, where required', 'Memorandum of Association (MOA), where applicable', 'Tenancy contract and related office documents, where required', 'Additional approvals or supporting documents for regulated activities'], outro: 'Some business activities may require additional documentation or approval from the relevant authorities.' },
        {
          t: 'table', h: 'Mainland vs Free Zone Company Setup in Dubai', intro: 'Both mainland and free zone company formation offer different advantages. The right choice depends on your business activity, target customers, operating requirements and long-term plans.',
          head: ['Factor', 'Mainland', 'Free Zone'], rows: [
            ['Registration', 'Relevant mainland economic department', 'Selected free zone authority'],
            ['Business market', 'UAE local market and international markets, subject to licence', 'Depends on free zone regulations and applicable mainland permissions'],
            ['Foreign ownership', '100% for most eligible activities', 'Generally 100%'],
            ['Office options', 'Premises meeting applicable licensing requirements', 'Depends on the selected free zone'],
            ['Business activities', 'Wide range of commercial, professional and industrial activities', 'Activities permitted by the selected free zone'],
            ['Best suited for', 'Businesses targeting the UAE local market', 'Businesses seeking a specific free zone environment']
          ], outro: 'If you are unsure which option is right for your business, contact IGCC, we can help you understand the differences between mainland and free zone company formation.'
        },
        {
          t: 'why', h: 'Why Choose IGCC for Mainland Company Formation?', intro: 'Navigating the process of establishing a Mainland company can be complex, involving numerous approvals from various government departments. At IGCC Business Consultancy, we simplify every step. Our expert consultants provide:', items: [
            ['Free Consultation', 'Understanding your business model to recommend the optimal legal structure and license.'],
            ['Documentation & Approvals', 'Meticulous preparation and submission of all required legal paperwork to DED (Department of Economic Development) and other authorities.'],
            ['PRO Services', 'Efficient handling of all government liaisons, permits, and administrative tasks.'],
            ['Visa Processing', 'Streamlined assistance for investor, partner, and employee visas.'],
            ['Corporate Banking', 'Guidance on opening corporate bank accounts in the UAE.'],
            ['Office Space Solutions', 'Support in finding the perfect commercial space for your operations.']
          ], outro: 'Let IGCC be your trusted partner in establishing a robust and thriving presence on the Dubai Mainland.'
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['How much does it cost to set up a mainland company in Dubai?', 'The cost of mainland company setup in Dubai depends on the business activity, licence type, legal structure, office requirements, visa allocation and any additional approvals. India GCC Business Lounge can help you understand the expected costs based on your business requirements.'],
            ['Can foreigners own 100% of a mainland company in Dubai?', 'Yes. Most mainland business activities in Dubai allow 100% foreign ownership. However, certain strategic activities may have additional ownership restrictions or approval requirements. It is important to check the eligibility of your chosen business activity before registration.'],
            ['Can Indian citizens open a mainland company in Dubai?', 'Yes. Indian citizens can establish mainland companies in Dubai, subject to the applicable licensing and regulatory requirements. Many business activities allow full foreign ownership, and Indian entrepreneurs can apply for suitable investor or partner residency visas where eligible.'],
            ['What is the difference between a mainland and free zone business licence?', 'A mainland business licence allows a company to operate across the UAE market, subject to its licensed activities. A free zone business licence is issued by a specific free zone authority and is subject to that zone’s regulations. The right option depends on your target customers, business activity and operational requirements.'],
            ['How long does it take to obtain a mainland business licence in Dubai?', 'The processing time depends on the selected business activity, legal structure, documentation and any additional government approvals required. Some straightforward activities may be processed relatively quickly, while regulated activities can take longer.'],
            ['Can I renew my mainland trade licence through IGCC?', 'Yes. India GCC Business Lounge provides assistance with trade licence renewal in Dubai, including documentation and relevant government transaction procedures. Renewal requirements depend on the company’s licence and business activity.'],
            ['Do mainland companies need a physical office in Dubai?', 'Office and premises requirements depend on the business activity, legal structure and applicable licensing rules. Many mainland companies need an approved business address and tenancy documentation. Virtual office arrangements should be checked with the relevant authority before relying on them for licence registration.'],
            ['Can I get an investor visa after setting up a mainland company?', 'Eligible company owners and partners may apply for an investor or partner residence visa after completing the relevant company and immigration procedures. The requirements depend on the company structure and applicable immigration regulations.']
          ]
        },
        { t: 'cta', h: 'Start your Mainland company', p: 'Talk to IGCC about your business activity, licence type and legal structure.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── FREEZONE ───────────────────────── */
    freezone: {
      title: 'Free Zone Business Setup in Dubai | Freezone Licence – IGCC',
      blocks: [
        { t: 'pagehero', eyebrow: 'Business Setup · Free Zone', h: 'Free Zone Company Formation in Dubai, UAE', p: 'Starting a company in a UAE free zone can be a suitable option for entrepreneurs who want to establish a business with full foreign ownership and access to facilities designed for specific industries. The right choice depends on your business activity, licence requirements, budget and plans for operating in the UAE.', cta: ['BOOK A FREE CONSULTATION', WA] },
        { t: 'prose', p: ['India GCC Business Lounge assists entrepreneurs and investors with free zone company formation in Dubai. From comparing suitable free zones and selecting a business licence to preparing documents and coordinating visa and office requirements, our team can help you understand the steps involved. Whether you are an Indian entrepreneur planning your first UAE company or an existing business looking to expand, we can help you assess the available free zone setup options.'] },
        { t: 'split', img: 'img/office.webp', h: 'What Is a Free Zone Company in the UAE?', p: ['A free zone company is a business registered with a specific free zone authority in the UAE. Each free zone operates under its own authority and has rules covering permitted business activities, legal structures, licensing, office facilities and other registration requirements. Free zones are often selected by businesses involved in international trade, consulting, technology, media, logistics and other specialized sectors. They can offer 100% foreign ownership and business facilities suited to the relevant industry.', 'Dubai has more than 20 free zones, each with its own focus and registration requirements. Choosing the right one involves more than comparing licence prices. Your intended activity, visa needs, office requirements and plans for serving customers in the UAE should all be considered.'] },
        {
          t: 'cards', num: true, h: 'Benefits of Free Zone Business Setup in Dubai', items: [
            ['100% Foreign Ownership', 'Many UAE free zones allow foreign investors to own 100% of their company without requiring a UAE national shareholder. This makes free zone company formation an option for international entrepreneurs who want to retain ownership and control of their business.'],
            ['Repatriation of Capital and Profits', 'Free zone frameworks generally allow investors to transfer capital and profits abroad, subject to applicable laws and financial requirements.'],
            ['Business Facilities for Different Industries', 'Some free zones focus on particular sectors, such as technology, media, logistics, finance, trading and manufacturing. This can give companies access to relevant infrastructure and industry-specific support.'],
            ['Flexible Office Options', 'Depending on the free zone and licence, businesses may be able to choose from flexi-desks, shared workspaces, dedicated offices, warehouses or other facilities.'],
            ['Streamlined Registration', 'Each free zone authority manages its own registration and licensing process. Many offer online application facilities and support services, although the steps and processing times differ between zones.']
          ]
        },
        {
          t: 'tabs', h: 'Types of Free Zone Business Licences in the UAE', intro: 'The appropriate free zone business licence depends on the activities the company intends to carry out. Common licence categories include:', items: [
            ['Commercial Licence', 'A commercial licence is generally used by businesses involved in trading activities, including buying and selling goods, import, export, distribution and other permitted commercial activities.'],
            ['Professional or Service Licence', 'This licence category is suitable for service-based businesses such as consultancy, management services, design, IT services and other professional activities permitted by the relevant free zone.'],
            ['Industrial Licence', 'An industrial licence is intended for activities such as manufacturing, processing, assembly and production. The business may need suitable premises and additional approvals depending on its operations.'],
            ['E-commerce Licence', 'Some free zones provide licences for businesses selling products or services online. The permitted activities and requirements vary by authority.']
          ], outro: 'The exact licence names and activities differ between free zones, so the chosen authority should confirm whether your proposed business activity is permitted.'
        },
        {
          t: 'steps', h: 'How to Set Up a Free Zone Company in Dubai?', intro: 'The registration process varies by free zone, but it generally involves the following steps:', items: [
            ['Choose your business activity', 'Identify the activities your company will carry out and check which free zones permit them.'],
            ['Select a suitable free zone', 'Compare location, industry focus, licence options, facilities, visa allocation and costs.'],
            ['Choose the legal structure', 'Decide whether to register as an FZE, FZCO, free zone LLC or an eligible branch structure, depending on the authority’s rules.'],
            ['Reserve the trade name', 'Submit a proposed company name for approval.'],
            ['Prepare and submit documents', 'Provide the shareholder and company details requested by the free zone.'],
            ['Arrange office facilities', 'Select the required flexi-desk, office or other approved facility, where applicable.'],
            ['Obtain the business licence', 'Complete the authority’s registration requirements and pay the applicable fees.'],
            ['Proceed with visa and other formalities', 'Apply for eligible investor, partner or employee visas and complete any related requirements.']
          ]
        },
        { t: 'checks', h: 'Who Should Choose a Freezone Setup?', intro: 'A UAE Free Zone company is an ideal choice for businesses that:', items: ['Are primarily focused on international trade, import, and export.', 'Require 100% foreign ownership and full repatriation of profits.', 'Are in specific industries that align with a Free Zone’s specialization (e.g., media, tech, finance, logistics).', 'Aim to reduce tax liabilities and benefit from customs exemptions.', 'Seek a specialized ecosystem with state-of-the-art infrastructure and networking opportunities.', 'Prefer simplified administrative procedures and a faster setup timeline.'] },
        {
          t: 'why', h: 'Why Choose IGCC for Free Zone Company Formation?', intro: 'With over 45 Free Zones across the UAE, selecting the right one for your business can be a complex decision. IGCC Business Consultancy acts as your expert guide, ensuring you make the most informed choice. Our comprehensive support includes:', items: [
            ['Jurisdiction Analysis', 'Identifying the Free Zone that best aligns with your business activity, budget, and long-term goals.'],
            ['License & Activity Guidance', 'Advising on the appropriate license type (commercial, professional, industrial, etc.) for your chosen Free Zone.'],
            ['Documentation Management', 'Meticulous preparation and submission of all required legal documents and applications.'],
            ['Visa & Immigration Services', 'Streamlined processing for investor, partner, and employee visas.'],
            ['Office & Facility Solutions', 'Assistance in securing flexi-desks, dedicated offices, warehouses, or industrial plots within your chosen Free Zone.'],
            ['Corporate Banking Support', 'Guidance on opening corporate bank accounts in the UAE.']
          ], outro: 'Planning to establish a free zone company in Dubai? Contact IGCC to discuss your business activity and the available setup options. Let IGCC be your strategic partner in establishing a successful and globally connected Freezone company in Dubai and the UAE.'
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What is a free zone business licence in Dubai?', 'A free zone business licence is issued by a UAE free zone authority and allows a company to conduct the activities approved under that licence. The permitted activities and requirements depend on the selected free zone.'],
            ['Can foreigners own 100% of a free zone company in Dubai?', 'Yes. UAE free zones generally allow 100% foreign ownership, so an international investor can establish a company without a UAE national shareholder, subject to the authority’s requirements.'],
            ['How much does it cost to set up a free zone company in Dubai?', 'The cost depends on the free zone, business activity, licence type, office package, number of visas and any additional approvals. Request a quotation based on your actual business requirements rather than relying on a single advertised package price.'],
            ['Can an Indian citizen start a free zone company in Dubai?', 'Yes. Indian citizens can establish companies in UAE free zones, subject to the selected authority’s registration, licensing and documentation requirements.'],
            ['Can a free zone company do business in mainland Dubai?', 'A free zone company may need the relevant licence, permit, branch arrangement or other approval to conduct business in the mainland market. The applicable route depends on the activity and current regulations.'],
            ['Can I set up a free zone company with a virtual office?', 'Some free zones offer flexi-desk or virtual office arrangements, but not every package or business activity qualifies. Check the authority’s requirements before selecting an office option.'],
            ['What documents are required to register a free zone company?', 'Common requirements include shareholder passport copies, photographs, proposed business activities, company name details and application forms. Additional documents may be requested depending on the legal structure and business activity.'],
            ['How long does free zone company formation take in Dubai?', 'The timeframe varies according to the free zone authority, business activity, document verification and any external approvals. The authority can confirm the expected timeline once the application requirements are clear.']
          ]
        },
        { t: 'cta', h: 'Find the right Free Zone', p: 'Compare free zones, licences and visa allocations with our team.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── OFFSHORE ───────────────────────── */
    offshore: {
      title: 'Offshore Company Formation in UAE – IGCC',
      blocks: [
        { t: 'pagehero', eyebrow: 'Business Setup · Offshore', h: 'Offshore Company Formation in UAE', p: 'An offshore company in the UAE can be a suitable structure for international entrepreneurs, investors and businesses that need a legal entity for holding assets, managing overseas investments or conducting permitted international activities. Unlike mainland and free zone companies, an offshore company is generally not designed for running day-to-day business operations within the UAE. It is important to understand the permitted activities, registration requirements and limitations before choosing this structure.', cta: ['BOOK A FREE CONSULTATION', WA] },
        { t: 'prose', p: ['India GCC Business Lounge assists entrepreneurs and investors with offshore company formation in the UAE. From comparing available jurisdictions to preparing incorporation documents and coordinating registration, our team can help you understand the process and identify an option that suits your business objectives.'] },
        { t: 'split', img: 'img/laptop.webp', h: 'What Is an Offshore Company in UAE?', p: ['An offshore company is a legal entity registered under the regulations of a designated offshore jurisdiction in the UAE. It is commonly used for international business structuring, holding shares in other companies, managing investments and owning eligible assets. Offshore companies operate differently from mainland and free zone businesses. They are generally established for activities outside the UAE domestic market and are not intended to operate as ordinary local trading companies.', 'The UAE has offshore registration options such as RAK ICC and JAFZA Offshore. Each jurisdiction has its own regulations, incorporation requirements and permitted activities. Before registering, it is important to consider the company’s intended purpose, ownership structure, banking requirements and applicable tax obligations.'] },
        {
          t: 'cards', num: true, h: 'Benefits of UAE Offshore Company Formation', intro: 'Establishing an offshore company in the UAE provides distinct benefits, including:', items: [
            ['100% Foreign Ownership', 'UAE offshore structures generally allow full foreign ownership. International investors can establish and own a company without requiring a UAE national shareholder, subject to the relevant jurisdiction’s regulations.'],
            ['No Requirement for an Operational Office', 'An offshore company generally does not need a commercial office or operational premises in the UAE in the same way as a mainland or free zone operating company. However, it must meet the registered office and registered agent requirements of its jurisdiction.'],
            ['International Business and Investment Activities', 'Offshore companies can be useful for certain permitted international activities, including holding investments, owning shares in other companies and managing overseas business interests.'],
            ['Holding Company and Asset Ownership', 'A common use of offshore structures is to hold shares, investments and other eligible assets. Certain offshore jurisdictions also allow ownership of property in designated areas, subject to their regulations.'],
            ['Corporate Privacy', 'Offshore jurisdictions have company registration and disclosure rules that may offer confidentiality for certain ownership and corporate information. However, companies must still comply with applicable beneficial ownership, anti-money laundering and reporting requirements.']
          ]
        },
        {
          t: 'tabs', h: 'Leading Offshore Jurisdictions in the UAE', intro: 'The UAE offers several internationally recognized offshore jurisdictions, each with unique advantages:', items: [
            ['RAK ICC', 'Ras Al Khaimah International Corporate Centre (RAK ICC): Known for its cost-effectiveness, efficient setup process, and a modern, investor-friendly legal framework. It offers high levels of privacy and is popular for holding companies and international trading.'],
            ['JAFZA Offshore', 'Jebel Ali Free Zone Authority (JAFZA) Offshore: A prestigious option in Dubai, offering the unique advantage of potentially owning real estate in specific approved areas of Dubai, alongside robust international business capabilities.'],
            ['Ajman Offshore', 'Ajman Offshore: Often recognized as a highly affordable and straightforward option, offering quick incorporation and strong confidentiality for international business activities.']
          ]
        },
        {
          t: 'why', h: 'Who Should Choose an Offshore Setup?', intro: 'A UAE Offshore company is an excellent choice for:', items: [
            ['International Traders', 'Businesses engaged in global import/export activities without needing a physical presence in the UAE.'],
            ['Holding Companies', 'Entities formed to hold shares in other companies, intellectual property, or various international assets.'],
            ['Consultants & Service Providers', 'Professionals offering services globally, who do not require a physical office.'],
            ['Asset Protection & Wealth Management', 'Individuals or corporations seeking to protect assets and manage wealth discreetly.'],
            ['E-commerce & Digital Businesses', 'Online ventures serving an international clientele.']
          ]
        },
        { t: 'dual', h: 'Activities and Limitations of UAE Offshore Companies', intro: 'Understanding what an offshore company can and cannot do is essential before registration.', a: ['An offshore company may be used for permitted activities such as:', ['Holding shares in other companies', 'Holding eligible investments and assets', 'Certain international trading arrangements', 'Owning intellectual property', 'Managing international business interests']], b: ['However, offshore companies generally have important limitations:', ['They cannot simply operate as ordinary UAE mainland trading businesses.', 'They do not generally receive the same operational business licence as a mainland or free zone company.', 'They do not automatically qualify for UAE employment or investor residence visas.', 'They are not designed for maintaining ordinary operational office facilities in the UAE.', 'Banking facilities are subject to individual bank approval and due diligence.']], outro: 'The exact permitted activities depend on the offshore jurisdiction and its regulations. JAFZA, for example, sets out specific permitted activities and conditions in its offshore regulations.' },
        {
          t: 'table', h: 'Offshore vs Mainland vs Free Zone Company in the UAE', intro: 'Choosing the correct business structure is important because each option serves a different purpose.',
          head: ['Comparison', 'Offshore', 'Mainland', 'Free Zone'], rows: [
            ['Main purpose', 'Holding and permitted international activities', 'Operating a business in the UAE market', 'Operating under a free zone authority'],
            ['Local UAE trading', 'Generally restricted without additional licensing', 'Yes, within licensed activities', 'Subject to applicable permissions and arrangements'],
            ['Foreign ownership', 'Generally 100%', '100% for most eligible activities', 'Generally 100%'],
            ['Operational office', 'Generally not required', 'Depends on licence and activity', 'Depends on zone and licence package'],
            ['UAE residence visas', 'Not normally provided through offshore incorporation', 'Available subject to eligibility', 'Available subject to eligibility and package'],
            ['Registration', 'Offshore authority', 'Mainland licensing authority', 'Relevant free zone authority']
          ], links: ['If you plan to operate a business locally, explore our other company formation services:', [['Mainland Company Setup in Dubai', '#mainland'], ['Free Zone Company Formation in Dubai', '#freezone'], ['Business Setup in Dubai', '#business-setup']]]
        },
        {
          t: 'why', h: 'Your Expert Guide to Offshore Company Formation with IGCC', intro: 'Choosing the right offshore jurisdiction and navigating the registration process requires specialized expertise. IGCC Business Consultancy provides end-to-end support, ensuring your offshore setup is compliant, efficient, and perfectly aligned with your international business objectives. Our services include:', items: [
            ['Jurisdiction Selection', 'Expert advice on selecting the most suitable UAE offshore authority (RAK ICC, JAFZA Offshore, or Ajman Offshore) based on your specific needs.'],
            ['Document Preparation', 'Meticulous compilation and submission of all required legal documents.'],
            ['Registered Agent Services', 'Fulfilling the mandatory requirement for a registered agent and office address.'],
            ['Bank Account Assistance', 'Guiding you through the process of opening a corporate bank account in the UAE or internationally.'],
            ['Ongoing Compliance Support', 'Ensuring your offshore company remains compliant with local regulations.']
          ], outro: 'Considering an offshore company in the UAE? Contact IGCC to discuss your requirements and the available registration options. Partner with IGCC to establish a powerful and private offshore presence, giving your international ventures a strategic edge from the heart of the UAE.'
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What is an offshore company in the UAE?', 'An offshore company is a legal entity registered under a designated UAE offshore jurisdiction. It is commonly used for holding assets, owning shares and managing permitted international business interests.'],
            ['Can a foreigner own 100% of an offshore company in the UAE?', 'Yes. UAE offshore jurisdictions generally permit full foreign ownership, subject to the relevant authority’s regulations and registration requirements.'],
            ['Can an offshore company conduct business in Dubai?', 'An offshore company is generally not permitted to conduct ordinary business activities in the UAE domestic market without the necessary licence or permission. If you want to operate locally, consider a mainland or free zone company.'],
            ['Can an offshore company sponsor a UAE residence visa?', 'Offshore incorporation does not normally provide an investor or employee residence visa. If obtaining UAE residency through your company is a priority, consider the relevant mainland or free zone options.'],
            ['Can an offshore company open a UAE bank account?', 'An offshore company may apply for a UAE corporate bank account, but approval is not guaranteed. Banks assess the company’s activities, ownership, source of funds, business purpose and supporting documentation.'],
            ['Is an offshore company tax-free in the UAE?', 'An offshore company should not automatically be assumed to be exempt from UAE corporate tax or tax obligations in other countries. The applicable treatment depends on the company’s activities, structure, tax status and relevant legislation. Professional tax advice should be obtained before incorporation.'],
            ['What is the difference between RAK ICC and JAFZA Offshore?', 'Both provide offshore company registration, but they operate under different regulatory frameworks. Their incorporation requirements, permitted activities, fees and other conditions differ. The right choice depends on the company’s intended purpose.'],
            ['Can an offshore company own property in Dubai?', 'Certain offshore companies, including eligible JAFZA offshore entities, may be permitted to own property in designated areas, subject to the applicable regulations and approvals.']
          ]
        },
        { t: 'cta', h: 'Plan your offshore structure', p: 'Discuss your requirements and the available registration options with IGCC.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── SERVICES ───────────────────────── */
    services: {
      title: 'Business & Corporate Services in Dubai | IGCC',
      blocks: [
        { t: 'pagehero', eyebrow: 'Services', h: 'Business & Corporate Services in Dubai, UAE', p: 'India GCC Business Lounge provides business setup and corporate support services to entrepreneurs, investors and companies across the UAE. Whether you are planning to establish a new company, manage employee visas or take care of ongoing government documentation, our team can help you understand and manage the necessary procedures.', cta: ['BOOK A FREE CONSULTATION', WA] },
        { t: 'prose', p: ['Our services cover company formation, corporate PRO assistance, employment and residency visas, document attestation and other business requirements. We work with clients at different stages of their business journey, helping them handle essential administrative processes while they focus on their operations.'] },
        { t: 'svcgrid', items: servicesList.concat(servicesExtra) },
        { t: 'cta', h: 'Business Consultancy in Dubai, UAE', p: 'Tell us what your business needs and we will guide you through the next step.', cta: ['BOOK A FREE CONSULTATION', WA] }
      ]
    },

    /* ───────────────────────── VISA ───────────────────────── */
    'visa-services': {
      title: 'Visa Services Dubai | Employment, Family & Investor Visa',
      blocks: [
        { t: 'pagehero', eyebrow: 'Services · Visa', h: 'Visa Services in Dubai', p: 'Getting the right UAE residence visa is the first step to living, working or running a company in Dubai. IGCC handles the full process for you, from checking eligibility and preparing documents to government submission, medical tests, Emirates ID and visa stamping, so you can focus on your business or your move. Whether you are hiring staff, becoming a company partner, bringing your family to Dubai or renewing an existing visa, our team guides you through each step and tells you exactly what is needed before anything is submitted.', cta: ['Get a Free Visa Consultation', WA], img: 'img/travel.webp' },
        {
          t: 'visacards', h: 'Our Visa Services in Dubai', items: [
            ['Employment visa', 'An employment visa allows a person to live and work in the UAE under a licensed company. We manage the employment visa process for new hires, whether they are applying from outside the UAE or changing their status from inside the country.', 'What we handle:', ['Employment entry permit or status change', 'Medical fitness test appointment', 'Emirates ID biometrics', 'Visa stamping in the passport', 'Labour contract registration']],
            ['Company visa', 'If you own a company, your visa options and visa allowance depend on your licence, jurisdiction and office arrangement. Our company visa services cover everything a business needs to hire and manage its team:', '', ['Establishment card and immigration file setup', 'Employee visa applications for new hires', 'Visa quota guidance based on your licence and office space', 'Visa cancellation and status change when employees leave', 'Ongoing visa administration through our PRO team']],
            ['Family visa', 'UAE residents who meet the sponsorship conditions can bring their spouse, children and, in some cases, parents to live with them. We prepare and submit the family visa application and keep you informed at each stage.', 'Typical documents:', ["Sponsor's passport, Emirates ID and residence visa", 'Passport copies and photographs of family members', 'Attested marriage certificate and birth certificates', 'Proof of income and accommodation', 'Health insurance, where required']]
          ]
        },
        {
          t: 'steps', h: 'How Our Visa Process Works', items: [
            ['Consultation', 'Tell us your situation and the visa you need. We confirm which visa type and route apply to you.'],
            ['Document check', 'We list exactly which documents are required for your case and verify them before submission.'],
            ['Application and approval', 'We submit to the relevant UAE authorities and track the application.'],
            ['Medical test and Emirates ID', 'We coordinate your medical fitness test and Emirates ID biometrics.'],
            ['Visa stamping', 'Once approved, your visa is issued and stamped in your passport.']
          ]
        },
        {
          t: 'why', h: 'Why Choose IGCC for Visa Services in Dubai', items: [
            ['One team for company and visa needs', 'Business setup, licence renewal, PRO work and visas are handled together.'],
            ['Clear document checklists', 'You know what to prepare before you start, which reduces delays and rejections.'],
            ['Support for Indian and international clients', 'We understand the document and attestation requirements Indian applicants commonly face.'],
            ['Direct communication', 'Call or WhatsApp us for updates at any stage.']
          ]
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What types of visa services do you offer in Dubai?', 'We handle employment visas, company visa services, investor and partner visas, family visas and visa renewals. For long-term residency, we also offer Golden Visa assistance.'],
            ['How long does an employment visa take in Dubai?', 'Processing time depends on whether the employee is inside or outside the UAE, whether medical tests and Emirates ID are completed promptly, and the company’s file status. We give you a realistic timeline once we review your case.'],
            ['Can I get an investor or partner visa if I own a company in Dubai?', 'Owners and partners of a UAE company can generally apply, but eligibility depends on the company’s licence, jurisdiction and structure. Contact us with your licence details and we will confirm the route.'],
            ['Who can I sponsor on a family visa?', 'Eligible residents can sponsor a spouse and children, and in some cases parents. Requirements, including income and accommodation, vary by family member and may change, so we verify the current rules before applying.'],
            ['When should I renew my UAE residence visa?', 'Begin the renewal process before your visa expires. Late renewal can lead to fines, so contact us early and we will prepare the application and documents.'],
            ['Do I need a company to apply for a UAE visa?', 'Not always. Employees are sponsored by their employer, and family members are sponsored by a resident. Owners and investors can obtain visas through their own company. We help you identify the right category.']
          ]
        },
        { t: 'cta', h: 'Talk to Our Visa Team', p: 'Tell us the visa you need and who the sponsor is. We will confirm the documents for your case before we prepare anything.', cta: ['WhatsApp Us', WA] }
      ]
    },

    /* ───────────────────────── GOLDEN VISA ───────────────────────── */
    'golden-visa': {
      title: 'Golden Visa Services UAE | 10-Year Residency in Dubai',
      blocks: [
        { t: 'pagehero', gold: true, eyebrow: '10-Year Residency for Investors, Entrepreneurs and Professionals', h: 'Golden Visa Services in the UAE', p: 'The UAE Golden Visa gives eligible investors, business owners, skilled professionals and other qualifying applicants a long-term residence visa of up to 10 years, with no local sponsor required. IGCC provides complete Golden Visa services in the UAE: we check your eligibility, prepare your documents, submit your application and guide you through medical tests, Emirates ID and visa issuance.', cta: ['Check My Golden Visa Eligibility', WA] },
        { t: 'prose', p: ['If you are not sure which Golden Visa category fits you, our team will review your profile and tell you honestly whether you qualify before you commit to anything.'] },
        {
          t: 'cards', h: 'Benefits of the Golden Visa in Dubai', intro: 'The UAE Golden Visa is a long-term residency programme for people who contribute to the country’s economy and talent base. It is usually issued for 10 years and is renewable.', cols: 3, items: [
            ['Long-term residency', 'Live in the UAE for up to 10 years, renewable.'],
            ['No sponsor needed', 'You hold the visa in your own right, without depending on an employer.'],
            ['Family sponsorship', 'Sponsor your spouse and children, and in many cases other family members.'],
            ['Flexibility to travel', 'Holders can stay outside the UAE for extended periods without the visa being cancelled.'],
            ['Work and business freedom', 'Live, work and run a business in the UAE.'],
            ['Domestic staff sponsorship', 'Sponsor household staff under the programme’s conditions.']
          ]
        },
        {
          t: 'table', h: 'UAE Golden Visa Eligibility: Who Can Apply?', head: ['Category', 'Eligibility basis'], rows: [
            ['Real estate investors', 'Property in the UAE with a total value of at least AED 2 million'],
            ['Investors in funds or deposits', 'Investment of at least AED 2 million in an approved fund or deposit'],
            ['Entrepreneurs and business owners', 'Qualifying business ownership, such as capital or tax contribution thresholds'],
            ['Skilled professionals', 'High monthly salary (commonly AED 30,000 or more), a valid employment contract and an attested degree, in approved occupations'],
            ['Exceptional talents', 'Scientists, doctors, inventors, creatives, and other approved fields, with a supporting endorsement'],
            ['Outstanding students and graduates', 'Top academic performance, as recognised by the authorities']
          ]
        },
        {
          t: 'steps', h: 'Our Golden Visa Application Process', items: [
            ['Eligibility consultation', 'We review your profile and confirm which category applies.'],
            ['Document preparation', 'You receive a clear checklist, and we verify your documents before submission.'],
            ['Application submission', 'We submit to the relevant UAE authorities and track the status.'],
            ['Medical test and Emirates ID', 'We coordinate your medical fitness test and biometrics.'],
            ['Visa issuance', 'Your Golden Visa is issued and your Emirates ID is delivered.']
          ]
        },
        {
          t: 'why', h: 'Why Choose IGCC as Your Golden Visa Consultants in Dubai', items: [
            ['Honest eligibility check first', 'We tell you whether you qualify before you spend time and money.'],
            ['Business and visa under one roof', 'Company setup, licensing, PRO services and visas are handled by one team.'],
            ['Experience with Indian and international clients', 'We understand the document and attestation requirements applicants often face.'],
            ['Clear communication', 'Reach us by phone or WhatsApp at any stage.']
          ]
        },
        {
          t: 'table', h: 'Golden Visa vs Other UAE Residence Visas', head: ['', 'Golden Visa', 'Standard residence visa'], rows: [
            ['Validity', 'Up to 10 years, renewable', 'Usually 2 years'],
            ['Sponsor required', 'No', 'Employer, company or family sponsor'],
            ['Best for', 'Investors, entrepreneurs, top professionals', 'Employees, company owners, dependents'],
            ['Related page', 'This page', '<a href="#visa-services">Visa services in Dubai</a>']
          ]
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What is the UAE Golden Visa?', 'The UAE Golden Visa is a long-term residence visa, usually valid for 10 years and renewable, for qualifying investors, entrepreneurs, skilled professionals, and other approved categories.'],
            ['Who is eligible for the Golden Visa in Dubai?', 'Eligibility depends on your category, such as property investment, business ownership, a high professional salary or exceptional talent. We review your profile and confirm which route applies.'],
            ['How much property do I need to buy for a Golden Visa?', 'The property route has a minimum total property value, which is commonly stated as AED 2 million. The authorities can change the conditions, so contact us and we will confirm the current requirement before you buy.'],
            ['Can I get a Golden Visa without buying property?', 'Yes. Other routes include investment in approved funds, qualifying business ownership, professional salary-based eligibility and exceptional talent categories.'],
            ['Can I sponsor my family on a Golden Visa?', 'Golden Visa holders can generally sponsor their spouse and children, and in many cases other family members. We confirm what applies to your situation.'],
            ['How long does the Golden Visa application take?', 'Processing time depends on your category, how complete your documents are and the stage of approvals. We give you a realistic timeline after reviewing your case.'],
            ['Do you offer Golden Visa services for Indian nationals?', 'Yes. We help Indian and international applicants prepare their documents, including attestations where needed, and manage the full application.']
          ]
        },
        { t: 'cta', h: 'Start Your Golden Visa Application', p: 'Tell us about your investment, business or profession. We will confirm whether you qualify and which documents you need.', cta: ['WhatsApp Us', WA] }
      ]
    },

    /* ───────────────────────── PRO ───────────────────────── */
    'pro-services': {
      title: 'PRO Services Dubai | Trade Licence Renewal & Visa Support',
      blocks: [
        { t: 'pagehero', eyebrow: 'Trade Licence Renewal, Visas and Government', h: 'PRO Services in Dubai', p: 'Running a company in Dubai means dealing with a lot of government offices. Licences to renew, visas to process, Emirates IDs to issue, documents to attest. Each one has its own forms, its own deadlines and its own way of rejecting an application over a missing stamp. That is where our PRO services in Dubai come in. We take care of the paperwork and the government visits, so you can spend your time on customers, staff and growth. You tell us what your company needs, and we tell you exactly what we need from you before we start.', cta: ['Talk to Our PRO Team', WA] },
        { t: 'split', img: 'img/office.webp', h: 'What Are PRO Services in Dubai?', p: ['PRO stands for Public Relations Officer. In the UAE, that does not mean press releases. A PRO is the person who deals with government departments on behalf of a company: submitting applications, collecting approvals, renewing licences and keeping records in order. Some companies hire a full-time PRO. Many choose outsourced PRO services instead, where a specialist company like IGCC handles the work for a monthly fee or a fee per transaction. For most small and mid-sized businesses, that is simpler and usually more flexible.'], note: 'PRO service or typing centre? A typing centre prepares individual applications for whoever walks in. A PRO service works for your company on an ongoing basis. It knows your licence, your staff and your renewal dates, so nothing falls through the cracks.' },
        { t: 'licence', h: 'Trade Licence Renewal in Dubai', p: 'Your trade licence is what keeps your company legally open, and it needs to be renewed on time every year. Miss the date and you can face fines, and your visa and bank processes can get stuck while the licence is expired. That is a headache nobody needs. We track your expiry date, prepare the renewal and handle it with the relevant authority, whether that is Dubai’s licensing department for a mainland company or the authority of your free zone.', listH: 'What we usually need from you:', list: ['A copy of your current trade licence', 'Your valid tenancy contract or Ejari', 'Passport copies and Emirates IDs of owners or partners', 'Any approvals tied to your business activity', 'Other items specific to your authority, which we confirm before we start'], after: 'Requirements differ between mainland and free zone companies and can change, so we check what applies to you first. If you are still deciding on a structure, read our guides to <a href="#mainland">mainland company setup</a> and <a href="#freezone">free zone company setup</a>, or see our overview of <a href="#business-setup">business setup in Dubai</a>.', tip: 'Tip: Contact us a few weeks before expiry. Renewals are quick when the documents are ready, and slow when we find a missing one on the last day.' },
        {
          t: 'cards', h: 'Our Corporate PRO Services in Dubai', cols: 2, items: [
            ['PRO Support for Company Visas and Employees', 'Hiring someone in Dubai? We manage the full employee visa process, including the entry permit, medical test, Emirates ID and visa stamping. We also handle visa renewals and cancellations when your team changes. The details of each visa type are on our <a href="#visa-services">visa services page</a>, covering employment visas, company visa services, investor and partner visas, family visas and visa renewal in Dubai.'],
            ['Document Attestation and Clearing', 'Many visa and licence applications need attested documents: degree certificates, marriage certificates, powers of attorney and more. If attestation is part of your application, we can coordinate it as part of the same job. See our <a href="#document-attestation">document attestation service in Dubai</a> for how that works.']
          ]
        },
        {
          t: 'why', h: 'Who Needs PRO Services in Dubai?', items: [
            ['New companies', 'that need their licence, establishment card and first visas sorted out without a learning curve.'],
            ['Small and growing businesses', 'that do not want a full-time PRO on the payroll for a few transactions a month.'],
            ['Foreign-owned and remotely managed companies', 'including owners living abroad who cannot visit government offices in person.'],
            ['Indian entrepreneurs setting up in the UAE', 'who want one team for licence, visas and renewals. Read our guide to business setup in Dubai for Indians.'],
            ['Established companies', 'that want to hand off the routine renewals and keep their own team focused on the business.']
          ]
        },
        {
          t: 'table', h: 'In-House PRO vs Outsourced PRO Services', head: ['', 'In-house PRO', 'Outsourced PRO (IGCC)'], rows: [
            ['Cost', 'Fixed salary, visa and benefits', 'Pay per transaction or a monthly arrangement'],
            ['Coverage', 'One person, who may be on leave', 'A team that covers absences'],
            ['Know-how', 'Limited to one person’s experience', 'Experience across many licences and authorities'],
            ['Best for', 'Large companies with constant daily transactions', 'Startups, SMEs and companies with occasional transactions']
          ]
        },
        {
          t: 'steps', h: 'How Our PRO Services Work', items: [
            ['Tell us what you need.', 'A renewal, a visa, a full PRO arrangement. A short call or WhatsApp message is enough.'],
            ['We list the documents.', 'You get a clear checklist for your case, so you do not make three trips to find one missing paper.'],
            ['We prepare and submit.', 'Our team handles the applications and visits to the relevant authorities.'],
            ['We keep you updated.', 'You hear from us at each stage, not only when something goes wrong.'],
            ['You get the result.', 'Renewed licence, stamped visa or approved application, delivered to you.']
          ]
        },
        {
          t: 'why', h: 'Why Choose IGCC as Your PRO Services Company in Dubai', items: [
            ['One team for licence, visas and PRO.', 'You do not need to coordinate between three different providers.'],
            ['Clear checklists upfront.', 'We confirm the documents for your case before we prepare anything.'],
            ['We remember your dates.', 'Licence and visa expiry tracking is part of the service, not something you have to chase.'],
            ['Experience with Indian and international owners.', 'We understand the attestation and paperwork challenges that overseas owners often face.'],
            ['A real person on the other end.', 'Call or WhatsApp us when you need an answer.']
          ]
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What are PRO services in Dubai?', 'PRO services cover the government paperwork a company needs, such as trade licence renewal, employee visas, Emirates IDs, labour contracts and document attestation. A PRO handles these on behalf of your company.'],
            ['Are PRO services mandatory in Dubai?', 'No law says you must hire a PRO company. But every company still has to complete these transactions on time. Most businesses use PRO services because it saves time and helps them avoid mistakes and fines.'],
            ['How much do PRO services cost in Dubai?', 'The cost depends on the services you need and how often you need them. Providers usually charge per transaction or a monthly fee, plus government fees. Contact us with your requirements for a clear quote.'],
            ['When should I renew my trade licence in Dubai?', 'Trade licences are renewed every year. Start the process before the expiry date, ideally a few weeks ahead, so there is time to fix any document issues.'],
            ['What happens if my trade licence expires?', 'An expired licence can lead to fines, and it can hold up visa and bank-related transactions for your company. Renew on time, or contact us as soon as you notice it has lapsed.'],
            ['Can you renew my trade licence if I live outside the UAE?', 'In many cases, yes. Because we handle the process for you, owners who live abroad can often complete a renewal without travelling. We confirm what is possible for your licence and authority first.'],
            ['What is the difference between PRO services and a typing centre?', 'A typing centre prepares individual applications. PRO services work for your company on an ongoing basis, handling licence renewals, visas, labour paperwork and government approvals as they come up.']
          ]
        },
        { t: 'cta', h: 'Let Us Handle Your Government Paperwork', p: 'Tell us what your company needs, whether it is one renewal or ongoing support. We will confirm the documents and give you a clear plan before we start.', cta: ['WhatsApp Us', WA] }
      ]
    },

    /* ───────────────────────── ATTESTATION ───────────────────────── */
    'document-attestation': {
      title: 'Document Attestation Dubai | Degree, Marriage & Company',
      blocks: [
        { t: 'pagehero', eyebrow: 'Degree, Marriage, Birth and Company Documents', h: 'Document Attestation in Dubai', p: 'You have your degree, your marriage certificate or your company papers in hand, and a UAE authority tells you they need to be attested first. Suddenly there are stamps, offices and sequences to figure out, and one wrong step can send you back to the start. IGCC handles document attestation in Dubai from start to finish. We check your documents, tell you which route applies, take care of each attestation stage and keep you updated, so you are not left chasing offices.', cta: ['Get a Free Document Check', WA] },
        { t: 'checks', h: 'When Do You Need Document Attestation in Dubai?', items: ['<b>Applying for an employment visa</b>, where your degree certificate may need to be attested', '<b>Sponsoring your spouse or children on a family visa</b>, which usually needs an attested marriage certificate and birth certificates. See our <a href="#visa-services">visa services in Dubai</a>.', '<b>Applying for a Golden Visa</b> based on professional qualifications. See <a href="#golden-visa">Golden Visa services in the UAE</a>.', '<b>Setting up or running a company</b>, where owner or company documents may need attestation. See <a href="#business-setup">business setup in Dubai</a> for Indians.', '<b>Using UAE documents abroad</b>, for study, work, immigration or legal matters', '<b>Court, bank or property matters</b> that require legalised documents'] },
        { t: 'docchips', h: 'Documents We Attest', items: ['Degree certificates', 'Educational certificates', 'Marriage certificates', 'Birth certificates', 'Powers of attorney', 'Commercial & company documents'] },
        { t: 'routes', h: 'How Document Attestation Works', intro: 'The exact steps depend on the document, but most cases follow one of these two routes.', a: ['Documents issued in India for use in the UAE', ['Verification and attestation by the relevant authorities in India, which can include the issuing body, the state authority and the Ministry of External Affairs', 'Attestation by the UAE Embassy or Consulate in India', 'Attestation by the UAE Ministry of Foreign Affairs, where required']], b: ['Documents issued in the UAE for use abroad', ['Attestation by the UAE Ministry of Foreign Affairs', 'Attestation by the embassy or consulate of the country where the document will be used, where required']], outro: 'Some documents also need certified translation or additional checks, such as equivalency for educational certificates. The process, order and requirements can change, so we confirm the current steps for your case before we begin. Original documents are usually required.' },
        {
          t: 'steps', h: 'Our Attestation Process', items: [
            ['Send us your documents.', 'A clear photo or scan is enough for an initial check.'],
            ['We confirm your route.', 'You learn which attestations your document needs, in what order and what to expect.'],
            ['We handle the stages.', 'Our team prepares and submits each stage and tracks it.'],
            ['We keep you updated.', 'You hear from us as each stage is completed.'],
            ['You receive your attested documents.', 'We deliver them to you or hand them over at our office.']
          ]
        },
        {
          t: 'cards', cols: 2, h: 'Attestation for individuals and companies', items: [
            ['Attestation for Indian Documents', 'Many of our clients are Indian professionals, families and business owners who need Indian degrees, marriage certificates or company documents accepted in the UAE. We know the common stumbling blocks: name differences between documents, missing state-level stamps and certificates issued by universities that need extra verification. If your documents are still in India, ask us how to arrange the process so you do not need to travel for it.'],
            ['Attestation for Companies and Business Owners', 'Company owners often need attested documents when setting up a business, opening a bank account, appointing a representative or expanding to another country. We handle commercial and company attestation alongside your licence and government paperwork, so one team looks after everything. Learn more about our <a href="#pro-services">PRO services in Dubai</a>, or compare <a href="#mainland">mainland</a> and <a href="#freezone">free zone</a> setup options.']
          ]
        },
        {
          t: 'faq', h: 'Frequently Asked Questions', items: [
            ['What is document attestation in Dubai?', 'It is the official verification of a document so that UAE authorities accept it as genuine. It can also mean attesting a UAE document so it can be used in another country.'],
            ['Which documents usually need attestation for a UAE visa?', 'Common examples are degree certificates for employment visas, and marriage and birth certificates for family visas. Requirements depend on the visa type and the authority, so we confirm what applies to you.'],
            ['How long does document attestation take?', 'It depends on the document, the number of stages and where it was issued. We give you a realistic timeline after reviewing your documents rather than a promise we cannot keep.'],
            ['How much does document attestation cost?', 'Cost depends on the document type, the number of stages and any translation or equivalency needed. Send us your documents and we will give you a clear quote before we start.'],
            ['Can you attest documents issued in India?', 'Yes. We handle the attestation of Indian educational, personal and commercial documents for use in the UAE.'],
            ['Can you attest UAE documents for use in another country?', 'Yes. UAE documents are typically attested by the UAE Ministry of Foreign Affairs, and in many cases by the embassy of the destination country as well. We confirm the steps for the country you need.'],
            ['Can attestation be done together with my visa application?', 'Yes. If your visa or company application needs attested documents, we can coordinate both so nothing holds up your application.']
          ]
        },
        { t: 'cta', h: 'Get Your Documents Attested', p: 'Send us a photo or scan of the document and tell us where you need to use it. We will confirm the steps before we start.', cta: ['WhatsApp Us', WA] }
      ]
    },

    /* ───────────────────────── CONTACT ───────────────────────── */
    contact: {
      title: 'Contact - Business Consultancy in Dubai, UAE',
      blocks: [
        { t: 'pagehero', eyebrow: 'CONTACT US', h: 'Have Any Question?', p: 'Talk to the IGCC team about business setup, PRO services, visas, Golden Visa and document attestation in Dubai.' },
        { t: 'contact' },
        { t: 'booking' }
      ]
    }
  };

  const nav = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Business Setup', '#business-setup', [['Mainland', '#mainland'], ['Freezone', '#freezone'], ['Offshore', '#offshore']]],
    ['Services', '#services', [['Visa Services', '#visa-services'], ['Golden Visa', '#golden-visa'], ['PRO Services', '#pro-services'], ['Document Attestation', '#document-attestation']]],
    ['Contact', '#contact']
  ];

  return { WA, PROFILE, pages, nav, phone: '+971-521-361-999', tel: '+971521361999', wa: '971521361999', email: 'Info@indiagcc.com', address: 'Al Twar Centre - Al Nahda St - Al Qusais - Al Qusais 2 - Dubai' };
})();
