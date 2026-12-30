// Tudo o que muda de tempos em tempos fica aqui: preços, número do WhatsApp e endereço da planilha.
const D={
  zap:'5587988053035',   // recebe os pedidos e as dúvidas
  coleta:'https://script.google.com/macros/s/AKfycby8tbo_WpY7rjO8F5aT2d-_5dojL_iS1pQybb_AyE0IdN0CC6uKXTCyyMyWtItrCA/exec',             // endereço /exec da planilha (veja site_novo_planilha/COMO_LIGAR.md)
  combo:{itens:['logo','figurinhas','narracao'],preco:14.99}, // preço de cada um quando os três vão juntos
  produtos:{
    logo:{nome:'Logo 3D',preco:19.99,de:'Com o nome e as cores do seu comércio',img:'beto_burger'},
    figurinhas:{nome:'10 figurinhas de WhatsApp',preco:14.99,avulso:19.99,de:'Com mascote, nome e cores',img:'g_burger_joia',video:{arq:'vsl',texto:'O que são essas figurinhas?'}}, // preco vale junto com a logo
    narracao:{nome:'Narração de divulgação',preco:19.99,de:'Áudio de até 30 segundos',img:'caixa',video:{arq:'vsl_narracao',texto:'O que é essa narração?'}},
    kit:{nome:'Kit Comércio',preco:67,de:'Posts, status, stories e mais',img:'kit_mini',video:{arq:'vsl_kit',texto:'O que é o Kit Comércio?'}}
  }
};
const LER=k=>{try{return localStorage[k]||''}catch{return''}},GRAVA=(k,v)=>{try{localStorage[k]=v}catch{}};
