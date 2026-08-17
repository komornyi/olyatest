import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import './styles.css';

const A='/assets/';
const ease=[.22,1,.36,1];
const reveal={hidden:{opacity:0,y:50},show:{opacity:1,y:0,transition:{duration:1.05,ease}}};

function Mark(){return <svg className="mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2l3.8 14.2L39 7l-7.2 12.4L46 18l-13.4 6L46 30l-14.2-1.4L39 41l-11.2-9.2L24 46l-3.8-14.2L9 41l7.2-12.4L2 30l13.4-6L2 18l14.2 1.4L9 7l11.2 9.2L24 2z"/></svg>}

function Header(){return <motion.header initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.2}}><a className="brand" href="#top">ODESA <span>PRESTIGE</span></a><div className="edition">WINE MASTERS<br/>EDITION</div><a className="menu" href="#collection">THE COLLECTION</a></motion.header>}

function Hero(){const reduce=useReducedMotion(); const {scrollYProgress}=useScroll(); const y=useTransform(scrollYProgress,[0,.22],[0,150]); return <section className="hero" id="top"><motion.img style={reduce?{}:{y}} className="hero-image" src={`${A}odesa-01.webp`} alt="Odesa Prestige wine among dark coastal rocks"/><div className="shade"/><motion.div className="hero-copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.16}}}}><motion.p variants={reveal} className="kicker">ODESSA WINERY ARTISTS · 2024</motion.p><motion.h1 variants={reveal}>PRESTIGE<br/><em>of Odesa</em></motion.h1><motion.div variants={reveal} className="hero-bottom"><Mark/><p>Limited wine collection shaped by the sea,<br/>the city and the hands of its masters.</p></motion.div></motion.div><div className="scroll">SCROLL TO DISCOVER <span>↓</span></div></section>}

function Intro(){return <motion.section className="intro" initial="hidden" whileInView="show" viewport={{once:true,amount:.25}} variants={{show:{transition:{staggerChildren:.14}}}}><motion.p variants={reveal} className="label">01 — THE STORY</motion.p><motion.h2 variants={reveal}>A portrait of Odesa,<br/><span>drawn in wine.</span></motion.h2><motion.div variants={reveal} className="intro-grid"><p>Odesa Prestige is a collection dedicated to the city’s masters — people whose vision, character and craft continue to shape its cultural identity.</p><p>The label brings architecture, the port, the sea and the city’s unmistakable imagination together in one intricate composition.</p></motion.div></motion.section>}

function ImagePanel({n,align='center',dark=false}){return <motion.figure className={`image-panel ${dark?'dark':''}`} initial={{clipPath:'inset(0 0 100% 0)'}} whileInView={{clipPath:'inset(0 0 0% 0)'}} viewport={{once:true,amount:.15}} transition={{duration:1.15,ease}}><motion.img src={`${A}odesa-${String(n).padStart(2,'0')}.webp`} alt="Odesa Prestige brand detail" initial={{scale:1.08}} whileInView={{scale:1}} viewport={{once:true}} transition={{duration:1.5,ease}} style={{objectPosition:align}}/></motion.figure>}

function Craft(){return <><section className="split"><div className="split-copy"><span className="label">02 — THE CRAFT</span><h2>City stories,<br/>etched in detail.</h2><p>Every bottle carries an illustrated microcosm. Monumental arches become waves; ships, lighthouses and rooftops flow into one continuous story.</p><div className="spec"><span>FINE-LINE ILLUSTRATION</span><span>GOLD FOIL DETAILS</span><span>TEXTURED PAPER</span></div></div><ImagePanel n={3}/></section><ImagePanel n={2}/></>}

const wines=[['CHARDONNAY','WHITE DRY WINE','odesa-04.webp','#1f6d49'],['CABERNET SAUVIGNON','RED DRY WINE','odesa-05.webp','#7f1839'],['ODESA BLACK','RED DRY WINE','odesa-06.webp','#342872']];
function Collection(){return <section id="collection" className="collection"><div className="collection-head"><span className="label">03 — THE COLLECTION</span><h2>Three characters.<br/><i>One Odesa.</i></h2></div>{wines.map((w,i)=><motion.article className="wine" key={w[0]} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={reveal}><div className="wine-index">0{i+1}</div><div><h3>{w[0]}</h3><p>{w[1]}</p></div><div className="wine-line"/><div className="wine-chip" style={{background:w[3]}}/></motion.article>)}<ImagePanel n={9}/></section>}

function Finale(){return <><section className="filmstrip"><ImagePanel n={7}/><ImagePanel n={8}/></section><section className="closing"><motion.div initial="hidden" whileInView="show" viewport={{once:true,amount:.4}} variants={reveal}><Mark/><p className="label">ODESA · WINE MASTERS EDITION</p><h2>Made by the city.<br/><em>Remembered by taste.</em></h2></motion.div><ImagePanel n={10}/></section><footer><div className="brand">ODESA <span>PRESTIGE</span></div><p>WINE MASTERS EDITION · 2024</p><p>CONCEPT PREVIEW — OLYATEST</p></footer></>}

function App(){return <main><Header/><Hero/><Intro/><Craft/><Collection/><Finale/></main>}
createRoot(document.getElementById('root')).render(<App/>);
