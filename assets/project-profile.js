export function assertProfile(data){
 const limits={project:120,goal:4000,stack:1000,decisions:4000};
 const keys=['format','version','design_tokens','constraints',...Object.keys(limits)];
 if(!data||typeof data!=='object'||Array.isArray(data)||Object.keys(data).length!==keys.length||keys.some(k=>!Object.hasOwn(data,k))||data.format!=='how-to-web-project-profile'||data.version!=='0.1')throw Error('Ungültiges Profilformat oder unbekannte Felder.');
 if(Object.entries(limits).some(([k,max])=>typeof data[k]!=='string'||data[k].length>max))throw Error('Ungültige Textfelder.');
 const tokens=data.design_tokens;
 if(!tokens||typeof tokens!=='object'||Array.isArray(tokens)||Object.keys(tokens).length>100||Object.values(tokens).some(v=>typeof v!=='string'||v.length>500))throw Error('Gestaltungsvariablen müssen ein JSON-Objekt mit Textwerten sein.');
 if(!Array.isArray(data.constraints)||data.constraints.length>100||data.constraints.some(v=>typeof v!=='string'||v.length>500))throw Error('Projektregeln müssen eine Textliste sein.');
 return data;
}
