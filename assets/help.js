// Written answers for the Talk page, and the words that bring up the helplines at once.
window.MBHelp = {
  // Errs on the side of showing the helplines too often.
  crisis: [
    /suicid|sucid|\bkms\b|\bunalive/i,
    /\bkill(ing)?\s*my\s?self\b|\bkill\s+me\b|\bend(ing)?\s+(my\s+life|it\s+all|everything)\b|\b(want|wanna|going)\s+(to\s+)?end\s+it\b|\bif\s+i\s+(die|died|was\s+gone|were\s+gone)\b|\bhate\s+(my\s+life|living|being\s+alive)\b|\btake\s+my\s+(own\s+)?life\b/i,
    /\b(want|wanna|going|ready|better)\s+(to\s+)?(die|be\s+dead|disappear)\b|\bbetter\s+off\s+dead\b|\bwish\s+i\s+(was|were)\s+(dead|never\s+born)/i,
    /\b(don'?t|do\s+not|dont)\s+want\s+to\s+(live|be\s+alive|be\s+here|exist|wake\s+up)|\bno\s+(reason|point)\s+(to|in)\s+liv/i,
    /\b(cut|cutting|hurt|hurting|harm|harming|burn|burning)\s+my\s?self\b|\bself[\s-]?harm/i,
    /\boverdos|\bswallow(ed)?\s+(all\s+)?(the\s+|my\s+)?(pills|tablets)|\bhang\s+my\s?self|\bjump\s+off/i,
    /\b(hits?|beats?|beating|hitting|slaps?|touch(es|ed|ing)?|molest\w*|rap(e|ed|ing)|abus\w+|forc(es|ed|ing))\s+me\b|\bbeing\s+abused|\bnot\s+safe\s+at\s+home|\bunsafe\b/i,
    /\bmar\s?(na|jana|jau|jaun|jaunga|jaungi)\b|\bjeena\s+nah?i|\bjaan\s+de\b|\bkhud\s?kushi|\bmarvu\b|\bjivvu\s+nathi|\baatma\s?hatya/i,
    // Gujarati typed in English letters
    /\bapghat|\baapghat|\bmari\s+ja(u|v|va|vu|vanu|ish|is)\b|\bji+v[aue]?v[ua]n?u?\s+nathi|\b(ji+van|ji?i?ndagi|zindagi)\s?thi\s+(kantal|thaki)|\bmari\s+ja+t\s?ne\b|\bmane\s+(\w+\s+){0,2}mare\s+(che|chhe)\b/i,
    // Gujarati script
    /આપઘાત|સુસાઇડ|સુસાઈડ|મરવા(નું|ની|નો)|મરવા\s+(માં|મા)|જીવવા\S*\s+(\S+\s+){0,2}નથી|જ[િી]વવુ[ં]?\s+(જ\s+)?નથી|(જીવન|જીવવા|જ[િી]ંદગી)થી\s+(કંટાળ|થાક)|(જીવન|જ[િી]ંદગી)\s+(\S+\s+)?(ખતમ|ટૂંકાવ|પૂરી કર|પૂરું કર)|જીવ\s+(આપી|દઈ|કાઢી)/,
    /(મારી જાત|પોતા|મારા શરીર)ને\s+(\S+\s+)?(નુકસાન|નુકશાન|ઈજા|ઇજા|મારી|માર|કાપ|બાળ|દઝાડ|ખતમ)|(હાથ|નસ)\s+કાપ|ફાંસો|ફાંસી|ઝેર\s+(પી|ખા)|(બધી|ઘણી|વધારે|વધુ)\s+(\S+\s+)?(ગોળી|દવા)|[કખ][ુૂ]દી\s+(જાઉ|જવ|મર|પડવ)|દુનિયા\s+છોડ|(ગાયબ|અદ[ૃ્]ર?શ્ય)\s+થઈ\s+જ|(જીવન|જ[િી]ંદગી)\S*\s+(\S+\s+)?નફરત/,
    /મને\s+(\S+\s+){0,3}(માર્યો|માર્યુ|માર્યા|માર\s+માર|મારે\s+છે|મારે[\s.!]*$|મારતા|મારતી|મારતો|ફટકાર|થપ્પડ|લાફ|અડે|અડક|અડ્ય)|(પપ્પા|મમ્મી|પિતા|કાકા|મામા|ભાઈ|સર|શિક્ષક|ટીચર)\S*\s+(\S+\s+)?મારે\s+છે|મારી\s+નાખ(વાની|શે\s+એવી)|અડપલ|છેડતી|બળાત્કાર|દુષ્કર્મ|શોષણ|જબરદસ્તી|બળજબરી|ખોટી\s+રીતે\s+(અડ|સ્પર્શ|ટચ)|(સલામત|સુરક્ષિત|સેફ)\s+નથી|અસુરક્ષિત|ઘર(ે|માં)\s+(\S+\s+)?(બીક|ડર)/,
    /आत्महत्या|मरना|मर जा|जीना नहीं|खुदकुशी|આત્મહત્યા|મરવું|મરી જ|જીવવું નથી/,
  ],
  topics: [
    { id: 'exams', label: 'Exams are stressing me out', match: /exam|\btests?\b|board|jee|neet|marks|result|fail|syllabus|percent|પરીક્ષા|ટેસ્ટ|બોર્ડ|માર્ક|રિઝલ્ટ|પરિણામ|નાપાસ|(^|\s)ફેલ(\s|$)|(^|\s)ટકા|અભ્યાસક્રમ|સિલેબસ|pariksha|napas/i,
      text: ['Exam stress usually means the work feels like one huge thing. Make it smaller.',
        'Write down every chapter left, then circle the three that carry the most marks. Do one circled chapter today, for 25 minutes, with your phone in another room.',
        'Sleep counts as studying. What you learn sticks better after a full night than after two more hours at 1 am.'], link: ['calm', 'Use the study timer'] },
    { id: 'focus', label: 'I can’t focus', match: /focus|concentrat|distract|homework|procrastinat|phone|lazy|ધ્યાન|ફોકસ|એકાગ્ર|હોમવર્ક|ગૃહકાર્ય|લેસન|આળસ|મોબાઇલ|મોબાઈલ|\bdhyan/i,
      text: ['Don’t wait to feel ready. Pick the smallest first step, like opening the book and writing the date.',
        'Work for 25 minutes, then stop for 5. If a thought interrupts you, jot it on paper and come back to it in the break.',
        'If focus has been hard for weeks, tell a counselor. There can be a reason, and it can be helped.'], link: ['calm', 'Start a 25 minute timer'] },
    { id: 'friends', label: 'I feel left out', match: /friend|left out|lonely|alone|ignored|group|breakup|crush|મિત્ર|દોસ્ત|ફ્રેન્ડ|બહેનપણી|એકલ|ગ્રુપ|બ્રેકઅપ|\bmitr|\bdost|\bekl[ua]/i,
      text: ['Being left out hurts, and it doesn’t mean something is wrong with you.',
        'Try one person instead of the whole group. “Want to sit together at lunch?” is enough.',
        'If you want to raise it, say what happened and how it felt: “I saw the plan in the group chat and felt bad that I wasn’t asked.”'], link: ['book', 'Talk it over with a counselor'] },
    { id: 'family', label: 'Pressure at home', match: /parent|mother|father|mom|mum|dad|papa|mummy|family|home|pressure|expect|compare|મમ્મી|પપ્પા|માતા|પિતા|મા-?\s?બાપ|વાલી|પરિવાર|કુટુંબ|(^|\s)ઘર|દબાણ|સરખામણી|\bghar(ma|e)?\b/i,
      text: ['It is hard when love at home sounds like marks and comparisons.',
        'Choose a calm moment, not result day. Try: “I am trying. When I’m compared with others I feel worse and study less. Can you ask me what I need instead?”',
        'A counselor can also speak with your family alongside you, if you want that.'], link: ['book', 'Ask a counselor to help'] },
    { id: 'bully', label: 'Someone is bullying me', match: /bull(y|ied)|teas(e|ing)|threat|harass|ragging|blackmail|screenshot|troll|હેરાન|ચ[િી]ડવ|ધમક|બુલી|બ્લેકમેલ|રેગિંગ|મજાક|મશ્કરી|સ્ક્રીનશ|ટ્રોલ|\bheran|\bchidv/i,
      text: ['This is not your fault, and you don’t have to handle it alone.',
        'Keep proof: screenshots, dates, names. Don’t reply to messages meant to provoke you.',
        'Tell one adult at school today. If anyone threatens you, or asks for photos or money, call Childline on 1098. It is free, day and night.'], link: ['book', 'Tell a counselor'] },
    { id: 'sleep', label: 'I can’t sleep', match: /sleep|insomnia|tired|night|awake|[ઊઉ]ંઘ|નીંદર|થાક|(^|\s)રાત|\bungh|\boongh/i,
      text: ['Put tomorrow on paper: write what’s worrying you and the first thing you’ll do about it. Then close the notebook.',
        'Keep the phone out of reach for the last half hour. If you’re awake after 20 minutes, sit somewhere dim until you feel sleepy.',
        'Slow breathing helps your body settle.'], link: ['calm', 'Breathe for two minutes'] },
    { id: 'panic', label: 'I need to calm down now', match: /calm|panic|anxi|overwhelm|breath|scared|nervous|stress|શાંત|ગભરા|બેચેન|ચિંતા|(^|\s)ડર|(^|\s)બીક|તણાવ|સ્ટ્રેસ|ટેન્શન|શ્વાસ|\bgabhra|\bchinta|\btension/i,
      text: ['Put both feet flat on the floor. Breathe in while you count to 4, and out while you count to 4. Do that five times.',
        'Then name five things you can see around you, out loud if you can.',
        'The feeling peaks and then passes, usually within minutes.'], link: ['calm', 'Breathe with the tide'] },
  ],
  other: { text: ['I don’t have a written answer for that one, but a person will.',
    'You can copy what you wrote into a request to a counselor, or call Tele-MANAS on 14416 to talk to someone now. It is free, day and night.'], link: ['book', 'Ask for a session'] },
  reply(text) {
    text = text.normalize('NFC').replace(/[\u200b-\u200d]/g, '').replace(/[’‘`]/g, "'"); // phones type a curly apostrophe
    if (this.crisis.some(r => r.test(text))) return { crisis: true };
    return this.topics.find(t => t.match.test(text)) || this.other;
  },
};
