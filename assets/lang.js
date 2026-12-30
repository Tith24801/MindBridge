// Gujarati. English is the key, so text missing here simply stays in English. tests/site.test.mjs lists anything missing.
// Names, notes and messages that people type are shown as they were typed.
{
  const gu = {
    // Every page
    'Skip to content': 'મુખ્ય ભાગ પર જાઓ', 'Main': 'મુખ્ય મેનૂ', 'Check in': 'મારું મન', 'Talk': 'વાત', 'Book': 'મુલાકાત', 'Calm': 'શાંતિ', 'Get help now': 'મદદ મેળવો',
    'Opening…': 'ખૂલી રહ્યું છે…', 'Can’t connect': 'કનેક્ટ થતું નથી', 'Try again': 'ફરી પ્રયાસ કરો',
    'Check your internet, then try again. “Get help now” still works.': 'ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો. “મદદ મેળવો” બટન હજી પણ ચાલે છે.',
    'Check your internet, then try again.': 'ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો.',
    'Signed in as': 'સાઇન ઇન:', 'Requests': 'વિનંતીઓ', 'People': 'લોકો', 'Sign out': 'સાઇન આઉટ', 'Student view': 'વિદ્યાર્થીનું પેજ',
    'MindBridge guidance team': 'MindBridge માર્ગદર્શન ટીમ', 'MindBridge people': 'MindBridge લોકો',
    // Signing in
    'Come on in': 'આવો, સ્વાગત છે', 'Use the login your school gave you.': 'તમારી શાળાએ આપેલા લોગિનથી અંદર આવો.', 'Login ID or email': 'લોગિન ID અથવા ઈમેલ', 'Password': 'પાસવર્ડ', 'Sign in': 'સાઇન ઇન કરો',
    'Forgot your password?': 'પાસવર્ડ ભૂલી ગયા?', 'If you need help right now, tap “Get help now”. You don’t have to sign in.': 'અત્યારે જ મદદ જોઈતી હોય તો “મદદ મેળવો” દબાવો. તેના માટે સાઇન ઇન કરવાની જરૂર નથી.',
    'Reset your password': 'નવો પાસવર્ડ મેળવો', 'We’ll email you a link to choose a new one.': 'નવો પાસવર્ડ રાખવા માટે અમે તમને ઈમેલમાં લિંક મોકલીશું.', 'Your email': 'તમારો ઈમેલ', 'Send the link': 'લિંક મોકલો', 'Back to sign in': 'સાઇન ઇન પર પાછા જાઓ', 'Sending…': 'મોકલી રહ્યા છીએ…',
    'If you sign in with a login ID instead of an email, ask the person who gave it to you to reset it.': 'જો તમે ઈમેલને બદલે લોગિન ID વાપરો છો, તો જેમણે તે આપ્યું હતું તેમને નવો પાસવર્ડ આપવા કહો.',
    'Choose your own password': 'તમારો પોતાનો પાસવર્ડ રાખો', 'Pick something nobody else knows, so your check-ins stay yours.': 'એવો પાસવર્ડ રાખો જે બીજું કોઈ જાણતું ન હોય, જેથી તમારી નોંધ ફક્ત તમારી રહે.',
    'New password, at least 8 characters': 'નવો પાસવર્ડ, ઓછામાં ઓછા 8 અક્ષર', 'Type it again': 'ફરીથી લખો', 'Save and continue': 'સાચવો અને આગળ વધો',
    'This account isn’t switched on. Ask whoever gave you the login.': 'આ એકાઉન્ટ ચાલુ નથી. જેમણે લોગિન આપ્યું હતું તેમને પૂછો.',
    'That reset link has expired or was already used. Tap “Forgot your password?” to get a new one.': 'આ લિંકનો સમય પૂરો થઈ ગયો છે અથવા તે વપરાઈ ગઈ છે. નવી લિંક માટે “પાસવર્ડ ભૂલી ગયા?” દબાવો.',
    'Enter your login and your password.': 'તમારું લોગિન અને પાસવર્ડ લખો.', 'Too many tries. Wait a few minutes, then try again.': 'ઘણી વાર પ્રયાસ થયો. થોડી મિનિટ રાહ જોઈને ફરી પ્રયાસ કરો.',
    'That login and password don’t match.': 'આ લોગિન અને પાસવર્ડ મળતા નથી.', 'Couldn’t sign in. Check your connection and try again.': 'સાઇન ઇન થયું નહીં. ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો.',
    'Enter your email.': 'તમારો ઈમેલ લખો.', 'A login ID has no email to send to. Ask the person who gave you your login to reset it.': 'લોગિન ID પર ઈમેલ મોકલી શકાતો નથી. જેમણે લોગિન આપ્યું હતું તેમને નવો પાસવર્ડ આપવા કહો.',
    'If that email has an account, a reset link is on its way. Check your spam folder too.': 'જો આ ઈમેલનું એકાઉન્ટ હશે, તો લિંક આવી રહી છે. સ્પામ ફોલ્ડર પણ જોઈ લો.',
    'A link was asked for a moment ago. Check your email, or wait a few minutes and try again.': 'હમણાં જ એક લિંક મંગાવી હતી. ઈમેલ તપાસો, અથવા થોડી મિનિટ પછી ફરી પ્રયાસ કરો.',
    'The email couldn’t be sent. Try again later, or ask the person who gave you your login to reset it.': 'ઈમેલ મોકલી શકાયો નહીં. પછી ફરી પ્રયાસ કરો, અથવા જેમણે લોગિન આપ્યું હતું તેમને નવો પાસવર્ડ આપવા કહો.',
    'Use at least 8 characters.': 'ઓછામાં ઓછા 8 અક્ષર વાપરો.', 'The two passwords don’t match.': 'બંને પાસવર્ડ સરખા નથી.', 'That’s the same as your old password. Choose a different one.': 'આ તમારો જૂનો જ પાસવર્ડ છે. બીજો રાખો.',
    'That password is too easy to guess. Try a longer one.': 'આ પાસવર્ડ સહેલાઈથી ધારી શકાય એવો છે. થોડો લાંબો રાખો.', 'That didn’t save. Please try again.': 'સચવાયું નહીં. ફરી પ્રયાસ કરો.',
    'You seem to be offline. Nothing was saved. Try again when you’re connected.': 'ઇન્ટરનેટ બંધ લાગે છે. કંઈ સચવાયું નથી. ઇન્ટરનેટ આવે ત્યારે ફરી પ્રયાસ કરો.',
    'You’re signed out, or your account is off. Reload the page and sign in again.': 'તમે સાઇન આઉટ થઈ ગયા છો, અથવા તમારું એકાઉન્ટ બંધ છે. પેજ ફરી ખોલો અને સાઇન ઇન કરો.',
    'That didn’t save. Please try again, or go to the guidance room in person.': 'સચવાયું નહીં. ફરી પ્રયાસ કરો, અથવા જાતે માર્ગદર્શન રૂમમાં જાઓ.',
    // Check in
    'What’s the weather in your head today?': 'આજે તમારા મનનું હવામાન કેવું છે?', 'How do you feel today?': 'આજે તમને કેવું લાગે છે?', 'Pick one. Only you can see it, and you can change it any time today.': 'એક પસંદ કરો. તે ફક્ત તમે જ જોઈ શકો છો, અને આજે ગમે ત્યારે બદલી શકો છો.',
    'Great': 'મસ્ત', 'Good': 'સારું', 'Okay': 'ઠીક', 'Stressed': 'તણાવ', 'Down': 'ઉદાસ',
    'Clear skies. Notice what made today good, so you can find it again.': 'ખુલ્લું આકાશ. આજે શું સારું લાગ્યું તે યાદ રાખો, જેથી ફરી મેળવી શકો.', 'Bright, with a cloud or two. That’s a good day.': 'તડકો છે, એકાદ વાદળ સાથે. આ પણ સારો દિવસ છે.',
    'Grey is a kind of weather too. An ordinary day is allowed.': 'વાદળછાયું પણ એક હવામાન છે. સાવ સામાન્ય દિવસ હોય તો પણ ચાલે.', 'Stormy in there. Two slow minutes can take the edge off.': 'અંદર તોફાન છે. ધીમા શ્વાસની બે મિનિટથી થોડી રાહત મળી શકે.',
    'Heavy rain. You don’t have to walk through it by yourself.': 'ભારે વરસાદ છે. તમારે એકલા જ તેમાંથી પસાર થવાની જરૂર નથી.', 'Find some help': 'મદદ શોધો', 'no check-in': 'કોઈ નોંધ નથી',
    'Your last 14 days': 'તમારા છેલ્લા 14 દિવસ', 'Three people you can sit down with': 'જેમની સાથે બેસીને વાત કરી શકો', 'Ask for a time': 'સમય માંગો',
    // Talk
    'What’s going on?': 'શું ચાલી રહ્યું છે?', 'Pick a topic or type it in your own words. You’ll get advice written in advance. It isn’t a live chat, and nobody at school sees what you type.': 'વિષય પસંદ કરો અથવા તમારા શબ્દોમાં લખો. તમને પહેલેથી લખેલી સલાહ મળશે. આ લાઇવ ચેટ નથી, અને તમે જે લખો તે શાળામાં કોઈ જોતું નથી.',
    'Your message': 'તમારો સંદેશ', 'Type here': 'અહીં લખો', 'Send': 'મોકલો', 'What you type stays on this screen and is gone when you close it.': 'તમે જે લખો તે આ સ્ક્રીન પર જ રહે છે અને બંધ કરતાં જ જતું રહે છે.', 'Clear it now': 'હમણાં ભૂંસી નાખો', 'Hi. Start wherever you like.': 'કેમ છો? જ્યાંથી ઠીક લાગે ત્યાંથી શરૂ કરો.',
    'I’m really glad you said that. Please talk to a person about it now. You matter, and you don’t have to explain it perfectly.': 'તમે આ કહ્યું તે બહુ સારું કર્યું. હમણાં જ કોઈ વ્યક્તિ સાથે આ વિશે વાત કરો. તમે મહત્ત્વના છો, અને બધું બરાબર સમજાવવું જરૂરી નથી.',
    'At school, go to {0}, or tell any adult you trust.': 'શાળામાં હો તો અહીં જાઓ: {0}. અથવા તમને ભરોસો હોય એવી કોઈ પણ મોટી વ્યક્તિને કહો.',
    'Exams are stressing me out': 'પરીક્ષાનો તણાવ છે', 'Exam stress usually means the work feels like one huge thing. Make it smaller.': 'પરીક્ષાનો તણાવ મોટે ભાગે એટલે થાય છે કે બધું કામ એક મોટા પહાડ જેવું લાગે છે. તેને નાના ભાગમાં વહેંચો.',
    'Write down every chapter left, then circle the three that carry the most marks. Do one circled chapter today, for 25 minutes, with your phone in another room.': 'બાકી રહેલાં બધાં પ્રકરણ લખો, પછી સૌથી વધુ માર્ક્સવાળાં ત્રણ પર ગોળ કરો. આજે તેમાંથી એક પ્રકરણ 25 મિનિટ વાંચો, ફોન બીજા રૂમમાં મૂકીને.',
    'Sleep counts as studying. What you learn sticks better after a full night than after two more hours at 1 am.': 'ઊંઘ પણ ભણવાનો જ ભાગ છે. રાત્રે 1 વાગ્યે બીજા બે કલાક વાંચવા કરતાં પૂરી ઊંઘ લેવાથી વધારે યાદ રહે છે.', 'Use the study timer': 'સ્ટડી ટાઈમર વાપરો',
    'I can’t focus': 'ધ્યાન લાગતું નથી', 'Don’t wait to feel ready. Pick the smallest first step, like opening the book and writing the date.': 'મન થાય તેની રાહ ન જુઓ. સૌથી નાનું પહેલું પગલું લો, જેમ કે ચોપડી ખોલીને તારીખ લખવી.',
    'Work for 25 minutes, then stop for 5. If a thought interrupts you, jot it on paper and come back to it in the break.': '25 મિનિટ કામ કરો, પછી 5 મિનિટ આરામ. વચ્ચે કોઈ વિચાર આવે તો કાગળ પર લખી લો અને આરામના સમયે તેના પર પાછા આવો.',
    'If focus has been hard for weeks, tell a counselor. There can be a reason, and it can be helped.': 'જો ઘણાં અઠવાડિયાંથી ધ્યાન ન લાગતું હોય, તો કાઉન્સેલરને કહો. તેનું કોઈ કારણ હોઈ શકે, અને મદદ મળી શકે છે.', 'Start a 25 minute timer': '25 મિનિટનું ટાઈમર શરૂ કરો',
    'I feel left out': 'મને એકલું લાગે છે', 'Being left out hurts, and it doesn’t mean something is wrong with you.': 'કોઈ આપણને સાથે ન રાખે તો દુઃખ થાય છે. તેનો અર્થ એ નથી કે તમારામાં કંઈ ખોટું છે.',
    'Try one person instead of the whole group. “Want to sit together at lunch?” is enough.': 'આખા ગ્રુપને બદલે એક વ્યક્તિથી શરૂ કરો. “રિસેસમાં સાથે બેસીએ?” એટલું પૂછવું પૂરતું છે.',
    'If you want to raise it, say what happened and how it felt: “I saw the plan in the group chat and felt bad that I wasn’t asked.”': 'જો વાત કરવી હોય, તો શું થયું અને કેવું લાગ્યું તે કહો: “મેં ગ્રુપ ચેટમાં પ્લાન જોયો અને મને પૂછ્યું નહીં એટલે ખરાબ લાગ્યું.”', 'Talk it over with a counselor': 'કાઉન્સેલર સાથે વાત કરો',
    'Pressure at home': 'ઘરમાં દબાણ છે', 'It is hard when love at home sounds like marks and comparisons.': 'ઘરનો પ્રેમ જ્યારે માર્ક્સ અને સરખામણી જેવો લાગે ત્યારે અઘરું પડે છે.',
    'Choose a calm moment, not result day. Try: “I am trying. When I’m compared with others I feel worse and study less. Can you ask me what I need instead?”': 'રિઝલ્ટના દિવસે નહીં, પણ શાંત સમયે વાત કરો. આમ કહી જુઓ: “હું પ્રયત્ન કરું છું. બીજા સાથે સરખામણી થાય ત્યારે મને વધારે ખરાબ લાગે છે અને ઓછું ભણાય છે. તેને બદલે મને શું જોઈએ છે તે પૂછશો?”',
    'A counselor can also speak with your family alongside you, if you want that.': 'તમે ઇચ્છો તો કાઉન્સેલર તમારી સાથે રહીને તમારા પરિવાર સાથે પણ વાત કરી શકે છે.', 'Ask a counselor to help': 'કાઉન્સેલરની મદદ માંગો',
    'Someone is bullying me': 'કોઈ મને હેરાન કરે છે', 'This is not your fault, and you don’t have to handle it alone.': 'આમાં તમારો વાંક નથી, અને તમારે એકલા સહન કરવાની જરૂર નથી.',
    'Keep proof: screenshots, dates, names. Don’t reply to messages meant to provoke you.': 'પુરાવા સાચવો: સ્ક્રીનશોટ, તારીખ, નામ. ઉશ્કેરવા માટે મોકલેલા મેસેજનો જવાબ ન આપો.',
    'Tell one adult at school today. If anyone threatens you, or asks for photos or money, call Childline on 1098. It is free, day and night.': 'આજે જ શાળામાં કોઈ એક મોટી વ્યક્તિને કહો. કોઈ ધમકી આપે, અથવા ફોટા કે પૈસા માંગે, તો ચાઇલ્ડલાઇનને 1098 પર ફોન કરો. તે મફત છે, દિવસ-રાત ચાલુ.', 'Tell a counselor': 'કાઉન્સેલરને કહો',
    'I can’t sleep': 'ઊંઘ આવતી નથી', 'Put tomorrow on paper: write what’s worrying you and the first thing you’ll do about it. Then close the notebook.': 'આવતીકાલને કાગળ પર ઉતારો: શેની ચિંતા છે અને તેના માટે પહેલું શું કરશો તે લખો. પછી નોટબુક બંધ કરી દો.',
    'Keep the phone out of reach for the last half hour. If you’re awake after 20 minutes, sit somewhere dim until you feel sleepy.': 'સૂતા પહેલાં અડધો કલાક ફોન દૂર રાખો. 20 મિનિટ પછી પણ ઊંઘ ન આવે, તો ઊંઘ આવે ત્યાં સુધી ઓછા પ્રકાશમાં બેસો.', 'Slow breathing helps your body settle.': 'ધીમા શ્વાસ લેવાથી શરીર શાંત થાય છે.', 'Breathe for two minutes': 'બે મિનિટ શ્વાસ લો',
    'I need to calm down now': 'મારે હમણાં શાંત થવું છે', 'Put both feet flat on the floor. Breathe in while you count to 4, and out while you count to 4. Do that five times.': 'બંને પગ જમીન પર સીધા મૂકો. 4 ગણતાં શ્વાસ અંદર લો, અને 4 ગણતાં બહાર કાઢો. આવું પાંચ વાર કરો.',
    'Then name five things you can see around you, out loud if you can.': 'પછી આસપાસ દેખાતી પાંચ વસ્તુનાં નામ બોલો, બને તો મોટેથી.', 'The feeling peaks and then passes, usually within minutes.': 'આ લાગણી વધે છે અને પછી શમી જાય છે, મોટે ભાગે થોડી મિનિટોમાં.',
    'I don’t have a written answer for that one, but a person will.': 'આના માટે મારી પાસે લખેલો જવાબ નથી, પણ કોઈ વ્યક્તિ જરૂર મદદ કરી શકશે.',
    'You can copy what you wrote into a request to a counselor, or call Tele-MANAS on 14416 to talk to someone now. It is free, day and night.': 'તમે જે લખ્યું તે કાઉન્સેલરને મોકલવાની વિનંતીમાં લખી શકો છો, અથવા હમણાં જ વાત કરવા Tele-MANAS ને 14416 પર ફોન કરો. તે મફત છે, દિવસ-રાત ચાલુ.', 'Ask for a session': 'મુલાકાત માંગો',
    // Book
    'Ask to see a counselor': 'કાઉન્સેલરને મળવા વિનંતી કરો', 'Send a request and the guidance team will answer it here.': 'વિનંતી મોકલો, માર્ગદર્શન ટીમ અહીં જ જવાબ આપશે.', 'Who would you like to see?': 'તમે કોને મળવા માંગો છો?', 'Which day?': 'કયા દિવસે?', 'What time suits you?': 'કયો સમય ફાવશે?',
    'Morning': 'સવારે', 'Lunch break': 'રિસેસમાં', 'After school': 'શાળા પછી', 'Where?': 'ક્યાં?', 'In person': 'રૂબરૂ', 'Online': 'ઓનલાઇન', 'What should we call you?': 'તમને શું કહીને બોલાવીએ?', 'Class': 'ધોરણ', 'Class 6 to 8': 'ધોરણ 6 થી 8', 'Class 9 to 10': 'ધોરણ 9 થી 10', 'Class 11 to 12': 'ધોરણ 11 થી 12',
    'What’s it about? You can leave this blank.': 'શેના વિશે વાત કરવી છે? ખાલી રાખો તો પણ ચાલે.', 'The guidance team can read everything on this form, and can tell which account sent it.': 'આ ફોર્મમાં લખેલું બધું માર્ગદર્શન ટીમ વાંચી શકે છે, અને કયા એકાઉન્ટમાંથી આવ્યું તે પણ જાણી શકે છે.', 'Send request': 'વિનંતી મોકલો',
    'Your requests': 'તમારી વિનંતીઓ', 'Check back here for the answer. We can’t message you.': 'જવાબ જોવા અહીં પાછા આવજો. અમે તમને મેસેજ મોકલી શકતા નથી.',
    'Pick a day first.': 'પહેલાં દિવસ પસંદ કરો.', 'Add a name we can call you.': 'તમને બોલાવવા માટે નામ લખો.', 'Sent. Your request is in the list on this page.': 'મોકલી દીધું. તમારી વિનંતી આ પેજની યાદીમાં છે.',
    'Waiting for an answer': 'જવાબની રાહ છે', 'Confirmed': 'નક્કી થયું', 'Can’t do this time': 'આ સમયે નહીં બને', 'Cancelled': 'રદ કર્યું', '{0}, {1}, with {2}': '{0}, {1}, {2} સાથે',
    'Your requests couldn’t load. Check your connection and open this page again.': 'તમારી વિનંતીઓ ખૂલી નહીં. ઇન્ટરનેટ તપાસો અને આ પેજ ફરી ખોલો.', 'Nothing yet. A request you send will show up here.': 'હજી કંઈ નથી. તમે મોકલેલી વિનંતી અહીં દેખાશે.', 'Cancel this': 'આ રદ કરો', 'Tap again to cancel it': 'રદ કરવા ફરી દબાવો', 'Didn’t work. Try again': 'થયું નહીં. ફરી પ્રયાસ કરો',
    // Calm
    'Breathe with the tide': 'ભરતી-ઓટ સાથે શ્વાસ લો', 'In as the water rises, out as it falls.': 'પાણી ચઢે ત્યારે શ્વાસ અંદર, ઊતરે ત્યારે બહાર.', 'Start two minutes': 'બે મિનિટ શરૂ કરો', 'That’s two minutes. Notice how your shoulders feel.': 'બે મિનિટ થઈ ગઈ. તમારા ખભા હવે કેવા લાગે છે તે અનુભવો.', 'Go again': 'ફરી કરો', 'Stop': 'બંધ કરો', 'Breathe in, {0}': 'શ્વાસ અંદર, {0}', 'Breathe out, {0}': 'શ્વાસ બહાર, {0}',
    'Come back to the room': 'આ પળમાં પાછા આવો', 'When your thoughts race, look around and tap a circle for each thing you notice.': 'મનમાં વિચારો દોડતા હોય ત્યારે આસપાસ જુઓ, અને જે ધ્યાનમાં આવે તે દરેક માટે એક ગોળ દબાવો.',
    'you can see': 'વસ્તુ જે દેખાય છે', 'you can touch': 'વસ્તુ જેને અડી શકો', 'you can hear': 'અવાજ જે સંભળાય છે', 'you can smell': 'સુગંધ જે આવે છે', 'you can taste': 'સ્વાદ જે અનુભવાય છે', 'Thing {0} {1}': '{0}: {1}',
    'Study timer': 'સ્ટડી ટાઈમર', '25 minutes of work, then a 5 minute break.': '25 મિનિટ કામ, પછી 5 મિનિટ આરામ.', 'Start': 'શરૂ કરો', 'Pause': 'થોભો', 'Reset': 'પહેલેથી', 'Break over. Ready for another 25 minutes?': 'આરામ પૂરો. બીજી 25 મિનિટ માટે તૈયાર?', 'Well done. Stand up and stretch for 5 minutes.': 'સરસ. ઊભા થઈને 5 મિનિટ શરીર ખેંચો.',
    // Footer and help
    'What’s kept, and who sees it': 'શું સચવાય છે, અને કોણ જુએ છે', 'In MindBridge, only you can see your check-ins. Booking requests go to the counselors and the MindBridge admin, with your account name. If they think you or someone else is in danger, they may need to tell another adult to keep you safe.': 'MindBridge માં તમારા મનની નોંધ ફક્ત તમે જ જોઈ શકો છો. મુલાકાતની વિનંતી તમારા એકાઉન્ટના નામ સાથે કાઉન્સેલરો અને MindBridge ના એડમિન પાસે જાય છે. જો તેમને લાગે કે તમે કે બીજું કોઈ જોખમમાં છે, તો તમારી સલામતી માટે તેમણે બીજી કોઈ મોટી વ્યક્તિને કહેવું પડી શકે.',
    'On a shared computer, sign out when you finish. If your account is removed, everything you saved is removed with it.': 'બીજા લોકો પણ વાપરતા હોય એવા કમ્પ્યુટર પર કામ પૂરું થાય એટલે સાઇન આઉટ કરો. તમારું એકાઉન્ટ કાઢી નખાય તો તમે સાચવેલું બધું પણ જતું રહે છે.',
    'Erase my check-ins and requests': 'મારી નોંધ અને વિનંતીઓ ભૂંસી નાખો', 'Tap again to erase everything': 'બધું ભૂંસવા ફરી દબાવો', 'Erased.': 'ભૂંસાઈ ગયું.', 'That didn’t work. Please try again.': 'થયું નહીં. ફરી પ્રયાસ કરો.',
    'Close': 'બંધ કરો', 'Talk to someone now': 'હમણાં કોઈની સાથે વાત કરો', 'These are free and open day and night, anywhere in India. You don’t need to know what to say.': 'આ નંબર મફત છે અને ભારતમાં ગમે ત્યાંથી દિવસ-રાત ચાલુ છે. શું કહેવું તે ખબર ન હોય તો પણ ફોન કરો.',
    'Tele-MANAS. Trained counselors, in many Indian languages. Also 1800-891-4416.': 'Tele-MANAS. તાલીમ પામેલા કાઉન્સેલર, ઘણી ભારતીય ભાષાઓમાં. બીજો નંબર: 1800-891-4416.', 'Childline. If someone is hurting you, or you don’t feel safe.': 'ચાઇલ્ડલાઇન. કોઈ તમને નુકસાન પહોંચાડતું હોય, અથવા તમને સલામત ન લાગતું હોય તો.', 'Emergency. If someone is in danger right now.': 'ઇમરજન્સી. અત્યારે જ કોઈ જોખમમાં હોય તો.',
    'At school, go to': 'શાળામાં હો તો અહીં જાઓ:', ', or tell any teacher you trust.': '. અથવા તમને ભરોસો હોય એવા કોઈ પણ શિક્ષકને કહો.',
    // Requests page
    'Refresh': 'ફરી લોડ કરો', 'Declined or cancelled': 'ના પાડેલી અથવા રદ', 'Cancelled by student': 'વિદ્યાર્થીએ રદ કર્યું', 'Requests couldn’t load. Press Refresh to try again.': 'વિનંતીઓ ખૂલી નહીં. “ફરી લોડ કરો” દબાવો.', 'No one is waiting.': 'કોઈ રાહ જોતું નથી.', 'Asked for {0}.': '{0} ને મળવું છે.',
    'Note the student will see': 'વિદ્યાર્થીને દેખાશે એવી નોંધ', 'Time and how to join': 'સમય અને કેવી રીતે જોડાવું', 'Time and room': 'સમય અને રૂમ', 'Save note': 'નોંધ સાચવો', 'Confirm': 'નક્કી કરો', 'Decline': 'ના પાડો', 'That didn’t save. Try again.': 'સચવાયું નહીં. ફરી પ્રયાસ કરો.', 'That request changed while you had it open. The list is now up to date.': 'તમે જોતા હતા ત્યારે આ વિનંતી બદલાઈ ગઈ. હવે યાદી તાજી છે.',
    // People page
    'Only people you add here can use MindBridge.': 'તમે અહીં ઉમેરો તે લોકો જ MindBridge વાપરી શકે છે.', 'Add someone': 'નવી વ્યક્તિ ઉમેરો', 'Name': 'નામ', 'Role': 'ભૂમિકા', 'Student': 'વિદ્યાર્થી', 'Counselor': 'કાઉન્સેલર', 'Admin': 'એડમિન', 'Owner': 'માલિક', 'First password': 'પહેલો પાસવર્ડ',
    'They’ll choose their own password the first time they sign in. With an email they can also reset a forgotten one themselves; with a login ID, you reset it for them. Counselors can read every booking request. Admins can too, and can add and remove people.': 'પહેલી વાર સાઇન ઇન કરે ત્યારે તેઓ પોતાનો પાસવર્ડ રાખશે. ઈમેલ હોય તો ભૂલી ગયેલો પાસવર્ડ જાતે બદલી શકે; લોગિન ID હોય તો તમારે બદલી આપવો પડે. કાઉન્સેલર મુલાકાતની બધી વિનંતી વાંચી શકે છે. એડમિન પણ વાંચી શકે છે, અને લોકોને ઉમેરી કે કાઢી શકે છે.',
    'Add person': 'ઉમેરો', 'Demo data is on.': 'ડેમો ડેટા ચાલુ છે.', 'People marked “Demo” and their requests aren’t real. To try the site as one of them, reset their password below.': '“Demo” લખેલા લોકો અને તેમની વિનંતીઓ સાચી નથી. તેમાંથી કોઈ તરીકે સાઇટ જોવા, નીચે તેમનો પાસવર્ડ બદલો.', 'Remove all demo data': 'બધો ડેમો ડેટા કાઢી નાખો', 'Tap again to remove it for good': 'કાયમ માટે કાઢવા ફરી દબાવો',
    'Everyone': 'બધા લોકો', 'Find a person': 'વ્યક્તિ શોધો', 'That didn’t work. Check your connection and try again.': 'થયું નહીં. ઇન્ટરનેટ તપાસો અને ફરી પ્રયાસ કરો.', 'Website': 'વેબસાઇટ', 'Login': 'લોગિન', 'Copy': 'કૉપિ કરો', 'Copied': 'કૉપિ થઈ ગયું', 'Couldn’t copy. Select the text instead': 'કૉપિ થયું નહીં. લખાણ પસંદ કરીને કૉપિ કરો',
    'Give this to {0}': '{0} ને આ આપો', 'This password won’t be shown again. If it gets lost, reset it below.': 'આ પાસવર્ડ ફરી દેખાશે નહીં. ખોવાઈ જાય તો નીચેથી બદલો.', 'Working…': 'થઈ રહ્યું છે…', ', hasn’t signed in yet': ', હજી સાઇન ઇન કર્યું નથી', ', turned off': ', બંધ છે',
    'Reset password': 'પાસવર્ડ બદલો', 'Tap again to reset': 'બદલવા ફરી દબાવો', 'Turn off': 'બંધ કરો', 'Turn on': 'ચાલુ કરો', 'Remove': 'કાઢી નાખો', 'Tap again to delete them and all their data': 'તેમને અને તેમનો બધો ડેટા કાઢવા ફરી દબાવો', 'Nobody matches that.': 'આવું કોઈ મળ્યું નહીં.', 'The list couldn’t load. Reload the page to try again.': 'યાદી ખૂલી નહીં. પેજ ફરી ખોલો.', 'Add a name and a login.': 'નામ અને લોગિન લખો.',
    // Sent back by the database and the accounts function
    'Pick a day within the next 60 days.': 'આવતા 60 દિવસમાંનો કોઈ દિવસ પસંદ કરો.', 'The guidance room is closed on Sundays.': 'રવિવારે માર્ગદર્શન રૂમ બંધ હોય છે.', 'You already have five open requests.': 'તમારી પાંચ વિનંતીઓ પહેલેથી ચાલુ છે.',
    'Please sign in again.': 'ફરી સાઇન ઇન કરો.', 'Only the admin can do this.': 'આ ફક્ત એડમિન કરી શકે છે.', 'Add a name of up to 60 letters.': '60 અક્ષર સુધીનું નામ લખો.', 'Choose a role.': 'ભૂમિકા પસંદ કરો.', 'Only the owner can add admins.': 'ફક્ત માલિક એડમિન ઉમેરી શકે છે.', 'Use an email, or a login ID of 3 to 40 letters and numbers with no spaces.': 'ઈમેલ વાપરો, અથવા 3 થી 40 અંગ્રેજી અક્ષર કે આંકડાનું લોગિન ID, જગ્યા વગર.', 'The password needs at least 8 characters.': 'પાસવર્ડમાં ઓછામાં ઓછા 8 અક્ષર જોઈએ.',
    'That login is already in use.': 'આ લોગિન પહેલેથી વપરાય છે.', 'Unknown account.': 'અજાણ્યું એકાઉન્ટ.', 'That account no longer exists.': 'આ એકાઉન્ટ હવે નથી.', 'The owner’s account can’t be changed here.': 'માલિકનું એકાઉન્ટ અહીંથી બદલી શકાતું નથી.', 'Only the owner can change admins.': 'ફક્ત માલિક એડમિનમાં ફેરફાર કરી શકે છે.', 'Something went wrong. Please try again.': 'કંઈક ખોટું થયું. ફરી પ્રયાસ કરો.',
  };
  const days = ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ'];
  const months = ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'], short = ['જાન્યુ', 'ફેબ્રુ', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટે', 'ઑક્ટો', 'નવે', 'ડિસે'];
  let on = false; try { on = localStorage.getItem('mb-lang') === 'gu'; } catch { /* storage blocked: stay in English */ }
  const missing = new Set();
  window.T = (s, ...v) => {
    if (on && !(s in gu)) missing.add(s);
    return (on && gu[s] || s).replace(/\{(\d)\}/g, (_, i) => v[i]);
  };
  T.missing = missing;
  // Names, subjects and the room come from config.js, which can hold a Gujarati version of each.
  T.of = (o, key) => on && o[key + 'Gu'] || o[key];
  T.counselor = name => { const c = window.MB.counselors.find(c => c.name === name); return c ? T.of(c, 'name') : name; };
  // iso: YYYY-MM-DD. style: long, medium, weekday or month. Written out by hand because some phones have no Gujarati dates.
  T.date = (iso, style) => {
    const d = new Date(iso + 'T00:00:00Z'), w = d.getUTCDay(), m = d.getUTCMonth();
    if (on) return { long: `${days[w]}વાર, ${d.getUTCDate()} ${months[m]}`, medium: `${days[w]}, ${d.getUTCDate()} ${months[m]}`, weekday: days[w], month: short[m] }[style];
    const o = { long: { weekday: 'long', day: 'numeric', month: 'long' }, medium: { weekday: 'short', day: 'numeric', month: 'long' }, weekday: { weekday: 'short' }, month: { month: 'short' } }[style];
    return new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...o }).format(d);
  };

  const button = document.getElementById('lang');
  if (on) {
    document.documentElement.lang = 'gu'; document.title = document.title === 'MindBridge' ? 'MindBridge' : T(document.title);
    button.lang = 'en'; button.replaceChildren('English');
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    for (const t of texts) {
      const s = t.data.replace(/\s+/g, ' ').trim();
      if (!/[a-z]/i.test(s) || s === 'MindBridge' || t.parentNode.closest('script,noscript,#lang')) continue;
      t.data = (/^\s/.test(t.data) ? ' ' : '') + T(s) + (/\s$/.test(t.data) ? ' ' : '');
    }
    for (const e of document.querySelectorAll('[placeholder],[aria-label]')) for (const a of ['placeholder', 'aria-label'])
      if (e.hasAttribute(a) && e.getAttribute(a) !== 'asha.p') e.setAttribute(a, T(e.getAttribute(a)));
  }
  button.onclick = () => { try { localStorage.setItem('mb-lang', on ? 'en' : 'gu'); } catch { return; } location.reload(); };
}
