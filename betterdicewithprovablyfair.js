const crypto = require('crypto');
const [sSeed, cSeed] = [crypto.randomBytes(32).toString('hex'), "client_seed"];
let nonce = 1;
const play = (s, c, n) => {
const hash = crypto.createHmac('sha512', s).update(`${c}:${n}`).digest();
for (let i = 0; i < 16; i++) {
const val = hash.readUInt32BE(i * 4);
if (val < 4294960000) return ((val % 1000001) / 10000).toFixed(2);}
return play(s, c, n + 0.1); };
for (let i = 0; i < 1000; i++) console.log(`[Bet:${nonce}] Result: ${play(sSeed, cSeed, nonce++)}`);
