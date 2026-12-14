// Public information only. Keep personal files and enquiries out of this project.
export const site = {
  url: 'https://darlainedeme.github.io/rio-tours-demo/',
  preview: true,
  guide: 'Ernani Rocha Queiroz',
  phone: '5521999956708',
  phoneDisplay: '+55 21 99995-6708',
  email: 'ernanirq@gmail.com',
  instagram: 'erqtourservice',
  certificate: '19007174967',
  expires: '2029-07-11',
  cadastur: 'https://cadastur.turismo.gov.br/',
  registry: 'https://dados.turismo.gov.br/dataset/04c5fd1e-8816-42fb-b618-73287850829b/resource/097c1fb2-1ab6-40d7-9b39-e8d46d689ffd/download/guia-de-turismo.xlsx',
  dataset: 'https://dados.turismo.gov.br/pt_BR/dataset/prestadores-de-servicos-turisticos-guia-turismo_2/resource/097c1fb2-1ab6-40d7-9b39-e8d46d689ffd',
  portrait: 'portrait', // Set to a rights-cleared image key in images.js.
  guidingSince: null, // Calendar year, once approved
  reviews: [], // Only approved { author, quote: {en, pt, es, fr}, source } entries.
}
export const languages = {en:'English',pt:'Português',es:'Español',fr:'Français'}
export const locales = {en:'en',pt:'pt-BR',es:'es',fr:'fr'}
export const base = new URL(site.url).pathname
export const home = lang => base + (lang==='en'?'':lang+'/')
export const photo = (key,size) => base+'photos/'+key+'-'+size+'.webp'
export const pathFor = (lang,tour) => home(lang)+(tour?({en:'tours',pt:'roteiros',es:'rutas',fr:'balades'}[lang]+'/'+tour.slug+'/'):'')
export const slides = [['car','Pão de Açúcar'],['bay','Baía de Guanabara'],['coast','Ipanema'],['light','Rio de Janeiro']]
export const routes = [
  {slug:'corcovado-urca', pictures:['cristo','view','peak'], area:'Cosme Velho · Corcovado · Urca',hours:7,level:1,tags:[0,3,8],official:'https://www.tremdocorcovado.rio/institucional/informacoes-uteis'},
  {slug:'santa-teresa-lapa', pictures:['tram','arches','stairs'],area:'Santa Teresa · Lapa',hours:4,level:2,tags:[1,5,7,8,11],official:'https://www.rj.gov.br/bondesdesantateresa/'},
  {slug:'praia-vermelha-urca',pictures:['square','vermelha','mureta'],area:'Praia Vermelha · Mureta da Urca',hours:2.5,level:0,tags:[1,2,3,4,11],official:'https://riotur.rio/que_fazer/pista-claudio-coutinho/'},
  {slug:'centro',pictures:['dome','street','centro'],area:'Praça XV · Rua do Ouvidor · CCBB',hours:3,level:0,tags:[2,5,7,11],official:'https://ccbb.com.br/rio-de-janeiro/normas-de-visitacao/'},
  {slug:'jardim-botanico-lagoa',pictures:['palms','lagoa','row'],area:'Jardim Botânico · Lagoa',hours:3.5,level:1,tags:[3,8,11],official:'https://www.gov.br/jbrj/pt-br/acesso-a-informacao/perguntas-frequentes'},
  {slug:'ipanema-arpoador',pictures:['sunset','rocks','game'],area:'Ipanema · Arpoador',hours:2,level:0,tags:[1,4,8],official:'https://riotur.rio/que_fazer/ipanema/'}
]



