import { useState, useEffect } from 'react';
import { SiSpringboot, SiFastapi, SiNestjs, SiAngular, SiReact, SiPostgresql, SiMysql, SiRedis, SiMongodb, SiSqlite, SiApachekafka, SiTailwindcss, SiKotlin, SiTypescript, SiPython } from 'react-icons/si';
import { FaJava, FaLinkedin, FaInstagram, FaYoutube, FaEnvelope } from 'react-icons/fa';

// Suas fotos: troque os caminhos se quiser
import minhaFoto from './assets/foto1.jpeg';
import fotoSobre from './assets/Jardel.jpeg';

import { FiCoffee } from 'react-icons/fi';
import p1 from './assets/site.png';
import p2 from './assets/gerador de css.jpeg';
import p4 from './assets/StreamVerse.jpeg';
import p10 from './assets/ClinicFlow_Grafico.jpeg';
import p9 from './assets/SEGURAI1.jpeg';
import p5 from './assets/Almoxarifado.jpeg';
import p6 from './assets/I.A.jpeg';
import p7 from './assets/Bot Vagas.png';
import p8 from './assets/Agente IA.png';

import c1 from './assets/Bootcamp Santander.jpeg';
import c2 from './assets/Itau Bootcamp.png';
import c3 from './assets/Endian Firewall certificado.jpg';
import c4 from './assets/Claude Code in Action.png';
import c5 from './assets/Claude Code 101.png';
import c6 from './assets/Claude 101.png';
import c7 from './assets/Imersao Dev com Google Gemini.png';
import c8 from './assets/Curso de English .jpeg';

const SECOES = [['estudos', 'Estudos'], ['projetos', 'Projetos'], ['sobre', 'Sobre'], ['contato', 'Contato']];

const ESTUDOS = [
  ['Faculdade', 'Análise e Desenvolvimento de Sistemas na Estácio (2025–2027).'],
  ['Engenharia De Software' , 'Estudo avançado em engenharia de software.'],
  ['Projetos práticos', 'Aplico o que estudo usando Git, Clean Code e SOLID.']
];
const ROADMAP = ['Kotlin', 'NestJS', 'Express', 'Linux', 'AWS'];

const LINGUAGENS = [['Java', FaJava], ['Kotlin', SiKotlin], ['TypeScript', SiTypescript], ['Python', SiPython]];
const FRAMEWORKS = [['Spring Boot', SiSpringboot], ['FastAPI', SiFastapi], ['NestJS', SiNestjs],
  ['Angular', SiAngular], ['React', SiReact], ['React Native', SiReact]];

const BANCOS = [['PostgreSQL', SiPostgresql], ['MySQL', SiMysql], ['Redis', SiRedis], ['MongoDB', SiMongodb], ['SQLite', SiSqlite]];
const OUTRAS = [['Kafka', SiApachekafka], ['Tailwind CSS', SiTailwindcss]];

const TRAJETORIA = [
  ['Aos 14 anos', 'Conheci a programação criando no Roblox Studio.'],
  ['Depois', 'Precisei parar para focar nos estudos da Escola.'],
  ['Hoje, aos 20', 'Estudo Análise e Desenvolvimento de Sistemas na Estácio (2025–2027) e busco minha primeira oportunidade.']
];

const PROJETOS = [
  ['ClinicFlow', 'Sistema administrativo para clínicas, com login por perfil, gestão de pacientes, médicos e agendamentos, e painel de indicadores.', 'Front-end: React · Back-end: Java 21, Spring Boot, Spring Security, JWT, PostgreSQL, Flyway, Docker', p10, 'https://clinicflow-web.devluizjardel.workers.dev/login', 'https://github.com/luizjardel/clinicflow-api', 'demo@clinicflow.com · senha: ClinicDemo2026'],
  ['Segura Aí', 'Projeto de hackathon. Primeiros socorros digitais após golpes (Pix, senha, WhatsApp), com um passo por tela e relato pronto para o banco e o B.O.', 'Front-end: Next.js, React · Back-end: NestJS, Prisma, PostgreSQL · I.A da Anthropic', p9, 'https://migueleustaquio1797022347792.1000105.meusitehostgator.com.br/', 'https://github.com/Hackatudos/segurai-backend'],
  ['Almoxarifado compartilhado', 'Hackathon em equipe. Fiz o CRUD de produtos e os módulos de pedidos e transferências.', 'Front-end: React · Back-end: Java, Spring Boot, PostgreSQL, Docker', p5, 'https://almoxarifado-compartilhado-front.onrender.com/', 'https://github.com/AlissonGCosta/Almoxarifado-Compartilhado', 'Admin@email.com · senha: teste12345'],
  ['Agente de I.A para auditoria de código', 'Agente local que revisa código e aponta vulnerabilidades, sem APIs pagas.', 'Python, CrewAI, Ollama', p8, 'https://github.com/luizjardel/local-ai-code-reviewer'],
  ['Bot de vagas no Telegram', 'Envia vagas de tecnologia automaticamente pelo Telegram.', 'Python, Telegram Bot API', p7, 'https://github.com/luizjardel/vacancy-monitor'],
  ['Chatbot de texto com I.A', 'Testes de integração de modelos de linguagem em uma aplicação Java.', 'Java, Spring AI, Ollama', p6, 'https://github.com/luizjardel/dio-spring-boot-learning-track'],
  ['Loja de suplementos', 'Meu primeiro projeto para um cliente real.', 'HTML, CSS, JavaScript', p1, 'https://github.com/luizjardel/TITANS-LIFE'],
  ['StreamVerse', 'Plataforma de streaming de filmes e séries.', 'Front-end: React · Back-end: Java, Spring Boot, Spring Security, PostgreSQL, Docker', p4, 'https://streamverse-front.devluizjardel.workers.dev/', 'https://github.com/luizjardel/streamverse-backend'],
  ['Gerador de CSS com I.A', 'Gera código CSS a partir das instruções do usuário.', 'HTML, CSS, JavaScript', p2, 'https://gerador-de-css.onrender.com']
];

const CERTIFICADOS = [
  ['Santander 2026, AI Java Back-end', 'Santander e DIO, 49 h', c1],
  ['Itaú, Java com Inteligência Artificial', 'Itaú e DIO, 45 h', c2],
  ['Endian Firewall, administração profissional', 'Udemy, 14,5 h', c3],
  ['Claude Code in Action', 'Anthropic, 3 h', c4],
  ['Claude Code 101', 'Anthropic, 3 h', c5],
  ['Claude 101', 'Anthropic, 1 h', c6],
  ['Imersão Dev com Google Gemini', 'Alura, 3 h', c7],
  ['Curso de inglês, nível básico', 'ITEP, 100 h', c8]
];

const CONTATOS = [
  ['E-mail', 'devluizjardel@gmail.com', 'mailto:devluizjardel@gmail.com', FaEnvelope],
  ['LinkedIn', 'luiz-jardel', 'https://www.linkedin.com/in/luiz-jardel/', FaLinkedin],
  ['YouTube', '@devjardel', 'https://www.youtube.com/@devjardel', FaYoutube],
  ['Instagram', '@dev.jardel', 'https://www.instagram.com/dev.jardel/', FaInstagram]
];

const Stack = ({ itens }) => (
  <ul className="stack">
    {itens.map(([nome, Icone]) => (
      <li key={nome}><Icone size={30} aria-hidden="true" />{nome}</li>
    ))}
  </ul>
);

function Nome() {
  const nome = 'Luiz Jardel :)';
  const [n, setN] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? nome.length : 0
  );
  useEffect(() => {
    if (n >= nome.length) return;
    const t = setTimeout(() => setN(n + 1), n ? 90 : 600);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <h1 aria-label="Luiz Jardel">
      <span aria-hidden="true">{nome.slice(0, n)}</span>
      <span className="cursor" aria-hidden="true">|</span>
    </h1>
  );
}

const rotulo = (url) => (url.includes('github.com') ? 'Ver código' : 'Abrir site');

function Carrossel({ ampliar }) {
  const [atual, setAtual] = useState(0);
  const total = PROJETOS.length;
  const [saindo, setSaindo] = useState(false);
  // Some com o texto, troca o projeto e o novo texto aparece
  const ir = (indice) => {
    if (saindo || indice === atual) return;
    setSaindo(true);
    setTimeout(() => {
      setAtual(indice);
      setSaindo(false);
    }, 350);
  };
  const mover = (passo) => ir((atual + passo + total) % total);
  const [titulo, desc, tec, img, url, codigo, acesso] = PROJETOS[atual];

  return (
    <div className="carrossel" role="region" aria-label="Carrossel de projetos"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') mover(-1);
        if (e.key === 'ArrowRight') mover(1);
      }}>
      <div className="destaque">
        {PROJETOS.map(([nome, , , capa], i) => (
          <img key={nome} src={capa} alt={i === atual ? `Tela do projeto ${nome}` : ''}
            className={i === atual ? 'ativa' : i === (atual - 1 + total) % total ? 'antes' : 'depois'} />
        ))}
        <button type="button" className="seta esq" onClick={() => mover(-1)} aria-label="Projeto anterior">‹</button>
        <button type="button" className="seta dir" onClick={() => mover(1)} aria-label="Próximo projeto">›</button>
        <div className={saindo ? 'legenda saindo' : 'legenda'} key={titulo}>
          <h3>{titulo}</h3>
          <p>{desc}</p>
          <p className="tecs">{tec}</p>
          {acesso && <p className="tecs">Acesso de teste: {acesso}</p>}
          <div className="acoes">
            {url && <a href={url} target="_blank" rel="noreferrer">{rotulo(url)}</a>}
            {codigo && <a href={codigo} target="_blank" rel="noreferrer">Ver código</a>}
            <button type="button" onClick={() => ampliar(img)}>Ampliar imagem</button>
          </div>
        </div>
      </div>

      <div className="lado">
        {[1, 2].map((passo) => {
          const indice = (atual + passo) % total;
          const [nome, , , capa] = PROJETOS[indice];
          return (
            <button type="button" key={`${atual}-${nome}`} className="mini" onClick={() => mover(passo)}>
              <img src={capa} alt="" />
              <span>{nome}</span>
            </button>
          );
        })}
      </div>

      <div className="pontos">
        {PROJETOS.map(([nome], i) => (
          <button type="button" key={nome} onClick={() => ir(i)}
            aria-label={`Mostrar ${nome}`} aria-current={i === atual}>
            {i === atual && <span className="progresso" onAnimationEnd={() => mover(1)} />}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [zoom, setZoom] = useState(null);
  const [tema, setTema] = useState(() => {
    try { return localStorage.getItem('tema') || 'escuro'; } catch { return 'escuro'; }
  });

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem('tema', tema); } catch { /* sem armazenamento */ }
  }, [tema]);

  // Revela os blocos quando entram na tela
  useEffect(() => {
    const io = new IntersectionObserver((itens) => itens.forEach((i) => {
      if (i.isIntersecting) {
        i.target.classList.add('visivel');
        io.unobserve(i.target);
      }
    }), { threshold: 0.15 });
    document.querySelectorAll('section h2, .sobre p, .certs li, section > p, footer, .estudo li, .roadmap li, article, .carrossel, .trilha li, .stack li, .contatos li, .foto-sobre')
      .forEach((el) => { el.classList.add('revela'); io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!zoom) return;
    const fechar = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', fechar);
    return () => window.removeEventListener('keydown', fechar);
  }, [zoom]);

  return (
    <div className="app">
      <style>{CSS}</style>

      <nav aria-label="Seções">
        {SECOES.map(([id, nome]) => <a key={id} href={`#${id}`}>{nome}</a>)}
        <button type="button" onClick={() => setTema(tema === 'escuro' ? 'claro' : 'escuro')}
          aria-label={tema === 'escuro' ? 'Mudar para tema branco' : 'Mudar para tema preto'}>
          {tema === 'escuro' ? '☀️' : '🌙'}
        </button>
      </nav>

      <main>
        <header className="hero">
          <div className="retrato"><img src={minhaFoto} alt="Luiz Jardel" /></div>
          <p>Oi! Eu sou o</p>
          <Nome />
          <p>estudante de back-end, 20 anos 👨‍💻</p>
          <p>Hoje, estou em busca da minha <strong>primeira oportunidade como dev</strong>.</p>
          <p className="suave">Ainda não trabalhei na área. Estou estudando, construindo projetos e procurando estágio ou vaga júnior.</p>
          <p>Me acompanhe no{' '}
            <a href={CONTATOS[2][2]} target="_blank" rel="noreferrer">YouTube</a>,{' '}
            <a href={CONTATOS[3][2]} target="_blank" rel="noreferrer">Instagram</a> e{' '}
            <a href={CONTATOS[1][2]} target="_blank" rel="noreferrer">LinkedIn</a>.
          </p>
          <a className="botao" href="#projetos">Ver projetos</a>
        </header>

        <section id="estudos">
          <h2>Como estou estudando</h2>
          <ul className="estudo">
            {ESTUDOS.map(([titulo, texto]) => (
              <li key={titulo}><h3>{titulo}</h3><p className="suave">{texto}</p></li>
            ))}
          </ul>
        </section>

        <section id="stacks">
          <h2>Minhas stacks</h2>
          <h3>Linguagens</h3>
          <Stack itens={LINGUAGENS} />
          <h3>Frameworks</h3>
          <Stack itens={FRAMEWORKS} />
          <h3>Bancos de dados</h3>
          <Stack itens={BANCOS} />
          <h3>Outras ferramentas</h3>
          <Stack itens={OUTRAS} />
        </section>

        <section id="projetos">
          <h2>Projetos</h2>
          <p className="suave">Mais código no <a href="https://github.com/luizjardel" target="_blank" rel="noreferrer">meu GitHub</a>.</p>
          <Carrossel ampliar={setZoom} />
        </section>

        <section id="roadmap">
          <h2>Meu roadmap de estudos</h2>
          <p>O que estou aprendendo e aprofundando agora:</p>
          <ul className="roadmap">{ROADMAP.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section id="sobre">
          <div className="sobre">
            <div>
              <h2>Sobre mim:</h2>
              <p>Tenho 20 anos e sou estudante de <mark>desenvolvimento back-end</mark>, em busca da minha primeira oportunidade na área.</p>
              <p>Conheci a programação aos 14 anos, criando no <mark>Roblox Studio</mark>.</p>
              <p>Já criei APIs REST, automações em Python e agentes de I.A locais, e participei de <mark>hackathons e eventos de tecnologia</mark>.</p>
              <p>Sou de <mark>Fortaleza, Ceará</mark> <FiCoffee className="cafe" aria-hidden="true" /></p>
            </div>
            <img className="foto-sobre" src={fotoSobre} alt="Luiz Jardel" loading="lazy" />
          </div>
        </section>

        <section>
          <h2>Minha trajetória</h2>
          <ol className="trilha">
            {TRAJETORIA.map(([quando, texto]) => (
              <li key={quando}><h3>{quando}</h3><p>{texto}</p></li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Certificados</h2>
          <ul className="certs">
            {CERTIFICADOS.map(([titulo, info, img]) => (
              <li key={titulo}>
                <button type="button" onClick={() => setZoom(img)}>
                  {titulo}<span className="suave">{info}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="contato">
          <h2>Contato</h2>
          <p>Vamos conversar sobre uma vaga ou projeto?</p>
          <ul className="contatos">
            {CONTATOS.map(([nome, usuario, url, Icone]) => (
              <li key={nome}>
                <a href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <Icone size={22} aria-hidden="true" />
                  <span><strong>{nome}</strong><span className="suave">{usuario}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <footer className="suave">Criado por Luiz Jardel</footer>
      </main>

      {zoom && (
        <button type="button" className="overlay" onClick={() => setZoom(null)} aria-label="Fechar imagem">
          <img src={zoom} alt="" />
        </button>
      )}
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600&display=swap');

:root {
  --texto: #f3ece5; --suave: #b8ada3; --laranja: #c99357; --fundo-botao: #19130f; --cartao: rgba(255,240,225,.04);
  --linha: rgba(201,147,87,.22);
  --gradiente: radial-gradient(ellipse 60% 45% at 0% 30%, rgba(154,112,64,.22), transparent), linear-gradient(180deg, #19130f 0%, #100c0a 45%, #050302 100%);
  color-scheme: dark;
}
:root[data-tema='claro'] {
  --texto: #170b02; --suave: #5b463a; --laranja: #85592a; --fundo-botao: #fff; --cartao: rgba(255,255,255,.7);
  --linha: rgba(133,89,42,.28);
  --gradiente: radial-gradient(ellipse 60% 45% at 0% 30%, rgba(154,112,64,.22), transparent), linear-gradient(180deg, #f1e4d5 0%, #faf5ef 45%, #fff 100%);
  color-scheme: light;
}
html { scroll-behavior: smooth; scroll-padding-top: 80px; }
body { margin: 0; }
body::before { content: ''; position: fixed; inset: 0; z-index: -1; background: var(--gradiente); }

.app { color: var(--texto); font: .95rem/1.7 'Geist Mono', monospace; }
.app * { box-sizing: border-box; }
.app a { color: var(--laranja); }
.app ul, .app ol { list-style: none; padding: 0; }
.app img { display: block; max-width: 100%; }
.app button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
.app :focus-visible { outline: 3px solid var(--laranja); outline-offset: 3px; }
.app h1, .app h2, .app h3 { font-family: 'Geist Mono', monospace; line-height: 1.15; }
.app h1 { font-size: clamp(2.8rem, 11vw, 5rem); font-weight: 600; margin: 0 0 16px; }
.app h2 { font-size: 2rem; margin: 0 0 24px; }
.app h3 { font-size: 1.25rem; margin: 24px 0 6px; }
.app p { margin: 0 0 8px; }
.suave { color: var(--suave); }

.app nav { position: sticky; top: 12px; z-index: 5; width: max-content; max-width: calc(100% - 16px); margin: 12px auto 0; display: flex; align-items: center; gap: 4px; padding: 6px 8px; background: var(--cartao); backdrop-filter: blur(12px); border: 1px solid var(--linha); border-radius: 99px; }
.app nav a { color: var(--texto); text-decoration: none; padding: 4px 9px; font-size: .9rem; }
.app nav a:hover { color: var(--laranja); }

.app main { max-width: 720px; margin: 0 auto; padding: 0 20px; }
.app section { padding: 72px 0 0; }
.app section:last-child { padding-bottom: 72px; }

.hero { text-align: center; padding-top: 56px; animation: entrar .8s ease both; }
@keyframes entrar { from { opacity: 0; transform: translateY(16px); } }
.retrato { width: min(320px, 85%); aspect-ratio: 4/5; margin: 0 auto 28px; border-radius: 24px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,.4); animation: flutuar 6s ease-in-out infinite; }
.retrato img, .foto-sobre { width: 100%; height: 100%; object-fit: cover; }
.retrato img { animation: aproximar 1.6s cubic-bezier(.2,.7,.2,1) both; }
@keyframes flutuar { 50% { transform: translateY(-10px); } }
@keyframes aproximar { from { transform: scale(1.18); filter: blur(8px); } }
.cursor { color: var(--texto); animation: piscar 1s steps(1) infinite; }
@keyframes piscar { 50% { opacity: 0; } }
.app h1 { min-height: 1.15em; }
.app .botao { display: inline-block; margin-top: 20px; padding: 12px 28px; border-radius: 99px; background: var(--texto); color: var(--fundo-botao); font-weight: 600; text-decoration: none; transition: transform .25s, box-shadow .25s; }
.app .botao:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(201,147,87,.5); }

.revela { opacity: 0; translate: 0 28px; }
.revela.visivel { opacity: 1; translate: 0 0; }
.app .revela { transition: opacity .7s ease, translate .7s cubic-bezier(.2,.7,.2,1), transform .25s, border-color .25s; }
.stack li:nth-child(2), .contatos li:nth-child(2) { transition-delay: .1s; }
.stack li:nth-child(3), .contatos li:nth-child(3) { transition-delay: .2s; }
.stack li:nth-child(4), .contatos li:nth-child(4) { transition-delay: .3s; }
.app .stack li:hover { transform: translateY(-6px) rotate(-2deg); border-color: var(--laranja); }
.app article button img { transition: transform .5s; }
.app article button:hover img { transform: scale(1.05); }
.app .certs button { transition: padding .25s; }
.app .certs button:hover { padding-left: 10px; }

.app .foto-sobre { height: 320px; border-radius: 20px; object-position: center 40%; }
.app .trilha { border-left: 3px solid var(--laranja); margin: 32px 0 0 7px; }
.trilha li { position: relative; padding: 0 0 20px 26px; }
.trilha li::before { content: ''; position: absolute; left: -9px; top: 5px; width: 15px; height: 15px; background: var(--laranja); border-radius: 3px; transform: rotate(12deg); }
.app .trilha h3 { margin-top: 0; }

.app .stack { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; margin: 12px 0; }
.stack li { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 20px 8px; background: var(--cartao); border: 1px solid var(--linha); border-radius: 16px; }
.stack svg { color: var(--laranja); }

.app article { margin-top: 48px; }
.app article button { width: 100%; border-radius: 16px; overflow: hidden; border: 1px solid var(--linha); cursor: zoom-in; }
.app article img { width: 100%; aspect-ratio: 16/9; object-fit: cover; }

.app .certs button { width: 100%; text-align: left; padding: 14px 0; border-bottom: 1px solid var(--linha); }
.certs span, .contatos span span { display: block; font-size: .9rem; }

.app .contatos { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
.app .contatos a { display: flex; align-items: center; gap: 14px; padding: 16px; background: var(--cartao); border: 1px solid var(--linha); border-radius: 16px; text-decoration: none; }
.app .contatos a:hover { border-color: var(--laranja); }
.contatos strong { color: var(--texto); }

.app .overlay { position: fixed; inset: 0; z-index: 10; display: grid; place-items: center; padding: 16px; background: rgba(0,0,0,.92); cursor: zoom-out; }
.overlay img { max-height: 90vh; }

section { text-align: center; }
.trilha, .certs, article, .contatos { text-align: left; }
.app .foto-sobre { max-width: 320px; height: 400px; margin: 24px auto 0; }
.app .estudo { display: grid; gap: 12px; }
.estudo li { padding: 4px 20px 18px; background: var(--cartao); border: 1px solid var(--linha); border-radius: 16px; }
.app .roadmap { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.roadmap li { padding: 8px 18px; border: 1px solid var(--linha); border-radius: 99px; background: var(--cartao); }
.app article { padding: 12px 12px 20px; background: var(--cartao); border: 1px solid var(--linha); border-radius: 24px; }
.app footer { text-align: center; padding: 0 0 32px; }

/* Carrossel: sai da coluna estreita para ganhar largura */
.app .carrossel { width: min(1080px, calc(100vw - 40px)); margin: 24px 0 0 50%; transform: translateX(-50%); display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 16px; text-align: left; }
.destaque { position: relative; min-height: 440px; overflow: hidden; border-radius: 16px; border: 1px solid var(--linha); background: #0b0807; color: #fff; }
.legenda { position: absolute; inset: auto 0 0; padding: 90px 22px 18px; background: linear-gradient(transparent, rgba(0,0,0,.85) 40%, #000); }
.app .legenda h3 { margin: 0 0 6px; }
.legenda .tecs { font-size: .8rem; color: #cbbdb3; }
.app .acoes { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.app .acoes a, .app .acoes button { padding: 6px 14px; font-size: .85rem; color: #fff; text-decoration: none; border: 1px solid rgba(255,255,255,.35); border-radius: 8px; background: rgba(0,0,0,.5); }
.app .acoes > :hover { border-color: #c99357; }
.app .seta { position: absolute; top: 34%; z-index: 1; width: 40px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.65); color: #fff; font-size: 1.6rem; line-height: 1; }
.seta.esq { left: 12px; }
.seta.dir { right: 12px; }
.lado { display: grid; grid-template-rows: 1fr 1fr; gap: 16px; }
.app .mini { display: flex; flex-direction: column; gap: 8px; text-align: left; font-weight: 600; font-size: .85rem; }
.app .mini img { width: 100%; height: 180px; flex: 1; object-fit: cover; border-radius: 12px; border: 1px solid var(--linha); transition: transform .3s; }
.app .mini:hover img { transform: translateY(-4px); }
.pontos { grid-column: 1 / -1; display: flex; justify-content: center; gap: 8px; }
.app .pontos button { width: 10px; height: 10px; border-radius: 99px; background: var(--suave); opacity: .5; transition: width .3s; }
.app .pontos button[aria-current='true'] { width: 28px; background: var(--laranja); opacity: 1; }
@media (max-width: 760px) {
  .app .carrossel { grid-template-columns: 1fr; }
  .lado { display: none; }
  .destaque { min-height: 480px; }
  .app .seta { top: 22%; }
}

/* Animações do carrossel */
@keyframes subir { from { opacity: 0; transform: translateY(16px); } }
.legenda > * { animation: subir .5s ease both; }
.legenda > :nth-child(2) { animation-delay: .08s; }
.legenda > :nth-child(3) { animation-delay: .16s; }
.app .legenda > :nth-child(4) { animation-delay: .24s; }
.mini { animation: subir .5s ease both; }
.mini + .mini { animation-delay: .12s; }
.app .seta { transition: transform .25s, background-color .25s; }
.app .seta:hover { transform: scale(1.15); background: #9a7040; }
.app .pontos button { position: relative; overflow: hidden; }
.app .pontos button[aria-current='true'] { background: rgba(201,147,87,.3); }
.progresso { position: absolute; inset: 0; background: var(--laranja); transform-origin: left; animation: encher 6s linear both; }
@keyframes encher { from { transform: scaleX(0); } }
.carrossel:hover .progresso, .carrossel:has(:focus-visible) .progresso { animation-play-state: paused; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .app *, .hero { animation: none !important; transition: none !important; }
  .revela { opacity: 1; translate: 0 0; }
}
/* Transição entre os slides */
.app .destaque > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .8s ease, transform .9s cubic-bezier(.65,0,.35,1); }
.app .destaque > img.antes { transform: translateX(-100%); }
.app .destaque > img.depois { transform: translateX(100%); }
.app .destaque > img.ativa { opacity: 1; transform: none; }
.legenda { z-index: 1; }

/* Com movimento reduzido no sistema, só esmaece */
@media (prefers-reduced-motion: reduce) {
  .app .destaque > img { transform: none !important; transition: opacity .6s ease !important; }
}
/* Sobre mim: texto à esquerda, foto à direita */
.app .sobre { width: min(1080px, calc(100vw - 40px)); margin-left: 50%; transform: translateX(-50%); display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: clamp(32px, 7vw, 120px); align-items: start; text-align: left; }
.app .sobre p { margin-bottom: 24px; }
.app .sobre mark { background: none; color: var(--laranja); }
.app .sobre .foto-sobre { width: 100%; max-width: 300px; height: auto; aspect-ratio: 5/6; margin: 12px 0 0; border-radius: 10px; }
@media (max-width: 760px) {
  .app .sobre { grid-template-columns: 1fr; gap: 8px; }
  .app .sobre .foto-sobre { justify-self: center; }
}
/* Menu desce ao abrir */
.app nav { animation: descer .7s ease both; }
@keyframes descer { from { opacity: 0; translate: 0 -24px; } }
.app nav a { background: linear-gradient(var(--laranja), var(--laranja)) center 100% / 0 2px no-repeat; transition: background-size .3s, color .3s; }
.app nav a:hover { background-size: 70% 2px; }
.app nav button { transition: rotate .4s, scale .25s; }
.app nav button:hover { rotate: 30deg; scale: 1.2; }

/* Abertura em sequência */
.hero > p, .hero > h1, .hero > .botao { animation: subir .6s ease backwards; }
.hero > p:nth-of-type(2) { animation-delay: .12s; }
.hero > p:nth-of-type(3) { animation-delay: .24s; }
.hero > p:nth-of-type(n+4) { animation-delay: .36s; }
.hero > .botao { animation-delay: .48s; }

/* Sobre: texto vem da esquerda, foto da direita */
.app .sobre p.revela { translate: -40px 0; }
.app .sobre .foto-sobre.revela { translate: 60px 0; }
.app .sobre p.revela.visivel, .app .sobre .foto-sobre.revela.visivel { translate: 0 0; }
.sobre p:nth-of-type(2) { transition-delay: .1s; }
.sobre p:nth-of-type(3) { transition-delay: .2s; }
.sobre p:nth-of-type(4) { transition-delay: .3s; }

/* Marcadores da trajetória giram ao aparecer */
.trilha li::before { transition: rotate .7s .2s, scale .7s .2s cubic-bezier(.3,1.6,.5,1); }
.trilha li.revela:not(.visivel)::before { scale: 0; rotate: -180deg; }

/* Imagem ampliada */
.app .overlay { animation: aparecer .3s ease both; }
.overlay img { animation: ampliar .4s cubic-bezier(.2,.7,.2,1) both; }
@keyframes aparecer { from { opacity: 0; } }
@keyframes ampliar { from { scale: .85; } }

/* Barra de leitura no topo */
@supports (animation-timeline: scroll()) {
  .app::before { content: ''; position: fixed; inset: 0 0 auto; height: 3px; z-index: 8; background: var(--laranja); transform-origin: left; animation: ler linear both; animation-timeline: scroll(); }
}
@keyframes ler { from { transform: scaleX(0); } }

@media (prefers-reduced-motion: reduce) {
  .app::before { display: none; }
  .app .sobre p.revela, .app .sobre .foto-sobre.revela { translate: 0 0; }
  .trilha li.revela:not(.visivel)::before { scale: 1; rotate: 12deg; }
}
/* Nome em uma linha, com fade in e fade out contínuo */
.app h1 { font-size: clamp(2rem, 8.5vw, 4.2rem); white-space: nowrap; }
.app h1 > span:first-child { animation: pulsar 4s ease-in-out 3s infinite; }
@keyframes pulsar { 50% { opacity: .2; } }

/* Texto do projeto: fade out ao sair, fade in ao entrar */
.legenda > * { transition: opacity .35s ease; }
.app .legenda.saindo > * { animation: none; opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .app .legenda > * { transition: opacity .35s ease !important; }
}

/* Enquadramento da foto do Sobre mim */
.app .sobre .foto-sobre { object-position: center 75%; }

/* Ícone do café */
.app .cafe { display: inline; color: var(--laranja); vertical-align: -3px; font-size: 1.2em; }

/* Celulares pequenos */
.app { overflow-x: clip; }
@media (max-width: 400px) {
  .app nav { gap: 0; padding: 5px; }
  .app nav a { padding: 4px 6px; font-size: .8rem; }
}

/* Grupos com 5 ou mais itens: três por fileira */
.app .stack:has(li:nth-child(5)) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 420px) {
  .app .stack:has(li:nth-child(5)) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* Cards com tecnologias e acesso precisam de mais altura no celular */
@media (max-width: 760px) {
  .destaque { min-height: 580px; }
}
`;