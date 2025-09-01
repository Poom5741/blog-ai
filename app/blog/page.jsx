"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Script from "next/script";

export default function BlogDashboardPage() {
  const appData = useMemo(
    () => ({
      uiText: {
        header: { th: "🚀 OpenRouter Dashboard", en: "🚀 OpenRouter Dashboard" },
        mainTitle: { th: "สรุปภาพรวมโมเดล AI และเครื่องมือ", en: "Overview of AI Models & Tools" },
        mainSubtitle: {
          th:
            "แพลตฟอร์มนี้รวบรวม AI และเครื่องมือสำหรับนักพัฒนาไว้มากมาย แอปนี้จะช่วยให้คุณสำรวจและค้นหาตัวเลือกที่ดีที่สุดสำหรับโปรเจกต์ของคุณ",
          en:
            "This platform gathers many AI and developer tools. This app will help you explore and find the best options for your project.",
        },
        myStackTitle: { th: "Stack ปัจจุบันของฉัน", en: "My Current Stack" },
        modelSectionTitle: { th: "เปรียบเทียบโมเดล AI", en: "Compare AI Models" },
        toolSectionTitle: { th: "เปรียบเทียบเครื่องมือสำหรับนักพัฒนา", en: "Compare Developer Tools" },
        rankingSectionTitle: { th: "ตารางจัดอันดับเชิงลึก", en: "In-Depth Ranking Chart" },
        recommendedModel: { th: "โมเดลที่แนะนำ", en: "Recommended Model" },
        recommendedTool: { th: "เครื่องมือที่แนะนำ", en: "Recommended Tool" },
        recModelDesc: {
          th: '"ที่สุดสำหรับการเขียนโค้ด สร้างโค้ดที่ซับซ้อนและตรงตามความต้องการได้ดีเยี่ยม"',
          en: '"The best for coding, creating complex and accurate code excellently."',
        },
        recToolDesc: {
          th: '"เครื่องมือที่ดีที่สุดสำหรับผมตอนนี้ ไม่เจอปัญหา Loop และทำงานลื่นไหลสุดๆ"',
          en: '"The best tool for me right now. No loop issues and works incredibly smoothly."',
        },
        footer: { th: "Interactive Dashboard สร้างโดย Gemini", en: "Interactive Dashboard created by Gemini." },
      },
      filterLabels: {
        all: { th: "ทั้งหมด", en: "All" },
        coding: { th: "เขียนโค้ด", en: "Coding" },
        agentic: { th: "Agentic", en: "Agentic" },
        fast: { th: "ความเร็วสูง", en: "Fast" },
        vscode: { th: "VS Code", en: "VS Code" },
        cli: { th: "CLI", en: "CLI" },
        customizable: { th: "ปรับแต่งได้", en: "Customizable" },
        beta: { th: "Beta", en: "Beta" },
      },
      models: [
        {
          id: "qwen",
          name: { th: "Qwen-3-Coder", en: "Qwen-3-Coder" },
          by: { th: "Alibaba", en: "Alibaba" },
          tags: ["coding", "agentic"],
          desc: {
            th:
              "โมเดล 480B พารามิเตอร์ที่ออกแบบมาเพื่อการเขียนโค้ดโดยเฉพาะ เน้นงาน agent, การใช้เครื่องมือ และการให้เหตุผลกับโค้ดในบริบทขนาดยาว",
            en:
              "A 480B parameter model designed specifically for coding, focusing on agent tasks, tool use, and long-context reasoning over code.",
          },
          ratings: [4, 3, 4, 5, 3],
        },
        {
          id: "kimi",
          name: { th: "Kimi-K2", en: "Kimi-K2" },
          by: { th: "Moonshot AI", en: "Moonshot AI" },
          tags: ["coding", "agentic"],
          desc: {
            th:
              "โมเดล MoE 1T พารามิเตอร์ ปรับให้เหมาะกับความสามารถแบบ agentic, การใช้เครื่องมือขั้นสูง, การให้เหตุผล และการสังเคราะห์โค้ด",
            en:
              "A 1T parameter MoE model optimized for agentic capabilities, advanced tool use, reasoning, and code synthesis.",
          },
          ratings: [3, 3, 3, 4, 3],
        },
        {
          id: "glm45",
          name: { th: "GLM-4.5", en: "GLM-4.5" },
          by: { th: "Z.ai", en: "Z.ai" },
          tags: ["coding", "agentic"],
          desc: {
            th:
              "โมเดลเรือธง 355B พารามิเตอร์สำหรับสร้าง agent อัจฉริยะ โดดเด่นในการให้เหตุผล, เขียนโค้ด และมีโหมดการทำงานแบบไฮบริด",
            en:
              "A 355B parameter flagship model for creating intelligent agents, excelling in reasoning, coding, and featuring a hybrid operation mode.",
          },
          ratings: [5, 4, 5, 5, 4],
        },
        {
          id: "glm45air",
          name: { th: "GLM-4.5-Air", en: "GLM-4.5-Air" },
          by: { th: "Z.ai", en: "Z.ai" },
          tags: ["coding", "fast"],
          desc: {
            th:
              "โมเดล 106B พารามิเตอร์ที่เบาลง เน้นความเร็วและประสิทธิภาพสูง เหมาะสำหรับงานเรียลไทม์",
            en:
              "A lighter 106B parameter model focusing on high speed and efficiency, ideal for real-time tasks.",
          },
          ratings: [4, 4, 3, 3, 5],
        },
        {
          id: "horizontal",
          name: { th: "Horizontal-Beta", en: "Horizontal-Beta" },
          by: { th: "OpenRouter", en: "OpenRouter" },
          tags: ["beta"],
          desc: {
            th:
              "โมเดลใหม่ 220B โทเค็นของ OpenRouter เอง ยังอยู่ในช่วง Beta และกำลังพัฒนาอย่างต่อเนื่อง",
            en:
              "A new 220B token model from OpenRouter itself, still in Beta and under continuous development.",
          },
          ratings: [1, 1, 1, 1, 0],
        },
        {
          id: "oss120b",
          name: { th: "OSS 120B", en: "OSS 120B" },
          by: { th: "OpenAI", en: "OpenAI" },
          tags: ["coding", "agentic"],
          desc: {
            th:
              "โมเดล open-weight 117B พารามิเตอร์สำหรับงาน Production ที่รันบน H100 GPU ตัวเดียวได้",
            en:
              "A 117B parameter open-weight model for production tasks that can run on a single H100 GPU.",
          },
          ratings: [2, 2, 3, 3, 3],
        },
      ],
      tools: [
        {
          id: "kilo",
          name: { th: "Kilo Code", en: "Kilo Code" },
          by: { th: "VS Code Extension", en: "VS Code Extension" },
          tags: ["vscode", "customizable"],
          desc: {
            th:
              "ส่วนเสริม VS Code แบบ open-source ที่รวมความสามารถของ AI coding tools ที่ดีที่สุดเข้าไว้ด้วยกัน ปรับแต่งได้สูงและมีโหมดการทำงานหลากหลาย",
            en:
              "An open-source VS Code extension that bundles the best AI coding tools, highly customizable with various operation modes.",
          },
          ratings: [5, 5, 5, 5, 5],
        },
        {
          id: "codex",
          name: { th: "ChatGPT Codex", en: "ChatGPT Codex" },
          by: { th: "เครื่องมือส่วนตัว", en: "My Stack" },
          tags: ["coding"],
          desc: {
            th:
              "โมเดล AI สำหรับการเขียนโค้ดโดยเฉพาะ ช่วยสร้างโค้ด, แก้บั๊ก, และให้คำแนะนำในการพัฒนา",
            en:
              "An AI model specialized in coding, assisting with code generation, debugging, and providing development suggestions.",
          },
          ratings: [5, 4, 3, 5, 4],
          isMyStack: true,
        },
        {
          id: "trae",
          name: { th: "trae.ai", en: "trae.ai" },
          by: { th: "เครื่องมือส่วนตัว", en: "My Stack" },
          tags: ["agentic", "customizable"],
          desc: {
            th:
              "เครื่องมือช่วยพัฒนาและดีบัก AI agent ทำให้เห็นภาพรวมการทำงานและแก้ไขปัญหาได้ง่ายขึ้น",
            en:
              "A tool for developing and debugging AI agents, providing visibility into their operations and simplifying troubleshooting.",
          },
          ratings: [4, 4, 5, 4, 3],
          isMyStack: true,
        },
        {
          id: "roo",
          name: { th: "Roo Code", en: "Roo Code" },
          by: { th: "VS Code Extension", en: "VS Code Extension" },
          tags: ["vscode", "customizable"],
          desc: {
            th:
              "ส่วนเสริม VS Code ที่ให้ผู้ใช้สามารถนำ API key ของตนเองมาใช้ได้ ทำให้ควบคุมค่าใช้จ่ายได้เต็มที่ รองรับโมเดลหลากหลาย",
            en:
              "A VS Code extension that allows users to use their own API key, providing full control over costs and supporting various models.",
          },
          ratings: [3, 4, 3, 4, 3],
        },
        {
          id: "cline",
          name: { th: "Cline", en: "Cline" },
          by: { th: "AI Coding Agent", en: "AI Coding Agent" },
          tags: ["agentic"],
          desc: {
            th:
              "AI coding agent ที่ทำงานโดยตรงภายใน environment ของคุณ สามารถแก้ไขไฟล์, รันคำสั่ง และเชื่อมต่อบริการภายนอกได้",
            en:
              "An AI coding agent that works directly within your environment, capable of editing files, running commands, and connecting to external services.",
          },
          ratings: [4, 2, 4, 4, 3],
        },
        {
          id: "crush",
          name: { th: "Crush from Charm", en: "Crush from Charm" },
          by: { th: "CLI AI Coder", en: "CLI AI Coder" },
          tags: ["cli", "fast"],
          desc: {
            th:
              "เครื่องมือ AI coding agent ที่ทำงานผ่าน CLI สร้างด้วย Go ทำให้รวดเร็วและตอบสนองได้ดีเยี่ยม รองรับหลายโมเดลและใช้ LSP",
            en:
              "A CLI-based AI coding agent built with Go for excellent speed and responsiveness, supporting multiple models and LSP.",
          },
          ratings: [4, 3, 3, 4, 5],
        },
      ],
      ratingLabels: [
        { th: "ประสิทธิภาพรวม", en: "Overall Performance" },
        { th: "ความง่ายในการใช้งาน", en: "Ease of Use" },
        { th: "ความเหมาะสมกับงาน Agentic", en: "Agentic Suitability" },
        { th: "ความสามารถในการเขียนโค้ด", en: "Coding Ability" },
        { th: "ความเร็ว/ความยืดหยุ่น", en: "Speed/Flexibility" },
      ],
    }),
    []
  );

  const [lang, setLang] = useState("th");
  const [modelFilter, setModelFilter] = useState("all");
  const [toolFilter, setToolFilter] = useState("all");
  const [selected, setSelected] = useState("tool-kilo");
  const [chartReady, setChartReady] = useState(false);

  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const uniqueTags = (items) => {
    const tags = new Set();
    items.forEach((i) => i.tags.forEach((t) => tags.add(t)));
    const obj = {};
    Array.from(tags).forEach((t) => {
      if (appData.filterLabels[t]) obj[t] = appData.filterLabels[t];
    });
    return obj;
  };

  const modelTags = useMemo(() => uniqueTags(appData.models), [appData]);
  const toolTags = useMemo(() => uniqueTags(appData.tools), [appData]);

  const filteredModels = useMemo(() => {
    if (modelFilter === "all") return appData.models;
    return appData.models.filter((m) => m.tags.includes(modelFilter));
  }, [appData.models, modelFilter]);

  const filteredTools = useMemo(() => {
    if (toolFilter === "all") return appData.tools;
    return appData.tools.filter((t) => t.tags.includes(toolFilter));
  }, [appData.tools, toolFilter]);

  const myStack = useMemo(() => appData.tools.filter((t) => t.isMyStack), [appData.tools]);

  const rankingOptions = useMemo(() => {
    return [
      ...appData.models.map((m) => ({ value: `model-${m.id}`, label: m.name[lang] })),
      ...appData.tools.map((t) => ({ value: `tool-${t.id}`, label: t.name[lang] })),
    ];
  }, [appData.models, appData.tools, lang]);

  useEffect(() => {
    if (!chartReady || !canvasRef.current || typeof window === "undefined") return;
    const [type, id] = selected.split("-");
    const dataSet = type === "model" ? appData.models : appData.tools;
    const item = dataSet.find((x) => x.id === id);
    if (!item) return;

    const Chart = window.Chart;
    if (!Chart) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "radar",
      data: {
        labels: appData.ratingLabels.map((l) => l[lang]),
        datasets: [
          {
            label: item.name[lang],
            data: item.ratings,
            backgroundColor: "rgba(13, 148, 136, 0.2)",
            borderColor: "rgba(13, 148, 136, 1)",
            borderWidth: 2,
            pointBackgroundColor: "rgba(13, 148, 136, 1)",
            pointBorderColor: "#fff",
            pointHoverBackgroundColor: "#fff",
            pointHoverBorderColor: "rgba(13, 148, 136, 1)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: "rgba(0, 0, 0, 0.1)" },
            grid: { color: "rgba(0, 0, 0, 0.1)" },
            pointLabels: { font: { size: 12, family: "Sarabun, sans-serif" }, color: "#475569" },
            ticks: { beginAtZero: true, max: 5, stepSize: 1, backdropColor: "rgba(255,255,255,0.75)" },
          },
        },
        plugins: { legend: { display: false } },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [chartReady, selected, lang, appData]);

  const Card = ({ item }) => {
    const tags = item.tags || [];
    return (
      <div className="data-card bg-white p-6 rounded-xl shadow-md border border-slate-200 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in">
        <h3 className="text-xl font-bold text-slate-800 mb-1">{item.name[lang]}</h3>
        <p className="text-sm text-slate-400 mb-4">{item.by[lang]}</p>
        <p className="text-slate-600 mb-4 h-24 overflow-auto">{item.desc[lang]}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const label = appData.filterLabels[tag]?.[lang] ?? tag;
            const color = item.isMyStack ? "bg-amber-100 text-amber-800" : "bg-teal-50 text-teal-700";
            return (
              <span key={tag} className={`${color} px-3 py-1 rounded-full text-xs font-medium`}>
                {label}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  const FilterBar = ({ filters, active, onSelect }) => {
    const keys = Object.keys(filters);
    return (
      <div className="flex justify-center flex-wrap gap-2 mb-8">
        <button
          className={`filter-btn px-4 py-2 border rounded-full transition-all duration-300 ${active === "all" ? "active" : ""}`}
          onClick={() => onSelect("all")}
        >
          {appData.filterLabels.all[lang]}
        </button>
        {keys.map((k) => (
          <button
            key={k}
            className={`filter-btn px-4 py-2 border rounded-full transition-all duration-300 ${active === k ? "active" : ""}`}
            onClick={() => onSelect(k)}
          >
            {filters[k][lang]}
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Chart.js via CDN */}
      <Script src="https://cdn.jsdelivr.net/npm/chart.js" strategy="afterInteractive" onLoad={() => setChartReady(true)} />

      <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-slate-800">{appData.uiText.header[lang]}</div>
          <div className="flex space-x-2">
            <button className={`lang-btn px-3 py-1 text-sm rounded-md transition-colors border ${lang === "th" ? "active" : ""}`} onClick={() => setLang("th")}>
              TH
            </button>
            <button className={`lang-btn px-3 py-1 text-sm rounded-md transition-colors border ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero + Recommendations */}
        <section className="text-center mb-24 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">{appData.uiText.mainTitle[lang]}</h1>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto mb-12">{appData.uiText.mainSubtitle[lang]}</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-teal-600 mb-3">🏆 {appData.uiText.recommendedModel[lang]}</h3>
              <p className="text-xl font-semibold text-slate-700 mb-4">GLM-4.5</p>
              <p className="text-slate-500">{appData.uiText.recModelDesc[lang]}</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-amber-600 mb-3">🛠️ {appData.uiText.recommendedTool[lang]}</h3>
              <p className="text-xl font-semibold text-slate-700 mb-4">Kilo Code</p>
              <p className="text-slate-500">{appData.uiText.recToolDesc[lang]}</p>
            </div>
          </div>
        </section>

        {/* My Stack */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">{appData.uiText.myStackTitle[lang]}</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {myStack.map((item) => (
              <div key={item.id} className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.name[lang]}</h3>
                <p className="text-slate-500">{item.desc[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Models */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">{appData.uiText.modelSectionTitle[lang]}</h2>
          <FilterBar filters={modelTags} active={modelFilter} onSelect={setModelFilter} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredModels.map((m) => (
              <Card key={m.id} item={m} />
            ))}
          </div>
        </section>

        {/* Tools */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">{appData.uiText.toolSectionTitle[lang]}</h2>
          <FilterBar filters={toolTags} active={toolFilter} onSelect={setToolFilter} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((t) => (
              <Card key={t.id} item={t} />
            ))}
          </div>
        </section>

        {/* Ranking Chart */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-4 text-slate-800">{appData.uiText.rankingSectionTitle[lang]}</h2>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="p-3 border border-slate-300 rounded-lg bg-white w-full max-w-sm"
              >
                <optgroup label="--- Models ---">
                  {appData.models.map((m) => (
                    <option key={m.id} value={`model-${m.id}`}>
                      {m.name[lang]}
                    </option>)
                  )}
                </optgroup>
                <optgroup label="--- Tools ---">
                  {appData.tools.map((t) => (
                    <option key={t.id} value={`tool-${t.id}`}>
                      {t.name[lang]}
                    </option>)
                  )}
                </optgroup>
              </select>
            </div>
            <div className="chart-container">
              <canvas ref={canvasRef} />
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center py-8 text-slate-400">
        <p>{appData.uiText.footer[lang]}</p>
      </footer>
    </>
  );
}

