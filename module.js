async function main() {

    if( OMG.load_my_key() ) {
        pr("loaded");
    } else {
        pr("created");
    }
    OMG.load_KEYS();

    let def = localStorage.getItem(OMG.keystext);
    if(def === null) def = 'Якове, брате, еби лежа, пользуй MAX пригоже:'
	    +' не скули с псами, шифруй эллипсами.'
	    +' Пред нами стена, но наша грамота берестяна!';
    dom('ta').value = def;

    let em=dom('mode');
    em.innerHTML = '';
    Object.keys(OMG.dic).forEach(k => {
	const opt = document.createElement('option');
    	opt.value = k;
    	opt.textContent = k;
    	em.appendChild(opt);
    });
    setTimeout( () => em.value = localStorage.getItem(OMG.keysmode) || 'БОЖЕ',10);

    const ta = dom('ta');
    ta.addEventListener('input', () => OMG.autoGrow(ta));
    ta.addEventListener('change', () => OMG.autoGrow(ta));
    OMG.autoGrow(ta);

    const taout = dom('taout');
    taout.addEventListener('input', () => OMG.autoGrow(taout));
    taout.addEventListener('change', () => OMG.autoGrow(taout));
    OMG.autoGrow(taout);
}

// ======================================================

const OMG={
    KEYS: { },
    keysname: 'max_KEYS3',
    mykeyname: 'max_my',
    f_selected_key: 'omg_last_sender',

    autoGrow: (el) => {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    },

    shareMy: ()=>{
	dom('ta').value = U8hex(OMG.my_public);
	OMG.autoGrow(dom('ta'));
	OMG.do();
    },

    get_KEY: (name) => {
        const x = Object.entries(OMG.KEYS).find(([k,v]) => v === name)?.[0] || '';
	if(!x) name=OMG.unsecret;
	OMG.selected_key = name;
	return x;
    },

    unsecret: 'без шифрования',
    keystext: 'textArea',
    keysmode: 'modeArea',
    keyselectname: 'omg_selected',
    selected_key: '',

    rand: Math.random(),


    dic: {

	"БОЖЕ": {
	    model: 64,
	    rand: 0.8,
	    pre: 'Воистину',
	    end: '. Аминь.',
	    tab1: [" и "," да ",", "," но "],
	    tab2: [". Кто ",". Не ","? А "," - "],
	    tab3: ('раб ад рай бес мир живот грех Господь Всевышний Творец '
	    +'Сущий Владыка Царь Отец Сын Дух богатый нищий постившийся убозий '
	    +'демон Ангел святой благочестивый боголюбивый благоразумный поруганный грешный сумняся бояся '
	    +'лишися ничимже ничтоже достиже радуяся трудяся огорчися глаголя дарствуя видяше '
	    +'Воскресе насладится милует угождает внидет празднует приимет спасет сумнится приступит '
	    +'устрашится целует дает дарствует благодарит благоволит возвеселится приемлет почитает хвалит '
	    +'дарует явится заплачет низложится').split(' '),
	},

	"РОССИЯ": {
	    model: 16,
	    pre: 'ZOV ',
	    rand: 0.5,
	    end: '!',
	    tab1: [
		"🇿 ","🙋","🅉 ","🙏","🇷🇺",
		"✊","💯","❤️","👊","💪", // "ℤ","𝐙","𝑍","𝒁","𝓩","Ｚ"
		"🔥","⭐","🚀","🚩","👏"," " // "🛑","🏭","🔴","🤝","🟥""
	    ],
    	    tab2: ["ХРАНИ ","СЛАВА ","БОГ ","ЗОВ ","СВО ",
	    "ПАРНИ ","БОЖЕ ","НАШИ ","БЛАГОСЛОВИ ","АНГЕЛЫ ",
	    "СПАСИБО ","МЫ ","АРМИЯ ","СИЛА ","РОССИЯ ",
	    "ПОБЕДА "],
	},

	"СССР": {
	    model: 16,
	    pre: 'ВКПБ ',
	    rand: 0.2,
	    end: '!',
            tab1: [
                "✊","🔴","🙋","🏭","👏", // "🤝","👊","🔴",
                "🔥","💯","🚀","❤️","🛠 ️",
                "🛑☭🛑","⭐","🚩","🟥","💪"," "
            ],
	    tab2: ["ЛЕНИН ","СТАЛИН ","ПАРТИЯ ","ТРУД ","РАБОЧИЕ ",
	    "ОКТЯБРЬ ","РЕВОЛЮЦИЯ ","СССР ","СЪЕЗД ","ПЯТИЛЕТКА ",
	    "МАРКС ","ЭНГЕЛЬС ","СЛАВА ","ПОБЕДА ","КОМСОМОЛ ",
	    "1917 "],
	},

	"КИТАЙ": {
	    model: 1,
	    pre: '',
	    end: '',
	    base: 0x4E00,
	    rand: 0.95,
	},

        "БУХАЮ": {
	    model: 16,
	    pre: 'Короче ',
	    end: '!!!!!!',
	    tab1: ["где ","блядь ","сука ","ты ","заебал ",
	    "бухаю ","ответь ","ну ","пиздец ","деньги ",
	    "урод ","отдай ","верни ","говно ","обещал ",
	    "ненавижу "],
	},

        "hex": {
	    model: 0,
	},

    },

    uwb: function(s) {
        const o = new Uint8Array(s.length);
	for (let i=0; i<s.length; i++) {
    	    let c=s.charCodeAt(i);
            if (c < 128) o[i] = c;
	    else if (c >= 0x0410 && c <= 0x044F) o[i] = c - 0x350;
            else if (c === 0x0401) o[i] = 0xA8; // Ё
	    else if (c === 0x0451) o[i] = 0xB8; // ё
    	    else o[i] = 63; // ?
        }
	return o;
    },

    encoder16: (b,tab) => {
	    if(!tab.tab2) tab.tab2=tab.tab1;
	    let iz = false;
	    let o=''; for(var i=0;i<b.length;i++) {
		if( Math.random() > tab.rand ) iz = !iz; // переключаем извилину
		o += tab[iz?'tab1':'tab2'][b[i] & 0x0F];
		if( Math.random() > tab.rand ) iz = !iz; // переключаем извилину
		o += tab[iz?'tab1':'tab2'][(b[i] >> 4) & 0x0F];
	    }
	    return tab.pre+o+tab.end;
    },

    encoder0: (b,tab) => { return U8hex(b); },
    decoder0: (b,tab) => { return hexU8(b); },

    encoder1: (b,tab) => {
	    let o=''; for(var i=0;i<b.length;i++) {
	        o += String.fromCharCode(tab.base+b[i]);
		if( Math.random() > tab.rand ) o+=' '; // переключаем извилину
	    }
	    return tab.pre+o+tab.end;
    },

    decoder1: (s,tab) => {
	s=s.substring(tab.pre.length).replace(/ +/g,'');
	let o=[];
	let stop=10000;
	while(--stop && s.length && s.charCodeAt(0) >= tab.base) {
	    o.push(s.charCodeAt(0) - tab.base);
	    s=s.substring(1);
	}
	let bytes = new Uint8Array(o.length);
	for(let i=0; i<o.length; i++) bytes[i] = o[i];
	return bytes;
    },


    decoder16: (s,tab) => {
	s=s.substring(tab.pre.length);
	let o=[];
	let stop=10000;
	if(tab.tab1 && tab.tab1.length!=16) return er(`ERROR: error tab1 (need 16)`);
	if(tab.tab2 && tab.tab2.length!=16) return er(`ERROR: error tab2 (need 16)`);

	while(--stop && s.length && s!=tab.end) {
	    let x=-1;
	    if(tab.tab1) for(let i=0;i<16;i++) {
		const c=tab.tab1[i];
		if(s.startsWith(c)) { x=i; s=s.substring(c.length); break; }
	    }
	    if(x<0 && tab.tab2) for(let i=0;i<16;i++) {
		const c=tab.tab2[i];
		if(s.startsWith(c)) { x=i; s=s.substring(c.length); break; }
	    }
	    if(x<0) return er(o+` ERROR:\n[${s.substring(0,15)}]`);
	    o.push(x);
	}
	if(o.length & 1) return er("Parity error");
	let bytes = new Uint8Array(o.length / 2);
	for(let i=0, j=0; i<o.length; i+=2, j++) bytes[j] = (o[i+1] << 4) | o[i];
	return bytes;
    },

    encoder64: (b,tab) => {
            let o='';
	    for(var i=0;i<b.length;i++) {
                o += tab[ Math.random() < tab.rand ? 'tab2' : 'tab1'][b[i] & 0x03]
                +tab.tab3[(b[i] >> 2) & 0x3F];
            }
            return tab.pre+o+tab.end;
    },

    decoder64: (s,tab) => {
	s=s.substring(tab.pre.length);
	let o=[];
	let stop=10000;
	if(tab.tab1 && tab.tab1.length!=4) return er(`ERROR: error tab1 (need 4)`);
	if(tab.tab2 && tab.tab2.length!=4) return er(`ERROR: error tab2 (need 4)`);
	if(tab.tab3 && tab.tab3.length!=64) return er(`ERROR: error tab3 (need 64)`);

	while(--stop && s.length && s!=tab.end) {
	    let x=-1;
	    if(tab.tab1) for(let i=0;i<4;i++) {
		const c=tab.tab1[i];
		if(s.startsWith(c)) { x=i; s=s.substring(c.length); break; }
	    }
	    if(x<0 && tab.tab2) for(let i=0;i<4;i++) {
		const c=tab.tab2[i];
		if(s.startsWith(c)) { x=i; s=s.substring(c.length); break; }
	    }
	    if(x<0) return er(o+` ERROR4:\n[${s.substring(0,15)}]`);
	    o.push(x);
	    x=-1;
	    for(let i=0;i<64;i++) {
		const c=tab.tab3[i];
		if(s.startsWith(c)) { x=i; s=s.substring(c.length); break; }
	    }
	    if(x<0) return er(o+` ERROR64:\n[${s.substring(0,15)}]`);
	    o.push(x);
	}
	if(o.length & 1) return er("Parity error");
	let bytes = new Uint8Array(o.length / 2);
	for(let i=0, j=0; i<o.length; i+=2, j++) {
	    bytes[j] = o[i] + (o[i+1] << 2);
	}
	return bytes;
    },


    decodeText: async (s) => {
	s=s.trim();
	for(let tabname in OMG.dic) {
	    const tab = OMG.dic[tabname];

	    if(
		( tab.model==1 && ( s.charCodeAt(0) >= tab.base && s.charCodeAt(0) < tab.base+256 ))
		|| tab.model==0
		|| ( tab.model>1 && s.startsWith(tab.pre))
	    ) {

		let bytes = OMG["decoder"+tab.model](s,tab);
		if(bytes === false) return;

		// взяли все ключи
		const names = Object.keys(OMG.KEYS);
		names.sort((a,b) => (a === OMG.selected_key ? -1 : b === OMG.selected_key ? 1 : 0));

		let decBytes = false;
		let sender = false;
		for(let name of names) {
		    console.log('try:',name);
		    if(name==OMG.unsecret) continue;
		    const shared = nobleCurves.x25519.getSharedSecret(OMG.my_secret, OMG.KEYS[name] );
		    try { decBytes = await AESdec(bytes, shared); sender=name; break; } catch(e){}
		}
		if(!decBytes) {
		    if(bytes[0] == 0x02) {
			return [new TextDecoder('windows-1251').decode(bytes.slice(1)),OMG.unsecret];
		    }
		    if(bytes.length == 33 && bytes[0] == 0x01) { // Key!
			const key = bytes.slice(1);
			let name = OMG.find_KEY(key);
			if(!name) {
			    name = prompt('Обнаружен новый ключ:\n\n'+U8hex(key)+'\n\nДайте ему имя:\n');
			    if(!name) return ['error:надо было ввести имя',false]; // 'Ошибочное имя';
			    OMG.add_KEY(key,name);
			}
			return ['KEY: '+U8hex(key)+' '+name,OMG.unsecret];
		    }
		    return ['error: возможно нет ключа отправителя? Попросите прислать свой ключ',false]; // 'ошибка';
		}
		return [new TextDecoder('windows-1251').decode(decBytes), sender];
	    }
	}
	return false;
    },


    doDecode: async () => {
	const s = dom('taout').value.trim();
	cpbufi(dom('taout'));
	let dec = await OMG.decodeText(s);
	if(dec[1]===false) {
	    dom('ta').value = dec[0]; // 'error decode: возможно нет ключа отправителя? Попросите прислать свой ключ';
	    OMG.autoGrow(dom('ta'));
	} else {
	    dom('ta').value = dec[0]
	    OMG.autoGrow(dom('ta'));
	    OMG.set_encoder(dec[1],'no-refresh');
	}
    },

    do: async () => {
	const s = dom('ta').value.trim();
    	localStorage.setItem(OMG.keystext,s);
	OMG.encodeText(s);
    },

    set_mode: (mode)=>{
	localStorage.setItem(OMG.keysmode,mode);
    },

    encodeText: async (s) => {
	let mode = dom('mode').value;
	if(!mode) return;

	let bytes, bt;
	const is_key = /^[0-9A-F]{64}$/.test(s);
	if(is_key || OMG.selected_key == OMG.unsecret) { // без шифрования
	    console.warn('encoder: '+OMG.unsecret);
	    bt = is_key ? hexU8(s) : OMG.uwb(s);
	    bytes = new Uint8Array(1+bt.length);
	    bytes[0] = is_key ? 0x01 : 0x02;
	    bytes.set(bt, 1);
	} else { // с шифрованием
    	    const shared = nobleCurves.x25519.getSharedSecret(OMG.my_secret, OMG.KEYS[OMG.selected_key] );
    	    bytes = await AESenc( OMG.uwb(s) , shared);
	}

	const tab = OMG.dic[mode];
	let result = await OMG["encoder"+tab.model](bytes,tab);

	dom('taout').value=result;
	OMG.autoGrow(dom('taout'));
    },


    load_KEYS: () => {
        const s=localStorage.getItem(OMG.keysname) || '';
        OMG.KEYS={};
	OMG.KEYS[OMG.unsecret]='';
	for(let l of s.split('\n')) {
	    if(l=='') continue;
	    const i = l.indexOf(' ');
	    const key = l.slice(0,i);
	    const name = l.slice(i+1).trim();
            if( key=='' ) OMG.KEYS[name] = '';
	    else if( OMG.is_key_valid(key) ) OMG.KEYS[name] = hexU8(key);
        }
	OMG.KEYS['my'] = OMG.my_public; // и мой добавим
	OMG.reselect_KEY();
    },

    save_KEYS: () => {
        let s=[];
	for(let name in OMG.KEYS) {
            if(name != '' && name != 'my') s.push(U8hex(OMG.KEYS[name])+' '+name); // свой и так есть
        }
        s=s.join('\n');
	console.log(`SAVE: ${s}`);
        localStorage.setItem(OMG.keysname,s);
        OMG.reselect_KEY();
    },

    add_KEY: (x, name) => {
	console.log(`add key: ${x} name=[${name}]`);
        if (typeof x === "string") {
            if (!OMG.is_key_valid(x)) throw new Error('Invalid key');
            x = hexU8(x);
        }
        OMG.KEYS[name] = x;
	OMG.selected_key = name;
	localStorage.setItem(OMG.f_selected_key,OMG.selected_key);
        OMG.save_KEYS();
    },

    find_KEY: (x) => {
        if(typeof x != "string") x = U8hex(x);
	return Object.entries(OMG.KEYS).find(([k,v]) => U8hex(v) === x)?.[0];
    },

    del_KEY: (x) => {
	const name = OMG.find_KEY(x);
        delete OMG.KEYS[name];
	OMG.save_KEYS();

    },

    reselect_KEY: () => {
	let em=dom('encoder');
	em.innerHTML = '';
	Object.keys(OMG.KEYS).forEach(k => {
	    if(k=='my') return;
    	    const opt = document.createElement('option');
    	    opt.value = k;
    	    opt.textContent = k;
    	    em.appendChild(opt);
	});

	OMG.selected_key = localStorage.getItem(OMG.f_selected_key) || OMG.unsecure;
	if(!OMG.KEYS[OMG.selected_key]) OMG.selected_key = OMG.unsecret;
	em.value = OMG.selected_key;
	OMG.set_encoder(OMG.selected_key);
    },

    set_encoder: (name,refresh) => {
	OMG.selected_key = name;
	dom('encoder').value = name;
        localStorage.setItem(OMG.f_selected_key,name);
	if(!refresh) OMG.do();
    },


    // NADO:

    is_key_valid: function(s) {
        if(s?.length && s.match(/^[0-9A-F]{64}$/)) return true;
        console.log(`❌ Invalid key`, s, typeof s);
        return false;
    },

    load_my_key: function() {
	let logined = false;
        let my = localStorage.getItem(OMG.mykeyname);
        if( my ) {
            my = hexU8(my);
	    logined = true;
        } else {
            pr("❌ No keys, generating new ones...");
            my = nobleCurves.x25519.utils.randomPrivateKey();
	    localStorage.setItem(OMG.mykeyname,U8hex(my));
	}
        OMG.my_secret = my;
        OMG.my_public = nobleCurves.x25519.getPublicKey(my);
	return logined;
    },
};

window.pr = function(s) {
    console.log(s);
    if(!window.output) return;
    if(s=="clear") return output.textContent = "";
    console.log(s);
    output.textContent = s+"\n\n"+output.textContent;
}

window.U8hex = function(u8) {
    if(!(u8?.length)) {
        console.log("U8hex: empty input", typeof u8, u8);
    }
    let o="";
    for (let i = 0; i < u8.length; i++) o += u8[i].toString(16).padStart(2, "0").toUpperCase();
    return o;
}

window.hexU8 = function(hex) { // только для чистого HEХ
    return new Uint8Array( hex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)) );
}

window.stringU8 = function(s) {
    return new TextEncoder().encode(s);
}

async function AESenc(data, sharedSecret) {
  if (typeof data === 'string') data = new TextEncoder().encode(data);
  // sharedSecret (32 байта от X25519) → key через HKDF
  const key = await AESkey(sharedSecret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt( { name: 'AES-GCM', iv },key,data );
  // возвращаем СРАЗУ склеенный буфер
  const out = new Uint8Array(iv.length + encrypted.byteLength);
  out.set(iv,0);
  out.set(new Uint8Array(encrypted), iv.length);
  return out;
}

async function AESkey(sharedSecret) {
  // ключ из sharedSecret через HKDF
  const keyMaterial = await crypto.subtle.importKey('raw',sharedSecret,'HKDF',false,['deriveKey']);
  return await crypto.subtle.deriveKey(
    {name:'HKDF',hash:'SHA-256',salt: new Uint8Array(0),info: new Uint8Array(0)},
    keyMaterial,{ name: 'AES-GCM', length: 256 },false,['encrypt', 'decrypt']
  );
}

async function AESdec(data, sharedSecret) {
  // data = Uint8Array: [12 байт IV] + [ciphertext + tag]
  const key = await AESkey(sharedSecret);
  // разделяем
  const iv = data.slice(0,12);
  const ciphertext = data.slice(12);
  // расшифровка (и проверка тега автоматически)
  const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext );
  return new Uint8Array(decrypted);
}

// ===================================================================

window.er = function(s) {
    if(s=='clear') return dom('er').contentText ='';
    console.error(s);
    dom('er').contentText = s;
    return false;
}

window.cpbufi = function(e) {
  cpbuf(e.value || e.textContent);
  e.classList.add('highlight-copy');
  setTimeout(() => { e.classList.add('highlight-fade');
    setTimeout(() => { e.classList.remove('highlight-copy', 'highlight-fade'); }, 300);
  }, 300);
}

window.dom=function(e){
    if(e==undefined) return false;
    return typeof(e)=='object' ? e : document.getElementById(e);
};

window.OMG=OMG;
main();
