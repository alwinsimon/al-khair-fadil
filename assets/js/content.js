/* Al Khair Mother & Baby Care: all site content in one place.
   Every visible text has an English (en) and Malayalam (ml) version.
   SAMPLE CONTENT: packages, therapies, team and timings are placeholders
   for the demo. Replace with the client's real details before launch. */
window.AK = {
  settings: {
    showPrices: false // true shows the tariff[] values on the Packages page (fill them in first)
  },

  contact: {
    whatsapp: '918589930837', // every WhatsApp button uses this (country code + number, no + sign)
    phone: '+918589930837',
    phoneDisplay: '+91 85899 30837',
    partnerWhatsapp: '917559860501',
    partnerPhones: ['+91 75598 60501', '+91 95628 60501', '+91 81568 60501'],
    hours: { en: 'Every day, 9 am to 8 pm', ml: 'എല്ലാ ദിവസവും, രാവിലെ 9 മുതൽ രാത്രി 8 വരെ' },
    centre: {
      title: { en: 'Care centre (opening soon)', ml: 'പരിചരണ കേന്ദ്രം (ഉടൻ ആരംഭിക്കുന്നു)' },
      lines: {
        en: 'Hosangadi–Pillarkatta, Kasaragod–Mangaluru Highway, Manjeshwaram Taluk, Kasaragod District, Kerala',
        ml: 'ഹൊസങ്കടി–പില്ലാർക്കട്ട, കാസർകോട്–മംഗളൂരു ദേശീയപാത, മഞ്ചേശ്വരം താലൂക്ക്, കാസർകോട് ജില്ല, കേരളം'
      },
      short: { en: 'Hosangadi, Manjeshwaram, Kasaragod', ml: 'ഹൊസങ്കടി, മഞ്ചേശ്വരം, കാസർകോട്' },
      maps: 'https://www.google.com/maps/search/?api=1&query=Hosangadi%2C+Manjeshwaram%2C+Kasaragod%2C+Kerala'
    },
    office: {
      title: { en: 'Company office', ml: 'കമ്പനി ഓഫീസ്' },
      lines: {
        en: 'Suite A78, Door No. 63/700, D Space, 6th Floor, Sky Tower, Mavoor Road Junction, Bank Road, Kozhikode 673001',
        ml: 'സ്യൂട്ട് A78, ഡോർ നമ്പർ 63/700, ഡി സ്പേസ്, ആറാം നില, സ്കൈ ടവർ, മാവൂർ റോഡ് ജംഗ്ഷൻ, ബാങ്ക് റോഡ്, കോഴിക്കോട് 673001'
      }
    },
    legal: 'Al Khair Mother and Baby Care LLP'
  },

  meta: {
    home: {
      title: { en: 'Al Khair Mother & Baby Care | Postnatal care in Manjeshwaram, Kasaragod', ml: 'അൽ ഖൈർ മദർ & ബേബി കെയർ | മഞ്ചേശ്വരം, കാസർകോട്' },
      desc: { en: 'Traditional postnatal care for mother and baby, planned by doctors. Stay at our centre in Manjeshwaram or get care at home. Opening soon.', ml: 'ഡോക്ടർമാർ ചിട്ടപ്പെടുത്തുന്ന പരമ്പരാഗത പ്രസവരക്ഷ, അമ്മയ്ക്കും കുഞ്ഞിനും. മഞ്ചേശ്വരത്ത് ഉടൻ ആരംഭിക്കുന്നു.' }
    },
    about: {
      title: { en: 'About us | Al Khair Mother & Baby Care', ml: 'ഞങ്ങളെക്കുറിച്ച് | അൽ ഖൈർ' },
      desc: { en: 'Why we started Al Khair, how we care for mothers and babies, and where to find us.', ml: 'അൽ ഖൈർ എന്തിന്, എങ്ങനെ പരിചരിക്കുന്നു, എവിടെ.' }
    },
    services: {
      title: { en: 'Therapies and care | Al Khair Mother & Baby Care', ml: 'ചികിത്സകളും പരിചരണവും | അൽ ഖൈർ' },
      desc: { en: 'Postnatal therapies for mothers, care for babies, pregnancy support and the traditional postnatal diet.', ml: 'അമ്മയ്ക്കുള്ള പ്രസവരക്ഷാ ചികിത്സകൾ, കുഞ്ഞിന്റെ പരിചരണം, ഗർഭകാല സേവനങ്ങൾ, പ്രസവരക്ഷാ ഭക്ഷണം.' }
    },
    packages: {
      title: { en: 'Postnatal care packages | Al Khair Mother & Baby Care', ml: 'പ്രസവരക്ഷാ പാക്കേജുകൾ | അൽ ഖൈർ' },
      desc: { en: '7, 14, 28 and 45-day postnatal care packages for mother and baby, with a stay at our centre or care at home.', ml: '7, 14, 28, 45 ദിവസത്തെ പ്രസവരക്ഷാ പാക്കേജുകൾ, കേന്ദ്രത്തിൽ താമസിച്ചോ വീട്ടിലോ.' }
    },
    book: {
      title: { en: 'Book a consultation | Al Khair Mother & Baby Care', ml: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യാം | അൽ ഖൈർ' },
      desc: { en: 'Tell us your due date and we’ll plan your stay. Continue on WhatsApp.', ml: 'പ്രസവ തീയതി അറിയിക്കൂ, താമസം ഞങ്ങൾ ഒരുക്കാം.' }
    },
    notfound: {
      title: { en: 'Page not found | Al Khair', ml: 'പേജ് ലഭ്യമല്ല | അൽ ഖൈർ' },
      desc: { en: '', ml: '' }
    }
  },

  /* ---------- Interface words ---------- */
  ui: {
    en: {
      skip: 'Skip to content', navLabel: 'Main', menu: 'Menu', close: 'Close menu', langLabel: 'Language',
      home: 'Home', about: 'About', services: 'Services', packages: 'Packages', book: 'Book a consultation', bookShort: 'Book a visit',
      chatWa: 'Chat on WhatsApp', whatsapp: 'WhatsApp', call: 'Call', seePackages: 'See care packages',
      comparePackages: 'Compare packages', whatsIncluded: 'What’s included', recommended: 'Recommended',
      days: 'days', nDays: '{n} days', daily: 'Daily', dailyShort: 'Daily', asNeeded: 'As needed', included: 'Included',
      nSessions: '{n} sessions', nVisits: '{n} visits', nSession1: '{n} session', nVisit1: '{n} visit', notIncluded: 'Not included', swipeHint: 'Swipe sideways to see every package.',
      howManyDays: 'How many days?', bestFor: 'Best for:', whereStay: 'Where you’ll stay', tariff: 'Tariff',
      tariffOnWa: 'Shared on WhatsApp for your dates and room.', askTariff: 'Ask for the tariff', askAboutDays: 'Ask about {n} days',
      forYou: 'For you', forBaby: 'For your baby', everyDay: 'Every day',
      countsNote: 'Counts are a guide. Your doctor adjusts the plan after checking you, and at home some therapies are swapped for ones that suit your space.',
      compareNote: 'Sessions across the stay. Your doctor may move a few around.', therapy: 'Therapy',
      faqTitle: 'Questions families ask', filterLabel: 'Show therapies', inPackages: 'In {list}-day packages',
      bookAlone: 'Can be booked on its own', askAbout: 'Ask about this', perStay: 'for the full stay',
      visualisation: 'Architect’s visualisation of the centre.', riseVideoLabel: 'Visualisation of the Al Khair centre going up',
      playVideo: 'Play video', getDirections: 'Get directions', preBook: 'Pre-book your stay',
      sampleDay: 'Sample day', comingSoon: 'Coming soon', openingSoon: 'Opening', openingSoon2: 'soon',
      footerTag: 'Care today, healthier tomorrow.', footerAbout: 'Traditional postnatal care for mother and baby, planned by doctors, opening soon in Manjeshwaram.',
      quickLinks: 'Pages', reachUs: 'Reach us', demoNote: 'Demo website. Team, timings and packages are samples until confirmed.',
      madeBy: 'Website concept by Northlight Software Solutions', partner: 'Partnership enquiries', rights: 'All rights reserved.',
      waGreeting: 'Hello Al Khair! I’m on your website and would like to know more about postnatal care for mother and baby.',
      waPackage: 'Hello Al Khair! I’m interested in the {name} package ({days} days) with {stay}. Could you share the details and tariff?',
      waService: 'Hello Al Khair! I’d like to know more about {service}.',
      waPartner: 'Hello Al Khair! I’d like to talk about partnering with you.',
      notFoundTitle: 'This page isn’t here', notFoundText: 'The link may be old or mistyped.', goHome: 'Go to the home page',
      // booking form
      fName: 'Your name', fPhone: 'WhatsApp number', fPhoneHint: '10-digit mobile number', fStage: 'Where are you now?',
      fExpecting: 'Expecting', fDelivered: 'Baby has arrived', fDue: 'Due date', fBorn: 'Baby’s date of birth',
      fPackage: 'Package', fStay: 'Stay', fNotSure: 'Not sure yet', fPlace: 'Your town', fPlaceHint: 'For example, Uppala or Mangaluru',
      fMsg: 'Anything we should know?', fOptional: 'optional',
      fConsent: 'Al Khair may use these details to contact me about my booking.',
      fPrivacy: 'This website doesn’t store the form. Your details go straight into a WhatsApp message that you send.',
      fSubmit: 'Continue on WhatsApp',
      errName: 'Please enter your name.', errPhone: 'Please enter a 10-digit mobile number.', errConsent: 'Please tick the box so we can contact you.',
      doneTitle: 'WhatsApp is ready', doneText: 'Your message should be open in WhatsApp. Tap send and we’ll reply soon.',
      doneAgain: 'Open WhatsApp again', doneNew: 'Fill the form again',
      msgIntro: 'Hello Al Khair, I’d like to book a consultation.', msgName: 'Name', msgPhone: 'WhatsApp', msgStatus: 'Status',
      msgExpecting: 'Expecting, due {date}', msgExpectingNoDate: 'Expecting', msgDelivered: 'Baby born on {date}', msgDeliveredNoDate: 'Baby has arrived',
      msgPackage: 'Package', msgStay: 'Stay', msgPlace: 'Place', msgNote: 'Note', msgLang: 'Language', msgLangVal: 'English',
      nextTitle: 'What happens next', callUs: 'Call or WhatsApp', officeHours: 'Hours', trustTitle: 'What you can count on',
      barWa: 'Chat on WhatsApp', barPkg: 'Ask about {n} days'
    },
    ml: {
      skip: 'ഉള്ളടക്കത്തിലേക്ക് പോകാം', navLabel: 'പ്രധാന മെനു', menu: 'മെനു', close: 'മെനു അടയ്ക്കുക', langLabel: 'ഭാഷ',
      home: 'ഹോം', about: 'ഞങ്ങളെക്കുറിച്ച്', services: 'സേവനങ്ങൾ', packages: 'പാക്കേജുകൾ', book: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യാം', bookShort: 'ബുക്ക് ചെയ്യാം',
      chatWa: 'വാട്സ്ആപ്പിൽ ചോദിക്കാം', whatsapp: 'വാട്സ്ആപ്പ്', call: 'വിളിക്കാം', seePackages: 'പാക്കേജുകൾ കാണാം',
      comparePackages: 'പാക്കേജുകൾ താരതമ്യം ചെയ്യാം', whatsIncluded: 'എന്തെല്ലാം ഉൾപ്പെടുന്നു', recommended: 'ഞങ്ങൾ നിർദ്ദേശിക്കുന്നത്',
      days: 'ദിവസം', nDays: '{n} ദിവസം', daily: 'ദിവസവും', dailyShort: 'ദിവസവും', asNeeded: 'ആവശ്യാനുസരണം', included: 'ഉൾപ്പെടുന്നു',
      nSessions: '{n} തവണ', nVisits: '{n} സന്ദർശനം', nSession1: '{n} തവണ', nVisit1: '{n} സന്ദർശനം', notIncluded: 'ഉൾപ്പെടുന്നില്ല', swipeHint: 'എല്ലാ പാക്കേജുകളും കാണാൻ വശത്തേക്ക് നീക്കുക.',
      howManyDays: 'എത്ര ദിവസം?', bestFor: 'ആർക്ക് അനുയോജ്യം:', whereStay: 'താമസം', tariff: 'നിരക്ക്',
      tariffOnWa: 'തീയതിയും മുറിയും അനുസരിച്ച് വാട്സ്ആപ്പിൽ അറിയിക്കും.', askTariff: 'നിരക്ക് ചോദിക്കാം', askAboutDays: '{n} ദിവസ പാക്കേജ് ചോദിക്കാം',
      forYou: 'അമ്മയ്ക്ക്', forBaby: 'കുഞ്ഞിന്', everyDay: 'എല്ലാ ദിവസവും',
      countsNote: 'എണ്ണം ഒരു മാർഗ്ഗരേഖ മാത്രം. പരിശോധനയ്ക്ക് ശേഷം ഡോക്ടർ ഇത് ക്രമീകരിക്കും. വീട്ടിലെ പരിചരണത്തിൽ ചില ചികിത്സകൾക്ക് പകരം വീട്ടിൽ ചെയ്യാവുന്നവ നൽകും.',
      compareNote: 'താമസകാലത്ത് ആകെ ലഭിക്കുന്ന തവണകൾ. ഡോക്ടർ ചിലതിൽ മാറ്റം വരുത്തിയേക്കാം.', therapy: 'ചികിത്സ',
      faqTitle: 'കുടുംബങ്ങൾ ചോദിക്കുന്നത്', filterLabel: 'ചികിത്സകൾ തിരഞ്ഞെടുക്കാം', inPackages: '{list} ദിവസ പാക്കേജുകളിൽ',
      bookAlone: 'പ്രത്യേകമായും ബുക്ക് ചെയ്യാം', askAbout: 'ഇതിനെക്കുറിച്ച് ചോദിക്കാം', perStay: 'മുഴുവൻ താമസത്തിന്',
      visualisation: 'കേന്ദ്രത്തിന്റെ ആർക്കിടെക്ചറൽ രൂപരേഖാ ദൃശ്യം.', riseVideoLabel: 'അൽ ഖൈർ കേന്ദ്രം ഉയരുന്നതിന്റെ ദൃശ്യാവിഷ്കാരം',
      playVideo: 'വീഡിയോ കാണാം', getDirections: 'വഴി കാണാം', preBook: 'മുൻകൂട്ടി ബുക്ക് ചെയ്യാം',
      sampleDay: 'മാതൃകാ ദിനം', comingSoon: 'ഉടൻ വരുന്നു', openingSoon: 'ഉടൻ', openingSoon2: 'ആരംഭിക്കുന്നു',
      footerTag: 'ഇന്നത്തെ കരുതൽ, നാളത്തെ ആരോഗ്യം.', footerAbout: 'ഡോക്ടർമാർ ചിട്ടപ്പെടുത്തുന്ന പരമ്പരാഗത പ്രസവരക്ഷ, അമ്മയ്ക്കും കുഞ്ഞിനും. മഞ്ചേശ്വരത്ത് ഉടൻ ആരംഭിക്കുന്നു.',
      quickLinks: 'പേജുകൾ', reachUs: 'ബന്ധപ്പെടാം', demoNote: 'ഇതൊരു മാതൃകാ വെബ്സൈറ്റാണ്. സംഘം, സമയക്രമം, പാക്കേജുകൾ എന്നിവ ഉറപ്പാക്കുന്നതുവരെ മാതൃക മാത്രം.',
      madeBy: 'വെബ്സൈറ്റ് രൂപകൽപ്പന: Northlight Software Solutions', partner: 'പങ്കാളിത്ത അന്വേഷണങ്ങൾ', rights: 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
      waGreeting: 'ഹലോ അൽ ഖൈർ! നിങ്ങളുടെ വെബ്സൈറ്റിൽ നിന്നാണ്. അമ്മയ്ക്കും കുഞ്ഞിനുമുള്ള പ്രസവാനന്തര പരിചരണത്തെക്കുറിച്ച് കൂടുതൽ അറിയാൻ ആഗ്രഹിക്കുന്നു.',
      waPackage: 'ഹലോ അൽ ഖൈർ! {days} ദിവസത്തെ {name} പാക്കേജിൽ ({stay}) താൽപ്പര്യമുണ്ട്. വിശദാംശങ്ങളും നിരക്കും അറിയിക്കാമോ?',
      waService: 'ഹലോ അൽ ഖൈർ! {service} സംബന്ധിച്ച് കൂടുതൽ അറിയാൻ ആഗ്രഹിക്കുന്നു.',
      waPartner: 'ഹലോ അൽ ഖൈർ! പങ്കാളിത്തത്തെക്കുറിച്ച് സംസാരിക്കാൻ ആഗ്രഹിക്കുന്നു.',
      notFoundTitle: 'ഈ പേജ് ലഭ്യമല്ല', notFoundText: 'ലിങ്ക് പഴയതോ തെറ്റോ ആകാം.', goHome: 'ഹോം പേജിലേക്ക് പോകാം',
      fName: 'നിങ്ങളുടെ പേര്', fPhone: 'വാട്സ്ആപ്പ് നമ്പർ', fPhoneHint: '10 അക്ക മൊബൈൽ നമ്പർ', fStage: 'നിലവിൽ',
      fExpecting: 'ഗർഭിണിയാണ്', fDelivered: 'പ്രസവം കഴിഞ്ഞു', fDue: 'പ്രതീക്ഷിക്കുന്ന പ്രസവ തീയതി', fBorn: 'കുഞ്ഞിന്റെ ജനനത്തീയതി',
      fPackage: 'പാക്കേജ്', fStay: 'താമസം', fNotSure: 'തീരുമാനിച്ചിട്ടില്ല', fPlace: 'നിങ്ങളുടെ സ്ഥലം', fPlaceHint: 'ഉദാഹരണത്തിന്, ഉപ്പള അല്ലെങ്കിൽ മംഗളൂരു',
      fMsg: 'ഞങ്ങൾ അറിയേണ്ട എന്തെങ്കിലും?', fOptional: 'നിർബന്ധമില്ല',
      fConsent: 'ബുക്കിംഗുമായി ബന്ധപ്പെട്ട് എന്നെ ബന്ധപ്പെടാൻ ഈ വിവരങ്ങൾ ഉപയോഗിക്കാൻ അൽ ഖൈറിന് സമ്മതം നൽകുന്നു.',
      fPrivacy: 'ഈ ഫോം വെബ്സൈറ്റിൽ സൂക്ഷിക്കുന്നില്ല. നിങ്ങൾ അയയ്ക്കുന്ന വാട്സ്ആപ്പ് സന്ദേശത്തിലേക്ക് മാത്രമാണ് വിവരങ്ങൾ പോകുന്നത്.',
      fSubmit: 'വാട്സ്ആപ്പിൽ തുടരാം',
      errName: 'പേര് നൽകുക.', errPhone: '10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.', errConsent: 'ഞങ്ങൾക്ക് ബന്ധപ്പെടാൻ ഈ ബോക്സിൽ ടിക്ക് ചെയ്യുക.',
      doneTitle: 'വാട്സ്ആപ്പ് തയ്യാർ', doneText: 'നിങ്ങളുടെ സന്ദേശം വാട്സ്ആപ്പിൽ തുറന്നിട്ടുണ്ടാകും. അയയ്ക്കുക അമർത്തൂ, ഞങ്ങൾ ഉടൻ മറുപടി നൽകാം.',
      doneAgain: 'വാട്സ്ആപ്പ് വീണ്ടും തുറക്കാം', doneNew: 'ഫോം വീണ്ടും പൂരിപ്പിക്കാം',
      msgIntro: 'ഹലോ അൽ ഖൈർ, ഒരു കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യാൻ ആഗ്രഹിക്കുന്നു.', msgName: 'പേര്', msgPhone: 'വാട്സ്ആപ്പ്', msgStatus: 'നിലവിൽ',
      msgExpecting: 'ഗർഭിണി, പ്രതീക്ഷിക്കുന്ന തീയതി {date}', msgExpectingNoDate: 'ഗർഭിണി', msgDelivered: 'പ്രസവം കഴിഞ്ഞു, ജനനം {date}', msgDeliveredNoDate: 'പ്രസവം കഴിഞ്ഞു',
      msgPackage: 'പാക്കേജ്', msgStay: 'താമസം', msgPlace: 'സ്ഥലം', msgNote: 'കുറിപ്പ്', msgLang: 'ഭാഷ', msgLangVal: 'മലയാളം',
      nextTitle: 'ഇനി എന്ത്', callUs: 'വിളിക്കാം, വാട്സ്ആപ്പ് ചെയ്യാം', officeHours: 'സമയം', trustTitle: 'ഞങ്ങളുടെ ഉറപ്പുകൾ',
      barWa: 'വാട്സ്ആപ്പ്', barPkg: '{n} ദിവസ പാക്കേജ്'
    }
  },

  /* ---------- Stay options ---------- */
  stays: [
    { id: 'suite', icon: 'sofa',
      name: { en: 'Family suite', ml: 'ഫാമിലി സ്യൂട്ട്' },
      inMsg: { en: 'the family suite', ml: 'ഫാമിലി സ്യൂട്ട്' },
      text: { en: 'A private suite with a sitting room and attached bathroom. Two family members can stay with you.', ml: 'ഇരിപ്പുമുറിയും ബാത്ത്റൂമുമുള്ള സ്വകാര്യ സ്യൂട്ട്. രണ്ട് കുടുംബാംഗങ്ങൾക്ക് കൂടെ താമസിക്കാം.' } },
    { id: 'deluxeAc', icon: 'snow',
      name: { en: 'Deluxe room, AC', ml: 'ഡീലക്സ് റൂം, എസി' },
      inMsg: { en: 'a deluxe AC room', ml: 'ഡീലക്സ് എസി റൂം' },
      text: { en: 'A private air-conditioned room with attached bathroom and a bed for one family member.', ml: 'ബാത്ത്റൂമോടു കൂടിയ സ്വകാര്യ എസി മുറി, ഒരു കുടുംബാംഗത്തിന് കിടക്കയും.' } },
    { id: 'deluxe', icon: 'fan',
      name: { en: 'Deluxe room', ml: 'ഡീലക്സ് റൂം' },
      inMsg: { en: 'a deluxe room', ml: 'ഡീലക്സ് റൂം' },
      text: { en: 'The same room with ceiling fans instead of AC, for mothers who prefer natural air.', ml: 'എസിക്ക് പകരം ഫാനുള്ള അതേ മുറി, സ്വാഭാവിക കാറ്റ് ഇഷ്ടപ്പെടുന്നവർക്ക്.' } },
    { id: 'home', icon: 'home',
      name: { en: 'Care at home', ml: 'വീട്ടിൽ പരിചരണം' },
      inMsg: { en: 'care at home', ml: 'വീട്ടിലെ പരിചരണം' },
      text: { en: 'A therapist visits each morning for the main therapies, and our doctor reviews you every week. Within about 40 km of the centre.', ml: 'പ്രധാന ചികിത്സകൾക്കായി തെറാപ്പിസ്റ്റ് എല്ലാ ദിവസവും രാവിലെ വീട്ടിലെത്തും, ഡോക്ടർ ആഴ്ചതോറും പരിശോധിക്കും. കേന്ദ്രത്തിൽ നിന്ന് ഏകദേശം 40 കി.മീ. ചുറ്റളവിൽ.' } }
  ],

  /* ---------- Therapies and services ----------
     cat: mother | baby | food | pregnancy | extras
     unit: 'visit' changes "{n} sessions" to "{n} visits" */
  services: [
    { id: 'uzhichil', cat: 'mother', icon: 'oil', alone: true,
      name: { en: 'Oil massage (Uzhichil)', ml: 'ഉഴിച്ചിൽ' },
      text: { en: 'A warm herbal-oil massage from head to toe, every morning, by a trained woman therapist.', ml: 'പരിശീലനം നേടിയ വനിതാ തെറാപ്പിസ്റ്റ് എല്ലാ ദിവസവും രാവിലെ ചെയ്യുന്ന, ചൂടുള്ള ഔഷധ എണ്ണ കൊണ്ടുള്ള ഉഴിച്ചിൽ.' } },
    { id: 'vethukuli', cat: 'mother', icon: 'bath', alone: true,
      name: { en: 'Herbal bath (Vethu kuli)', ml: 'വേതുകുളി' },
      text: { en: 'A bath in water boiled with traditional herbs, given right after the massage.', ml: 'ഉഴിച്ചിലിന് ശേഷം, പരമ്പരാഗത ഔഷധ ഇലകൾ തിളപ്പിച്ച വെള്ളത്തിലുള്ള കുളി.' } },
    { id: 'wrap', cat: 'mother', icon: 'wrap', alone: false,
      name: { en: 'Belly wrap (Vayaru kettal)', ml: 'വയറുകെട്ടൽ' },
      text: { en: 'A long cotton cloth wrapped firmly around your tummy after the bath, to support your tummy and back through the day.', ml: 'കുളി കഴിഞ്ഞ്, ദിവസം മുഴുവൻ വയറിനും നടുവിനും താങ്ങാകാൻ നീളമുള്ള കോട്ടൺ തുണി മുറുക്കിക്കെട്ടുന്നു.' } },
    { id: 'headcare', cat: 'mother', icon: 'hair', alone: false,
      name: { en: 'Hair care and dhoopanam', ml: 'കേശസംരക്ഷണവും ധൂപനവും' },
      text: { en: 'Head oil, a herbal hair pack, and herbal smoke to dry your hair after bathing.', ml: 'തലയിൽ എണ്ണ, ഔഷധ ഹെയർ പാക്ക്, കുളി കഴിഞ്ഞ് മുടി ഉണക്കാൻ ഔഷധപ്പുകയും.' } },
    { id: 'thalam', cat: 'mother', icon: 'head', alone: true,
      name: { en: 'Thalam', ml: 'തളം' },
      text: { en: 'A herbal paste with oil placed on the crown of your head while you rest.', ml: 'വിശ്രമിക്കുമ്പോൾ നെറുകയിൽ ഔഷധക്കൂട്ടും എണ്ണയും വെക്കുന്ന ചികിത്സ.' } },
    { id: 'kizhi', cat: 'mother', icon: 'kizhi', alone: true,
      name: { en: 'Herbal bundle massage (Kizhi)', ml: 'കിഴി' },
      text: { en: 'Warm cloth bundles of herbs or medicated powder, pressed over the body in a steady rhythm.', ml: 'ഔഷധ ഇലകളോ ചൂർണ്ണമോ നിറച്ച ചൂടുള്ള കിഴികൾ താളത്തിൽ ദേഹത്ത് അമർത്തുന്ന ചികിത്സ.' } },
    { id: 'njavara', cat: 'mother', icon: 'rice', alone: true,
      name: { en: 'Njavara kizhi', ml: 'ഞവരക്കിഴി' },
      text: { en: 'Bundles of njavara rice cooked in herbal milk, massaged over the body.', ml: 'ഔഷധപ്പാലിൽ വേവിച്ച ഞവര അരി കിഴികളാക്കി ദേഹത്ത് ഉഴിയുന്ന ചികിത്സ.' } },
    { id: 'dhara', cat: 'mother', icon: 'dhara', alone: true,
      name: { en: 'Shirodhara', ml: 'ശിരോധാര' },
      text: { en: 'A slow, steady stream of warm oil poured over your forehead.', ml: 'നെറ്റിയിലേക്ക് ഇളംചൂടുള്ള എണ്ണ പതുക്കെ ധാരയായി ഒഴിക്കുന്ന ചികിത്സ.' } },
    { id: 'mukhalepam', cat: 'mother', icon: 'face', alone: true,
      name: { en: 'Herbal face pack (Mukhalepam)', ml: 'മുഖലേപം' },
      text: { en: 'A face pack of herbs and milk, part of the traditional postnatal routine.', ml: 'ഔഷധക്കൂട്ടും പാലും ചേർത്ത മുഖലേപനം, പരമ്പരാഗത പ്രസവരക്ഷയുടെ ഭാഗം.' } },
    { id: 'steam', cat: 'mother', icon: 'steam', alone: true,
      name: { en: 'Herbal steam (Bashpa swedam)', ml: 'ബാഷ്പസ്വേദം' },
      text: { en: 'A short herbal steam session, when your doctor advises it.', ml: 'ഡോക്ടർ നിർദ്ദേശിക്കുമ്പോൾ, ഔഷധ ആവി കൊള്ളുന്ന ചെറിയ സെഷൻ.' } },
    { id: 'yoga', cat: 'mother', icon: 'yoga', alone: true,
      name: { en: 'Postnatal yoga and breathing', ml: 'പ്രസവാനന്തര യോഗയും ശ്വസനക്രിയയും' },
      text: { en: 'Gentle movement and breathing, started when your doctor says you’re ready.', ml: 'ഡോക്ടർ അനുവദിക്കുമ്പോൾ തുടങ്ങുന്ന ലഘുവ്യായാമങ്ങളും ശ്വസനക്രിയകളും.' } },
    { id: 'physio', cat: 'mother', icon: 'physio', alone: true,
      name: { en: 'Pelvic floor and posture sessions', ml: 'പെൽവിക് ഫ്ലോർ, ശരീരനില വ്യായാമങ്ങൾ' },
      text: { en: 'A physiotherapist takes you through exercises to rebuild core and pelvic floor strength, at your pace.', ml: 'വയറിന്റെയും പെൽവിക് ഫ്ലോറിന്റെയും ബലം വീണ്ടെടുക്കാൻ ഫിസിയോതെറാപ്പിസ്റ്റിന്റെ സഹായത്തോടെ, നിങ്ങളുടെ വേഗത്തിൽ.' } },
    { id: 'lactation', cat: 'mother', icon: 'feed', alone: true,
      name: { en: 'Breastfeeding support', ml: 'മുലയൂട്ടൽ സഹായം' },
      text: { en: 'Help with latching, positions and feeding routines from a trained lactation counsellor.', ml: 'ശരിയായി മുലയൂട്ടാനുള്ള രീതികളും സമയക്രമവും, പരിശീലനം നേടിയ ലാക്റ്റേഷൻ കൗൺസിലറുടെ സഹായത്തോടെ.' } },
    { id: 'wellbeing', cat: 'mother', icon: 'mind', alone: true,
      name: { en: 'How you’re feeling', ml: 'മനസ്സിന്റെ സുഖം' },
      text: { en: 'Regular check-ins on your mood and sleep. If low feelings don’t lift, we help you get the right support.', ml: 'മാനസികാവസ്ഥയും ഉറക്കവും പതിവായി ചോദിച്ചറിയും. മനോവിഷമം മാറുന്നില്ലെങ്കിൽ ശരിയായ സഹായം ഉറപ്പാക്കും.' } },
    { id: 'doctor', cat: 'mother', icon: 'steth', alone: false,
      name: { en: 'Daily doctor review', ml: 'ദിവസവും ഡോക്ടറുടെ പരിശോധന' },
      text: { en: 'Our Ayurveda doctor checks on you every day and adjusts your plan.', ml: 'ഞങ്ങളുടെ ആയുർവേദ ഡോക്ടർ ദിവസവും പരിശോധിച്ച് ചികിത്സ ക്രമീകരിക്കും.' } },
    { id: 'diet', cat: 'food', icon: 'bowl', alone: false,
      name: { en: 'Postnatal diet', ml: 'പ്രസവരക്ഷാ ഭക്ഷണം' },
      text: { en: 'Meals cooked in our kitchen to a traditional plan set by our doctor: marunnu kanji, soups, ghee and greens.', ml: 'ഡോക്ടർ നിശ്ചയിക്കുന്ന പരമ്പരാഗത ഭക്ഷണക്രമം അനുസരിച്ച് ഞങ്ങളുടെ അടുക്കളയിൽ: മരുന്നുകഞ്ഞി, സൂപ്പുകൾ, നെയ്യ്, ഇലക്കറികൾ.' } },
    { id: 'medicines', cat: 'food', icon: 'jar', alone: false,
      name: { en: 'Postnatal medicines', ml: 'പ്രസവരക്ഷാ മരുന്നുകൾ' },
      text: { en: 'Lehyam, arishtam and kashayam, prescribed by our doctor for your stage of recovery.', ml: 'നിങ്ങളുടെ ആരോഗ്യസ്ഥിതി അനുസരിച്ച് ഡോക്ടർ നിർദ്ദേശിക്കുന്ന ലേഹ്യം, അരിഷ്ടം, കഷായം.' } },
    { id: 'babymassage', cat: 'baby', icon: 'baby', alone: true,
      name: { en: 'Baby massage', ml: 'കുഞ്ഞിന്റെ ഉഴിച്ചിൽ' },
      text: { en: 'A gentle oil massage for your baby. We show you how, so you can carry on at home.', ml: 'കുഞ്ഞിന് മൃദുവായ എണ്ണ ഉഴിച്ചിൽ. വീട്ടിൽ തുടരാൻ ഞങ്ങൾ പഠിപ്പിച്ചുതരും.' } },
    { id: 'babybath', cat: 'baby', icon: 'tub', alone: true,
      name: { en: 'Baby’s herbal bath', ml: 'കുഞ്ഞിന്റെ ഔഷധക്കുളി' },
      text: { en: 'A warm bath in mild herbal water after the massage.', ml: 'ഉഴിച്ചിലിന് ശേഷം, വീര്യം കുറഞ്ഞ ഔഷധവെള്ളത്തിൽ ഇളംചൂടുള്ള കുളി.' } },
    { id: 'cord', cat: 'baby', icon: 'navel', alone: false,
      name: { en: 'Cord care', ml: 'പൊക്കിൾ പരിചരണം' },
      text: { en: 'Daily cleaning and checks of the cord area until it heals, as your paediatrician advises.', ml: 'പൊക്കിൾ ഉണങ്ങുന്നതുവരെ ദിവസവും വൃത്തിയാക്കലും പരിശോധനയും, ശിശുരോഗ വിദഗ്ധന്റെ നിർദ്ദേശപ്രകാരം.' } },
    { id: 'paeds', cat: 'baby', icon: 'babysteth', alone: false, unit: 'visit',
      name: { en: 'Paediatrician visits', ml: 'ശിശുരോഗ വിദഗ്ധന്റെ പരിശോധന' },
      text: { en: 'A paediatrician sees your baby every week, and sooner if you’re worried.', ml: 'എല്ലാ ആഴ്ചയും, ആവശ്യമെങ്കിൽ അതിനു മുൻപും, ശിശുരോഗ വിദഗ്ധൻ കുഞ്ഞിനെ പരിശോധിക്കും.' } },
    { id: 'babysleep', cat: 'baby', icon: 'moon', alone: false,
      name: { en: 'Settling and sleep', ml: 'കുഞ്ഞിന്റെ ഉറക്കം' },
      text: { en: 'Help with burping, settling and building a sleep routine.', ml: 'ഗ്യാസ് കളയാനും ഉറക്കാനും ഉറക്കത്തിന് ഒരു ചിട്ട ഉണ്ടാക്കാനും സഹായം.' } },
    { id: 'babylog', cat: 'baby', icon: 'chart', alone: false,
      name: { en: 'Baby’s daily record', ml: 'കുഞ്ഞിന്റെ ദിവസേനയുള്ള രേഖ' },
      text: { en: 'We note feeds, sleep, weight and nappies so you can see how your baby is doing.', ml: 'മുലയൂട്ടൽ, ഉറക്കം, തൂക്കം, ഡയപ്പർ മാറ്റം എന്നിവ രേഖപ്പെടുത്തുന്നു, കുഞ്ഞിന്റെ വളർച്ച നിങ്ങൾക്ക് കാണാം.' } },
    { id: 'garbhini', cat: 'pregnancy', icon: 'calendar', alone: true,
      name: { en: 'Pregnancy check-ins (Garbhini paricharya)', ml: 'ഗർഭിണി പരിചര്യ' },
      text: { en: 'Monthly visits with our doctor about diet, routine and planning for after the birth.', ml: 'ഭക്ഷണം, ദിനചര്യ, പ്രസവശേഷമുള്ള ഒരുക്കങ്ങൾ എന്നിവയെക്കുറിച്ച് മാസംതോറും ഡോക്ടറുമായി കൂടിക്കാഴ്ച.' } },
    { id: 'prenatalyoga', cat: 'pregnancy', icon: 'yoga', alone: true,
      name: { en: 'Pregnancy yoga', ml: 'ഗർഭകാല യോഗ' },
      text: { en: 'Classes to stay active and comfortable as your due date gets closer.', ml: 'പ്രസവ തീയതി അടുക്കുമ്പോൾ ഉന്മേഷത്തോടെയും സുഖത്തോടെയും ഇരിക്കാനുള്ള ക്ലാസുകൾ.' } },
    { id: 'classes', cat: 'pregnancy', icon: 'group', alone: true,
      name: { en: 'Classes for new parents', ml: 'മാതാപിതാക്കൾക്കുള്ള ക്ലാസുകൾ' },
      text: { en: 'Short sessions for you and your family on feeding, bathing and the first weeks at home.', ml: 'മുലയൂട്ടൽ, കുളിപ്പിക്കൽ, വീട്ടിലെ ആദ്യ ആഴ്ചകൾ എന്നിവയെക്കുറിച്ച് നിങ്ങൾക്കും കുടുംബത്തിനും ചെറിയ ക്ലാസുകൾ.' } },
    { id: 'pampering', cat: 'extras', icon: 'spa', alone: true,
      name: { en: 'Facial, manicure and pedicure', ml: 'ഫേഷ്യൽ, മാനിക്യൂർ, പെഡിക്യൂർ' },
      text: { en: 'A little time for yourself before you go home.', ml: 'വീട്ടിലേക്ക് മടങ്ങും മുൻപ് നിങ്ങൾക്കായി അൽപ്പം സമയം.' } }
  ],

  serviceCats: [
    { id: 'all', name: { en: 'All', ml: 'എല്ലാം' } },
    { id: 'mother', name: { en: 'For mother', ml: 'അമ്മയ്ക്ക്' } },
    { id: 'baby', name: { en: 'For baby', ml: 'കുഞ്ഞിന്' } },
    { id: 'food', name: { en: 'Food and medicines', ml: 'ഭക്ഷണവും മരുന്നും' } },
    { id: 'pregnancy', name: { en: 'Pregnancy', ml: 'ഗർഭകാലം' } },
    { id: 'extras', name: { en: 'Extras', ml: 'അധിക സേവനങ്ങൾ' } }
  ],

  /* ---------- Packages ----------
     mother / baby: service id -> 'daily' | 'asNeeded' | 'included' | number of sessions
     tariff: fill in rupees per stay option, then set settings.showPrices = true */
  packages: [
    { id: '7', days: 7,
      name: { en: 'Gentle Start', ml: 'ആദ്യ കരുതൽ' },
      tagline: { en: 'A focused first week after a normal delivery.', ml: 'സാധാരണ പ്രസവത്തിന് ശേഷമുള്ള ആദ്യ ആഴ്ചയ്ക്കായി ശ്രദ്ധയോടെയുള്ള പരിചരണം.' },
      bestFor: { en: 'Mothers who will carry on at home with family support.', ml: 'പിന്നീട് വീട്ടിൽ കുടുംബത്തിന്റെ സഹായത്തോടെ പരിചരണം തുടരുന്നവർക്ക്.' },
      mother: { uzhichil: 'daily', vethukuli: 'daily', wrap: 'daily', headcare: 'daily', thalam: 3, kizhi: 2, mukhalepam: 2, steam: 1, lactation: 1, wellbeing: 1 },
      baby: { babymassage: 'daily', babybath: 'daily', cord: 'asNeeded', paeds: 1, babysleep: 'included', babylog: 'daily' },
      daily: ['diet', 'medicines', 'doctor'],
      tariff: { suite: null, deluxeAc: null, deluxe: null, home: null } },
    { id: '14', days: 14,
      name: { en: 'Restore', ml: 'ഉണർവ്' },
      tagline: { en: 'The core prasava raksha routine, done properly.', ml: 'പ്രസവരക്ഷയുടെ പ്രധാന ചിട്ടകൾ, ശരിയായ രീതിയിൽ.' },
      bestFor: { en: 'Mothers who want the main therapies without a long stay.', ml: 'ദീർഘകാല താമസമില്ലാതെ പ്രധാന ചികിത്സകൾ ആഗ്രഹിക്കുന്നവർക്ക്.' },
      mother: { uzhichil: 'daily', vethukuli: 'daily', wrap: 'daily', headcare: 'daily', thalam: 7, kizhi: 4, njavara: 1, dhara: 1, mukhalepam: 4, steam: 2, yoga: 4, physio: 2, lactation: 2, wellbeing: 2 },
      baby: { babymassage: 'daily', babybath: 'daily', cord: 'asNeeded', paeds: 2, babysleep: 'included', babylog: 'daily' },
      daily: ['diet', 'medicines', 'doctor'],
      tariff: { suite: null, deluxeAc: null, deluxe: null, home: null } },
    { id: '28', days: 28, recommended: true,
      name: { en: 'Complete Care', ml: 'സമ്പൂർണ്ണ പരിചരണം' },
      tagline: { en: 'The full traditional routine, with time to settle into feeding and sleep.', ml: 'മുഴുവൻ പരമ്പരാഗത ചിട്ടകളും, ഒപ്പം മുലയൂട്ടലും ഉറക്കവും ശരിയാകാനുള്ള സമയവും.' },
      bestFor: { en: 'First-time mothers, and anyone who wants the full routine.', ml: 'ആദ്യമായി അമ്മയാകുന്നവർക്കും, മുഴുവൻ ചിട്ടകളും ആഗ്രഹിക്കുന്നവർക്കും.' },
      mother: { uzhichil: 'daily', vethukuli: 'daily', wrap: 'daily', headcare: 'daily', thalam: 14, kizhi: 8, njavara: 3, dhara: 2, mukhalepam: 8, steam: 4, yoga: 12, physio: 6, lactation: 3, wellbeing: 4, pampering: 1 },
      baby: { babymassage: 'daily', babybath: 'daily', cord: 'asNeeded', paeds: 4, babysleep: 'included', babylog: 'daily' },
      daily: ['diet', 'medicines', 'doctor'],
      tariff: { suite: null, deluxeAc: null, deluxe: null, home: null } },
    { id: '45', days: 45,
      name: { en: 'Full Recovery', ml: 'പൂർണ്ണ സൂതികാ പരിചരണം' },
      tagline: { en: 'The whole sutika period at an easier pace. A good fit after a C-section.', ml: 'സൂതികാകാലം മുഴുവനായി, സാവധാനം. സിസേറിയന് ശേഷം ഏറെ അനുയോജ്യം.' },
      bestFor: { en: 'Recovery after a C-section, twins, or a difficult birth.', ml: 'സിസേറിയൻ, ഇരട്ടക്കുട്ടികൾ, ബുദ്ധിമുട്ടേറിയ പ്രസവം എന്നിവയ്ക്ക് ശേഷം.' },
      mother: { uzhichil: 'daily', vethukuli: 'daily', wrap: 'daily', headcare: 'daily', thalam: 21, kizhi: 12, njavara: 5, dhara: 3, mukhalepam: 12, steam: 6, yoga: 20, physio: 10, lactation: 4, wellbeing: 6, pampering: 2 },
      baby: { babymassage: 'daily', babybath: 'daily', cord: 'asNeeded', paeds: 6, babysleep: 'included', babylog: 'daily' },
      daily: ['diet', 'medicines', 'doctor'],
      tariff: { suite: null, deluxeAc: null, deluxe: null, home: null } }
  ],

  /* ---------- Home page ---------- */
  home: {
    loc: { en: 'Opening soon in Manjeshwaram, Kasaragod', ml: 'മഞ്ചേശ്വരത്ത് ഉടൻ ആരംഭിക്കുന്നു' },
    title: { en: 'The weeks after birth, taken care of', ml: 'പ്രസവശേഷമുള്ള ആഴ്ചകൾ, ഞങ്ങളുടെ കരുതലിൽ' },
    lead: { en: 'Traditional postnatal care for mother and baby, planned by our doctors. Stay with us in Manjeshwaram, or have our team come to your home.', ml: 'ഡോക്ടർമാർ ചിട്ടപ്പെടുത്തുന്ന പരമ്പരാഗത പ്രസവരക്ഷ, അമ്മയ്ക്കും കുഞ്ഞിനും. മഞ്ചേശ്വരത്തെ ഞങ്ങളുടെ കേന്ദ്രത്തിൽ താമസിക്കാം, അല്ലെങ്കിൽ ഞങ്ങളുടെ സംഘം വീട്ടിലെത്തും.' },
    heroAlt: { en: 'The Al Khair Mother & Baby Care centre at dusk, with its arched glass entrance', ml: 'സന്ധ്യാവെളിച്ചത്തിൽ അൽ ഖൈർ മദർ & ബേബി കെയർ കേന്ദ്രം' },
    trust: [
      { icon: 'clipboard', title: { en: 'Planned by a doctor', ml: 'ഡോക്ടർ ചിട്ടപ്പെടുത്തുന്നു' }, text: { en: 'Your doctor sets the plan and checks on you every day.', ml: 'പരിചരണ പദ്ധതി ഡോക്ടർ തയ്യാറാക്കുന്നു, ദിവസവും പരിശോധിക്കുന്നു.' } },
      { icon: 'women', title: { en: 'Women-only care team', ml: 'വനിതാ പരിചരണ സംഘം' }, text: { en: 'Only women therapists and nurses attend to you.', ml: 'നിങ്ങളെ പരിചരിക്കുന്നത് വനിതാ ജീവനക്കാർ മാത്രം.' } },
      { icon: 'home', title: { en: 'Stay with us or at home', ml: 'കേന്ദ്രത്തിലോ വീട്ടിലോ' }, text: { en: 'Private rooms with space for family, or daily visits at home.', ml: 'കുടുംബത്തിനും താമസിക്കാവുന്ന സ്വകാര്യ മുറികൾ, അല്ലെങ്കിൽ വീട്ടിലെത്തിയുള്ള പരിചരണം.' } },
      { icon: 'bowl', title: { en: 'Food and medicines included', ml: 'ഭക്ഷണവും മരുന്നും ഉൾപ്പെടെ' }, text: { en: 'Postnatal meals from our kitchen, and medicines as prescribed.', ml: 'ഞങ്ങളുടെ അടുക്കളയിലെ പ്രസവരക്ഷാ ഭക്ഷണവും, ഡോക്ടർ നിർദ്ദേശിക്കുന്ന മരുന്നുകളും.' } }
    ],
    pkTitle: { en: 'Choose how long you stay', ml: 'എത്ര ദിവസം എന്ന് തിരഞ്ഞെടുക്കാം' },
    pkText: { en: 'Every package covers mother and baby. Your doctor fine-tunes the plan after your first check.', ml: 'എല്ലാ പാക്കേജിലും അമ്മയ്ക്കും കുഞ്ഞിനുമുള്ള പരിചരണമുണ്ട്. ആദ്യ പരിശോധനയ്ക്ക് ശേഷം ഡോക്ടർ പദ്ധതി ക്രമീകരിക്കും.' },
    dayTitle: { en: 'A day at Al Khair', ml: 'അൽ ഖൈറിലെ ഒരു ദിവസം' },
    dayText: { en: 'A sample day. Your doctor sets the real one around your recovery and your baby’s feeds.', ml: 'ഇതൊരു മാതൃകാ ദിനം. നിങ്ങളുടെ ആരോഗ്യവും കുഞ്ഞിന്റെ മുലയൂട്ടൽ സമയവും നോക്കി ഡോക്ടർ യഥാർത്ഥ ദിനചര്യ നിശ്ചയിക്കും.' },
    day: [
      { time: '6:30', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Wake gently', ml: 'പതുക്കെ ഉണരാം' }, text: { en: 'Warm jeerakam water and a quiet start.', ml: 'ചൂടുള്ള ജീരകവെള്ളവും ശാന്തമായ തുടക്കവും.' } },
      { time: '7:30', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Oil massage', ml: 'ഉഴിച്ചിൽ' }, text: { en: 'Uzhichil from head to toe by your therapist.', ml: 'തല മുതൽ കാൽ വരെ, തെറാപ്പിസ്റ്റിന്റെ കൈകളാൽ.' } },
      { time: '8:30', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Herbal bath and belly wrap', ml: 'വേതുകുളിയും വയറുകെട്ടലും' }, text: { en: 'Vethu kuli, then the cloth wrap that supports you through the day.', ml: 'വേതുവെള്ളത്തിലെ കുളി, പിന്നെ ദിവസം മുഴുവൻ താങ്ങാകുന്ന തുണികെട്ട്.' } },
      { time: '9:15', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Breakfast and medicines', ml: 'പ്രാതലും മരുന്നും' }, text: { en: 'Marunnu kanji and the day’s medicines.', ml: 'മരുന്നുകഞ്ഞിയും അന്നത്തെ മരുന്നുകളും.' } },
      { time: '10:30', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Baby’s massage and bath', ml: 'കുഞ്ഞിന്റെ ഉഴിച്ചിലും കുളിയും' }, text: { en: 'Watch and learn, so you can do it at home.', ml: 'കണ്ടുപഠിക്കാം, വീട്ടിൽ ചെയ്യാൻ.' } },
      { time: '11:30', ampm: { en: 'am', ml: 'രാവിലെ' }, title: { en: 'Doctor’s round', ml: 'ഡോക്ടറുടെ പരിശോധന' }, text: { en: 'A daily check, and changes to your plan if needed.', ml: 'ദിവസവുമുള്ള പരിശോധന, ആവശ്യമെങ്കിൽ ചികിത്സയിൽ മാറ്റങ്ങൾ.' } },
      { time: '1:00', ampm: { en: 'pm', ml: 'ഉച്ചയ്ക്ക്' }, title: { en: 'Lunch and rest', ml: 'ഉച്ചഭക്ഷണവും വിശ്രമവും' }, text: { en: 'Lunch from our kitchen, then a proper afternoon rest.', ml: 'ഞങ്ങളുടെ അടുക്കളയിലെ ഉച്ചഭക്ഷണം, പിന്നെ നല്ലൊരു ഉച്ചമയക്കം.' } },
      { time: '4:00', ampm: { en: 'pm', ml: 'വൈകിട്ട്' }, title: { en: 'Kizhi, thalam or yoga', ml: 'കിഴി, തളം, അല്ലെങ്കിൽ യോഗ' }, text: { en: 'Whatever your doctor has planned for the day.', ml: 'അന്നേ ദിവസത്തേക്ക് ഡോക്ടർ നിശ്ചയിച്ചത്.' } },
      { time: '7:30', ampm: { en: 'pm', ml: 'രാത്രി' }, title: { en: 'Dinner and an early night', ml: 'അത്താഴവും നേരത്തെയുള്ള ഉറക്കവും' }, text: { en: 'The night team stays close for feeds and anything else.', ml: 'മുലയൂട്ടലിനും മറ്റ് ആവശ്യങ്ങൾക്കും രാത്രി സംഘം അരികിൽ.' } }
    ],
    bothTitle: { en: 'Care for both of you', ml: 'നിങ്ങൾ രണ്ടുപേർക്കും പരിചരണം' },
    bothText: { en: 'The traditional prasava raksha routine for you, and gentle daily care for your baby.', ml: 'അമ്മയ്ക്ക് പരമ്പരാഗത പ്രസവരക്ഷാ ചിട്ടകൾ, കുഞ്ഞിന് ദിവസവും മൃദുവായ പരിചരണം.' },
    bothMother: ['uzhichil', 'vethukuli', 'wrap', 'kizhi', 'thalam', 'diet'],
    bothBaby: ['babymassage', 'babybath', 'cord', 'paeds'],
    allTherapies: { en: 'See all therapies', ml: 'എല്ലാ ചികിത്സകളും കാണാം' },
    riseTitle: { en: 'Our centre is coming up in Manjeshwaram', ml: 'മഞ്ചേശ്വരത്ത് ഞങ്ങളുടെ കേന്ദ്രം ഒരുങ്ങുന്നു' },
    riseText: { en: 'We’re at Hosangadi on the Kasaragod–Mangaluru highway, an easy drive for families on both sides of the border. Bookings open before we do: tell us your due date and we’ll hold your place.', ml: 'കാസർകോട്–മംഗളൂരു ദേശീയപാതയോരത്ത് ഹൊസങ്കടിയിൽ. കേരളത്തിലും കർണാടകയിലുമുള്ള കുടുംബങ്ങൾക്ക് എളുപ്പം എത്താം. ഉദ്ഘാടനത്തിന് മുൻപേ ബുക്കിംഗ് തുടങ്ങുന്നു: പ്രസവ തീയതി അറിയിക്കൂ, നിങ്ങൾക്കായി ഇടം ഒരുക്കാം.' },
    staysTitle: { en: 'Where you’ll stay', ml: 'എവിടെ താമസിക്കാം' },
    staysText: { en: 'Choose a room at the centre, or have care come to you. The therapies are the same.', ml: 'കേന്ദ്രത്തിലെ മുറി തിരഞ്ഞെടുക്കാം, അല്ലെങ്കിൽ പരിചരണം വീട്ടിലെത്തും. ചികിത്സകൾ ഒന്നുതന്നെ.' },
    appTitle: { en: 'Your care plan, on your phone', ml: 'നിങ്ങളുടെ പരിചരണം, നിങ്ങളുടെ ഫോണിൽ' },
    appText: { en: 'The Al Khair app keeps your day, your baby’s records and your care team in one place, and stays with you after you go home.', ml: 'നിങ്ങളുടെ ദിനചര്യയും കുഞ്ഞിന്റെ വിവരങ്ങളും പരിചരണ സംഘവും ഒരിടത്ത്. വീട്ടിലേക്ക് മടങ്ങിയ ശേഷവും കൂടെയുണ്ടാകും.' },
    appFeatures: [
      { icon: 'clock', title: { en: 'Today’s plan', ml: 'ഇന്നത്തെ പദ്ധതി' }, text: { en: 'Therapies, meals and medicine times, with reminders.', ml: 'ചികിത്സയും ഭക്ഷണവും മരുന്ന് സമയവും, ഓർമ്മപ്പെടുത്തലുകളോടെ.' } },
      { icon: 'chart', title: { en: 'Baby’s log', ml: 'കുഞ്ഞിന്റെ രേഖകൾ' }, text: { en: 'Feeds, sleep and weight, shared with your care team.', ml: 'മുലയൂട്ടൽ, ഉറക്കം, തൂക്കം എന്നിവ പരിചരണ സംഘവുമായി പങ്കിടാം.' } },
      { icon: 'chat', title: { en: 'Message your care team', ml: 'സംഘത്തോട് ചോദിക്കാം' }, text: { en: 'Ask a question without waiting for the doctor’s round.', ml: 'ഡോക്ടറുടെ പരിശോധന വരെ കാത്തിരിക്കാതെ സംശയം ചോദിക്കാം.' } },
      { icon: 'home', title: { en: 'After you go home', ml: 'വീട്ടിലെത്തിയ ശേഷം' }, text: { en: 'Your diet, routine and short video guides for the next 90 days.', ml: 'അടുത്ത 90 ദിവസത്തേക്കുള്ള ഭക്ഷണക്രമവും ദിനചര്യയും ചെറു വീഡിയോകളും.' } }
    ],
    phone: {
      day: { en: 'Day 12 of 28', ml: '28-ൽ 12-ാം ദിവസം' },
      hello: { en: 'Good morning', ml: 'സുപ്രഭാതം' },
      today: { en: 'Today', ml: 'ഇന്ന്' },
      items: [
        { time: '7:30', label: { en: 'Oil massage', ml: 'ഉഴിച്ചിൽ' }, done: true },
        { time: '8:30', label: { en: 'Herbal bath', ml: 'വേതുകുളി' }, done: true },
        { time: '9:15', label: { en: 'Marunnu kanji', ml: 'മരുന്നുകഞ്ഞി' }, done: false },
        { time: '11:30', label: { en: 'Doctor’s round', ml: 'ഡോക്ടറുടെ പരിശോധന' }, done: false }
      ],
      note: { title: { en: 'From your doctor', ml: 'ഡോക്ടറുടെ സന്ദേശം' }, text: { en: 'Thalam at 4 pm today. Rest well after lunch.', ml: 'ഇന്ന് വൈകിട്ട് 4-ന് തളം. ഉച്ചയ്ക്ക് ശേഷം നന്നായി വിശ്രമിക്കൂ.' } },
      baby: { en: 'Baby today', ml: 'കുഞ്ഞ് ഇന്ന്' },
      stats: [
        { v: '7', l: { en: 'feeds', ml: 'മുലയൂട്ടൽ' } },
        { v: '9h', l: { en: 'sleep', ml: 'ഉറക്കം' } },
        { v: '3.2', l: { en: 'kg', ml: 'കി.ഗ്രാം' } }
      ]
    },
    faq: ['start', 'family', 'feeding', 'dates', 'unwell'],
    ctaTitle: { en: 'Due in the coming months? Reserve your dates early.', ml: 'വരും മാസങ്ങളിലാണോ പ്രസവം? തീയതികൾ നേരത്തെ ഉറപ്പാക്കാം.' },
    ctaText: { en: 'A short call with our doctor, then we plan your stay around your due date.', ml: 'ഡോക്ടറുമായി ഒരു ചെറിയ സംഭാഷണം, പിന്നെ പ്രസവ തീയതി അനുസരിച്ച് താമസം ഒരുക്കാം.' }
  },

  /* ---------- Questions and answers (shared) ---------- */
  faq: {
    start: { q: { en: 'When can I start after delivery?', ml: 'പ്രസവം കഴിഞ്ഞ് എപ്പോൾ തുടങ്ങാം?' },
      a: { en: 'Most mothers begin within the first week after a normal delivery. After a C-section we start once your obstetrician confirms the wound is healing, and our doctor leaves out anything that presses on it.', ml: 'സാധാരണ പ്രസവമാണെങ്കിൽ മിക്കവരും ആദ്യ ആഴ്ചയിൽ തന്നെ തുടങ്ങുന്നു. സിസേറിയൻ ആണെങ്കിൽ, മുറിവ് ഉണങ്ങുന്നുണ്ടെന്ന് നിങ്ങളുടെ ഗൈനക്കോളജിസ്റ്റ് ഉറപ്പിച്ച ശേഷം തുടങ്ങാം. മുറിവിൽ സമ്മർദ്ദം വരുന്നവ ഡോക്ടർ ഒഴിവാക്കും.' } },
    family: { q: { en: 'Can my mother or husband stay with me?', ml: 'അമ്മയ്ക്കോ ഭർത്താവിനോ കൂടെ താമസിക്കാമോ?' },
      a: { en: 'Yes. Deluxe rooms have a bed for one family member, and the family suite has room for two. We cook for them too.', ml: 'തീർച്ചയായും. ഡീലക്സ് മുറികളിൽ ഒരാൾക്കും ഫാമിലി സ്യൂട്ടിൽ രണ്ടുപേർക്കും താമസിക്കാം. അവർക്കും ഭക്ഷണം നൽകും.' } },
    feeding: { q: { en: 'Is it safe while breastfeeding?', ml: 'മുലയൂട്ടുമ്പോൾ ഇത് സുരക്ഷിതമാണോ?' },
      a: { en: 'Our doctor chooses oils, food and medicines with breastfeeding in mind. Bring your discharge summary and any prescriptions so we can check them.', ml: 'മുലയൂട്ടൽ കണക്കിലെടുത്താണ് ഡോക്ടർ എണ്ണകളും ഭക്ഷണവും മരുന്നുകളും തിരഞ്ഞെടുക്കുന്നത്. ഡിസ്ചാർജ് സമ്മറിയും കുറിപ്പടികളും കൊണ്ടുവന്നാൽ ഞങ്ങൾ പരിശോധിക്കാം.' } },
    dates: { q: { en: 'What if my baby comes early or late?', ml: 'കുഞ്ഞ് നേരത്തെയോ വൈകിയോ എത്തിയാൽ?' },
      a: { en: 'Tell us when your baby arrives and we’ll move your dates.', ml: 'കുഞ്ഞ് എത്തുമ്പോൾ അറിയിച്ചാൽ മതി, തീയതികൾ ഞങ്ങൾ മാറ്റിത്തരാം.' } },
    unwell: { q: { en: 'What if I or my baby feel unwell?', ml: 'എനിക്കോ കുഞ്ഞിനോ അസുഖം തോന്നിയാൽ?' },
      a: { en: 'Our doctor sees you every day and the night team is awake around the clock. If anything needs a hospital, we arrange the transfer and call your family.', ml: 'ഡോക്ടർ ദിവസവും പരിശോധിക്കും, രാത്രി സംഘം എപ്പോഴും ഉണർന്നിരിക്കും. ആശുപത്രി സേവനം വേണ്ടിവന്നാൽ ഞങ്ങൾ തന്നെ എത്തിക്കുകയും കുടുംബത്തെ അറിയിക്കുകയും ചെയ്യും.' } },
    food: { q: { en: 'Is food included?', ml: 'ഭക്ഷണം ഉൾപ്പെടുമോ?' },
      a: { en: 'Yes. All meals follow a postnatal diet planned by our doctor, and we cook for your family member too.', ml: 'ഉണ്ട്. എല്ലാ ഭക്ഷണവും ഡോക്ടർ നിശ്ചയിക്കുന്ന പ്രസവരക്ഷാ ഭക്ഷണക്രമം അനുസരിച്ചാണ്. കൂടെയുള്ള കുടുംബാംഗത്തിനും ഭക്ഷണം നൽകും.' } },
    bring: { q: { en: 'What should I bring?', ml: 'എന്തെല്ലാം കൊണ്ടുവരണം?' },
      a: { en: 'Your clothes, your baby’s clothes, the discharge summary and current prescriptions. We provide oils, medicines, towels and bed linen.', ml: 'നിങ്ങളുടെയും കുഞ്ഞിന്റെയും വസ്ത്രങ്ങൾ, ഡിസ്ചാർജ് സമ്മറി, ഇപ്പോഴത്തെ കുറിപ്പടികൾ. എണ്ണകളും മരുന്നുകളും ടവലുകളും ബെഡ്ഷീറ്റുകളും ഞങ്ങൾ നൽകും.' } },
    pay: { q: { en: 'How do I pay?', ml: 'പണം എങ്ങനെ അടയ്ക്കാം?' },
      a: { en: 'There’s no online payment yet. Once we confirm your dates, our team explains the advance and payment options on WhatsApp.', ml: 'ഇപ്പോൾ ഓൺലൈൻ പേയ്മെന്റ് ഇല്ല. തീയതി ഉറപ്പിച്ച ശേഷം അഡ്വാൻസും പണമടയ്ക്കാനുള്ള വഴികളും വാട്സ്ആപ്പിൽ അറിയിക്കും.' } },
    change: { q: { en: 'Can I change or cancel?', ml: 'ബുക്കിംഗ് മാറ്റാനോ റദ്ദാക്കാനോ കഴിയുമോ?' },
      a: { en: 'You can move your dates if your due date changes. Cancellation terms are shared when you book.', ml: 'പ്രസവ തീയതി മാറിയാൽ ബുക്കിംഗ് തീയതിയും മാറ്റാം. റദ്ദാക്കൽ വ്യവസ്ഥകൾ ബുക്കിംഗ് സമയത്ത് അറിയിക്കും.' } },
    home: { q: { en: 'Do you offer care at home?', ml: 'വീട്ടിൽ വന്ന് പരിചരിക്കുമോ?' },
      a: { en: 'Yes, within about 40 km of the centre. A therapist visits each morning for the main therapies, and our doctor reviews you every week.', ml: 'ഉണ്ട്, കേന്ദ്രത്തിൽ നിന്ന് ഏകദേശം 40 കി.മീ. ചുറ്റളവിൽ. പ്രധാന ചികിത്സകൾക്കായി തെറാപ്പിസ്റ്റ് എല്ലാ ദിവസവും രാവിലെ എത്തും, ഡോക്ടർ ആഴ്ചതോറും പരിശോധിക്കും.' } }
  },

  /* ---------- Packages page ---------- */
  pk: {
    title: { en: 'Care packages', ml: 'പരിചരണ പാക്കേജുകൾ' },
    lead: { en: 'Pick the length of stay that suits you. Every plan covers mother and baby, and our doctor adjusts it after your first check.', ml: 'നിങ്ങൾക്ക് അനുയോജ്യമായ ദിവസങ്ങൾ തിരഞ്ഞെടുക്കാം. എല്ലാ പാക്കേജിലും അമ്മയ്ക്കും കുഞ്ഞിനുമുള്ള പരിചരണമുണ്ട്. ആദ്യ പരിശോധനയ്ക്ക് ശേഷം ഡോക്ടർ ഇത് ക്രമീകരിക്കും.' },
    compareRows: ['uzhichil', 'vethukuli', 'wrap', 'headcare', 'thalam', 'kizhi', 'njavara', 'dhara', 'mukhalepam', 'steam', 'yoga', 'physio', 'lactation', 'wellbeing', 'pampering', 'babymassage', 'babybath', 'paeds'],
    includesTitle: { en: 'Every stay includes', ml: 'എല്ലാ താമസത്തിലും ഉൾപ്പെടുന്നത്' },
    includes: [
      { en: 'A doctor’s consultation on arrival, then a check every day', ml: 'എത്തുമ്പോൾ ഡോക്ടറുടെ കൺസൾട്ടേഷൻ, പിന്നെ ദിവസവും പരിശോധന' },
      { en: 'All meals from our postnatal kitchen', ml: 'പ്രസവരക്ഷാ അടുക്കളയിൽ നിന്നുള്ള എല്ലാ ഭക്ഷണവും' },
      { en: 'Medicines as prescribed by our doctor', ml: 'ഡോക്ടർ നിർദ്ദേശിക്കുന്ന മരുന്നുകൾ' },
      { en: 'A women-only care team, day and night', ml: 'രാവും പകലും വനിതാ പരിചരണ സംഘം' },
      { en: 'A bed and meals for a family member', ml: 'ഒരു കുടുംബാംഗത്തിന് താമസവും ഭക്ഷണവും' },
      { en: 'Laundry for you and your baby', ml: 'നിങ്ങളുടെയും കുഞ്ഞിന്റെയും വസ്ത്രങ്ങൾ അലക്കിത്തരും' },
      { en: 'Breastfeeding support from day one', ml: 'ആദ്യ ദിവസം മുതൽ മുലയൂട്ടൽ സഹായം' },
      { en: 'Parking and Wi-Fi', ml: 'പാർക്കിംഗും വൈഫൈയും' }
    ],
    faq: ['start', 'food', 'family', 'bring', 'pay', 'change', 'home']
  },

  /* ---------- Services page ---------- */
  svcPage: {
    title: { en: 'Therapies and care', ml: 'ചികിത്സകളും പരിചരണവും' },
    lead: { en: 'Everything we offer before the birth, after it, and for your baby. Most therapies can also be booked on their own.', ml: 'പ്രസവത്തിന് മുൻപും ശേഷവും, കുഞ്ഞിനും ഞങ്ങൾ നൽകുന്ന എല്ലാ സേവനങ്ങളും. മിക്ക ചികിത്സകളും പ്രത്യേകമായും ബുക്ക് ചെയ്യാം.' },
    note: { en: 'Our doctor decides every therapy after checking you. After a C-section, some start later or are left out.', ml: 'ഓരോ ചികിത്സയും പരിശോധനയ്ക്ക് ശേഷം ഡോക്ടർ നിശ്ചയിക്കുന്നു. സിസേറിയന് ശേഷം ചിലത് വൈകി തുടങ്ങുകയോ ഒഴിവാക്കുകയോ ചെയ്യും.' }
  },

  /* ---------- About page ---------- */
  about: {
    title: { en: 'Al Khair means goodness', ml: 'അൽ ഖൈർ എന്നാൽ നന്മ' },
    lead: { en: 'New mothers need more than a bed and a timetable. They need people who know the old ways of postnatal care, a doctor who keeps it safe, and a place where family can stay close.', ml: 'പ്രസവം കഴിഞ്ഞ അമ്മയ്ക്ക് ഒരു കിടക്കയും ചിട്ടയും മാത്രം പോരാ. പരമ്പരാഗത പ്രസവരക്ഷ അറിയുന്നവരും, അത് സുരക്ഷിതമാക്കുന്ന ഡോക്ടറും, കുടുംബത്തിന് അരികിലിരിക്കാവുന്ന ഒരിടവും വേണം.' },
    story: [
      { en: 'In many homes today there is no grandmother at hand to run the forty days, and hired helpers vary a lot in what they know. We bring that care under one roof, with trained therapists, a proper kitchen and a doctor who checks on you every day.', ml: 'ഇന്ന് പല വീടുകളിലും പ്രസവരക്ഷ നോക്കിനടത്താൻ മുതിർന്നവർ ഇല്ല. വീട്ടിൽ വരുന്ന സഹായികളുടെ അറിവും പലതരം. പരിശീലനം നേടിയ തെറാപ്പിസ്റ്റുകളും, ചിട്ടയുള്ള അടുക്കളയും, ദിവസവും പരിശോധിക്കുന്ന ഡോക്ടറുമായി ആ പരിചരണം ഞങ്ങൾ ഒരു കുടക്കീഴിൽ കൊണ്ടുവരുന്നു.' },
      { en: 'Our first centre is being built at Hosangadi in Manjeshwaram, on the highway between Kasaragod and Mangaluru. Our company office is in Kozhikode.', ml: 'ഞങ്ങളുടെ ആദ്യ കേന്ദ്രം മഞ്ചേശ്വരത്തെ ഹൊസങ്കടിയിൽ, കാസർകോടിനും മംഗളൂരുവിനും ഇടയിലുള്ള ദേശീയപാതയോരത്ത് ഉയരുന്നു. കമ്പനി ഓഫീസ് കോഴിക്കോട്ടാണ്.' }
    ],
    stepsTitle: { en: 'How we care for you', ml: 'ഞങ്ങൾ പരിചരിക്കുന്ന വിധം' },
    steps: [
      { title: { en: 'Talk to us before the birth', ml: 'പ്രസവത്തിന് മുൻപേ സംസാരിക്കാം' }, text: { en: 'A free call with our doctor to plan your stay around your due date.', ml: 'പ്രസവ തീയതി അനുസരിച്ച് താമസം ആസൂത്രണം ചെയ്യാൻ ഡോക്ടറുമായി സൗജന്യ ഫോൺ സംഭാഷണം.' } },
      { title: { en: 'A plan made for you', ml: 'നിങ്ങൾക്കായൊരു പദ്ധതി' }, text: { en: 'On arrival the doctor checks you and your baby, then sets your therapies, diet and medicines.', ml: 'എത്തുമ്പോൾ ഡോക്ടർ അമ്മയെയും കുഞ്ഞിനെയും പരിശോധിച്ച് ചികിത്സയും ഭക്ഷണവും മരുന്നും നിശ്ചയിക്കും.' } },
      { title: { en: 'Care every day', ml: 'ദിവസവും പരിചരണം' }, text: { en: 'Therapies each morning, meals on time, and a doctor’s round daily.', ml: 'രാവിലെ ചികിത്സകൾ, സമയത്ത് ഭക്ഷണം, ദിവസവും ഡോക്ടറുടെ പരിശോധന.' } },
      { title: { en: 'Support after you leave', ml: 'മടങ്ങിയ ശേഷവും കൂടെ' }, text: { en: 'A home routine and diet to follow, and a number to call when questions come up.', ml: 'വീട്ടിൽ പിന്തുടരാൻ ദിനചര്യയും ഭക്ഷണക്രമവും, സംശയങ്ങൾക്ക് വിളിക്കാൻ ഒരു നമ്പറും.' } }
    ],
    promisesTitle: { en: 'What we promise', ml: 'ഞങ്ങളുടെ ഉറപ്പ്' },
    promises: [
      { icon: 'women', title: { en: 'Women only, in your room', ml: 'നിങ്ങളുടെ മുറിയിൽ വനിതകൾ മാത്രം' }, text: { en: 'Only women therapists and nurses attend to you and your baby.', ml: 'അമ്മയെയും കുഞ്ഞിനെയും പരിചരിക്കുന്നത് വനിതാ ജീവനക്കാർ മാത്രം.' } },
      { icon: 'steth', title: { en: 'Tradition, checked by a doctor', ml: 'പാരമ്പര്യം, ഡോക്ടറുടെ മേൽനോട്ടത്തിൽ' }, text: { en: 'Every oil, medicine and meal is chosen by our doctor with breastfeeding in mind.', ml: 'ഓരോ എണ്ണയും മരുന്നും ഭക്ഷണവും മുലയൂട്ടൽ കണക്കിലെടുത്ത് ഡോക്ടർ തിരഞ്ഞെടുക്കുന്നു.' } },
      { icon: 'sparkle', title: { en: 'Clean, private and calm', ml: 'വൃത്തി, സ്വകാര്യത, ശാന്തത' }, text: { en: 'Rooms cleaned twice a day, fresh linen, and quiet hours for rest.', ml: 'ദിവസം രണ്ടുതവണ വൃത്തിയാക്കുന്ന മുറികൾ, പുതിയ ബെഡ്ഷീറ്റുകൾ, വിശ്രമത്തിന് ശാന്തമായ സമയം.' } },
      { icon: 'handshake', title: { en: 'We work with your obstetrician', ml: 'നിങ്ങളുടെ ഗൈനക്കോളജിസ്റ്റിനൊപ്പം' }, text: { en: 'We follow your hospital’s advice and send you back to them whenever something needs a closer look.', ml: 'ആശുപത്രിയിലെ നിർദ്ദേശങ്ങൾ പാലിക്കുന്നു. കൂടുതൽ പരിശോധന വേണ്ടപ്പോൾ അവിടേക്ക് തന്നെ തിരിച്ചയക്കുന്നു.' } }
    ],
    teamTitle: { en: 'Your care team', ml: 'നിങ്ങളുടെ പരിചരണ സംഘം' },
    teamNote: { en: 'Names and qualifications of our team will appear here before we open.', ml: 'സംഘാംഗങ്ങളുടെ പേരുകളും യോഗ്യതകളും ഉദ്ഘാടനത്തിന് മുൻപ് ഇവിടെ ചേർക്കും.' },
    team: [
      { icon: 'steth', title: { en: 'Ayurveda physician', ml: 'ആയുർവേദ ഡോക്ടർ' }, text: { en: 'Plans your care and reviews it every day.', ml: 'പരിചരണം ആസൂത്രണം ചെയ്ത് ദിവസവും വിലയിരുത്തുന്നു.' } },
      { icon: 'oil', title: { en: 'Postnatal therapists', ml: 'പ്രസവരക്ഷാ തെറാപ്പിസ്റ്റുകൾ' }, text: { en: 'Trained women for massage, baths and wraps.', ml: 'ഉഴിച്ചിൽ, കുളി, വയറുകെട്ടൽ എന്നിവയ്ക്ക് പരിശീലനം നേടിയ വനിതകൾ.' } },
      { icon: 'moon', title: { en: 'Nurses and night team', ml: 'നഴ്സുമാരും രാത്രി സംഘവും' }, text: { en: 'Awake through the night for feeds and anything you need.', ml: 'മുലയൂട്ടലിനും മറ്റാവശ്യങ്ങൾക്കും രാത്രി മുഴുവൻ ഉണർന്ന്.' } },
      { icon: 'babysteth', title: { en: 'Paediatrician', ml: 'ശിശുരോഗ വിദഗ്ധൻ' }, text: { en: 'Weekly checks for your baby.', ml: 'കുഞ്ഞിന് ആഴ്ചതോറുമുള്ള പരിശോധന.' } },
      { icon: 'feed', title: { en: 'Lactation counsellor', ml: 'ലാക്റ്റേഷൻ കൗൺസിലർ' }, text: { en: 'Help with feeding from day one.', ml: 'ആദ്യ ദിവസം മുതൽ മുലയൂട്ടലിന് സഹായം.' } },
      { icon: 'bowl', title: { en: 'Kitchen team', ml: 'അടുക്കള സംഘം' }, text: { en: 'Cooks who know the postnatal diet.', ml: 'പ്രസവരക്ഷാ ഭക്ഷണം അറിയുന്ന പാചകക്കാർ.' } }
    ],
    placeTitle: { en: 'Find us', ml: 'ഞങ്ങളെ കണ്ടെത്താം' },
    partnerTitle: { en: 'Grow with us', ml: 'ഞങ്ങളോടൊപ്പം വളരാം' },
    partnerText: { en: 'Al Khair plans to grow beyond its first centre. For partnership enquiries, talk to our team.', ml: 'ആദ്യ കേന്ദ്രത്തിനപ്പുറം വളരാനാണ് അൽ ഖൈറിന്റെ പദ്ധതി. പങ്കാളിത്ത അന്വേഷണങ്ങൾക്ക് ഞങ്ങളുടെ സംഘവുമായി ബന്ധപ്പെടുക.' },
    partnerCta: { en: 'Talk about partnering', ml: 'പങ്കാളിത്തത്തെക്കുറിച്ച് സംസാരിക്കാം' }
  },

  /* ---------- Book page ---------- */
  bookPage: {
    title: { en: 'Book a consultation', ml: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യാം' },
    lead: { en: 'Tell us a little about yourself. When you tap the button, WhatsApp opens with your details filled in, ready to send.', ml: 'നിങ്ങളെക്കുറിച്ച് അൽപ്പം പറയൂ. ബട്ടൺ അമർത്തുമ്പോൾ നിങ്ങളുടെ വിവരങ്ങളോടെ വാട്സ്ആപ്പ് തുറക്കും, അയച്ചാൽ മതി.' },
    next: [
      { title: { en: 'We reply on WhatsApp', ml: 'വാട്സ്ആപ്പിൽ മറുപടി' }, text: { en: 'Usually within a few hours, 9 am to 8 pm.', ml: 'സാധാരണയായി ഏതാനും മണിക്കൂറുകൾക്കുള്ളിൽ, രാവിലെ 9 മുതൽ രാത്രി 8 വരെ.' } },
      { title: { en: 'A call with our doctor', ml: 'ഡോക്ടറുമായി സംസാരിക്കാം' }, text: { en: 'Free, about 15 minutes, to understand what you need.', ml: 'നിങ്ങളുടെ ആവശ്യങ്ങൾ മനസ്സിലാക്കാൻ ഏകദേശം 15 മിനിറ്റ്, സൗജന്യമായി.' } },
      { title: { en: 'We hold your dates', ml: 'തീയതികൾ ഉറപ്പാക്കാം' }, text: { en: 'Your stay is planned around your due date.', ml: 'പ്രസവ തീയതി അനുസരിച്ച് താമസം ഒരുക്കും.' } }
    ]
  }
};
