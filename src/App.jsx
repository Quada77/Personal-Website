import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Mail,
  MapPin,
  Palette,
  Phone,
  Sparkles,
} from 'lucide-react';
import EnergyScene from './EnergyScene.jsx';

gsap.registerPlugin(ScrollTrigger);

const profile = {
  name: '\u4e93\u5bbe',
  romanName: 'QI BIN',
  email: '3342202033@qq.com',
  phone: '17355826417',
  city: '\u4e0a\u6d77',
  status: '\u5e94\u5c4a\u6bd5\u4e1a\u751f',
  role: 'AI\u8bbe\u8ba1\u5e08 / \u89c6\u89c9\u8bbe\u8ba1\u5e08 / Vibe Coding \u5b9e\u8df5\u8005',
};

const chapters = [
  { id: 'identity', label: '\u8eab\u4efd' },
  { id: 'experience', label: '\u7ecf\u5386' },
  { id: 'workflow', label: 'AI\u5de5\u4f5c\u6d41' },
  { id: 'works', label: '\u7cbe\u9009\u9879\u76ee' },
  { id: 'contact', label: '\u8054\u7cfb' },
];

const metrics = [
  { value: '15%', label: '\u8fd0\u8425\u6210\u672c\u4f18\u5316' },
  { value: '20%', label: '\u53c2\u4e0e\u7387\u63d0\u5347' },
  { value: '<5ms', label: '\u6a21\u62df\u5ef6\u8fdf\u76ee\u6807' },
  { value: '80\u4e07', label: '\u9879\u76ee\u9884\u7b97\u63a7\u5236' },
];

const experience = [
  {
    time: '2022 - 2026',
    title: '\u4e0a\u6d77\u5efa\u6865\u5b66\u9662',
    tag: '\u7f51\u7edc\u5de5\u7a0b / \u672c\u79d1\u6bd5\u4e1a',
    text: '\u672c\u79d1\u9636\u6bb5\u5efa\u7acb\u4e86\u7cfb\u7edf\u3001\u6570\u636e\u5e93\u3001Web \u5e94\u7528\u3001\u7f51\u7edc\u90e8\u7f72\u4e0e\u8fd0\u7ef4\u903b\u8f91\u7684\u57fa\u7840\u7406\u89e3\u3002',
  },
  {
    time: '2024.07 - 2024.10',
    title: '\u9152\u5e97\u8fd0\u8425\u5b9e\u4e60',
    tag: '\u8d22\u52a1 / \u6570\u636e / \u53ef\u89c6\u5316\u6c47\u62a5',
    text: '\u53c2\u4e0e\u6708\u5ea6\u3001\u5b63\u5ea6\u8d22\u52a1\u62a5\u8868\u6574\u7406\u4e0e\u53ef\u89c6\u5316\u6c47\u62a5\uff0c\u5e76\u901a\u8fc7\u7ed3\u6784\u5316\u5206\u6790\u534f\u52a9\u4f18\u5316\u8fd0\u8425\u6210\u672c\u3002',
  },
  {
    time: 'Project',
    title: '\u6821\u56ed 5G \u7f51\u7edc\u4f18\u5316\u4e0e\u7efc\u5408\u5e03\u7ebf\u8bbe\u8ba1',
    tag: '\u7cfb\u7edf\u8bbe\u8ba1 / \u4fe1\u606f\u7ed3\u6784',
    text: '\u8d1f\u8d23\u62d3\u6251\u6a21\u62df\u3001\u6027\u80fd\u9a8c\u8bc1\u3001\u5e03\u7ebf\u89c4\u5212\u3001\u8bbe\u5907\u6570\u91cf\u6838\u7b97\u3001\u6210\u672c\u8fb9\u754c\u548c\u9a8c\u6536\u6807\u51c6\u5236\u5b9a\u3002',
  },
];

const workflow = [
  {
    icon: BrainCircuit,
    title: 'AI \u65b9\u5411\u63a2\u7d22',
    text: '\u4f7f\u7528 AI \u5de5\u5177\u63a2\u7d22\u60c5\u7eea\u677f\u3001\u53c2\u8003\u56fe\u3001\u7528\u6237\u753b\u50cf\u3001\u8425\u9500\u6982\u5ff5\u548c\u89c6\u89c9\u8def\u7ebf\uff0c\u518d\u6536\u655b\u6210\u8bbe\u8ba1\u7cfb\u7edf\u3002',
  },
  {
    icon: Code2,
    title: 'Vibe Coding \u539f\u578b',
    text: '\u7528\u81ea\u7136\u8bed\u8a00\u3001\u7ec4\u4ef6\u903b\u8f91\u548c\u524d\u7aef\u57fa\u7840\uff0c\u628a\u7c97\u7565\u521b\u610f\u5feb\u901f\u8f6c\u6210\u53ef\u4ea4\u4e92\u7684 React \u9875\u9762\u3002',
  },
  {
    icon: Palette,
    title: '\u54c1\u724c\u89c6\u89c9\u7cfb\u7edf',
    text: '\u5c06\u5b57\u4f53\u3001\u8272\u5f69\u3001\u52a8\u6548\u3001\u7248\u5f0f\u3001\u56fe\u50cf\u548c\u8bed\u6c14\u7ec4\u7ec7\u6210\u514b\u5236\u4f46\u6709\u8bb0\u5fc6\u70b9\u7684\u54c1\u724c\u8bed\u8a00\u3002',
  },
  {
    icon: Sparkles,
    title: '\u6280\u672f\u5ba1\u7f8e',
    text: '\u7528\u5de5\u7a0b\u80cc\u666f\u7406\u89e3\u9650\u5236\u3001\u6570\u636e\u3001\u6027\u80fd\u548c\u771f\u5b9e\u8fd0\u884c\u73af\u5883\uff0c\u8ba9\u8bbe\u8ba1\u4e0d\u53ea\u505c\u7559\u5728\u9759\u6001\u56fe\u3002',
  },
];

const projects = [
  {
    number: '01',
    title: 'AI \u54c1\u724c\u754c\u9762',
    type: '\u89c6\u89c9\u7cfb\u7edf / \u751f\u6210\u5f0f\u65b9\u5411',
    text: '\u9762\u5411 AI \u539f\u751f\u54c1\u724c\u8868\u8fbe\u7684\u4f5c\u54c1\u96c6\u65b9\u5411\uff0c\u7ed3\u5408\u63d0\u793a\u8bcd\u63a2\u7d22\u3001\u754c\u9762\u6784\u56fe\u548c\u52a8\u6001\u6c1b\u56f4\u3002',
  },
  {
    number: '02',
    title: '\u6570\u636e\u80fd\u91cf\u4eea\u8868\u76d8',
    type: '\u4fe1\u606f\u8bbe\u8ba1 / \u8fd0\u8425\u6570\u636e',
    text: '\u628a\u6210\u672c\u3001\u53c2\u4e0e\u7387\u3001\u7f51\u7edc\u548c\u9879\u76ee\u6307\u6807\u8f6c\u5316\u6210\u66f4\u6613\u8bfb\u7684\u51b3\u7b56\u754c\u9762\u3002',
  },
  {
    number: '03',
    title: 'Vibe Coding \u5b9e\u9a8c\u5ba4',
    type: '\u4ea4\u4e92\u539f\u578b / React',
    text: '\u8ba9\u60f3\u6cd5\u5feb\u901f\u53d8\u6210\u5e03\u5c40\u3001\u4ea4\u4e92\u548c\u53ef\u5206\u4eab\u7f51\u9875\u539f\u578b\uff0c\u800c\u4e0d\u4ec5\u662f\u9759\u6001\u8bbe\u8ba1\u7a3f\u3002',
  },
];

function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.1,
    });

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);
}

function useRevealMotion() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        ScrollTrigger.create({
          trigger: element,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            gsap.fromTo(
              element,
              { autoAlpha: 0, y: 42, filter: 'blur(16px)' },
              {
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 1.15,
                ease: 'power3.out',
              },
            );
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}

function Header() {
  return (
    <header className="air-header">
      <a className="brand-mark" href="#hero" aria-label="Back to top">
        {profile.romanName}
      </a>
      <nav aria-label="Portfolio sections">
        {chapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`}>
            {chapter.label}
          </a>
        ))}
      </nav>
      <a className="cube-button header-button" href={`mailto:${profile.email}`}>
        <span>联系我</span>
        <ArrowUpRight size={16} />
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="air-section hero-air" id="hero">
      <div className="hero-copy" data-reveal>
        <p className="chapter-label">00 / {profile.status}</p>
        <h1 className="cn-hero-title">
          唤醒
          <br />
          设计
          <br />
          智能
        </h1>
        <p className="hero-kicker">
          我用 AI 工作流、视觉系统与 vibe coding，把品牌想法变成可被打开、测试和迭代的数字体验。
        </p>
      </div>

      <div className="side-note side-note-left" data-reveal>
        <span>视觉系统</span>
        <span>已创建</span>
      </div>
      <div className="side-note side-note-right" data-reveal>
        <span>AI原生</span>
        <span>工作流</span>
      </div>

      <div className="hero-bottom" data-reveal>
        <a className="cube-button hero-action" href="#identity">
          <span>探索简历</span>
          <ArrowDown size={16} />
        </a>
        <p>{profile.role}</p>
      </div>
    </section>
  );
}

function Identity() {
  return (
    <section className="air-section chapter identity" id="identity">
      <div className="chapter-grid">
        <div className="chapter-index" data-reveal>
          <span>01</span>
          <p>身份 / 设计师档案</p>
        </div>
        <div className="chapter-content" data-reveal>
          <p className="chapter-label">Identity</p>
          <h2>
            亓宾把 AI 好奇心转化为可落地的品牌数字体验。
          </h2>
          <p>
            我是网络工程背景的应届毕业生，正在将自己塑造成视觉设计师、AI 设计师和品牌设计师。我的优势是同时理解视觉审美、AI 工具链和 vibe coding，可以把想法快速做成可运行的网页原型。
          </p>

          <div className="identity-panel">
            <div className="portrait-card">
              <img src="/avatar.png" alt="Qi Bin portrait" />
              <div>
                <strong>{profile.name}</strong>
                <span>{profile.status}</span>
              </div>
            </div>
            <div className="contact-stack">
              <a href={`tel:${profile.phone}`}>
                <Phone size={16} />
                {profile.phone}
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>
              <span>
                <MapPin size={16} />
                {profile.city}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="air-section chapter experience" id="experience">
      <div className="chapter-grid">
        <div className="chapter-index" data-reveal>
          <span>02</span>
          <p>经历 / 系统思维</p>
        </div>
        <div className="chapter-content" data-reveal>
          <p className="chapter-label">Experience</p>
          <h2>技术背景，会成为设计优势。</h2>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.title}>
                <time>{item.time}</time>
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="air-section chapter workflow" id="workflow">
      <div className="chapter-grid">
        <div className="chapter-index" data-reveal>
          <span>03</span>
          <p>AI / Vibe Coding / 落地</p>
        </div>
        <div className="chapter-content" data-reveal>
          <p className="chapter-label">Workflow</p>
          <h2>从感觉到提示词，从提示词到可运行原型。</h2>
          <div className="workflow-grid">
            {workflow.map(({ icon: Icon, title, text }) => (
              <article className="glass-card" key={title}>
                <Icon size={24} strokeWidth={1.55} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Works() {
  return (
    <section className="air-section chapter works" id="works">
      <div className="chapter-heading" data-reveal>
        <p className="chapter-label">Selected Works</p>
        <h2>项目方向，后续可替换真实作品截图。</h2>
      </div>

      <div className="work-list" data-reveal>
        {projects.map((project) => (
          <article className="work-card" key={project.number}>
            <div className="work-media">
              <span>{project.number}</span>
              <div className="orbital-line" />
            </div>
            <div className="work-body">
              <p>{project.type}</p>
              <h3>{project.title}</h3>
              <span>{project.text}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metric-band" aria-label="Portfolio metrics">
      {metrics.map((metric) => (
        <div className="metric-item" key={metric.label} data-reveal>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <section className="air-section contact-air" id="contact">
      <div className="contact-core" data-reveal>
        <p className="chapter-label">Contact</p>
        <h2>让下一个设计想法，变成真正能打开的作品。</h2>
        <p>
          正在寻找视觉设计、AI 设计、品牌设计和初级创意技术相关机会。
        </p>
        <div className="contact-actions">
          <a className="cube-button primary" href={`mailto:${profile.email}`}>
            <Mail size={17} />
            <span>{profile.email}</span>
          </a>
          <a className="cube-button" href={`tel:${profile.phone}`}>
            <Phone size={17} />
            <span>{profile.phone}</span>
          </a>
        </div>
      </div>
      <div className="footer-logo">{profile.romanName}</div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  useRevealMotion();

  return (
    <main className="air-site">
      <EnergyScene />
      <div className="vignette-layer" aria-hidden="true" />
      <Header />
      <Hero />
      <Identity />
      <Metrics />
      <Experience />
      <Workflow />
      <Works />
      <Contact />
    </main>
  );
}
