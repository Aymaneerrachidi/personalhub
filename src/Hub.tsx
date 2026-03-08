import { useState, useEffect, useRef } from "react";

// ─── PALETTE ───────────────────────────────────────────────────
const C = {
  bg:       "#0d1117",
  surface:  "#111827",
  surface2: "#1a2236",
  border:   "#1e2d45",
  border2:  "#253550",
  cyan:     "#67e8f9",
  cyanDim:  "#22d3ee",
  cyanMute: "#164e63",
  cream:    "#f1f0eb",
  creamDim: "#c8c6be",
  creamMute:"#6b6860",
  amber:    "#fbbf24",
  amberDim: "#78350f",
  rose:     "#fb7185",
  sage:     "#86efac",
  text:     "#e2e8f0",
  textDim:  "#94a3b8",
  textMute: "#475569",
  navy:     "#0d1117",
};

// ─── DATA ──────────────────────────────────────────────────────
const PHASES = [
  { code:"PH-01", title:"Foundations", weeks:"Wks 1–4", accent:C.sage,
    tracks:[
      { name:"Python", topics:["Variables, types, control flow","Functions, modules, files","pandas: DataFrames, groupby, merge","NumPy arrays & vectorized ops"],
        resources:[
          {label:"freeCodeCamp Python Course",url:"https://www.youtube.com/watch?v=rfscVS0vtbw",type:"VIDEO",free:true},
          {label:"Kaggle Python Micro-Course",url:"https://www.kaggle.com/learn/python",type:"INTERACTIVE",free:true},
          {label:"Kaggle Pandas Micro-Course",url:"https://www.kaggle.com/learn/pandas",type:"INTERACTIVE",free:true},
          {label:"NumPy Official Quickstart",url:"https://numpy.org/doc/stable/user/quickstart.html",type:"DOCS",free:true},
        ]},
      { name:"SQL", topics:["SELECT, WHERE, all JOINs","GROUP BY, HAVING, Window functions","CTEs & subqueries","LeetCode SQL daily practice"],
        resources:[
          {label:"SQLZoo — Interactive SQL",url:"https://sqlzoo.net/",type:"INTERACTIVE",free:true},
          {label:"Mode Analytics SQL Tutorial",url:"https://mode.com/sql-tutorial/",type:"READING",free:true},
          {label:"LeetCode SQL Problems",url:"https://leetcode.com/problemset/database/",type:"PRACTICE",free:true},
        ]},
      { name:"Git & Linux", topics:["Linux: grep, awk, pipes","git init/add/commit/branch/merge","GitHub: README, forks, PRs","SSH keys, .gitignore"],
        resources:[
          {label:"The Missing Semester (MIT)",url:"https://missing.csail.mit.edu/",type:"COURSE",free:true},
          {label:"Learn Git Branching (visual)",url:"https://learngitbranching.js.org/",type:"INTERACTIVE",free:true},
          {label:"Pro Git Book",url:"https://git-scm.com/book/en/v2",type:"BOOK",free:true},
        ]},
    ],
    projects:[
      {id:"P1A",diff:"STARTER",title:"CSV Data Analysis Report",desc:"Download a Kaggle dataset, clean with pandas, answer 10 questions with SQL/SQLite, create 5 matplotlib charts. Push to GitHub."},
      {id:"P1B",diff:"STARTER",title:"SQL Challenge Portfolio",desc:"Solve 30 LeetCode SQL problems (10 easy, 15 med, 5 hard). Document every solution with explanation."},
      {id:"P1C",diff:"STARTER",title:"Python CLI Data Tool",desc:"Build a command-line tool: input CSV → outputs stats, missing values, outliers, summary Markdown report."},
    ],
  },
  { code:"PH-02", title:"Data Engineering", weeks:"Wks 5–10", accent:C.cyan,
    tracks:[
      { name:"Airflow", topics:["DAGs, operators, scheduling","XComs, sensors, triggers","Airflow on Docker","CRON expressions"],
        resources:[
          {label:"Airflow Official Tutorial",url:"https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html",type:"DOCS",free:true},
          {label:"Astronomer — Learn Airflow",url:"https://academy.astronomer.io/",type:"COURSE",free:true},
          {label:"freeCodeCamp Airflow Course",url:"https://www.youtube.com/watch?v=K9AnJ9_ZAXE",type:"VIDEO",free:true},
        ]},
      { name:"dbt", topics:["dbt models (SELECT = table/view)","Sources, seeds, snapshots","Tests: not_null, unique, accepted_values","Documentation & lineage graphs"],
        resources:[
          {label:"dbt Learn — Official Free Courses",url:"https://learn.getdbt.com/",type:"COURSE",free:true},
          {label:"Jaffle Shop Tutorial",url:"https://docs.getdbt.com/guides/manual-install",type:"DOCS",free:true},
        ]},
      { name:"Cloud & Spark", topics:["S3: buckets, prefixes, lifecycle","BigQuery: partitioning, clustering","Delta Lake, Parquet format","PySpark DataFrames & partitioning"],
        resources:[
          {label:"BigQuery Free Sandbox",url:"https://cloud.google.com/bigquery/docs/sandbox",type:"PLATFORM",free:true},
          {label:"Databricks Community Edition",url:"https://community.cloud.databricks.com/",type:"PLATFORM",free:true},
          {label:"PySpark Tutorial — freeCodeCamp",url:"https://www.youtube.com/watch?v=_C8kWso4ne4",type:"VIDEO",free:true},
        ]},
    ],
    projects:[
      {id:"P2A",diff:"CORE",title:"End-to-End Weather Pipeline",desc:"OpenWeatherMap API → S3 → dbt transforms → BigQuery → Airflow scheduling. Add dbt data quality tests."},
      {id:"P2B",diff:"CORE",title:"Spotify Charts Data Warehouse",desc:"Build star schema in BigQuery/Snowflake with dbt. Slowly changing dimensions for artists."},
      {id:"P2C",diff:"ADVANCED",title:"E-commerce Lakehouse",desc:"Full lakehouse on Databricks: bronze/silver/gold Delta Lake → dbt transforms → KPI dashboard."},
    ],
  },
  { code:"PH-03", title:"ML & AI", weeks:"Wks 11–17", accent:C.amber,
    tracks:[
      { name:"ML Foundations", topics:["Linear/logistic regression","Decision Trees, RF, XGBoost","Clustering: K-Means, DBSCAN, PCA","Cross-validation, hyperparameter tuning"],
        resources:[
          {label:"Andrew Ng ML Specialization",url:"https://www.coursera.org/specializations/machine-learning-introduction",type:"COURSE",free:true},
          {label:"fast.ai Practical Deep Learning",url:"https://course.fast.ai/",type:"COURSE",free:true},
          {label:"StatQuest with Josh Starmer",url:"https://www.youtube.com/@statquest",type:"VIDEO",free:true},
        ]},
      { name:"Deep Learning", topics:["Neurons, activations, backprop","CNNs: convolutions, pooling","RNNs, LSTMs for sequences","Transfer learning"],
        resources:[
          {label:"3Blue1Brown — Neural Networks",url:"https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",type:"VIDEO",free:true},
          {label:"Andrej Karpathy — Zero to Hero",url:"https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",type:"VIDEO",free:true},
          {label:"PyTorch Official Tutorial",url:"https://pytorch.org/tutorials/",type:"DOCS",free:true},
        ]},
      { name:"LLMs & GenAI", topics:["Transformer architecture & attention","Tokenization, embeddings, vector spaces","Fine-tuning vs RAG vs prompt engineering","LangChain: chains, agents, memory"],
        resources:[
          {label:"Hugging Face NLP Course",url:"https://huggingface.co/learn/nlp-course/",type:"COURSE",free:true},
          {label:"DeepLearning.AI Short Courses",url:"https://www.deeplearning.ai/short-courses/",type:"COURSE",free:true},
          {label:"Andrej Karpathy — Let's build GPT",url:"https://www.youtube.com/watch?v=kCc8FmEb1nY",type:"VIDEO",free:true},
        ]},
    ],
    projects:[
      {id:"P3A",diff:"CORE",title:"Churn Prediction System",desc:"4 models (LogReg, RF, XGBoost, Neural Net), full EDA, SHAP explainability, Plotly Dash dashboard."},
      {id:"P3B",diff:"CORE",title:"NLP Sentiment API",desc:"Fine-tune BERT via Hugging Face on product reviews. FastAPI endpoint. Model card on HF Hub."},
      {id:"P3C",diff:"ADVANCED",title:"RAG Chatbot on Documents",desc:"LangChain + OpenAI/Claude API, ChromaDB, sentence-transformers. Streamlit UI. Chat with your PDFs."},
    ],
  },
  { code:"PH-04", title:"MLOps", weeks:"Wks 18–22", accent:C.rose,
    tracks:[
      { name:"Docker & FastAPI", topics:["Dockerfile, images, containers","docker-compose multi-service apps","FastAPI: path ops, Pydantic validation","Loading models: pickle, joblib, ONNX"],
        resources:[
          {label:"Docker Official Get Started",url:"https://docs.docker.com/get-started/",type:"DOCS",free:true},
          {label:"FastAPI Official Tutorial",url:"https://fastapi.tiangolo.com/tutorial/",type:"DOCS",free:true},
          {label:"Docker freeCodeCamp Course",url:"https://www.youtube.com/watch?v=fqMOX6JJhGo",type:"VIDEO",free:true},
        ]},
      { name:"MLflow & CI/CD", topics:["MLflow: experiments, runs, registry","DVC for dataset versioning","GitHub Actions: test, build, deploy","Evidently AI: data drift monitoring"],
        resources:[
          {label:"MLflow Official Quickstart",url:"https://mlflow.org/docs/latest/quickstart.html",type:"DOCS",free:true},
          {label:"GitHub Actions Docs",url:"https://docs.github.com/en/actions",type:"DOCS",free:true},
          {label:"Weights & Biases Free Tier",url:"https://wandb.ai/",type:"PLATFORM",free:true},
        ]},
    ],
    projects:[
      {id:"P4A",diff:"CORE",title:"Deployed ML API",desc:"Churn model → FastAPI → Docker → MLflow → GCP Cloud Run → GitHub Actions auto-deploy on push."},
      {id:"P4B",diff:"ADVANCED",title:"Real-Time Fraud Detection",desc:"Kafka producer → consumer runs ML model → predictions in PostgreSQL → live Grafana dashboard."},
      {id:"P4C",diff:"ADVANCED",title:"Auto-Retraining Pipeline",desc:"Airflow weekly retraining → MLflow best model promotion → GitHub Actions deploys new Docker image."},
    ],
  },
];

const DAYS = ["LUN","MAR","MER","JEU","VEN","SAM","DIM"];
const SCHEDULE = {
  LUN:[
    {s:"08:30",e:"09:30",type:"wake",label:"Wake up"},
    {s:"09:30",e:"12:30",type:"roadmap",label:"Roadmap — Deep work",note:"No class. Golden morning block."},
    {s:"12:30",e:"13:30",type:"break",label:"Lunch"},
    {s:"15:00",e:"16:30",type:"school",label:"School review"},
    {s:"16:30",e:"17:30",type:"crypto",label:"Crypto / NFTs",note:"1h max. Timer on."},
    {s:"19:00",e:"21:00",type:"roadmap",label:"Roadmap — Evening",note:"Videos, coding, projects."},
  ],
  MAR:[
    {s:"10:55",e:"12:10",type:"class",label:"Architectures des données",note:"1B · EMSI CENTRE 1"},
    {s:"12:45",e:"14:00",type:"class",label:"Entrepreneuriat",note:"4B · EMSI AGDAL 2"},
    {s:"14:10",e:"15:25",type:"class",label:"Gestion de projet",note:"4D · EMSI AGDAL 2"},
    {s:"16:30",e:"17:30",type:"crypto",label:"Crypto / NFTs"},
    {s:"19:00",e:"21:00",type:"roadmap",label:"Roadmap — Evening",note:"Consistent 2h block."},
  ],
  MER:[
    {s:"09:15",e:"10:45",type:"class",label:"Stratégies d'exploration de données",note:"5C · EMSI BOURERGER"},
    {s:"10:55",e:"12:10",type:"class",label:"Communication professionnelle 4",note:"5C · EMSI BOURERGER"},
    {s:"14:30",e:"15:30",type:"break",label:"Nap / recharge"},
    {s:"16:30",e:"17:30",type:"crypto",label:"Crypto / NFTs"},
    {s:"19:00",e:"21:00",type:"roadmap",label:"Roadmap — Evening",note:"Finished early — use it well."},
  ],
  JEU:[
    {s:"09:15",e:"12:10",type:"class",label:"Système d'information décisionnel",note:"AMPHI 4 · EMSI AGDAL 2"},
    {s:"12:45",e:"15:40",type:"class",label:"Architecture & Programmation IoT",note:"AMPHI 2 · EMSI AGDAL 2"},
    {s:"17:00",e:"18:00",type:"crypto",label:"Crypto / NFTs"},
    {s:"19:00",e:"20:30",type:"roadmap",label:"Roadmap — Light (1.5h)",note:"Heavy day. Even 1h = progress."},
  ],
  VEN:[
    {s:"09:00",e:"10:45",type:"class",label:"Écosystème Bigdata 1",note:"LI5 · EMSI AGDAL 2"},
    {s:"10:45",e:"12:10",type:"class",label:"IA distribuée & multi-agents",note:"LI7 · EMSI AGDAL 2"},
    {s:"13:30",e:"14:45",type:"class",label:"Deep Learning ⭐",note:"3B · EMSI AGDAL 2 — syncs with roadmap!"},
    {s:"14:55",e:"16:10",type:"class",label:"Advanced English 2",note:"1E · EMSI AGDAL 2"},
    {s:"17:30",e:"18:30",type:"crypto",label:"Crypto / NFTs"},
    {s:"19:00",e:"21:00",type:"roadmap",label:"Roadmap — Evening",note:"Reinforce today's Deep Learning."},
  ],
  SAM:[
    {s:"10:30",e:"12:30",type:"roadmap",label:"Roadmap — Deep work 1",note:"Weekend = double output. Build something."},
    {s:"14:00",e:"15:00",type:"crypto",label:"Crypto — weekly check"},
    {s:"17:00",e:"19:00",type:"roadmap",label:"Roadmap — Deep work 2",note:"Projects, GitHub commits."},
    {s:"19:00",e:"20:00",type:"school",label:"Week review + plan next week"},
  ],
  DIM:[
    {s:"10:30",e:"12:30",type:"roadmap",label:"Project session",note:"Build, don't just watch tutorials."},
    {s:"16:00",e:"17:00",type:"school",label:"Prep for the week"},
    {s:"17:00",e:"18:00",type:"crypto",label:"Crypto — portfolio review"},
    {s:"19:00",e:"21:00",type:"roadmap",label:"Roadmap — Evening cap",note:"Light: video, docs, plan tomorrow."},
  ],
};

const BLOCK_COLOR = {
  roadmap:{bg:"#0c1f2e",border:"#164e63",dot:C.cyan,label:C.cyan},
  class:  {bg:"#1a1a0d",border:"#3d3200",dot:C.amber,label:C.amber},
  crypto: {bg:"#1a120a",border:"#3d2000",dot:"#fb923c",label:"#fb923c"},
  school: {bg:"#150f1f",border:"#2e1d4a",dot:C.rose,label:C.rose},
  break:  {bg:"transparent",border:C.border,dot:C.textMute,label:C.textMute},
  wake:   {bg:"transparent",border:C.border,dot:C.textMute,label:C.textMute},
};

const TYPE_PILL = {VIDEO:"#164e63",INTERACTIVE:"#14532d",COURSE:"#1e3a5f",DOCS:"#3b1f5a",READING:"#3d2e00",BOOK:"#4a0d26",PLATFORM:"#134e4a",PRACTICE:"#3d1515"};
const TYPE_TEXT = {VIDEO:C.cyan,INTERACTIVE:C.sage,COURSE:"#93c5fd",DOCS:"#d8b4fe",READING:C.amber,BOOK:"#f9a8d4",PLATFORM:"#5eead4",PRACTICE:C.rose};
const DIFF_COLOR = {STARTER:C.sage,CORE:C.cyan,ADVANCED:C.amber};

const TAG_OPTIONS = ["AI / LLM","Python","SQL","Deep Learning","Data Engineering","MLOps","Visualization","Tools","Crypto","Inspiration","General"];

function uid(){ return Math.random().toString(36).slice(2,10); }

// ─── POMODORO ──────────────────────────────────────────────────
function Pomodoro() {
  const [mode, setMode] = useState("work"); // work | short | long
  const DURATIONS = {work:25*60, short:5*60, long:15*60};
  const [left, setLeft] = useState(DURATIONS.work);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const ref = useRef(null);

  useEffect(()=>{
    if(running){
      ref.current = setInterval(()=>{
        setLeft(p=>{ if(p<=1){ clearInterval(ref.current); setRunning(false); if(mode==="work") setSessions(s=>s+1); return 0; } return p-1; });
      },1000);
    } else clearInterval(ref.current);
    return ()=>clearInterval(ref.current);
  },[running,mode]);

  const switchMode = (m)=>{ setMode(m); setLeft(DURATIONS[m]); setRunning(false); };
  const mm = String(Math.floor(left/60)).padStart(2,"0");
  const ss = String(left%60).padStart(2,"0");
  const pct = ((DURATIONS[mode]-left)/DURATIONS[mode])*100;
  const accent = mode==="work"?C.cyan:C.sage;
  const r=54, circ=2*Math.PI*r;

  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"24px",padding:"32px 24px"}}>
      {/* Mode buttons */}
      <div style={{display:"flex",gap:"6px"}}>
        {[["work","Focus"],["short","Short break"],["long","Long break"]].map(([m,l])=>(
          <button key={m} onClick={()=>switchMode(m)} style={{
            padding:"6px 14px",background:mode===m?accent:"transparent",
            color:mode===m?"#000":C.textMute,border:`1px solid ${mode===m?accent:C.border}`,
            cursor:"pointer",fontSize:"10px",fontWeight:600,letterSpacing:"1px",fontFamily:"'IBM Plex Mono',monospace",transition:"all 0.2s",
          }}>{l}</button>
        ))}
      </div>
      {/* Circle */}
      <div style={{position:"relative",width:"140px",height:"140px",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <svg width="140" height="140" style={{position:"absolute",top:0,left:0,transform:"rotate(-90deg)"}}>
          <circle cx="70" cy="70" r={r} fill="none" stroke={C.border} strokeWidth="3"/>
          <circle cx="70" cy="70" r={r} fill="none" stroke={accent} strokeWidth="3"
            strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)} strokeLinecap="round"
            style={{transition:"stroke-dashoffset 1s linear,stroke 0.3s"}}/>
        </svg>
        <div style={{textAlign:"center"}}>
          <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:"32px",fontWeight:300,color:C.text,letterSpacing:"2px"}}>{mm}:{ss}</div>
          <div style={{fontSize:"9px",color:C.textMute,letterSpacing:"2px",textTransform:"uppercase",marginTop:"2px"}}>{mode==="work"?"Focus":mode==="short"?"Short break":"Long break"}</div>
        </div>
      </div>
      {/* Controls */}
      <div style={{display:"flex",gap:"10px"}}>
        <button onClick={()=>setRunning(r=>!r)} style={{
          padding:"10px 28px",background:running?"transparent":accent,color:running?accent:"#000",
          border:`1px solid ${accent}`,cursor:"pointer",fontSize:"11px",fontWeight:700,letterSpacing:"2px",fontFamily:"'IBM Plex Mono',monospace",transition:"all 0.2s",
        }}>{running?"PAUSE":"START"}</button>
        <button onClick={()=>{ setLeft(DURATIONS[mode]); setRunning(false); }} style={{
          padding:"10px 16px",background:"transparent",color:C.textMute,border:`1px solid ${C.border}`,
          cursor:"pointer",fontSize:"11px",fontFamily:"'IBM Plex Mono',monospace",transition:"all 0.2s",
        }}>↺</button>
      </div>
      {/* Sessions */}
      <div style={{textAlign:"center"}}>
        <div style={{display:"flex",gap:"6px",justifyContent:"center",marginBottom:"6px"}}>
          {Array.from({length:4}).map((_,i)=>(
            <div key={i} style={{width:"10px",height:"10px",borderRadius:"50%",background:i<(sessions%4)?C.cyan:C.border,transition:"background 0.3s"}}/>
          ))}
        </div>
        <div style={{fontSize:"9px",color:C.textMute,letterSpacing:"2px"}}>{sessions} SESSIONS TODAY</div>
      </div>
    </div>
  );
}

// ─── MAIN ──────────────────────────────────────────────────────
export default function Hub() {
  const [page, setPage] = useState("dashboard");
  // roadmap
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [activeTrack, setActiveTrack] = useState(0);
  const [rmTab, setRmTab] = useState("resources");
  const [checked, setChecked] = useState({});
  const [expandedProj, setExpandedProj] = useState(null);
  // planner
  const [activeDay, setActiveDay] = useState("LUN");
  const [showPomo, setShowPomo] = useState(false);
  // notes
  const [notes, setNotes] = useState({});
  const [activeNote, setActiveNote] = useState("LUN");
  // goals
  const [goals, setGoals] = useState([
    {id:uid(),text:"Complete 10 pandas exercises",done:false,phase:"PH-01"},
    {id:uid(),text:"Solve 5 SQL problems on LeetCode",done:false,phase:"PH-01"},
    {id:uid(),text:"Push first GitHub project",done:false,phase:"PH-01"},
  ]);
  const [newGoal, setNewGoal] = useState("");
  const [goalPhase, setGoalPhase] = useState("PH-01");
  // vault
  const [cards, setCards] = useState([
    {id:uid(),title:"Hugging Face",url:"https://huggingface.co",tag:"AI / LLM",note:"Best place for pretrained models. Use for NLP projects in PH-03.",pinned:true,date:"2026-03-08"},
    {id:uid(),title:"Kaggle",url:"https://kaggle.com",tag:"General",note:"Datasets + competitions + free courses. Start here for every project.",pinned:true,date:"2026-03-08"},
    {id:uid(),title:"freeCodeCamp YouTube",url:"https://youtube.com/@freecodecamp",tag:"General",note:"Free full courses on Python, Airflow, Docker and more.",pinned:false,date:"2026-03-08"},
  ]);
  const [vaultFilter, setVaultFilter] = useState("All");
  const [vaultSearch, setVaultSearch] = useState("");
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({title:"",url:"",tag:"General",note:""});

  useEffect(()=>{ setActiveTrack(0); setExpandedProj(null); },[phaseIdx]);

  const toggleCheck = k => setChecked(p=>({...p,[k]:!p[k]}));
  const totalTopics = PHASES.reduce((a,p)=>a+p.tracks.reduce((b,t)=>b+t.topics.length,0),0);
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((totalChecked/totalTopics)*100);
  const phase = PHASES[phaseIdx];
  const track = phase.tracks[activeTrack];

  const addGoal = () => { if(!newGoal.trim()) return; setGoals(p=>[...p,{id:uid(),text:newGoal,done:false,phase:goalPhase}]); setNewGoal(""); };
  const toggleGoal = id => setGoals(p=>p.map(g=>g.id===id?{...g,done:!g.done}:g));
  const deleteGoal = id => setGoals(p=>p.filter(g=>g.id!==id));

  const addCard = () => { if(!newCard.title.trim()) return; setCards(p=>[{...newCard,id:uid(),pinned:false,date:new Date().toISOString().slice(0,10)},...p]); setNewCard({title:"",url:"",tag:"General",note:""}); setShowAddCard(false); };
  const filteredCards = cards.filter(c=>(vaultFilter==="All"||c.tag===vaultFilter)&&(c.title.toLowerCase().includes(vaultSearch.toLowerCase())||c.note.toLowerCase().includes(vaultSearch.toLowerCase()))).sort((a,b)=>b.pinned-a.pinned);

  const NAV = [{id:"dashboard",icon:"⌂",label:"Dashboard"},{id:"roadmap",icon:"◈",label:"Roadmap"},{id:"planner",icon:"◷",label:"Planner"},{id:"notes",icon:"✎",label:"Notes"},{id:"vault",icon:"⬡",label:"Vault"}];

  const s = (obj) => Object.assign({},obj);

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'IBM Plex Mono','Courier New',monospace",color:C.text,display:"flex",flexDirection:"column"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,700;1,300&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-thumb{background:${C.border2};border-radius:2px;}
        ::-webkit-scrollbar-track{background:transparent;}
        a{color:inherit;text-decoration:none;}
        input,textarea,select{outline:none;font-family:'IBM Plex Mono',monospace;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .fade{animation:fadeUp 0.22s ease;}
        .hov:hover{opacity:0.7;cursor:pointer;transition:opacity 0.15s;}
        .nav-btn{transition:all 0.18s;}
        .nav-btn:hover{background:${C.surface2}!important;color:${C.creamDim}!important;}
        .card{transition:border-color 0.18s,background 0.18s;}
        .card:hover{border-color:${C.border2}!important;background:${C.surface2}!important;}
        .btn{transition:all 0.18s;cursor:pointer;font-family:'IBM Plex Mono',monospace;}
        .btn:hover{opacity:0.82;}
        .topic-row{transition:all 0.15s;cursor:pointer;}
        .topic-row:hover{background:${C.surface2}!important;}
        .res-row:hover{background:${C.surface2}!important;transition:background 0.15s;}
      `}</style>

      {/* ── SIDEBAR ── */}
      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        <div style={{width:"180px",borderRight:`1px solid ${C.border}`,background:C.surface,display:"flex",flexDirection:"column",flexShrink:0,padding:"20px 0"}}>
          {/* Logo */}
          <div style={{padding:"0 20px 24px",borderBottom:`1px solid ${C.border}`}}>
            <div style={{fontSize:"16px",fontWeight:700,color:C.cream,letterSpacing:"2px"}}>DATA HUB</div>
            <div style={{fontSize:"8px",color:C.textMute,letterSpacing:"2px",marginTop:"3px"}}>EMSI · 4ème AN</div>
          </div>
          {/* Nav */}
          <div style={{padding:"16px 10px",flex:1,display:"flex",flexDirection:"column",gap:"2px"}}>
            {NAV.map(n=>(
              <button key={n.id} className="nav-btn" onClick={()=>setPage(n.id)} style={{
                display:"flex",alignItems:"center",gap:"10px",padding:"9px 12px",
                background:page===n.id?C.surface2:"transparent",
                color:page===n.id?C.cream:C.textMute,
                border:"none",borderRadius:"4px",cursor:"pointer",textAlign:"left",
                fontSize:"11px",fontWeight:page===n.id?600:400,fontFamily:"'IBM Plex Mono',monospace",
                borderLeft:page===n.id?`2px solid ${C.cyan}`:"2px solid transparent",
              }}>
                <span style={{fontSize:"14px"}}>{n.icon}</span>{n.label}
              </button>
            ))}
          </div>
          {/* Progress */}
          <div style={{padding:"16px 20px",borderTop:`1px solid ${C.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:"6px"}}>
              <span style={{fontSize:"9px",color:C.textMute,letterSpacing:"1px"}}>OVERALL</span>
              <span style={{fontSize:"9px",color:C.cyan,fontWeight:600}}>{progress}%</span>
            </div>
            <div style={{height:"3px",background:C.border,borderRadius:"2px"}}>
              <div style={{height:"100%",width:`${progress}%`,background:C.cyan,borderRadius:"2px",transition:"width 0.4s ease"}}/>
            </div>
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>

          {/* ═══ DASHBOARD ═══ */}
          {page==="dashboard" && (
            <div className="fade" style={{flex:1,overflowY:"auto",padding:"28px"}}>
              <div style={{marginBottom:"24px"}}>
                <div style={{fontSize:"20px",fontWeight:300,color:C.cream,letterSpacing:"1px",marginBottom:"4px"}}>Good morning 👋</div>
                <div style={{fontSize:"11px",color:C.textMute}}>Here's your learning command center. Stay consistent.</div>
              </div>

              {/* Stats row */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px",marginBottom:"20px"}}>
                {[
                  {label:"Topics done",value:totalChecked,total:totalTopics,color:C.cyan},
                  {label:"Goals this week",value:goals.filter(g=>g.done).length,total:goals.length,color:C.sage},
                  {label:"Saved resources",value:cards.length,total:null,color:C.amber},
                  {label:"Weeks planned",value:22,total:null,color:C.rose},
                ].map((st,i)=>(
                  <div key={i} style={{background:C.surface,border:`1px solid ${C.border}`,padding:"16px"}}>
                    <div style={{fontSize:"24px",fontWeight:300,color:st.color,fontVariantNumeric:"tabular-nums"}}>{st.value}{st.total!=null&&<span style={{fontSize:"13px",color:C.textMute}}>/{st.total}</span>}</div>
                    <div style={{fontSize:"9px",color:C.textMute,letterSpacing:"1px",marginTop:"4px"}}>{st.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}}>
                {/* Phase progress */}
                <div style={{background:C.surface,border:`1px solid ${C.border}`,padding:"20px"}}>
                  <div style={{fontSize:"10px",color:C.textMute,letterSpacing:"3px",marginBottom:"16px",fontWeight:600}}>PHASE PROGRESS</div>
                  {PHASES.map((p,pi)=>{
                    const pTopics=p.tracks.reduce((a,t)=>a+t.topics.length,0);
                    const pDone=p.tracks.reduce((a,t,ti)=>a+t.topics.filter((_,topi)=>checked[`topic-${pi}-${ti}-${topi}`]).length,0);
                    const pct=Math.round((pDone/pTopics)*100);
                    return(
                      <div key={pi} style={{marginBottom:"14px"}}>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:"5px",cursor:"pointer"}} onClick={()=>{ setPhaseIdx(pi); setPage("roadmap"); }}>
                          <span style={{fontSize:"10px",color:C.textDim,fontWeight:500}}>{p.code} · {p.title}</span>
                          <span style={{fontSize:"10px",color:p.accent,fontWeight:600}}>{pct}%</span>
                        </div>
                        <div style={{height:"3px",background:C.border,borderRadius:"2px"}}>
                          <div style={{height:"100%",width:`${pct}%`,background:p.accent,borderRadius:"2px",transition:"width 0.5s ease"}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Today's schedule */}
                <div style={{background:C.surface,border:`1px solid ${C.border}`,padding:"20px"}}>
                  <div style={{fontSize:"10px",color:C.textMute,letterSpacing:"3px",marginBottom:"16px",fontWeight:600}}>TODAY · DIMANCHE</div>
                  <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                    {SCHEDULE.DIM.map((b,i)=>{
                      const bc=BLOCK_COLOR[b.type]||BLOCK_COLOR.break;
                      return(
                        <div key={i} style={{display:"flex",gap:"10px",alignItems:"flex-start",padding:"7px 10px",background:bc.bg,border:`1px solid ${bc.border}`}}>
                          <div style={{width:"6px",height:"6px",borderRadius:"50%",background:bc.dot,marginTop:"4px",flexShrink:0}}/>
                          <div style={{flex:1}}>
                            <div style={{fontSize:"10px",color:bc.label,fontWeight:500}}>{b.label}</div>
                            <div style={{fontSize:"9px",color:C.textMute,marginTop:"2px"}}>{b.s} – {b.e}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Weekly goals preview */}
                <div style={{background:C.surface,border:`1px solid ${C.border}`,padding:"20px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
                    <div style={{fontSize:"10px",color:C.textMute,letterSpacing:"3px",fontWeight:600}}>WEEKLY GOALS</div>
                    <button className="btn hov" onClick={()=>setPage("roadmap")} style={{fontSize:"9px",color:C.cyan,background:"transparent",border:"none",letterSpacing:"1px"}}>SEE ALL →</button>
                  </div>
                  {goals.slice(0,4).map(g=>(
                    <div key={g.id} style={{display:"flex",gap:"10px",alignItems:"center",padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
                      <div onClick={()=>toggleGoal(g.id)} style={{width:"14px",height:"14px",border:`1.5px solid ${g.done?C.sage:C.border2}`,background:g.done?C.sage:"transparent",flexShrink:0,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"#000",transition:"all 0.2s"}}>{g.done?"✓":""}</div>
                      <div style={{fontSize:"10px",color:g.done?C.textMute:C.textDim,textDecoration:g.done?"line-through":"none",flex:1,lineHeight:1.5}}>{g.text}</div>
                      <span style={{fontSize:"8px",padding:"1px 6px",background:C.surface2,color:C.textMute}}>{g.phase}</span>
                    </div>
                  ))}
                  {goals.length===0&&<div style={{fontSize:"11px",color:C.textMute,padding:"12px 0"}}>No goals yet. Add some below.</div>}
                </div>

                {/* Pomodoro widget */}
                <div style={{background:C.surface,border:`1px solid ${C.border}`}}>
                  <Pomodoro/>
                </div>
              </div>
            </div>
          )}

          {/* ═══ ROADMAP ═══ */}
          {page==="roadmap" && (
            <div className="fade" style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              {/* Phase tabs */}
              <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,background:C.surface,flexShrink:0,overflowX:"auto"}}>
                {PHASES.map((p,i)=>(
                  <button key={i} className="btn" onClick={()=>setPhaseIdx(i)} style={{
                    flex:1,minWidth:"130px",padding:"14px 12px",background:phaseIdx===i?C.bg:"transparent",
                    color:phaseIdx===i?p.accent:C.textMute,border:"none",
                    borderBottom:`2px solid ${phaseIdx===i?p.accent:"transparent"}`,textAlign:"left",
                  }}>
                    <div style={{fontSize:"8px",letterSpacing:"3px",marginBottom:"3px",fontWeight:600}}>{p.code}</div>
                    <div style={{fontSize:"12px",fontWeight:600,letterSpacing:"0.5px"}}>{p.title}</div>
                    <div style={{fontSize:"9px",opacity:0.5,marginTop:"2px"}}>{p.weeks}</div>
                  </button>
                ))}
              </div>

              {/* Sub-tabs */}
              <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,flexShrink:0,background:C.surface}}>
                {["resources","projects","checklist","goals"].map(t=>(
                  <button key={t} className="btn" onClick={()=>setRmTab(t)} style={{
                    padding:"9px 18px",background:rmTab===t?C.bg:"transparent",
                    color:rmTab===t?phase.accent:C.textMute,border:"none",
                    borderBottom:`1px solid ${rmTab===t?phase.accent:"transparent"}`,
                    fontSize:"9px",fontWeight:600,letterSpacing:"2px",
                  }}>{t.toUpperCase()}</button>
                ))}
              </div>

              <div style={{flex:1,overflowY:"auto",padding:"20px 24px"}}>
                {/* RESOURCES */}
                {rmTab==="resources" && (
                  <div>
                    <div style={{display:"flex",gap:"6px",marginBottom:"16px",flexWrap:"wrap"}}>
                      {phase.tracks.map((t,i)=>(
                        <button key={i} className="btn" onClick={()=>setActiveTrack(i)} style={{
                          padding:"6px 14px",background:activeTrack===i?phase.accent:"transparent",
                          color:activeTrack===i?"#000":C.textMute,border:`1px solid ${activeTrack===i?phase.accent:C.border}`,
                          fontSize:"10px",fontWeight:600,letterSpacing:"1px",
                        }}>{t.name}</button>
                      ))}
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
                      <div style={{border:`1px solid ${C.border}`,background:C.surface}}>
                        <div style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,fontSize:"9px",letterSpacing:"3px",color:phase.accent,fontWeight:700}}>RESOURCES</div>
                        {track.resources.map((r,ri)=>(
                          <div key={ri} className="res-row" style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`,background:"transparent"}}>
                            <div style={{display:"flex",justifyContent:"space-between",gap:"8px",alignItems:"flex-start"}}>
                              <a href={r.url} target="_blank" rel="noopener noreferrer" style={{fontSize:"11px",color:C.text,fontWeight:500,lineHeight:1.5,flex:1}}>↗ {r.label}</a>
                              <div style={{display:"flex",gap:"4px",flexShrink:0}}>
                                <span style={{background:TYPE_PILL[r.type]||C.border,color:TYPE_TEXT[r.type]||C.textDim,fontSize:"7px",padding:"2px 6px",fontWeight:700,letterSpacing:"1px"}}>{r.type}</span>
                                {r.free&&<span style={{background:"#0a1f0a",color:C.sage,fontSize:"7px",padding:"2px 5px",fontWeight:700}}>FREE</span>}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{border:`1px solid ${C.border}`,background:C.surface}}>
                        <div style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,fontSize:"9px",letterSpacing:"3px",color:phase.accent,fontWeight:700}}>TOPICS TO MASTER</div>
                        {track.topics.map((topic,ti)=>{
                          const k=`topic-${phaseIdx}-${activeTrack}-${ti}`;
                          const done=checked[k];
                          return(
                            <div key={ti} className="topic-row" onClick={()=>toggleCheck(k)} style={{
                              padding:"12px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:"10px",
                              opacity:done?0.35:1,background:"transparent",
                            }}>
                              <div style={{width:"14px",height:"14px",border:`1.5px solid ${done?phase.accent:C.border2}`,background:done?phase.accent:"transparent",flexShrink:0,marginTop:"1px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"#000",transition:"all 0.2s"}}>{done?"✓":""}</div>
                              <div style={{fontSize:"11px",color:done?C.textMute:C.textDim,textDecoration:done?"line-through":"none",lineHeight:1.5}}>{topic}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* PROJECTS */}
                {rmTab==="projects" && (
                  <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
                    <div style={{fontSize:"10px",color:C.textMute,marginBottom:"8px",lineHeight:1.6}}>Pick 1–2 per phase. These go on your portfolio. Click to read the brief.</div>
                    {phase.projects.map(proj=>{
                      const open=expandedProj===proj.id;
                      return(
                        <div key={proj.id} className="card" onClick={()=>setExpandedProj(open?null:proj.id)} style={{
                          border:`1px solid ${open?phase.accent:C.border}`,background:open?`${C.surface2}`:`${C.surface}`,cursor:"pointer",
                        }}>
                          <div style={{padding:"14px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"10px",flexWrap:"wrap"}}>
                            <div style={{display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"}}>
                              <span style={{fontSize:"9px",padding:"2px 8px",background:C.surface2,color:C.textMute,fontWeight:700}}>{proj.id}</span>
                              <span style={{fontSize:"8px",padding:"2px 8px",color:DIFF_COLOR[proj.diff],border:`1px solid ${DIFF_COLOR[proj.diff]}40`,fontWeight:700,letterSpacing:"1px"}}>{proj.diff}</span>
                              <span style={{fontSize:"13px",fontWeight:600,color:C.cream}}>{proj.title}</span>
                            </div>
                            <span style={{color:C.textMute,fontSize:"14px",fontWeight:300}}>{open?"−":"+"}</span>
                          </div>
                          {open&&(
                            <div style={{padding:"0 18px 16px",borderTop:`1px solid ${C.border}`}}>
                              <p style={{fontSize:"11px",color:C.textDim,lineHeight:1.8,marginTop:"12px"}}>{proj.desc}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* CHECKLIST */}
                {rmTab==="checklist" && (
                  <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                    {phase.tracks.map((t,ti)=>(
                      <div key={ti} style={{border:`1px solid ${C.border}`,background:C.surface}}>
                        <div style={{padding:"10px 16px",borderBottom:`1px solid ${C.border}`,fontSize:"9px",letterSpacing:"3px",color:phase.accent,fontWeight:700}}>{t.name.toUpperCase()}</div>
                        {t.topics.map((topic,topi)=>{
                          const k=`topic-${phaseIdx}-${ti}-${topi}`;
                          const done=checked[k];
                          return(
                            <div key={topi} className="topic-row" onClick={()=>toggleCheck(k)} style={{
                              padding:"10px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:"10px",
                              opacity:done?0.35:1,background:"transparent",
                            }}>
                              <div style={{width:"14px",height:"14px",border:`1.5px solid ${done?phase.accent:C.border2}`,background:done?phase.accent:"transparent",flexShrink:0,marginTop:"1px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"#000",transition:"all 0.2s"}}>{done?"✓":""}</div>
                              <div style={{fontSize:"11px",color:done?C.textMute:C.textDim,textDecoration:done?"line-through":"none"}}>{topic}</div>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}

                {/* GOALS */}
                {rmTab==="goals" && (
                  <div>
                    {/* Add goal */}
                    <div style={{display:"flex",gap:"8px",marginBottom:"20px",flexWrap:"wrap"}}>
                      <input value={newGoal} onChange={e=>setNewGoal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addGoal()}
                        placeholder="Add a goal for this week..." style={{flex:1,minWidth:"200px",background:C.surface,border:`1px solid ${C.border}`,color:C.text,padding:"9px 14px",fontSize:"11px"}}/>
                      <select value={goalPhase} onChange={e=>setGoalPhase(e.target.value)} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.textDim,padding:"9px 12px",fontSize:"10px"}}>
                        {PHASES.map(p=><option key={p.code} value={p.code}>{p.code}</option>)}
                      </select>
                      <button className="btn" onClick={addGoal} style={{padding:"9px 18px",background:C.cyan,color:"#000",border:"none",fontSize:"10px",fontWeight:700,letterSpacing:"2px"}}>+ ADD</button>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                      {goals.length===0&&<div style={{fontSize:"11px",color:C.textMute,padding:"20px 0",textAlign:"center"}}>No goals yet. Add one above.</div>}
                      {goals.map(g=>(
                        <div key={g.id} className="card" style={{display:"flex",gap:"12px",alignItems:"center",padding:"13px 16px",border:`1px solid ${C.border}`,background:C.surface}}>
                          <div onClick={()=>toggleGoal(g.id)} style={{width:"16px",height:"16px",border:`1.5px solid ${g.done?C.sage:C.border2}`,background:g.done?C.sage:"transparent",flexShrink:0,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",color:"#000",transition:"all 0.2s"}}>{g.done?"✓":""}</div>
                          <div style={{flex:1,fontSize:"11px",color:g.done?C.textMute:C.text,textDecoration:g.done?"line-through":"none",lineHeight:1.5}}>{g.text}</div>
                          <span style={{fontSize:"8px",padding:"2px 8px",background:C.surface2,color:C.textMute,flexShrink:0}}>{g.phase}</span>
                          <span className="hov" onClick={()=>deleteGoal(g.id)} style={{fontSize:"11px",color:C.textMute,flexShrink:0}}>✕</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ═══ PLANNER ═══ */}
          {page==="planner" && (
            <div className="fade" style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              {/* Day tabs */}
              <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,background:C.surface,flexShrink:0,overflowX:"auto"}}>
                {DAYS.map((d,i)=>{
                  const hasClass=["MAR","MER","JEU","VEN"].includes(d);
                  const active=activeDay===d;
                  return(
                    <button key={d} className="btn" onClick={()=>setActiveDay(d)} style={{
                      flex:1,minWidth:"68px",padding:"12px 8px",background:active?C.bg:"transparent",
                      color:active?C.cream:C.textMute,border:"none",
                      borderBottom:`2px solid ${active?C.cyan:"transparent"}`,
                    }}>
                      <div style={{fontSize:"10px",fontWeight:600,letterSpacing:"1px"}}>{d}</div>
                      {hasClass&&<div style={{fontSize:"7px",color:C.amber,marginTop:"3px",letterSpacing:"1px"}}>CLASS</div>}
                    </button>
                  );
                })}
                <button className="btn" onClick={()=>setShowPomo(p=>!p)} style={{padding:"12px 16px",background:showPomo?C.cyanMute:"transparent",color:showPomo?C.cyan:C.textMute,border:"none",borderBottom:`2px solid ${showPomo?C.cyan:"transparent"}`,fontSize:"9px",letterSpacing:"2px",fontWeight:600,flexShrink:0}}>⏱ POMO</button>
              </div>

              <div style={{flex:1,display:"flex",overflow:"hidden"}}>
                {/* Schedule */}
                <div className="fade" key={activeDay} style={{flex:1,overflowY:"auto",padding:"20px 24px"}}>
                  <div style={{fontSize:"13px",fontWeight:600,color:C.cream,letterSpacing:"2px",marginBottom:"16px"}}>{["LUNDI","MARDI","MERCREDI","JEUDI","VENDREDI","SAMEDI","DIMANCHE"][DAYS.indexOf(activeDay)]}</div>
                  <div style={{display:"flex",flexDirection:"column",gap:"4px"}}>
                    {SCHEDULE[activeDay].map((block,i)=>{
                      const bc=BLOCK_COLOR[block.type]||BLOCK_COLOR.break;
                      const d=()=>{ const[sh,sm]=block.s.split(":").map(Number); const[eh,em]=block.e.split(":").map(Number); const min=(eh*60+em)-(sh*60+sm); return min>=60?`${Math.floor(min/60)}h${min%60>0?min%60+"m":""}`:`${min}m`; };
                      return(
                        <div key={i} style={{display:"grid",gridTemplateColumns:"72px 3px 1fr 40px",gap:"0 12px",alignItems:"stretch",background:bc.bg,border:`1px solid ${bc.border}`,padding:"10px 14px",}}>
                          <div style={{fontSize:"9px",color:C.textMute,lineHeight:1.8}}>
                            <div>{block.s}</div><div style={{color:C.border2}}>↓</div><div>{block.e}</div>
                          </div>
                          <div style={{background:bc.dot,borderRadius:"2px",opacity:0.7}}/>
                          <div>
                            <div style={{fontSize:"11px",color:bc.label,fontWeight:600,marginBottom:"2px"}}>{block.label}</div>
                            {block.note&&<div style={{fontSize:"9px",color:C.textMute,lineHeight:1.5,fontStyle:"italic"}}>{block.note}</div>}
                          </div>
                          <div style={{fontSize:"9px",color:C.border2,textAlign:"right",alignSelf:"center"}}>{d()}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* Pomodoro panel */}
                {showPomo&&(
                  <div style={{width:"300px",borderLeft:`1px solid ${C.border}`,background:C.surface,flexShrink:0}}>
                    <Pomodoro/>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ═══ NOTES ═══ */}
          {page==="notes" && (
            <div className="fade" style={{flex:1,display:"flex",overflow:"hidden"}}>
              {/* Day list */}
              <div style={{width:"140px",borderRight:`1px solid ${C.border}`,background:C.surface,flexShrink:0,padding:"12px 0"}}>
                <div style={{padding:"8px 16px",fontSize:"9px",color:C.textMute,letterSpacing:"3px",fontWeight:600,marginBottom:"6px"}}>DAYS</div>
                {DAYS.map(d=>(
                  <button key={d} className="nav-btn btn" onClick={()=>setActiveNote(d)} style={{
                    display:"flex",alignItems:"center",gap:"8px",padding:"9px 16px",width:"100%",
                    background:activeNote===d?C.surface2:"transparent",color:activeNote===d?C.cream:C.textMute,
                    border:"none",textAlign:"left",fontSize:"11px",fontWeight:activeNote===d?600:400,fontFamily:"'IBM Plex Mono',monospace",
                    borderLeft:activeNote===d?`2px solid ${C.cyan}`:"2px solid transparent",
                  }}>
                    {d}
                    {notes[d]&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:C.cyan,marginLeft:"auto"}}/>}
                  </button>
                ))}
                <div style={{borderTop:`1px solid ${C.border}`,margin:"12px 0 6px",padding:"8px 16px",fontSize:"9px",color:C.textMute,letterSpacing:"3px",fontWeight:600}}>PHASES</div>
                {PHASES.map(p=>(
                  <button key={p.code} className="nav-btn btn" onClick={()=>setActiveNote(p.code)} style={{
                    display:"flex",alignItems:"center",gap:"8px",padding:"9px 16px",width:"100%",
                    background:activeNote===p.code?C.surface2:"transparent",color:activeNote===p.code?p.accent:C.textMute,
                    border:"none",textAlign:"left",fontSize:"10px",fontWeight:activeNote===p.code?600:400,fontFamily:"'IBM Plex Mono',monospace",
                    borderLeft:activeNote===p.code?`2px solid ${p.accent}`:"2px solid transparent",
                  }}>
                    {p.code}
                    {notes[p.code]&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:p.accent,marginLeft:"auto"}}/>}
                  </button>
                ))}
              </div>
              {/* Editor */}
              <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
                <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:C.surface,flexShrink:0}}>
                  <div style={{fontSize:"11px",color:C.cream,fontWeight:600,letterSpacing:"1px"}}>Note · {activeNote}</div>
                  {notes[activeNote]&&<div style={{fontSize:"9px",color:C.textMute}}>{notes[activeNote].length} chars</div>}
                </div>
                <textarea
                  value={notes[activeNote]||""}
                  onChange={e=>setNotes(p=>({...p,[activeNote]:e.target.value}))}
                  placeholder={`Notes for ${activeNote}...\n\nWhat did you learn?\nWhat to review?\nLinks, ideas, questions...`}
                  style={{flex:1,background:C.bg,border:"none",color:C.textDim,padding:"24px 28px",fontSize:"12px",lineHeight:"1.9",resize:"none",fontStyle:"italic",letterSpacing:"0.3px"}}
                />
              </div>
            </div>
          )}

          {/* ═══ VAULT ═══ */}
          {page==="vault" && (
            <div className="fade" style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              {/* Toolbar */}
              <div style={{padding:"12px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap",background:C.surface,flexShrink:0}}>
                <input value={vaultSearch} onChange={e=>setVaultSearch(e.target.value)} placeholder="Search vault..."
                  style={{flex:1,minWidth:"140px",background:C.bg,border:`1px solid ${C.border}`,color:C.text,padding:"7px 12px",fontSize:"11px"}}/>
                <select value={vaultFilter} onChange={e=>setVaultFilter(e.target.value)} style={{background:C.bg,border:`1px solid ${C.border}`,color:C.textDim,padding:"7px 10px",fontSize:"10px"}}>
                  <option value="All">All tags</option>
                  {TAG_OPTIONS.map(t=><option key={t} value={t}>{t}</option>)}
                </select>
                <button className="btn" onClick={()=>setShowAddCard(p=>!p)} style={{padding:"7px 16px",background:C.cyan,color:"#000",border:"none",fontSize:"10px",fontWeight:700,letterSpacing:"2px"}}>+ ADD</button>
              </div>
              {/* Add form */}
              {showAddCard&&(
                <div style={{padding:"16px 20px",borderBottom:`1px solid ${C.border}`,background:C.surface2,flexShrink:0}}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",marginBottom:"8px"}}>
                    <input value={newCard.title} onChange={e=>setNewCard(p=>({...p,title:e.target.value}))} placeholder="Title" style={{background:C.bg,border:`1px solid ${C.border}`,color:C.text,padding:"8px 12px",fontSize:"11px"}}/>
                    <input value={newCard.url} onChange={e=>setNewCard(p=>({...p,url:e.target.value}))} placeholder="URL (https://...)" style={{background:C.bg,border:`1px solid ${C.border}`,color:C.text,padding:"8px 12px",fontSize:"11px"}}/>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:"8px",marginBottom:"8px"}}>
                    <input value={newCard.note} onChange={e=>setNewCard(p=>({...p,note:e.target.value}))} placeholder="Why is this useful?" style={{background:C.bg,border:`1px solid ${C.border}`,color:C.text,padding:"8px 12px",fontSize:"11px"}}/>
                    <select value={newCard.tag} onChange={e=>setNewCard(p=>({...p,tag:e.target.value}))} style={{background:C.bg,border:`1px solid ${C.border}`,color:C.textDim,padding:"8px 12px",fontSize:"10px"}}>
                      {TAG_OPTIONS.map(t=><option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div style={{display:"flex",gap:"8px"}}>
                    <button className="btn" onClick={addCard} style={{padding:"7px 20px",background:C.cyan,color:"#000",border:"none",fontSize:"10px",fontWeight:700,letterSpacing:"2px"}}>SAVE</button>
                    <button className="btn" onClick={()=>setShowAddCard(false)} style={{padding:"7px 14px",background:"transparent",color:C.textMute,border:`1px solid ${C.border}`,fontSize:"10px"}}>CANCEL</button>
                  </div>
                </div>
              )}
              {/* Tags */}
              <div style={{padding:"10px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:"6px",flexWrap:"wrap",flexShrink:0,background:C.surface}}>
                {["All",...TAG_OPTIONS].map(t=>(
                  <button key={t} className="btn" onClick={()=>setVaultFilter(t)} style={{
                    padding:"4px 10px",background:vaultFilter===t?C.cyanMute:"transparent",
                    color:vaultFilter===t?C.cyan:C.textMute,border:`1px solid ${vaultFilter===t?C.cyanMute:C.border}`,
                    fontSize:"9px",fontWeight:600,letterSpacing:"1px",
                  }}>{t}</button>
                ))}
              </div>
              {/* Cards */}
              <div style={{flex:1,overflowY:"auto",padding:"16px 20px"}}>
                {filteredCards.length===0&&(
                  <div style={{textAlign:"center",padding:"60px 0",color:C.textMute,fontSize:"12px"}}>
                    <div style={{fontSize:"28px",marginBottom:"12px",opacity:0.3}}>⬡</div>
                    Vault is empty. Add your first resource above.
                  </div>
                )}
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"10px"}}>
                  {filteredCards.map(card=>(
                    <div key={card.id} className="card" style={{border:`1px solid ${C.border}`,background:C.surface,display:"flex",flexDirection:"column"}}>
                      <div style={{padding:"14px",flex:1,display:"flex",flexDirection:"column",gap:"10px"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                          <span style={{fontSize:"8px",padding:"2px 8px",background:C.surface2,color:C.textMute,letterSpacing:"1px",border:`1px solid ${C.border}`}}>{card.tag}</span>
                          <div style={{display:"flex",gap:"8px"}}>
                            <span className="hov" onClick={()=>setCards(p=>p.map(c=>c.id===card.id?{...c,pinned:!c.pinned}:c))} style={{fontSize:"11px",opacity:card.pinned?0.9:0.2}} title="Pin">📌</span>
                            <span className="hov" onClick={()=>setCards(p=>p.filter(c=>c.id!==card.id))} style={{fontSize:"10px",color:C.textMute}}>✕</span>
                          </div>
                        </div>
                        <div style={{fontSize:"13px",fontWeight:600,color:C.cream,lineHeight:1.3}}>{card.title}</div>
                        {card.note&&<div style={{fontSize:"10px",color:C.textMute,lineHeight:1.7,fontStyle:"italic",flex:1}}>{card.note}</div>}
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:"8px",borderTop:`1px solid ${C.border}`,marginTop:"auto"}}>
                          {card.url ? <a href={card.url} target="_blank" rel="noopener noreferrer" style={{fontSize:"9px",color:C.cyan,letterSpacing:"1px",fontWeight:600}} onClick={e=>e.stopPropagation()}>↗ OPEN</a> : <span/>}
                          <span style={{fontSize:"8px",color:C.border2}}>{card.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
