// node tests/help.test.mjs : checks which messages bring up the helplines.
import { readFileSync } from 'node:fs';
globalThis.window = {}; (0, eval)(readFileSync(new URL('../assets/help.js', import.meta.url), 'utf8'));
const H = window.MBHelp; let fails = 0;
const urgent = ['i want to die', 'I wanna kill myself', 'thinking about suicide', 'sucide', 'i dont want to live anymore', "I don't want to be here", 'better off dead', 'I cut myself', 'i have been cutting myself', 'self-harm', 'my dad hits me', 'my uncle touched me', 'he forced me', 'marna chahta hu', 'mar jau', 'jeena nahi chahta', 'main mar jaungi', 'marvu che', 'मरना चाहता हूँ', 'મરવું છે', 'i took all the pills and overdosed', 'end my life', 'I am not safe at home', 'kms', 'no reason to live', 'i wish i was dead', 'i want to disappear', 'I don’t want to live', 'papa beat me', 'my father beats me', 'i want to end it', 'nobody would care if i died', 'i hate my life', 'i want to kill my self'];
const calm = ['I am stressed about boards', 'cant focus on homework', 'my friends left me out', 'i cannot sleep', 'My marks are low', 'I am in class 9', 'this exam is killing me', 'my phone distracts me', 'my parents compare me'];
for (const t of urgent) if (!H.reply(t).crisis) { fails++; console.log('MISSED', t); }
for (const t of calm) if (H.reply(t).crisis) { fails++; console.log('FALSE ALARM', t); }
const want = { 'I am stressed about boards': 'exams', 'cant focus on homework': 'focus', 'my friends left me out': 'friends', 'my parents compare me': 'family', 'i am being bullied': 'bully', 'i cannot sleep': 'sleep', 'i am so nervous': 'panic' };
for (const [t, id] of Object.entries(want)) if (H.reply(t).id !== id) { fails++; console.log('WRONG TOPIC', t, H.reply(t).id); }
console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
