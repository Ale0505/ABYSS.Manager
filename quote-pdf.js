function quoteReference(x){return x.reference||('P-'+(x.date||today()).slice(0,4)+'-'+String(x.id).slice(0,8).toUpperCase())}
function downloadDoc(k,id){
 const x=db[k].find(z=>z.id===id);if(!x)return;
 try{
 const {jsPDF}=window.jspdf||{};if(!jsPDF)throw Error('Comprueba la conexión a Internet y vuelve a abrir la aplicación.');
 const d=new jsPDF(),s=db.settings,quote=k==='quotes',ref=quote?quoteReference(x):'BORRADOR-'+String(x.id).slice(0,8),title=quote?'Presupuesto':'Factura · borrador';
 const ink='#302A24',muted='#75695D',bronze='#A68C65',sand='#F4EFE7',rule='#DDD3C4';let y=0;
 const fmt=n=>money(N(n)).replace(/\s/g,' '),date=v=>/^\d{4}-\d{2}-\d{2}/.test(v||'')?v.slice(0,10).split('-').reverse().join('/'):v||'—';
 function text(t,a,b,size=10,color=ink,align='left',font='helvetica',style='normal'){d.setFont(font,style);d.setFontSize(size);d.setTextColor(color);d.text(String(t??''),a,b,{align});}
 function line(a,b,c,e,color=rule){d.setDrawColor(color);d.setLineWidth(.25);d.line(a,b,c,e)}
 function wrap(t,w,size=10,style='normal'){d.setFont('helvetica',style);d.setFontSize(size);return d.splitTextToSize(String(t||''),w)}
 function header(first){
 d.setFillColor('#FFFFFF');d.rect(0,0,210,297,'F');d.setFillColor(bronze);d.rect(0,0,210,2,'F');
 text('A B Y S S',105,22,25,ink,'center','times','normal');
 d.setDrawColor(bronze);d.setLineWidth(.45);d.lines([[5,-2,7,-2,11,0],[4,2,7,2,11,0]],94,27,[1,1],'S');
 text('Donde las ideas toman forma…',105,34,8,muted,'center');line(18,41,192,41);
 text(title,18,55,26,ink,'left','times');text(ref,192,53,10,ink,'right','helvetica','bold');
 if(!first){text('Continuación',192,60,8,muted,'right');y=68;return;}
 text('EMISIÓN',18,65,8,muted);text(quote?'VÁLIDO HASTA':'VENCIMIENTO',106,65,8,muted);text(date(x.date),18,71,11);text(date(x.due),106,71,11);y=82;
 }
 function footer(){line(18,276,192,276);text([s.website,s.email,s.phone].filter(Boolean).join(' · '),105,283,8,muted,'center');text('ABYSS',18,290,8,bronze);text('Página '+d.internal.getNumberOfPages(),192,290,8,muted,'right')}
 function next(){footer();d.addPage();header(false)}
 function room(h){if(y+h>267)next()}
 function para(t,size=10,color=ink){if(!t)return;for(const p of wrap(t,174,size)){room(6);text(p,18,y,size,color);y+=5.5}}
 function tablehead(){room(12);d.setFillColor(sand);d.rect(18,y,174,10,'F');text('PRODUCTO / DESCRIPCIÓN',21,y+6.5,8,muted,'left','helvetica','bold');text('UD.',112,y+6.5,8,muted,'center','helvetica','bold');text('PRECIO UNIT.',140,y+6.5,8,muted,'right','helvetica','bold');text('DTO.',164,y+6.5,8,muted,'right','helvetica','bold');text('IMPORTE',189,y+6.5,8,muted,'right','helvetica','bold');y+=10}
 header(true);if(!quote)para('Documento no fiscal · pendiente de emisión',9,muted);
 if(s.legal)para([s.legal,s.nif,s.address].filter(Boolean).join(' · '),9,muted);
 text('PREPARADO PARA',18,y,8,bronze,'left','helvetica','bold');y+=7;para(x.name,14);para([x.nif,x.address,x.email,x.phone].filter(Boolean).join(' · '),9,muted);y+=6;
 const lines=x.lines||[];tablehead();
 if(!lines.length){y+=6;para(x.items||'Sin desglose disponible');para('Importe histórico sin detalle de precios unitarios.',9,muted)}
 for(const l of lines){
 const name=wrap(l.name||'Producto',82,10,'bold'),detail=wrap([l.color,l.size,l.notes].filter(Boolean).join(' · '),82,9).filter(Boolean);const rows=[...name.map(t=>[t,true]),...detail.map(t=>[t,false])];
 const height=8+rows.length*5;if(y+Math.min(height,190)>267){next();tablehead()}
 let first=true;for(const [t,bold] of rows){if(y+10>267){next();tablehead();}const baseline=y+6;text(t,21,baseline,bold?10:9,bold?ink:muted,'left','helvetica',bold?'bold':'normal');if(first){text(l.qty,112,baseline,10,ink,'center');text(fmt(l.price),140,baseline,10,ink,'right');text(lineDiscount(l)?(l.discountType==='%'?N(l.discountValue)+' %':fmt(lineDiscount(l))):'—',164,baseline,9,muted,'right');text(fmt(lineNet(l)),189,baseline,10,ink,'right');first=false;}y+=5;}
 y+=4;line(18,y,192,y);y+=3;
 }
 y+=8;room(80);
 function sum(label,value){text(label,105,y,10,muted);text(fmt(value),189,y,10,ink,'right');y+=7}
 if(lines.length){sum('Subtotal',x.subtotal??lines.reduce((a,l)=>a+N(l.qty)*N(l.price),0));if(N(x.individualDiscount))sum('Descuentos individuales',-N(x.individualDiscount));if(N(x.discount))sum('Descuento general'+(x.discountType==='%'?' ('+x.discountValue+' %)':''),-N(x.discount));if(N(x.shipping))sum('Envío',x.shipping);if(x.base!=null&&x.igic!=null){sum('Base imponible',x.base);sum('IGIC ('+N(x.tax)+' %)',x.igic)}}
 line(102,y-3,192,y-3,bronze);d.setFillColor(sand);d.rect(102,y,90,16,'F');text('TOTAL',106,y+10,10,ink,'left','helvetica','bold');text(fmt(x.total),188,y+11,19,ink,'right','times','bold');y+=26;
 const terms=[x.delivery?'Entrega: '+x.delivery:'',x.method?'Forma de pago: '+x.method:'',x.taxMode?'Impuestos: '+x.taxMode:'',x.terms,x.notes].filter(Boolean);
 if(terms.length){room(16);text('CONDICIONES COMERCIALES',18,y,9,bronze,'left','helvetica','bold');y+=5;line(18,y,192,y);y+=7;for(const t of terms)para(t,9,muted)}
 footer();d.save('ABYSS-'+ref+'.pdf');
 }catch(e){alert('No se pudo generar el PDF: '+e.message)}
}
