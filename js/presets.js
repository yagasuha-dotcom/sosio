const ALLFX=['in','out','punch','shake','bounce','spin','rgb','ramp','glow'];
const CATS=[['all','Semua'],['viral','Viral'],['velocity','Velocity'],['phonk','Phonk'],['aesthetic','Aesthetic'],['anime','Anime'],['acak','Chaos']];
const PRESETS=[
{id:'klasik',c:'viral',n:'Klasik JJ',e:'⚡',d:'Zoom punch, shake, flash tiap beat',fx:['punch','shake','in','out'],ft:['none','none','grayscale(1)','invert(1)'],fl:.7,sh:24,step:1},
{id:'strobe',c:'viral',n:'Strobe Neon',e:'💥',d:'Invert dan warna neon berkedip cepat',fx:['punch','bounce'],ft:['invert(1)','none','hue-rotate(90deg) saturate(2)','none'],fl:.9,sh:10,step:1},
{id:'dramatis',c:'velocity',n:'Zoom Dramatis',e:'🎥',d:'Zoom pelan sinematik, ganti tiap 2 beat',fx:['in','out'],ft:['none','sepia(.3)'],fl:.3,sh:0,step:2},
{id:'glitch',c:'phonk',n:'Glitch Shake',e:'📺',d:'Getaran keras, kontras tinggi',fx:['shake','punch','rgb'],ft:['contrast(1.6) saturate(1.5)','invert(1)','none'],fl:.5,sh:44,step:1},
{id:'tornado',c:'anime',n:'Spin Tornado',e:'🌀',d:'Foto berputar bergantian',fx:['spin','bounce'],ft:['none','saturate(1.8)'],fl:.5,sh:0,step:1,flip:1},
{id:'mirror',c:'viral',n:'Mirror Flip',e:'🪞',d:'Foto dibalik kiri-kanan tiap beat',fx:['bounce','in','punch'],ft:['none'],fl:.6,sh:0,step:1,flip:1},
{id:'vintage',c:'aesthetic',n:'Vintage Memori',e:'📼',d:'Sepia hangat, flash lembut',fx:['out','in','bounce'],ft:['sepia(.8)','sepia(.5) contrast(1.1)'],fl:.25,sh:0,step:2},
{id:'noir',c:'phonk',n:'Noir Cinematic',e:'🖤',d:'Hitam putih kontras dramatis',fx:['punch','in','out'],ft:['grayscale(1) contrast(1.3)'],fl:.55,sh:12,step:1},
{id:'pulse',c:'velocity',n:'Heartbeat Pulse',e:'💓',d:'Foto berdenyut mengikuti beat',fx:['bounce'],ft:['none','saturate(1.6)'],fl:.35,sh:0,step:1},
{id:'rainbow',c:'aesthetic',n:'Rainbow Hue',e:'🌈',d:'Warna berputar tiap potongan',fx:['punch','bounce','spin'],ft:[],fl:.6,sh:0,step:1,hue:1},
{id:'acak',c:'acak',n:'Chaos Mix',e:'🎲',d:'Campuran semua efek, tiap video beda',fx:ALLFX,ft:['none','grayscale(1)','invert(1)','sepia(.7)','saturate(2)','hue-rotate(120deg)'],fl:.7,sh:30,step:1,flip:1}
];
const FAM=[['viral','⚡','Viral',['punch','shake','rgb','bounce'],['none','invert(1)','saturate(2)'],.8,26],
['velocity','🚀','Velocity',['ramp','in','out'],['none','saturate(1.3)'],.4,0],
['phonk','🖤','Phonk',['rgb','shake','punch'],['grayscale(1) contrast(1.4)','contrast(1.6)','none'],.5,34],
['aesthetic','🌸','Aesthetic',['in','out','glow','bounce'],['saturate(1.2) brightness(1.08)','sepia(.25)','none'],.2,0],
['anime','🌀','Anime',['spin','punch','rgb','glow'],['saturate(1.8)','contrast(1.3) saturate(1.5)','none'],.6,12]];
const VARS=[['Neon',{ft:['hue-rotate(90deg) saturate(2)','invert(1)','none'],fl:.9}],['Slow',{step:2,fl:.3,sh:0}],['Hard',{sh:48,fl:1}],['Mono',{ft:['grayscale(1) contrast(1.3)']}],['Warm',{ft:['sepia(.5) saturate(1.5)','none']}],
['Cold',{ft:['hue-rotate(180deg) saturate(1.4)','none']}],['Mirror',{flip:1}],['Rainbow',{hue:1,ft:[]}],['Soft',{fl:.15,sh:6,ft:['brightness(1.1)','none']}],['Chaos',{fx:ALLFX,ft:['none','grayscale(1)','invert(1)','sepia(.7)','hue-rotate(120deg)']}]];
FAM.forEach(([c,e,n,fx,ft,fl,sh])=>VARS.forEach(([vn,o],i)=>PRESETS.push({id:c+i,c,n:n+' '+vn,e,fx,ft,fl,sh,step:1,...o,d:'Efek: '+(o.fx||fx).slice(0,4).join(', ')})));
const CT={viral:['cut','whip','zoom'],velocity:['zoom','fade','slide'],phonk:['cut','whip'],aesthetic:['fade','slide'],anime:['whip','zoom','cut'],acak:['cut','fade','slide','zoom','whip']};
PRESETS.forEach(p=>p.tr=p.tr||CT[p.c]);
const IDEAS=[['Glow-up: foto lama ke foto terbaru tepat saat drop','velocity'],['Recap bulan ini: 1 foto = 1 momen','aesthetic'],['Top 10 favorit: satu foto per beat dengan nomor','viral'],['OOTD: ganti outfit tiap ketukan','viral'],['Kenangan kelas atau sekolah untuk perpisahan','aesthetic'],['Sahabat atau couple: potongan foto bareng','aesthetic'],['Fanart atau karakter game favorit','anime'],['Travel recap: satu kota satu beat','velocity'],['Produk jualan: before dan after','viral'],['Showcase motor atau mobil','phonk'],['Hewan peliharaan lucu bergantian','viral'],['Tebak siapa: mulai gelap lalu terang saat drop','phonk']];
