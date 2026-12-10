import type { LanguageCode, RsvpStatus } from '../types/wedding';

export interface WeddingCopy {
  splash: {
    eyebrow: string;
    coupleTitle: string;
    tapToOpen: string;
    openAria: string;
  };
  hub: {
    inviteLead: string;
    coupleTitle: string;
    date: string;
    venueShort: string;
    tapToPlay: string;
    pause: string;
    soundtrackIdle: string;
    soundtrackPlaying: string;
    loveStory: string;
    here: string;
    the: string;
    details: string;
    viewHere: string;
    kindly: string;
    rsvp: string;
    gratitude: string;
  };
  details: {
    headerScript: string;
    ribbonNote: string;
    dateAndVenue: string;
    date: string;
    venueName: string;
    venueRegion: string;
    viewGoogleMaps: string;
    caption: string;
  };
  timeline: {
    title: string;
    leftEvents: Array<{ time: string; label: string }>;
    rightEvents: Array<{ time: string; label: string }>;
  };
  dressCode: {
    title: string;
    body: string;
    swatches: [string, string, string, string];
  };
  gettingThere: {
    title: string;
    body: string;
  };
  countdownRsvp: {
    countdownTitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    rsvpTitle: string;
    rsvpIntro: string;
    rsvpReceived: string;
    responseLabel: string;
    guestCountResultLabel: string;
    guestsWord: string;
    editResponse: string;
    addAnother: string;
    nameLabel: string;
    nameRequiredBadge: string;
    namePlaceholder: string;
    attendingLegend: string;
    statusLabels: Record<RsvpStatus, string>;
    guestCountLabel: string;
    guestCountMinusAria: string;
    guestCountPlusAria: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitBtn: string;
    savingBtn: string;
    saveErrorFallback: string;
  };
  footer: {
    shareBtn: string;
    copiedBtn: string;
    organizerBtn: string;
    line: string;
  };
  modals: {
    closeAria: string;
    loveStoryEyebrow: string;
    loveStoryTitle: string;
    loveStoryP1: string;
    loveStoryP2: string;
    loveStoryCta: string;
    mapsTitle: string;
    mapsRegion: string;
    mapsAddressLabel: string;
    mapsAddressValue: string;
    mapsPierLabel: string;
    mapsPierValue: string;
    mapsCopyBtn: string;
    mapsCopiedBtn: string;
  };
  organizer: {
    title: string;
    subtitle: string;
    pinTitle: string;
    pinSubtitle: string;
    pinPlaceholder: string;
    pinSubmit: string;
    pinError: string;
    tabGuests: string;
    tabSettings: string;
    statTotalResponses: string;
    statAttending: string;
    statTotalGuestsSuffix: string;
    statDeclined: string;
    filterAll: string;
    filterAttending: string;
    filterDeclined: string;
    searchPlaceholder: string;
    copyListBtn: string;
    copiedListBtn: string;
    emptyList: string;
    guestsBadge: string;
    editBtn: string;
    deleteBtn: string;
    confirmDeletePrompt: string;
    confirmDeleteYes: string;
    cancelBtn: string;
    saveGuestBtn: string;
    locationNameLabel: string;
    locationNamePlaceholder: string;
    locationRegionLabel: string;
    locationRegionPlaceholder: string;
    heroPhotoLabel: string;
    uploadPhotoBtn: string;
    photoUrlPlaceholder: string;
    resetPhotoBtn: string;
    saveSettingsBtn: string;
    settingsSavedMsg: string;
    photoErrorMsg: string;
    cloudSyncNoteTitle: string;
    cloudSyncNoteBody: string;
    lockBtn: string;
  };
}

export const WEDDING_COPY: Record<LanguageCode, WeddingCopy> = {
  en: {
    splash: {
      eyebrow: 'THE WEDDING OF',
      coupleTitle: 'Ella & Luca',
      tapToOpen: 'TAP TO OPEN',
      openAria: 'Tap to open wedding invitation',
    },
    hub: {
      inviteLead: 'PLEASE JOIN US AS WE CELEBRATE THE MARRIAGE OF',
      coupleTitle: 'Ella & Luca',
      date: '29 | 08 | 2027',
      venueShort: 'ISOLA DEL GARDA, ITALY',
      tapToPlay: 'TAP TO PLAY',
      pause: 'PAUSE',
      soundtrackIdle: 'Marry Me',
      soundtrackPlaying: 'Marry Me',
      loveStory: 'Our love story',
      here: 'HERE',
      the: 'THE',
      details: 'Details',
      viewHere: 'VIEW HERE',
      kindly: 'KINDLY',
      rsvp: 'RSVP',
      gratitude: 'WITH ALL OUR LOVE AND GRATITUDE',
    },
    details: {
      headerScript: 'The Wedding Details',
      ribbonNote: 'special with you',
      dateAndVenue: 'Date & Venue',
      date: '29 | 08 | 2027',
      venueName: 'Isola del Garda',
      venueRegion: 'Lake Garda, Italy',
      viewGoogleMaps: 'VIEW ON GOOGLE MAPS',
      caption:
        'An enchanting island estate surrounded by lush gardens, shimmering waters, and timeless Italian charm.',
    },
    timeline: {
      title: 'Our Timeline',
      leftEvents: [
        { time: '4:30 PM', label: 'GUEST ARRIVAL' },
        { time: '6:00 PM', label: 'COCKTAIL' },
        { time: '9:30 PM', label: 'CAKE CUTTING' },
      ],
      rightEvents: [
        { time: '5:00 PM', label: 'CEREMONY' },
        { time: '7:30 PM', label: 'DINNER' },
        { time: '10:00 PM', label: 'DANCE' },
      ],
    },
    dressCode: {
      title: 'Dress Code',
      body: 'Elegant attire in soft, romantic tones. Midi or floor-length dresses and suits are encouraged.',
      swatches: ['Soft Ivory', 'Muted Blush', 'Tuscan Olive', 'Deep Espresso'],
    },
    gettingThere: {
      title: 'Getting There',
      body: 'The venue is located on Isola del Garda and can only be reached by boat. Complimentary boat transportation will be arranged from a selected departure point on the lakeshore.',
    },
    countdownRsvp: {
      countdownTitle: 'Our day is almost here',
      days: 'DAYS',
      hours: 'HOURS',
      minutes: 'MINUTES',
      seconds: 'SECONDS',
      rsvpTitle: 'RSVP',
      rsvpIntro:
        'We would be delighted to celebrate this special day with you. Please confirm your attendance by 29 July 2027.',
      rsvpReceived: 'RSVP RECEIVED',
      responseLabel: 'Response:',
      guestCountResultLabel: 'Guests:',
      guestsWord: 'guests',
      editResponse: 'EDIT RESPONSE',
      addAnother: 'ADD ANOTHER',
      nameLabel: 'Full Name',
      nameRequiredBadge: '*',
      namePlaceholder: 'Enter your full name',
      attendingLegend: 'Will you be attending?',
      statusLabels: {
        attending: "I'm coming",
        declined: 'Unable to attend',
      },
      guestCountLabel: 'Number of guests attending',
      guestCountMinusAria: 'Decrease number of guests',
      guestCountPlusAria: 'Increase number of guests',
      commentLabel: 'Comment (optional)',
      commentPlaceholder: 'Leave a warm message or note if you wish...',
      submitBtn: 'CONFIRM RSVP',
      savingBtn: 'SAVING...',
      saveErrorFallback: 'Unable to save your RSVP right now. Please try again.',
    },
    footer: {
      shareBtn: 'SHARE INVITATION',
      copiedBtn: 'INVITATION LINK COPIED',
      organizerBtn: 'ORGANIZER SPACE',
      line: 'Ella & Luca · 29 August 2027',
    },
    modals: {
      closeAria: 'Close modal',
      loveStoryEyebrow: 'CHAPTER BY CHAPTER',
      loveStoryTitle: 'Our love story',
      loveStoryP1:
        'What began over an unexpected rainy-afternoon espresso in Brera, Milan turned into seven sunlit summers along the shores of northern Italy.',
      loveStoryP2:
        'During an evening boat ride past the cypress gardens of Isola del Garda, Luca knelt on the wooden deck as golden light touched the water—and Ella said yes before the sun even set.',
      loveStoryCta: 'CELEBRATE WITH US · RSVP',
      mapsTitle: 'Isola del Garda',
      mapsRegion: 'LAKE GARDA, ITALY',
      mapsAddressLabel: 'Venue Address:',
      mapsAddressValue: 'Isola del Garda, 25010 San Felice del Benaco (BS), Italy',
      mapsPierLabel: 'Guest Boat Pier:',
      mapsPierValue:
        'Porto di San Felice del Benaco — shuttle launches depart every 15 minutes from 4:00 PM.',
      mapsCopyBtn: 'COPY VENUE ADDRESS',
      mapsCopiedBtn: 'ADDRESS COPIED',
    },
    organizer: {
      title: 'Organizer Space',
      subtitle: 'Guest list management & invitation settings',
      pinTitle: 'Organizer Access',
      pinSubtitle: 'Enter the 4-digit organizer PIN to manage RSVPs and venue settings.',
      pinPlaceholder: 'PIN code',
      pinSubmit: 'UNLOCK',
      pinError: 'Incorrect PIN code. Please try again.',
      tabGuests: 'Guests & Stats',
      tabSettings: 'Venue & Photo',
      statTotalResponses: 'Total Responses',
      statAttending: 'Coming',
      statTotalGuestsSuffix: 'total guests',
      statDeclined: 'Declined',
      filterAll: 'All',
      filterAttending: 'Coming',
      filterDeclined: 'Declined',
      searchPlaceholder: 'Search by name or comment...',
      copyListBtn: 'Copy Guest List',
      copiedListBtn: 'Copied!',
      emptyList: 'No matching guest responses found.',
      guestsBadge: 'guests',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      confirmDeletePrompt: 'Delete this entry?',
      confirmDeleteYes: 'Confirm',
      cancelBtn: 'Cancel',
      saveGuestBtn: 'Save Changes',
      locationNameLabel: 'Venue / Location Name',
      locationNamePlaceholder: 'e.g. Isola del Garda',
      locationRegionLabel: 'City / Region',
      locationRegionPlaceholder: 'e.g. Lake Garda, Italy',
      heroPhotoLabel: 'Main Envelope Portrait Photo',
      uploadPhotoBtn: 'Upload Photo',
      photoUrlPlaceholder: 'Or paste image URL...',
      resetPhotoBtn: 'Restore Default Photo',
      saveSettingsBtn: 'Save Venue & Photo',
      settingsSavedMsg: 'Invitation settings updated across all devices.',
      photoErrorMsg: 'Could not process this image. Please choose a smaller photo.',
      cloudSyncNoteTitle: 'Cloud Sync & Sharing',
      cloudSyncNoteBody:
        'RSVPs and organizer changes sync across devices via Firebase Firestore configured in firebase-applet-config.json (with localStorage fallback if offline).',
      lockBtn: 'Lock',
    },
  },
  ka: {
    splash: {
      eyebrow: 'ქორწილის მოსაწვევი',
      coupleTitle: 'ელა & ლუკა',
      tapToOpen: 'შეეხეთ გასახსნელად',
      openAria: 'შეეხეთ მოსაწვევის გასახსნელად',
    },
    hub: {
      inviteLead: 'გეპატიჟებით ჩვენი ქორწინების აღსანიშნავად',
      coupleTitle: 'ელა & ლუკა',
      date: '29 | 08 | 2027',
      venueShort: 'იზოლა დელ გარდა, იტალია',
      tapToPlay: 'მუსიკის ჩართვა',
      pause: 'პაუზა',
      soundtrackIdle: 'Marry Me',
      soundtrackPlaying: 'Marry Me',
      loveStory: 'ჩვენი ისტორია',
      here: 'აქ',
      the: 'ყველა',
      details: 'დეტალები',
      viewHere: 'იხილეთ აქ',
      kindly: 'გთხოვთ',
      rsvp: 'დასტური',
      gratitude: 'დიდი სიყვარულითა და მადლიერებით',
    },
    details: {
      headerScript: 'ქორწილის დეტალები',
      ribbonNote: 'განსაკუთრებული დღე თქვენთან ერთად',
      dateAndVenue: 'თარიღი და ადგილი',
      date: '29 | 08 | 2027',
      venueName: 'Isola del Garda',
      venueRegion: 'გარდას ტბა, იტალია',
      viewGoogleMaps: 'GOOGLE MAPS-ზე ნახვა',
      caption:
        'ჯადოსნური კუნძულის მამული, გარშემორტყმული ბაღებით, მოციმციმე წყლითა და იტალიური ხიბლით.',
    },
    timeline: {
      title: 'დღის განრიგი',
      leftEvents: [
        { time: '16:30', label: 'სტუმრების შეკრება' },
        { time: '18:00', label: 'კოქტეილი' },
        { time: '21:30', label: 'ტორტის გაჭრა' },
      ],
      rightEvents: [
        { time: '17:00', label: 'ცერემონია' },
        { time: '19:30', label: 'საზეიმო ვახშამი' },
        { time: '22:00', label: 'ცეკვა' },
      ],
    },
    dressCode: {
      title: 'დრეს-კოდი',
      body: 'ელეგანტური სამოსი ნაზ, რომანტიკულ ტონებში. სასურველია მიდი ან გრძელი კაბები და კლასიკური კოსტიუმები.',
      swatches: ['სპილოსძვლისფერი', 'ნაზი ვარდისფერი', 'ზეთისხილისფერი', 'მუქი ესპრესო'],
    },
    gettingThere: {
      title: 'როგორ მოხვდეთ',
      body: 'ცერემონია იზოლა დელ გარდას კუნძულზე გაიმართება — ნავმისადგომიდან სტუმრებისთვის უფასო ტრანსფერი იქნება უზრუნველყოფილი.',
    },
    countdownRsvp: {
      countdownTitle: 'ჩვენი დღე თითქმის დადგა',
      days: 'დღე',
      hours: 'საათი',
      minutes: 'წუთი',
      seconds: 'წამი',
      rsvpTitle: 'დასტური',
      rsvpIntro:
        'ბედნიერი ვიქნებით ამ განსაკუთრებული დღის თქვენთან ერთად გაზიარებით. გთხოვთ, დაადასტუროთ დასწრება 2027 წლის 29 ივლისამდე.',
      rsvpReceived: 'პასუხი მიღებულია',
      responseLabel: 'პასუხი:',
      guestCountResultLabel: 'სტუმრების რაოდენობა:',
      guestsWord: 'ადამიანი',
      editResponse: 'პასუხის შეცვლა',
      addAnother: 'სხვა სტუმრის დამატება',
      nameLabel: 'სახელი და გვარი',
      nameRequiredBadge: '*',
      namePlaceholder: 'შეიყვანეთ სახელი და გვარი',
      attendingLegend: 'დასწრების სტატუსი',
      statusLabels: {
        attending: 'მოვდივარ',
        declined: 'ვერ მოვდივარ',
      },
      guestCountLabel: 'რამდენი ადამიანი მოდიხართ?',
      guestCountMinusAria: 'სტუმრების რაოდენობის შემცირება',
      guestCountPlusAria: 'სტუმრების რაოდენობის გაზრდა',
      commentLabel: 'კომენტარი (სურვილისამებრ)',
      commentPlaceholder: 'სურვილისამებრ დაგვიტოვეთ თბილი სიტყვები ან შენიშვნა...',
      submitBtn: 'დადასტურება',
      savingBtn: 'ინახება...',
      saveErrorFallback: 'პასუხის შენახვა ვერ მოხერხდა. სცადეთ თავიდან.',
    },
    footer: {
      shareBtn: 'მოსაწვევის გაზიარება',
      copiedBtn: 'ბმული დაკოპირდა',
      organizerBtn: 'ორგანიზატორის სივრცე',
      line: 'ელა & ლუკა · 29 აგვისტო, 2027',
    },
    modals: {
      closeAria: 'ფანჯრის დახურვა',
      loveStoryEyebrow: 'თავიდან თავამდე',
      loveStoryTitle: 'ჩვენი სიყვარულის ისტორია',
      loveStoryP1:
        'ყველაფერი მილანში, ბრერას უბანში წვიმიან შუადღეს დალეული ესპრესოთი დაიწყო და ჩრდილოეთ იტალიის სანაპიროებზე გატარებულ შვიდ მზიან ზაფხულად იქცა.',
      loveStoryP2:
        'იზოლა დელ გარდას კვიპაროსების ბაღებთან საღამოს ნავით სეირნობისას, ოქროსფერ მზის ჩასვლაში, ლუკამ ხელი სთხოვა — და ელამ მაშინვე თქვა „დიახ“.',
      loveStoryCta: 'აღნიშნეთ ჩვენთან ერთად · დასტური',
      mapsTitle: 'Isola del Garda',
      mapsRegion: 'გარდას ტბა, იტალია',
      mapsAddressLabel: 'ლოკაცია:',
      mapsAddressValue: 'Isola del Garda, 25010 San Felice del Benaco (BS), Italy',
      mapsPierLabel: 'სტუმრების ნავმისადგომი:',
      mapsPierValue:
        'Porto di San Felice del Benaco — კატარღები გადის ყოველ 15 წუთში 16:00 საათიდან.',
      mapsCopyBtn: 'მისამართის კოპირება',
      mapsCopiedBtn: 'მისამართი დაკოპირდა',
    },
    organizer: {
      title: 'ორგანიზატორის სივრცე',
      subtitle: 'სტუმრების სია, სტატისტიკა და მოსაწვევის პარამეტრები',
      pinTitle: 'ორგანიზატორის შესვლა',
      pinSubtitle: 'სტუმრების სიისა და პარამეტრების სამართავად შეიყვანეთ PIN კოდი.',
      pinPlaceholder: 'PIN კოდი',
      pinSubmit: 'შესვლა',
      pinError: 'PIN კოდი არასწორია. სცადეთ თავიდან.',
      tabGuests: 'სტუმრები და სტატისტიკა',
      tabSettings: 'ლოკაცია და ფოტო',
      statTotalResponses: 'სულ პასუხები',
      statAttending: 'მოვდივარ',
      statTotalGuestsSuffix: 'ჯამური სტუმარი',
      statDeclined: 'ვერ მოვდივარ',
      filterAll: 'ყველა',
      filterAttending: 'მოვდივარ',
      filterDeclined: 'ვერ მოვდივარ',
      searchPlaceholder: 'ძებნა სახელით ან კომენტარით...',
      copyListBtn: 'სიის კოპირება',
      copiedListBtn: 'სია დაკოპირდა',
      emptyList: 'ჩანაწერები ვერ მოიძებნა.',
      guestsBadge: 'ადამიანი',
      editBtn: 'რედაქტირება',
      deleteBtn: 'წაშლა',
      confirmDeletePrompt: 'წაიშალოს ჩანაწერი?',
      confirmDeleteYes: 'დადასტურება',
      cancelBtn: 'გაუქმება',
      saveGuestBtn: 'შენახვა',
      locationNameLabel: 'ლოკაციის დასახელება / მისამართი',
      locationNamePlaceholder: 'მაგ: Isola del Garda',
      locationRegionLabel: 'ქალაქი / რეგიონი',
      locationRegionPlaceholder: 'მაგ: გარდას ტბა, იტალია',
      heroPhotoLabel: 'მთავარი კონვერტის ფოტო',
      uploadPhotoBtn: 'ფოტოს ატვირთვა',
      photoUrlPlaceholder: 'ან ჩასვით ფოტოს ბმული (URL)...',
      resetPhotoBtn: 'საწყისი ფოტოს დაბრუნება',
      saveSettingsBtn: 'ლოკაციისა და ფოტოს შენახვა',
      settingsSavedMsg: 'ცვლილებები შენახულია და აისახა მოსაწვევზე.',
      photoErrorMsg: 'ფოტოს დამუშავება ვერ მოხერხდა. სცადეთ უფრო მცირე ზომის ფაილი.',
      cloudSyncNoteTitle: 'ბაზა და ლინკით გაზიარება',
      cloudSyncNoteBody:
        'ყველა პასუხი და ორგანიზატორის ცვლილება რეალურ დროში სინქრონიზდება Firebase Firestore ბაზით (კონფიგურაცია: firebase-applet-config.json), ხოლო ოფლაინ რეჟიმში ინახება localStorage-ში.',
      lockBtn: 'დაბლოკვა',
    },
  },
};
