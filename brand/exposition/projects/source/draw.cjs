// Run with Node and fontkit. All measurements in the master drawing are relative to a 1000 unit sheet.
const fs=require('node:fs'),kit=require('fontkit')
process.chdir(__dirname)
const [roman,mono,bold,grotesk]=['bodoni-moda','ibm-plex-mono','barlow-condensed','bricolage-grotesque'].map(n=>kit.openSync('fonts/'+n+'.woff2'))
const N='none',paper='#F7ECD2',ink='#102E31',copper='#D56132',sage='#96AC99',gold='#ECA548',teal='#007978'
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('\n')
const round=n=>+n.toFixed(2)
const p=(d,f=N,s=N,w=1,a='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+a+'/>'
const line=(x,y,X,Y,c,w=1)=>p('M'+[x,y]+'L'+[X,Y],N,c,w)
const rect=(x,y,w,h,f,s=N,t=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+t+'"/>'
const circle=(x,y,r,f,s=N,w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const group=(t,v,extra='')=>'<g transform="'+t+'" '+extra+'>'+v+'</g>'
const at=(x,y,z,v)=>group('translate('+x+' '+y+') scale('+z+')',v)
const rot=(angle,x,y,v)=>group('rotate('+angle+' '+x+' '+y+')',v)
const mirror=v=>v+group('translate(1000 0) scale(-1 1)',v)
const clip=(id,shape,art)=>'<defs><clipPath id="'+id+'">'+shape+'</clipPath></defs><g clip-path="url(#'+id+')">'+art+'</g>'
const layer=(id,art)=>'<g id="'+id+'">'+art+'</g>'
const mark=(x,y,w,f)=>at(x,y,w/780,fs.readFileSync('adam-arrow.svg','utf8').match(/<path.*?\/>/)[0].replace('<path ','<path fill="'+f+'" '))
const words=['THE PERMANENT','EXPOSITION','NEW ORLEANS, LOUISIANA','An exhibition of engineering,','curiosity and civic imagination.','Admission free. Construction ongoing.']
// Optical alignment uses ink bounds rather than advance widths.
function type(text,font,x,y,w,h,f,spacing=0){
 const r=font.layout(text),k=spacing*font.unitsPerEm
 let off=0,min=Infinity,top=0,bottom=0,max=0
 const glyphs=r.glyphs.map((g,i)=>{
 let pos=r.positions[i],a=off+pos.xOffset;off+=pos.xAdvance+k
 if(!g.path.commands.length)return ''
 min=Math.min(min,a+g.bbox.minX);max=Math.max(max,a+g.bbox.maxX)
 top=Math.max(top,g.bbox.maxY);bottom=Math.min(bottom,g.bbox.minY)
 return '<path transform="translate('+round(a)+' 0)" d="'+g.path.toSVG()+'"/>'
 }).join('')
 const sx=w/(max-min),sy=h?h/(top-bottom):sx
 return '<g aria-label="'+text+'" fill="'+f+'" transform="translate('+x+' '+y+') scale('+sx+' '+(-sy)+') translate('+(-min)+' '+(-top)+')">'+glyphs+'</g>'
}
function save(name,description,bg,s){
 fs.writeFileSync('../posters/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="594mm" viewBox="0 0 1000 1414.285714" role="img" aria-labelledby="title desc">\n<title id="title">The Permanent Exposition · '+name+'</title><desc id="desc">'+description+' New Orleans, Louisiana.</desc>'+rect(0,0,1000,1415,bg)+s+'</svg>')
}

const pi=Math.PI, rad=a=>a*pi/180, point=(a,r)=>[round(r*Math.sin(rad(a))),round(-r*Math.cos(rad(a)))]
const ellipse=(x,y,a,b,f,s=N,w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const sparkle=(x,y,r,c)=>at(x,y,r/10,p('M0 -14Q1 0 10 0Q1 1 0 14Q-1 1 -10 0Q-1 0 0 -14',c))
const dial=(n,r,l,c,w=1)=>range(n,i=>rot(i*360/n,0,0,line(0,-r,0,l-r,c,w)))
const petrol='#06252a',mint='#83f2cf',rust='#ae4726',apricot='#ffac62'

const plate=[
 ['01-bumpy','Bumpy Roads','Mapping the roughness of New Orleans streets by bike.','The road surface has submitted its own report.','A spoked wheel records a jagged trace above broken paving.'],
 ['02-julep','Julep','A guide to the more unusual events in New Orleans.','Attendance at everything is discouraged.','A brass horn blooms with magnolias under a crescent moon.'],
 ['03-tax','TaxSplit','Dividing a joint tax bill between two people.','The Department declines to take sides.','Two pans on a balance hold unequal stacks of coins.'],
 ['04-radio',"Out Spokin'",'Bike talk on WHIV 102.3 FM, archived as a podcast.','For those otherwise engaged on Tuesday evenings.','A broadcast microphone stands inside a bicycle wheel.'],
 ['05-alys','Alys Murray','A home for a writer’s work on screen and in print.','Please return your book before the credits roll.','A film reel rises from an open book.'],
 ['06-blue','Blue Bikes','Where should the next bike share station go?','Walking distance may vary.','Three stations connected across a river.'],
 ['07-easy','Bike Easy','A membership check for New Orleans cyclists.','The key to a shorter inbox.','A brass key with a bicycle wheel for a bow.']
]
for(const dark of [true,false]){
const bg=dark?'#071e25':'#f7edd5',fg=dark?paper:petrol,a=dark?mint:'#00685f',b=dark?'#ffa263':'#b4411d',c=dark?'#24696a':'#a4c6af',y='#f6b647'
const rays=(x,z,r,f)=>at(x,z,1,dial(120,r,r*.53,f,2)+dial(60,r+15,r*.55,f,3))
const stroke=(d,f,w)=>p(d,N,f,w,'stroke-linecap="round" stroke-linejoin="round"')
function print(i,art){
 const [file,title,summary,note,desc]=plate[i]
 if(process.argv.includes('--new') && i<4)return
 const w=[900,448,706,850,875,760,737][i]
 save(file+(dark?'-dark':'-light'),title+'. '+summary+' '+desc,bg,
 layer('museum',type('THE PERMANENT EXPOSITION',mono,51,49,516,24,fg,.16)+
 type('NOLA   /   0'+(i+1),mono,749,49,201,24,fg,.12)+line(50,103,950,103,fg,2))+
 layer('exhibit',clip('stage',rect(0,107,1000,901,fg),art))+
 layer('caption',line(50,1012,950,1012,fg,2)+type(title,roman,500-w/2,1044,w,155,a)+
 type(summary,roman,85,1220,830,38,fg)+line(50,1296,950,1296,fg,2)+
 mark(53,1322,121,fg)+type(note,mono,255,1334,690,21,fg)))
}
function wheel(x,z,r){
 return at(x,z,r/300,circle(0,0,290,N,fg,20)+dial(144,299,8,bg,2)+circle(0,0,273,N,a,8)+
 range(36,i=>rot(10*i,0,0,line(0,-272,...point(i%2?52:-52,33),a,2)+rect(-4,-272,8,17,fg)))+
 circle(0,0,37,bg,fg,5)+circle(0,0,25,b,fg,2)+circle(0,0,10,bg))
}
const city=[80,125,55,140,184,120,61,83,153,75,106,214,173,130,91,60,142,74,191,229,156,109,68,147,116]
const trace=range(201,i=>{
 const strength=5+62*Math.exp(-((i-69)**2)/22)+39*Math.exp(-((i-127)**2)/90)+105*Math.exp(-((i-166)**2)/30)
 return (i?'L':'M')+[5*i,round(812+strength*Math.sin(i*1.83)*Math.cos(i*.36))]
})
print(0,layer('survey-grid',range(17,i=>line(0,163+i*48,1000,163+i*48,c,1)+line(116+i*48,126,116+i*48,995,c,1))+
 circle(650,405,225,dark?'#fb854c':'#ed7136')+
 range(22,i=>rect(410,398+10*i,480,1+i*.38,bg))+
 range(25,i=>at(i*40,744-city[i],1,rect(0,0,39,city[i],c)+rect(8,-12,22,14,c)+range(3,j=>rect(6+j*10,8,4,city[i]*.7,bg)))))+
 layer('front-wheel',circle(418,449,307,bg)+wheel(418,449,300)+
 stroke('M418 449L597 145L805 -50',fg,28)+stroke('M418 449L597 145L805 -50',b,15)+
 circle(418,449,16,fg)+circle(418,449,7,bg)+
 range(3,i=>line(53,306+i*25,128+i*8,306+i*25,b,5)))+
 layer('surface',rect(0,745,1000,266,bg)+
 range(4,j=>range(9,i=>{let x=i*142-(j%2?80:3),z=756+j*67;return p('M'+[x,z]+'l134 0 5 52 -134 5Z',c,N)+line(x+9,z+9,x+112,z+6,bg,3)}))+
 p('M256 747L374 747L335 782L417 841L368 857L462 966L313 856L357 837L282 787Z',bg)+stroke(trace,bg,18)+stroke(trace,b,7)))


function bloom(x,z,s){
 return at(x,z,s,range(8,i=>rot(i*45,0,0,p('M0 0Q-82 -118 0 -129Q83 -119 0 0Z',paper,petrol,3)+
 range(5,j=>p('M0 0Q'+[j*12-24,-63]+' '+[j*8-16,-94],N,'#c5aa74',1.6))))+
 circle(0,0,29,y,petrol,2)+dial(22,40,20,petrol,2)+circle(0,0,11,b))
}
const tubing='M-365 -62H158Q268 -61 267 35Q267 120 167 120H-138Q-214 120 -214 58Q-214 0 -144 0H105'
const horn=rot(-35,408,674,at(408,674,1,
 stroke(tubing,petrol,45)+stroke(tubing,y,35)+stroke(tubing,rust,5)+
 rect(-378,-95,19,65,y,petrol,3)+
 range(3,i=>at(-97+i*60,-158,1,rect(-6,0,12,245,y,petrol,3)+rect(-18,0,36,12,y,petrol,3)+rect(-16,49,32,197,y,petrol,4)+rect(-6,55,6,181,paper)))+
 p('M86 -20Q298 -20 367 -198V198Q298 20 86 20Z',y,petrol,5)+
 range(16,i=>p('M110 0Q300 '+(i-8)*4+' 367 '+(i-8)*22,N,rust,2))+
 ellipse(367,0,51,198,petrol,y,10)+ellipse(367,0,40,177,N,rust,3)))
print(1,layer('evening',circle(500,552,410,dark?'#10454b':petrol)+circle(500,552,422,N,b,2)+
 circle(346,363,143,y)+circle(398,325,135,dark?'#10454b':petrol)+
 range(47,i=>sparkle(...[500+Math.cos(i*2.4)*Math.sqrt(i)*56,552+Math.sin(i*2.4)*Math.sqrt(i)*56],i%4?5:12,paper)))+
 layer('brass',horn)+layer('bouquet',
 ['M697 455Q752 300 616 237','M711 469Q792 369 774 209','M724 486Q835 434 921 349','M699 456Q749 351 807 327','M740 514Q850 508 895 462'].map(path=>stroke(path,petrol,13)+stroke(path,dark?mint:'#319f81',7)).join('')+
 [[698,456,-26,1],[716,471,13,1.14],[725,488,48,1.16],[749,514,75,.96],[765,346,-55,.88]].map(([x,z,t,s])=>at(x,z,s,rot(t,0,0,p('M0 0Q-79 -87 0 -228Q76 -105 0 0Z',dark?mint:'#319f81',petrol,3)+line(0,0,0,-196,petrol,2)))).join('')+
 bloom(607,239,.61)+bloom(767,206,.63)+bloom(915,330,.45)+bloom(884,466,.58)+bloom(787,330,.88)))
const coin=(x,z)=>at(x,z,1,rect(-67,-14,134,14,y,petrol,2)+ellipse(0,0,67,7,y,petrol,2)+range(19,i=>line(i*7-63,-12,i*7-63,2,petrol,1.5))+ellipse(0,-14,67,8,y,petrol,2))
const pan=(x,n)=>at(x,410,1,line(-140,337,0,0,fg,4)+line(140,337,0,0,fg,4)+circle(0,0,17,b,fg,4)+
 range(n,i=>coin(0,329-17*i))+
 p('M-150 338Q0 508 150 338Z',a)+range(9,i=>line(-137+i*11,348+i*8,137-i*11,348+i*8,bg,2))+rect(-153,326,306,14,fg))
print(2,layer('banknote',range(22,i=>rot(i*8.18,500,544,ellipse(500,544,410,318,N,c,1.6)))+
 circle(500,544,300,bg,a,3)+circle(500,544,286,N,a,2)+
 at(500,544,1,dial(180,280,18,b,2)+dial(36,280,38,b,3)))+
 layer('balance',p('M500 152L552 866H448Z',fg)+
 range(8,i=>line(500,331,463+i*10,856,bg,2))+
 rect(404,855,192,21,b)+rect(367,881,266,24,fg)+rect(335,911,330,15,a)+
 p('M192 409L500 341L808 409L500 397Z',fg)+pan(192,6)+pan(808,10)+
 rays(500,373,111,b)+circle(500,373,73,bg,fg,5)+circle(500,373,63,b,fg,2)+type('$',roman,478,325,44,96,bg)+sparkle(500,186,31,b)))


const mic='M354 353A146 146 0 0 1 646 353V586A146 146 0 0 1 354 586Z'
print(3,layer('transmission',range(4,i=>circle(500,510,312+i*37,N,c,i+1))+
 wheel(500,510,390)+mirror(range(14,i=>{let h=20+94*Math.abs(Math.sin(i*.6))*Math.sin(i*.175);return line(15+18*i,510-h,15+18*i,510+h,b,9)})))+
 layer('studio',rect(468,740,64,191,fg)+rect(482,744,12,197,bg)+ellipse(500,934,179,36,fg)+ellipse(500,927,143,17,b)+
 stroke('M304 482V599A196 196 0 0 0 696 599V482',bg,58)+stroke('M304 482V599A196 196 0 0 0 696 599V482',a,44)+
 rect(282,475,436,47,fg)+mirror(circle(305,498,33,bg,b,7)+circle(305,498,15,b))+
 p(mic,fg,bg,12)+clip('grille',p(mic,fg),range(16,i=>stroke('M375 '+(253+i*27)+'H625',bg,14))+rect(478,190,44,542,fg))+
 rect(338,435,324,114,fg,bg,7)+rect(350,447,300,90,bg)+type('102.3',bold,393,456,214,71,b)))
// Alys Murray. A film reel rises from the pages of a book.
const reel=at(500,447,1,
  circle(0,0,284,b,fg,5)+circle(0,0,266,N,bg,5)+dial(96,279,9,bg,3)+
  range(5,i=>rot(72*i,0,0,circle(0,-156,84,bg,fg,4)+circle(0,-156,70,N,c,2)))+
  circle(0,0,48,fg,bg,7)+circle(0,0,22,bg))
const pages=mirror(
 p('M500 923Q312 817 33 895L33 575Q286 459 500 750Z',a,bg,6)+
 p('M500 904Q312 778 66 839L66 524Q300 450 500 750Z',fg,bg,6)+
 p('M500 896Q366 748 104 775L104 461Q298 440 500 749Z',a,bg,6)+
 range(14,i=>stroke('M125 '+(493+i*19)+'Q324 '+(496+i*17)+' 476 '+(733+i*10),bg,2.8)))
print(4,layer('cinema',rays(500,447,444,c)+reel+
 mirror(sparkle(118,314,32,y)+sparkle(190,195,16,fg)+sparkle(58,418,12,fg)))+
 layer('book',pages+line(500,748,500,925,bg,6)+sparkle(500,951,25,b)))
// A street grid meets the river. Overlapping circles show the walking catchments.
const river='M-50 314C246 268 190 800 502 808S722 300 1073 424'
const station=(x,z)=>at(x,z,1,circle(0,0,30,fg,bg,7)+circle(0,0,12,bg))
print(5,layer('grid',rot(-29,500,500,range(30,i=>line(i*58-300,-300,i*58-300,1400,c,3)+line(-300,i*58-300,1400,i*58-300,c,i%4?3:9))))+
 layer('districts',range(3,i=>at(202+i*296,[578,370,527][i],1,circle(0,0,225,N,a,4)+circle(0,0,205,N,a,1.5)+dial(72,225,14,a,3))))+
 layer('river',stroke(river,bg,145)+stroke(river,fg,123)+stroke(river,bg,111)+range(8,i=>at(0,i*11-39,1,stroke(river,c,3))))+
 layer('stations',stroke('M-5 772L202 578L498 370L794 527L1008 256',bg,28)+stroke('M-5 772L202 578L498 370L794 527L1008 256',b,15)+station(202,578)+station(794,527)+
 at(498,370,1,p('M0 0Q-120 -102 -120 -164A120 120 0 0 1 120 -164Q120 -102 0 0Z',b,bg,6)+wheel(0,-164,87))+
 sparkle(649,856,39,y)+sparkle(736,803,17,fg)))
// Bike Easy. A bicycle wheel forms the bow of a membership key.
const key=rot(40,500,560,
 rect(443,388,114,651,bg,fg,7)+rect(467,388,66,651,b)+
 rect(380,612,240,47,fg,bg,5)+rect(393,667,214,19,b)+
 p('M530 809H696V867H652V917H706V995H530Z',b,fg,7)+
 circle(500,355,256,bg)+wheel(500,355,246)+circle(500,355,72,bg,b,11)+
 stroke('M459 351L493 386L552 319',a,19))
print(6,layer('sun',rays(500,549,425,c)+circle(500,549,362,N,c,4)+circle(500,549,354,N,c,1.8)+
 sparkle(165,346,29,b)+sparkle(842,798,29,a)+sparkle(879,708,14,fg))+
 layer('membership',key))

}
