/* DevKit Lite — MIT */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DevKit = api;
})(globalThis, function () {
  'use strict';
  function json(text, indent = 2) {
    return JSON.stringify(JSON.parse(text), null, indent);
  }
  function encode64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(binary);
  }
  function decode64(text) {
    const clean = text.replace(/\s/g, '');
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(clean)) throw Error('Enter valid standard Base64 with padding.');
    const binary = atob(clean);
    return new TextDecoder('utf-8', {fatal:true}).decode(Uint8Array.from(binary, c => c.charCodeAt(0)));
  }
  const sets = {upper:'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower:'abcdefghijklmnopqrstuvwxyz', digits:'0123456789', symbols:'!@#$%^&*()-_=+[]{};:,.?'};
  function randomIndex(n, crypto = globalThis.crypto) {
    const max = 256 - (256 % n);
    const byte = new Uint8Array(1);
    do { crypto.getRandomValues(byte); } while (byte[0] >= max);
    return byte[0] % n;
  }
  function password(length, options, crypto = globalThis.crypto) {
    if (!Number.isInteger(length) || length < 8 || length > 128) throw Error('Choose a length from 8 to 128.');
    const groups = Object.keys(sets).filter(k => options[k]).map(k => sets[k]);
    if (!groups.length) throw Error('Select at least one character set.');
    const alphabet = groups.join('');
    // Rejection sampling preserves a uniform distribution among valid passwords.
    for (;;) {
      const candidate = Array.from({length}, () => alphabet[randomIndex(alphabet.length, crypto)]).join('');
      if (groups.every(group => [...candidate].some(c => group.includes(c)))) return candidate;
    }
  }
  function uuid(crypto = globalThis.crypto) {
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const hex = Array.from(b, x => x.toString(16).padStart(2,'0')).join('');
    return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
  }
  function regex(pattern, flags, input, limit = 200) {
    const re = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
    const matches = [];
    let m;
    while ((m = re.exec(input)) !== null) {
      if (matches.length >= limit) return {matches, truncated:true};
      matches.push({index:m.index, value:m[0], groups:m.slice(1).map(v => v ?? null)});
      if (!m[0].length) {
        const cp = input.codePointAt(re.lastIndex);
        re.lastIndex += ((re.unicode || re.unicodeSets) && cp > 0xffff) ? 2 : 1;
      }
    }
    return {matches, truncated:false};
  }
  function diff(before, after) {
    const a = before === '' ? [] : before.split(/\r?\n/), b = after === '' ? [] : after.split(/\r?\n/);
    if (a.length > 1000 || b.length > 1000) throw Error('Limit each input to 1,000 lines.');
    const dp = Array.from({length:a.length + 1}, () => new Uint16Array(b.length + 1));
    for (let i=a.length-1;i>=0;i--) for(let j=b.length-1;j>=0;j--) dp[i][j] = a[i]===b[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j],dp[i][j+1]);
    const result=[]; let i=0,j=0;
    while(i<a.length || j<b.length) {
      if(i<a.length && j<b.length && a[i]===b[j]) result.push({type:'equal',text:a[i++],old:i,new:++j});
      else if(i<a.length && (j===b.length || dp[i+1][j]>=dp[i][j+1])) result.push({type:'remove',text:a[i++],old:i,new:null});
      else result.push({type:'add',text:b[j++],old:null,new:j});
    }
    return result;
  }
  return {json,encode64,decode64,password,uuid,regex,diff};
});
