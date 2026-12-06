(function(root){
function parseLine(line){
 let name=line.trim().replace(/^[\s•·*\-–—]+/u,'').trim(),credits=null;
 const label=/(?:\b(\d+(?:[.,]\d+)?)\s*(?:cr[eé]ditos?|cr[eé]d\.?|credits?)\b|\b(?:cr[eé]ditos?|cr[eé]d\.?|credits?)\s*[:=]?\s*(\d+(?:[.,]\d+)?))/iu;
 const match=name.match(label);
 if(match){credits=Number((match[1]||match[2]).replace(',','.'));name=name.replace(match[0],'');}
 else if(name.includes(';')){const parts=name.split(';');if(parts.length===2&&/^\s*\d+(?:[.,]\d+)?\s*$/.test(parts[1])){credits=Number(parts[1].trim().replace(',','.'));name=parts[0];}}
 name=name.replace(/^[\s|:;,\-–—]+|[\s|:;,\-–—]+$/gu,'').trim();
 if(!Number.isFinite(credits)||credits<=0||credits>100)credits=null;
 return {name,credits};
}
function parse(text){const rows=[];for(const line of text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){if(/^(materias?|asignaturas?|cursos?|nombre(?: de la materia)?)(\s*[|;]\s*cr[eé]ditos?)?$/iu.test(line))continue;const row=parseLine(line);if(!row.name&&row.credits!==null&&rows.length&&rows[rows.length-1].credits===null){rows[rows.length-1].credits=row.credits;continue;}if(row.name)rows.push(row);}return rows;}
const api={parse,parseLine};if(typeof module!=='undefined')module.exports=api;else root.ImportCourses=api;
})(typeof window!=='undefined'?window:globalThis);
