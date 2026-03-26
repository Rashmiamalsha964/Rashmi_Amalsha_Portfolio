import { useState, useEffect, useRef } from "react";
import {
  createTheme, ThemeProvider, CssBaseline,
  Box, Container, Typography, AppBar, Toolbar, Button,
  IconButton, Grid, Card, CardContent, CardActions, Chip,
  LinearProgress, TextField, Drawer, List, ListItem,
  ListItemButton, ListItemText, Divider, Avatar, Stack,
  Tooltip, Fab, Zoom, Paper, useMediaQuery,
} from "@mui/material";

// ── Inline SVG Icons ──────────────────────────────────────────────────────────
const SvgIcon = ({ d, size = 20, fill = "none", stroke = "currentColor", sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flexShrink: 0 }}>
    <path d={d} />
  </svg>
);
const GithubIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block" }}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const MailIcon = () => <SvgIcon d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" />;
const MenuIcon = () => <SvgIcon d="M3 12h18M3 6h18M3 18h18" />;
const CloseIcon = () => <SvgIcon d="M18 6L6 18M6 6l12 12" />;
const ArrowUpIcon = () => <SvgIcon d="M12 19V5M5 12l7-7 7 7" />;
const SendIcon = () => <SvgIcon d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" size={17} />;
const BriefcaseIcon = () => <SvgIcon d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" size={17} />;
const GraduationIcon = () => <SvgIcon d="M22 10v6M2 10l10-5 10 5-10 5-10-5zM6 12v5c3 3 9 3 12 0v-5" size={17} />;
const PhoneIcon = () => <SvgIcon d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" size={17} />;
const MapPinIcon = () => <SvgIcon d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" size={17} />;
const ExternalIcon = () => <SvgIcon d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" size={16} />;
const DownloadIcon = () => <SvgIcon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={16} />;

// ── Theme ─────────────────────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#38BDF8" },
    secondary: { main: "#818CF8" },
    success: { main: "#34D399" },
    warning: { main: "#FBBF24" },
    background: { default: "#030712", paper: "#0C1120" },
    text: { primary: "#E2E8F0", secondary: "#64748B" },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 },
    h5: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: "none", fontWeight: 700, letterSpacing: "0.01em", borderRadius: 10 } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            "& fieldset": { borderColor: "rgba(56,189,248,0.15)" },
            "&:hover fieldset": { borderColor: "rgba(56,189,248,0.45)" },
            "&.Mui-focused fieldset": { borderColor: "#38BDF8" },
          },
          "& label.Mui-focused": { color: "#38BDF8" },
        },
      },
    },
  },
});

// ── DATA (from Rashmi's CV) ───────────────────────────────────────────────────
const NAV = ["About", "Skills", "Projects", "Certifications", "Education", "Contact"];

const CERTIFICATIONS = [
  {
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    issuerShort: "UoM Open Learning",
    flag: "🇱🇰",
    desc: "Completed the self-paced online course covering fundamentals of website design — HTML5, CSS3, JavaScript, and responsive web design. Part of the Trainee Full Stack Developer programme.",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    color: "#38BDF8",
    emoji: "🎓",
    href: "https://open.uom.lk/lms/mod/customcert/view.php?id=697",
    badge: "University Certificate",
  },
  {
    title: "Figma 3-Day Bootcamp",
    issuer: "LetsUpgrade",
    issuerShort: "LetsUpgrade",
    flag: "🎨",
    desc: "Intensive 3-day bootcamp on Figma — UI design fundamentals, prototyping, component design systems, and collaborative design workflows.",
    skills: ["Figma", "UI Design", "Prototyping", "Design Systems"],
    color: "#818CF8",
    emoji: "🎨",
    href: "https://www.linkedin.com/posts/rashmi-amalsha_letsupgrade-figmabootcamp-certificate-activity-7311973997917741056-Mem6",
    badge: "Bootcamp Certificate",
  },
  {
    title: "HTML & CSS 3-Day Bootcamp",
    issuer: "LetsUpgrade",
    issuerShort: "LetsUpgrade",
    flag: "💻",
    desc: "Intensive 3-day bootcamp covering HTML structure, semantic elements, CSS styling, Flexbox, Grid layouts, and building responsive web pages from scratch.",
    skills: ["HTML", "CSS", "Flexbox", "CSS Grid", "Responsive Design"],
    color: "#34D399",
    emoji: "💻",
    href: "https://www.linkedin.com/posts/rashmi-amalsha_html-css-letsupgrade-activity-7372708203383439360-4fKI",
    badge: "Bootcamp Certificate",
  },
];

const SKILLS = [
  { name: "React.js / Material UI", pct: 88, cat: "Frontend", color: "#38BDF8" },
  { name: "HTML5 / CSS3 / JavaScript", pct: 90, cat: "Frontend", color: "#38BDF8" },
  { name: "Node.js / Express.js", pct: 82, cat: "Backend", color: "#818CF8" },
  { name: "MongoDB / MySQL", pct: 78, cat: "Database", color: "#34D399" },
  { name: "RESTful APIs / MVC", pct: 85, cat: "Backend", color: "#818CF8" },
  { name: "Git / GitHub", pct: 86, cat: "Tools", color: "#FBBF24" },
  { name: "Linux / Apache2 / SSH", pct: 70, cat: "DevOps", color: "#F472B6" },
  { name: "Figma / UI Design", pct: 75, cat: "Tools", color: "#FBBF24" },
];

const OTHER_SKILLS = [
  "Java","OOP","Agile/Scrum","Jira","ClickUp","Postman","VS Code","Axios",
  "SDLC","Cisco Packet Tracer","DNS Config","OpenSSL","Netlify","Vercel",
];

const PROJECTS = [
  {
    title: "Smart Resume Analyzer",
    role: "Full Stack Developer",
    desc: "Full-stack MERN system with automated resume parsing, smart scoring, and real-time analysis. Built secure RESTful APIs with MVC architecture and a responsive Material UI frontend.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Material UI", "REST APIs"],
    accent: "#38BDF8",
    emoji: "🧠",
    github: "https://github.com/Rashmiamalsha964",
  },
  {
    title: "Inventory Management System",
    role: "Full Stack Developer",
    desc: "Full-stack system featuring automated billing, real-time stock control, and quantity calculations. Developed with MERN stack, secure CRUD operations, and a seamless responsive UI.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Material UI", "REST APIs"],
    accent: "#818CF8",
    emoji: "📦",
    github: "https://github.com/Rashmiamalsha964",
  },
  {
    title: "Channeling Center Management System",
    role: "Developer (Group Project – Ongoing)",
    desc: "Patient management interface with registration, medical record management, and backend integration via Axios and REST APIs. Collaborated using GitHub for version control.",
    tags: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB", "Axios"],
    accent: "#34D399",
    emoji: "🏥",
    github: "https://github.com/Rashmiamalsha964",
  },
  {
    title: "Land Preparation Management System",
    role: "Frontend Developer",
    desc: "Mobile-first responsive UI using React.js and Material UI. Implemented MVC architecture with robust form validations and collaborated in an Agile/Scrum team using Jira.",
    tags: ["React.js", "Material UI", "MERN Stack", "Jira", "GitHub", "Agile/Scrum"],
    accent: "#FBBF24",
    emoji: "🌱",
    github: "https://github.com/Rashmiamalsha964",
  },
  {
    title: "Personal Portfolio Website",
    role: "Developer",
    desc: "Fully responsive portfolio website with interactive JavaScript features, optimized UI/UX for all screen sizes, deployed and hosted on Netlify.",
    tags: ["HTML", "CSS", "JavaScript", "Netlify"],
    accent: "#F472B6",
    emoji: "🌐",
    github: "https://github.com/Rashmiamalsha964",
    live: "https://rashmiamalsha.netlify.app/",
  },
];

const EDUCATION = [
  {
    degree: "BSc (Hons) in Applied Science in Computing",
    institution: "University of Jaffna",
    period: "Final Year Undergraduate",
    desc: "Specializing in Software Engineering with focus on MERN stack development, algorithms, and software architecture. Active in computer science research projects.",
    icon: <GraduationIcon />,
    color: "#38BDF8",
  },
  {
    degree: "Diploma in Information Technology (DITEC)",
    institution: "Esoft Metro Campus",
    period: "Completed",
    desc: "Covered core IT fundamentals, programming concepts, networking, and software development practices.",
    icon: <GraduationIcon />,
    color: "#818CF8",
  },
];

const REFERENCES = [
  { name: "Dr. (Mrs.) B. Mayurathan", title: "Senior Lecturer Grade I", dept: "Department of Computer Science, University of Jaffna", email: "barathym@univ.jfn.ac.lk" },
  { name: "Mr. S. Suthakar", title: "Senior Lecturer Grade I", dept: "Department of Computer Science, University of Jaffna", email: "sosuthakar@univ.jfn.ac.lk" },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function SkillBar({ name, pct, cat, color, delay }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVal(pct); }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [pct]);
  return (
    <Box ref={ref} sx={{ mb: 2.8 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.9 }}>
        <Typography variant="body2" fontWeight={600} sx={{ fontSize: "0.87rem" }}>{name}</Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip label={cat} size="small" sx={{
            height: 18, fontSize: "0.6rem", fontWeight: 700,
            bgcolor: `${color}18`, color, border: `1px solid ${color}35`, letterSpacing: "0.05em",
          }} />
          <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.73rem", color, minWidth: 32, textAlign: "right" }}>
            {val}%
          </Typography>
        </Stack>
      </Stack>
      <LinearProgress variant="determinate" value={val} sx={{
        height: 5, borderRadius: 10,
        bgcolor: "rgba(255,255,255,0.05)",
        "& .MuiLinearProgress-bar": {
          borderRadius: 10,
          background: `linear-gradient(90deg, ${color}55 0%, ${color} 100%)`,
          transition: `width 1.4s cubic-bezier(.22,.68,0,1.2) ${delay}s`,
        },
      }} />
    </Box>
  );
}

function SectionHead({ label, line1, line2, sub }) {
  return (
    <Box sx={{ mb: { xs: 5, md: 7 } }}>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.5 }}>
        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "primary.main", boxShadow: "0 0 10px #38BDF8" }} />
        <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.66rem", color: "primary.main", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          {label}
        </Typography>
      </Stack>
      <Typography variant="h2" sx={{ fontSize: { xs: "1.9rem", md: "2.7rem" }, lineHeight: 1.15, mb: 1.5 }}>
        {line1}{" "}
        <Box component="span" sx={{
          background: "linear-gradient(120deg, #38BDF8 0%, #818CF8 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>{line2}</Box>
      </Typography>
      {sub && <Typography color="text.secondary" sx={{ maxWidth: 500, lineHeight: 1.9, fontSize: "0.95rem" }}>{sub}</Typography>}
    </Box>
  );
}

// ── PHOTO PLACEHOLDER COMPONENT ───────────────────────────────────────────────
// Replace the `src` prop on the Avatar below with your actual photo URL
// e.g. src="/your-photo.jpg" or a hosted image URL
function ProfilePhoto({ size }) {
  return (
    <Avatar
      src="data:image/jpeg;base64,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"
      alt="Rashmi Amalsha"
      sx={{
        width: size, height: size,
        border: "2px solid rgba(56,189,248,0.25)",
        fontSize: size * 0.35,
        background: "linear-gradient(135deg, #0C1120, #162032)",
        color: "#38BDF8",
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
      }}
    >
      RA
    </Avatar>
  );
}

// ── Main Portfolio ─────────────────────────────────────────────────────────────
export default function RashmiPortfolio() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 20); setShowTop(window.scrollY > 300); };
    window.addEventListener("scroll", onScroll);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.3 }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setDrawerOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        minHeight: "100vh",
        background: `
          radial-gradient(ellipse 65% 40% at 10% 0%, rgba(56,189,248,0.07) 0%, transparent 55%),
          radial-gradient(ellipse 50% 35% at 92% 90%, rgba(129,140,248,0.07) 0%, transparent 50%),
          #030712
        `,
        position: "relative",
      }}>
        {/* dot grid */}
        <Box sx={{
          position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
          backgroundImage: "radial-gradient(rgba(56,189,248,0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />

        {/* ── NAVBAR ──────────────────────────────────────────────────── */}
        <AppBar elevation={0} sx={{
          bgcolor: scrolled ? "rgba(3,7,18,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(56,189,248,0.08)" : "none",
          transition: "all 0.3s",
        }}>
          <Toolbar sx={{ maxWidth: 1140, mx: "auto", width: "100%", px: { xs: 2, sm: 3, md: 5 } }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography sx={{
                fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: "1rem",
                background: "linear-gradient(90deg,#38BDF8,#818CF8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Rashmi Amalsha
              </Typography>
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "text.secondary", letterSpacing: "0.08em", mt: "-2px" }}>
                MERN Stack Developer
              </Typography>
            </Box>

            {!isMobile ? (
              <Stack direction="row" spacing={0.5} alignItems="center">
                {NAV.map((n) => {
                  const isActive = active === n.toLowerCase();
                  return (
                    <Button key={n} onClick={() => go(n)} sx={{
                      color: isActive ? "primary.main" : "text.secondary", fontSize: "0.83rem",
                      fontWeight: isActive ? 700 : 500, px: 1.5,
                      "&:hover": { color: "primary.main", bgcolor: "rgba(56,189,248,0.06)" },
                      position: "relative",
                      "&::after": isActive ? {
                        content: '""', position: "absolute", bottom: 5, left: "50%",
                        transform: "translateX(-50%)", width: 5, height: 5,
                        borderRadius: "50%", bgcolor: "primary.main", boxShadow: "0 0 6px #38BDF8",
                      } : {},
                    }}>{n}</Button>
                  );
                })}
                <Button variant="outlined" size="small" href="https://rashmiamalsha.netlify.app/" target="_blank"
                  sx={{ ml: 1.5, borderColor: "rgba(56,189,248,0.35)", color: "primary.main", fontSize: "0.78rem", "&:hover": { bgcolor: "rgba(56,189,248,0.07)", borderColor: "primary.main" } }}>
                  <Stack direction="row" spacing={0.7} alignItems="center"><ExternalIcon /><span>Live Site</span></Stack>
                </Button>
              </Stack>
            ) : (
              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "primary.main" }}><MenuIcon /></IconButton>
            )}
          </Toolbar>
        </AppBar>

        {/* Mobile Drawer */}
        <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { width: 230, bgcolor: "#070D1A", borderLeft: "1px solid rgba(56,189,248,0.1)" } }}>
          <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem", color: "primary.main" }}>Navigation</Typography>
            <IconButton size="small" onClick={() => setDrawerOpen(false)} sx={{ color: "text.secondary" }}><CloseIcon /></IconButton>
          </Box>
          <Divider sx={{ borderColor: "rgba(56,189,248,0.08)" }} />
          <List sx={{ pt: 1 }}>
            {NAV.map((n) => (
              <ListItem key={n} disablePadding>
                <ListItemButton onClick={() => go(n)} sx={{
                  mx: 1, borderRadius: 2,
                  color: active === n.toLowerCase() ? "primary.main" : "text.secondary",
                  "&:hover": { color: "primary.main", bgcolor: "rgba(56,189,248,0.06)" },
                }}>
                  <ListItemText primary={n} primaryTypographyProps={{ fontWeight: 600, fontSize: "0.95rem" }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        {/* ── HERO ────────────────────────────────────────────────────── */}
        <Box id="about" component="section" sx={{
          minHeight: "100vh", display: "flex", alignItems: "center",
          pt: { xs: 14, md: 18 }, pb: { xs: 8, md: 10 }, position: "relative", zIndex: 1,
        }}>
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
              <Grid item xs={12} md={7}>
                {/* availability badge */}
                <Box sx={{
                  display: "inline-flex", alignItems: "center", gap: 1,
                  px: 2, py: 0.8, borderRadius: 10, mb: 3,
                  bgcolor: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)",
                  animation: "fadeUp 0.6s ease both",
                  "@keyframes fadeUp": { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "none" } },
                }}>
                  <Box sx={{
                    width: 7, height: 7, borderRadius: "50%", bgcolor: "#34D399",
                    boxShadow: "0 0 8px #34D399", flexShrink: 0,
                    animation: "pulse 2s ease-in-out infinite",
                    "@keyframes pulse": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.3 } },
                  }} />
                  <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", color: "primary.main", letterSpacing: "0.1em" }}>
                    SEEKING SOFTWARE ENGINEERING INTERNSHIP
                  </Typography>
                </Box>

                <Typography variant="h1" sx={{
                  fontSize: { xs: "2.7rem", sm: "3.8rem", md: "4.6rem" },
                  lineHeight: 1.1, mb: 2,
                  animation: "fadeUp 0.6s ease 0.1s both",
                }}>
                  Rashmi{" "}
                  <Box component="span" sx={{
                    background: "linear-gradient(120deg, #38BDF8 0%, #818CF8 60%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    Amalsha
                  </Box>
                </Typography>

                <Typography variant="h4" sx={{
                  color: "text.secondary", fontWeight: 400,
                  fontSize: { xs: "1rem", md: "1.25rem" }, mb: 3,
                  animation: "fadeUp 0.6s ease 0.18s both",
                }}>
                  MERN Stack Developer · Final-Year Computing Undergraduate · UI Craftsman
                </Typography>

                <Typography color="text.secondary" sx={{
                  maxWidth: 510, lineHeight: 1.95, mb: 4.5, fontSize: "0.96rem",
                  animation: "fadeUp 0.6s ease 0.26s both",
                }}>
                  Final-year BSc Applied Science in Computing undergraduate at the{" "}
                  <Box component="span" sx={{ color: "primary.main", fontWeight: 600 }}>University of Jaffna</Box>{" "}
                  with a strong foundation in the MERN stack and RESTful API development.
                  Passionate about building scalable applications and contributing to high-impact projects.
                </Typography>

                {/* contact info chips */}
                <Stack direction="row" flexWrap="wrap" gap={1.2} sx={{ mb: 4, animation: "fadeUp 0.6s ease 0.3s both" }}>
                  {[
                    { icon: <MapPinIcon />, text: "Anuradhapura, Sri Lanka" },
                    { icon: <PhoneIcon />, text: "0787841410" },
                    { icon: <MailIcon />, text: "rashmiamalsha96@gmail.com" },
                  ].map(({ icon, text }) => (
                    <Box key={text} sx={{
                      display: "inline-flex", alignItems: "center", gap: 0.8,
                      px: 1.5, py: 0.6, borderRadius: 8,
                      bgcolor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                      color: "text.secondary", fontSize: "0.78rem",
                      "& svg": { color: "primary.main", opacity: 0.8 },
                    }}>
                      {icon}<Typography sx={{ fontSize: "0.78rem", color: "text.secondary" }}>{text}</Typography>
                    </Box>
                  ))}
                </Stack>

                <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={2} sx={{ animation: "fadeUp 0.6s ease 0.36s both" }}>
                  <Button variant="contained" size="large" onClick={() => go("Projects")} sx={{
                    background: "linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)",
                    color: "#030712", fontWeight: 800, px: 3.5, py: 1.4,
                    "&:hover": { transform: "translateY(-2px)", boxShadow: "0 12px 40px rgba(56,189,248,0.35)" },
                    transition: "all 0.25s",
                  }}>View Projects</Button>
                  <Button variant="outlined" size="large" onClick={() => go("Contact")} sx={{
                    borderColor: "rgba(129,140,248,0.45)", color: "#818CF8", px: 3.5, py: 1.4,
                    "&:hover": { borderColor: "#818CF8", bgcolor: "rgba(129,140,248,0.07)", transform: "translateY(-2px)" },
                    transition: "all 0.25s",
                  }}>Hire Me</Button>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mt: 4.5, animation: "fadeUp 0.6s ease 0.44s both" }}>
                  {[
                    { icon: <GithubIcon />, label: "GitHub", href: "https://github.com/Rashmiamalsha964" },
                    { icon: <LinkedinIcon />, label: "LinkedIn", href: "https://linkedin.com/in/rashmi-amalsha" },
                    { icon: <MailIcon />, label: "Email", href: "mailto:rashmiamalsha96@gmail.com" },
                    { icon: <ExternalIcon />, label: "Portfolio", href: "https://rashmiamalsha.netlify.app/" },
                  ].map(({ icon, label, href }) => (
                    <Tooltip key={label} title={label} arrow>
                      <IconButton href={href} target="_blank" size="small" sx={{
                        color: "text.secondary", width: 40, height: 40,
                        border: "1px solid rgba(255,255,255,0.07)",
                        "&:hover": { color: "primary.main", borderColor: "rgba(56,189,248,0.5)", bgcolor: "rgba(56,189,248,0.07)", transform: "translateY(-2px)" },
                        transition: "all 0.2s",
                      }}>{icon}</IconButton>
                    </Tooltip>
                  ))}
                </Stack>
              </Grid>

              {/* Photo */}
              <Grid item xs={12} md={5} sx={{ display: "flex", justifyContent: "center", animation: "fadeUp 0.8s ease 0.3s both" }}>
                <Box sx={{ position: "relative" }}>
                  {/* outer glow */}
                  <Box sx={{
                    position: "absolute", inset: -24, borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 65%)",
                    animation: "glow 4s ease-in-out infinite",
                    "@keyframes glow": { "0%,100%": { opacity: 0.5, transform: "scale(1)" }, "50%": { opacity: 1, transform: "scale(1.06)" } },
                  }} />
                  {/* spinning gradient ring */}
                  <Box sx={{
                    position: "absolute", inset: -6, borderRadius: "50%",
                    background: "conic-gradient(#38BDF8 0deg, transparent 100deg, #818CF8 200deg, transparent 300deg, #38BDF8 360deg)",
                    animation: "spin 9s linear infinite",
                    "@keyframes spin": { to: { transform: "rotate(360deg)" } },
                  }} />
                  <Box sx={{ position: "relative", borderRadius: "50%", p: "5px", bgcolor: "background.default" }}>
                    <ProfilePhoto size={isMobile ? 200 : 265} />
                  </Box>

                  {/* floating stat: university */}
                  <Paper sx={{
                    position: "absolute", top: 16, left: { xs: -8, md: -38 },
                    px: 2, py: 1.2, borderRadius: 3,
                    bgcolor: "rgba(10,16,32,0.92)", border: "1px solid rgba(56,189,248,0.18)",
                    backdropFilter: "blur(12px)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    maxWidth: 160,
                  }}>
                    <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "text.secondary", mb: 0.3 }}>university</Typography>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "primary.main", lineHeight: 1.3 }}>Univ. of Jaffna</Typography>
                  </Paper>

                  {/* floating stat: stack */}
                  <Paper sx={{
                    position: "absolute", bottom: 16, right: { xs: -8, md: -38 },
                    px: 2, py: 1.2, borderRadius: 3,
                    bgcolor: "rgba(10,16,32,0.92)", border: "1px solid rgba(129,140,248,0.2)",
                    backdropFilter: "blur(12px)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  }}>
                    <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "text.secondary", mb: 0.3 }}>stack</Typography>
                    <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.85rem", fontWeight: 700, color: "#818CF8" }}>MERN</Typography>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* ── SKILLS ──────────────────────────────────────────────────── */}
        <Box id="skills" component="section" sx={{ py: { xs: 8, md: 14 }, position: "relative", zIndex: 1 }}>
          <Container maxWidth="lg">
            <SectionHead label="// EXPERTISE" line1="Technical" line2="Skills"
              sub="The technologies I work with daily to build full-stack MERN applications, APIs, and responsive UIs." />
            <Grid container spacing={4}>
              {SKILLS.map((s, i) => (
                <Grid item xs={12} sm={6} key={s.name}>
                  <SkillBar {...s} delay={i * 0.07} />
                </Grid>
              ))}
            </Grid>
            <Box sx={{ mt: 5 }}>
              <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.66rem", color: "text.secondary", letterSpacing: "0.12em", mb: 2 }}>
                // ALSO FAMILIAR WITH
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {OTHER_SKILLS.map((t) => (
                  <Chip key={t} label={t} size="small" sx={{
                    bgcolor: "rgba(255,255,255,0.04)", color: "text.secondary",
                    border: "1px solid rgba(255,255,255,0.08)", fontSize: "0.74rem",
                    "&:hover": { bgcolor: "rgba(56,189,248,0.07)", color: "primary.main", borderColor: "rgba(56,189,248,0.3)" },
                    transition: "all 0.2s", cursor: "default",
                  }} />
                ))}
              </Stack>
            </Box>
          </Container>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.04)", mx: { xs: 2, md: 10 } }} />

        {/* ── PROJECTS ────────────────────────────────────────────────── */}
        <Box id="projects" component="section" sx={{ py: { xs: 8, md: 14 }, position: "relative", zIndex: 1 }}>
          <Container maxWidth="lg">
            <SectionHead label="// MY WORK" line1="Featured" line2="Projects"
              sub="Full-stack applications I've built — from inventory systems to AI-powered resume analyzers." />
            <Grid container spacing={3}>
              {PROJECTS.map((p) => (
                <Grid item xs={12} sm={6} key={p.title}>
                  <Card sx={{
                    height: "100%", display: "flex", flexDirection: "column",
                    bgcolor: "background.paper", border: "1px solid rgba(255,255,255,0.05)",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      boxShadow: `0 24px 60px ${p.accent}18`,
                      borderColor: `${p.accent}38`,
                    },
                    transition: "all 0.3s cubic-bezier(.22,.68,0,1.2)",
                  }}>
                    <Box sx={{ height: 3, background: `linear-gradient(90deg, ${p.accent}55, ${p.accent})`, borderRadius: "14px 14px 0 0" }} />
                    <CardContent sx={{ p: 3, flexGrow: 1 }}>
                      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                        <Typography sx={{ fontSize: "1.5rem" }}>{p.emoji}</Typography>
                        <Box>
                          <Typography variant="h5" fontWeight={700} sx={{ fontSize: "1.05rem", lineHeight: 1.3 }}>{p.title}</Typography>
                          <Typography sx={{ fontSize: "0.72rem", color: p.accent, fontWeight: 600, letterSpacing: "0.04em" }}>{p.role}</Typography>
                        </Box>
                      </Stack>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.85, mb: 2.5, fontSize: "0.86rem", mt: 1.5 }}>
                        {p.desc}
                      </Typography>
                      <Stack direction="row" flexWrap="wrap" gap={0.8}>
                        {p.tags.map((t) => (
                          <Chip key={t} label={t} size="small" sx={{
                            height: 20, fontSize: "0.65rem", fontWeight: 600,
                            bgcolor: `${p.accent}10`, color: p.accent, border: `1px solid ${p.accent}25`,
                          }} />
                        ))}
                      </Stack>
                    </CardContent>
                    <CardActions sx={{ p: 2.5, pt: 0, gap: 1 }}>
                      <Button size="small" href={p.github} target="_blank"
                        sx={{ color: "text.secondary", fontSize: "0.78rem", "&:hover": { color: p.accent } }}>
                        <Stack direction="row" spacing={0.7} alignItems="center"><GithubIcon /><span>Code</span></Stack>
                      </Button>
                      {p.live && (
                        <Button size="small" href={p.live} target="_blank"
                          sx={{ color: p.accent, ml: "auto !important", fontSize: "0.78rem" }}>
                          <Stack direction="row" spacing={0.7} alignItems="center"><span>Live</span><ExternalIcon /></Stack>
                        </Button>
                      )}
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.04)", mx: { xs: 2, md: 10 } }} />

        {/* ── CERTIFICATIONS ──────────────────────────────────────────── */}
        <Box id="certifications" component="section" sx={{ py: { xs: 8, md: 14 }, position: "relative", zIndex: 1 }}>
          <Container maxWidth="lg">
            <SectionHead label="// ACHIEVEMENTS" line1="Certificates &" line2="Courses"
              sub="Verified certifications from top institutions, demonstrating continuous learning beyond the classroom." />
            <Grid container spacing={3}>
              {CERTIFICATIONS.map((c) => (
                <Grid item xs={12} sm={6} md={4} key={c.title}>
                  <Card sx={{
                    height: "100%", display: "flex", flexDirection: "column",
                    bgcolor: "background.paper",
                    border: "1px solid rgba(255,255,255,0.05)",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      boxShadow: `0 24px 60px ${c.color}18`,
                      borderColor: `${c.color}45`,
                    },
                    transition: "all 0.3s cubic-bezier(.22,.68,0,1.2)",
                    position: "relative", overflow: "hidden",
                  }}>
                    {/* top accent bar */}
                    <Box sx={{ height: 3, background: `linear-gradient(90deg, ${c.color}55, ${c.color})`, borderRadius: "14px 14px 0 0" }} />

                    {/* watermark emoji */}
                    <Typography sx={{
                      position: "absolute", top: 12, right: 14,
                      fontSize: "2.8rem", opacity: 0.07, userSelect: "none",
                      lineHeight: 1,
                    }}>{c.emoji}</Typography>

                    <CardContent sx={{ p: 3, flexGrow: 1 }}>
                      {/* issuer badge */}
                      <Box sx={{
                        display: "inline-flex", alignItems: "center", gap: 0.7,
                        px: 1.2, py: 0.4, borderRadius: 6, mb: 2,
                        bgcolor: `${c.color}12`, border: `1px solid ${c.color}28`,
                      }}>
                        <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: c.color, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: "0.65rem", color: c.color, fontWeight: 700, letterSpacing: "0.05em" }}>
                          {c.issuerShort}
                        </Typography>
                      </Box>

                      <Typography variant="h5" fontWeight={700} sx={{ fontSize: "0.98rem", lineHeight: 1.35, mb: 0.6 }}>
                        {c.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", mb: 0.4, fontStyle: "italic" }}>
                        {c.issuer}
                      </Typography>

                      {/* Verified badge */}
                      <Box sx={{
                        display: "inline-flex", alignItems: "center", gap: 0.6,
                        px: 1, py: 0.35, borderRadius: 5, mb: 2,
                        bgcolor: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)",
                      }}>
                        <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <Typography sx={{ fontSize: "0.62rem", color: "#34D399", fontWeight: 700, letterSpacing: "0.06em" }}>
                          VERIFIED · {c.badge}
                        </Typography>
                      </Box>

                      <Typography color="text.secondary" sx={{ fontSize: "0.83rem", lineHeight: 1.8, mb: 2.5 }}>
                        {c.desc}
                      </Typography>

                      <Stack direction="row" flexWrap="wrap" gap={0.7}>
                        {c.skills.map((s) => (
                          <Chip key={s} label={s} size="small" sx={{
                            height: 19, fontSize: "0.63rem", fontWeight: 600,
                            bgcolor: `${c.color}10`, color: c.color, border: `1px solid ${c.color}25`,
                          }} />
                        ))}
                      </Stack>
                    </CardContent>

                    <CardActions sx={{ p: 2.5, pt: 0 }}>
                      <Button
                        size="small" href={c.href} target="_blank"
                        sx={{
                          color: c.color, fontSize: "0.78rem", fontWeight: 700,
                          border: `1px solid ${c.color}30`,
                          px: 1.5, borderRadius: 2,
                          "&:hover": { bgcolor: `${c.color}10`, borderColor: c.color },
                          transition: "all 0.2s",
                        }}
                      >
                        <Stack direction="row" spacing={0.7} alignItems="center">
                          <span>View Certificate</span><ExternalIcon />
                        </Stack>
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.04)", mx: { xs: 2, md: 10 } }} />

        {/* ── EDUCATION ───────────────────────────────────────────────── */}
        <Box id="education" component="section" sx={{ py: { xs: 8, md: 14 }, position: "relative", zIndex: 1 }}>
          <Container maxWidth="lg">
            <SectionHead label="// BACKGROUND" line1="Education &" line2="Languages"
              sub="My academic journey and communication strengths." />

            {/* Education cards */}
            <Box sx={{ position: "relative", maxWidth: 740, mb: 6 }}>
              <Box sx={{
                position: "absolute", left: { xs: 19, md: 23 }, top: 16, bottom: 16, width: 2,
                background: "linear-gradient(180deg, rgba(56,189,248,0.5) 0%, rgba(129,140,248,0.3) 70%, transparent 100%)",
                borderRadius: 1,
              }} />
              <Stack spacing={3.5} sx={{ pl: { xs: 7, md: 9 } }}>
                {EDUCATION.map((e, i) => (
                  <Box key={i} sx={{ position: "relative" }}>
                    <Box sx={{
                      position: "absolute", left: { xs: -48, md: -55 }, top: 14,
                      width: 38, height: 38, borderRadius: "50%",
                      bgcolor: `${e.color}15`, border: `2px solid ${e.color}50`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: e.color, zIndex: 1, "& svg": { width: 16, height: 16 },
                    }}>{e.icon}</Box>
                    <Paper sx={{
                      p: 3, bgcolor: "background.paper", border: "1px solid rgba(255,255,255,0.05)",
                      "&:hover": { borderColor: `${e.color}40`, boxShadow: `0 4px 30px ${e.color}10` },
                      transition: "all 0.25s",
                    }}>
                      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} sx={{ mb: 0.5 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ fontSize: "1rem" }}>{e.degree}</Typography>
                        <Chip label={e.period} size="small" sx={{
                          bgcolor: `${e.color}15`, color: e.color, border: `1px solid ${e.color}30`,
                          fontSize: "0.68rem", fontWeight: 600, mt: { xs: 0.5, sm: 0 }, height: 22,
                        }} />
                      </Stack>
                      <Typography sx={{ color: e.color, fontWeight: 600, fontSize: "0.85rem", mb: 1.2 }}>{e.institution}</Typography>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.85, fontSize: "0.86rem" }}>{e.desc}</Typography>
                    </Paper>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Languages */}
            <Typography variant="h5" sx={{ mb: 2.5, fontSize: "1rem", color: "text.secondary", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>
              // LANGUAGES
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" rowGap={2} sx={{ mb: 6 }}>
              {[
                { lang: "English", level: "Professional Working Proficiency", pct: 85, color: "#38BDF8" },
                { lang: "Sinhala", level: "Native Proficiency", pct: 100, color: "#34D399" },
              ].map(({ lang, level, pct, color }) => (
                <Paper key={lang} sx={{
                  p: 2.5, minWidth: 200, bgcolor: "background.paper",
                  border: `1px solid ${color}20`,
                  "&:hover": { borderColor: `${color}50` }, transition: "border-color 0.2s",
                }}>
                  <Typography fontWeight={700} sx={{ mb: 0.4, fontSize: "0.95rem" }}>{lang}</Typography>
                  <Typography sx={{ fontSize: "0.78rem", color, mb: 1.5 }}>{level}</Typography>
                  <LinearProgress variant="determinate" value={pct} sx={{
                    height: 4, borderRadius: 10, bgcolor: "rgba(255,255,255,0.05)",
                    "& .MuiLinearProgress-bar": { background: `linear-gradient(90deg,${color}60,${color})`, borderRadius: 10 },
                  }} />
                </Paper>
              ))}
            </Stack>

            {/* References */}
            <Typography variant="h5" sx={{ mb: 2.5, fontSize: "1rem", color: "text.secondary", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.08em" }}>
              // REFERENCES
            </Typography>
            <Grid container spacing={2}>
              {REFERENCES.map((r) => (
                <Grid item xs={12} sm={6} key={r.name}>
                  <Paper sx={{
                    p: 2.5, bgcolor: "background.paper", border: "1px solid rgba(255,255,255,0.05)",
                    "&:hover": { borderColor: "rgba(56,189,248,0.3)" }, transition: "border-color 0.2s",
                  }}>
                    <Typography fontWeight={700} sx={{ mb: 0.3, fontSize: "0.95rem" }}>{r.name}</Typography>
                    <Typography sx={{ fontSize: "0.78rem", color: "primary.main", mb: 0.3, fontWeight: 600 }}>{r.title}</Typography>
                    <Typography color="text.secondary" sx={{ fontSize: "0.78rem", mb: 1 }}>{r.dept}</Typography>
                    <Typography component="a" href={`mailto:${r.email}`}
                      sx={{ fontSize: "0.78rem", color: "#818CF8", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                      {r.email}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.04)", mx: { xs: 2, md: 10 } }} />

        {/* ── CONTACT ─────────────────────────────────────────────────── */}
        <Box id="contact" component="section" sx={{ py: { xs: 8, md: 14 }, position: "relative", zIndex: 1 }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: "center" }}>
              <SectionHead label="// LET'S CONNECT" line1="Get In" line2="Touch"
                sub="I'm actively seeking a Software Engineering internship. Open to frontend, backend, or full-stack roles. Let's build something together!" />
            </Box>

            {sent ? (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography sx={{ fontSize: "3rem", mb: 2 }}>🎉</Typography>
                <Typography variant="h4" sx={{ color: "primary.main", mb: 1.5, fontWeight: 700 }}>Message sent!</Typography>
                <Typography color="text.secondary" sx={{ mb: 4 }}>Thanks for reaching out — I'll reply within 24 hours.</Typography>
                <Button variant="outlined" onClick={() => setSent(false)} sx={{ borderColor: "rgba(56,189,248,0.4)", color: "primary.main" }}>Send another</Button>
              </Box>
            ) : (
              <Paper component="form" onSubmit={(e) => { e.preventDefault(); setSent(true); setForm({ name: "", email: "", message: "" }); }}
                sx={{ p: { xs: 3, md: 5 }, bgcolor: "background.paper", border: "1px solid rgba(56,189,248,0.08)", borderRadius: 3 }}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Email Address" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Message" multiline rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </Grid>
                  <Grid item xs={12} sx={{ textAlign: "center" }}>
                    <Button type="submit" variant="contained" size="large" sx={{
                      background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
                      color: "#030712", fontWeight: 800, px: 5, py: 1.5, fontSize: "0.95rem",
                      "&:hover": { transform: "translateY(-2px)", boxShadow: "0 12px 40px rgba(56,189,248,0.3)" },
                      transition: "all 0.25s",
                    }}>
                      <Stack direction="row" spacing={1} alignItems="center"><span>Send Message</span><SendIcon /></Stack>
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            )}

            <Stack direction={{ xs: "column", sm: "row" }} justifyContent="center" spacing={3} sx={{ mt: 5, textAlign: "center" }}>
              {[
                { label: "Email", value: "rashmiamalsha96@gmail.com", href: "mailto:rashmiamalsha96@gmail.com", color: "#38BDF8" },
                { label: "LinkedIn", value: "/in/rashmi-amalsha", href: "https://linkedin.com/in/rashmi-amalsha", color: "#818CF8" },
                { label: "GitHub", value: "@Rashmiamalsha964", href: "https://github.com/Rashmiamalsha964", color: "#34D399" },
              ].map(({ label, value, href, color }) => (
                <Box key={label} component="a" href={href} target="_blank" sx={{ textDecoration: "none", "&:hover p": { color } }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.3, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: "0.62rem" }}>{label}</Typography>
                  <Typography sx={{ color: "text.primary", fontWeight: 600, transition: "color 0.2s", fontSize: "0.85rem" }}>{value}</Typography>
                </Box>
              ))}
            </Stack>
          </Container>
        </Box>

        {/* ── FOOTER ──────────────────────────────────────────────────── */}
        <Box component="footer" sx={{
          py: 4, textAlign: "center", position: "relative", zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}>
          <Typography sx={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "text.secondary", letterSpacing: "0.05em" }}>
            Designed & built by{" "}
            <Box component="span" sx={{ color: "primary.main" }}>M H Rashmi Amalsha</Box>
            {" · "}© {new Date().getFullYear()}
            {" · "}React + MUI
          </Typography>
        </Box>

        {/* Scroll to top */}
        <Zoom in={showTop}>
          <Fab size="small" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} sx={{
            position: "fixed", bottom: 28, right: 28, zIndex: 1200,
            background: "linear-gradient(135deg, #38BDF8, #818CF8)",
            color: "#030712",
            "&:hover": { transform: "scale(1.12)", boxShadow: "0 0 24px rgba(56,189,248,0.4)" },
            transition: "transform 0.2s, box-shadow 0.2s",
          }}>
            <ArrowUpIcon />
          </Fab>
        </Zoom>
      </Box>
    </ThemeProvider>
  );
}