import { useState, useEffect, useRef } from "react";

export default function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    { type: "system", text: "Welcome to Omi's terminal." },
    { type: "system", text: "Type 'help' to explore commands." },
  ]);

  const bottomRef = useRef(null);

  const lines = ["┌──(omi㉿portfolio)-[~]", "└─$ I am Muhammad Umar Asghar"];
  const [word, setWordIndex] = useState(0);
  const [char, setChar] = useState(0);
  const [display, setDisplay] = useState("");
  const [oldlines, setOldlines] = useState([]);
  const [permission, setPerm] = useState(false); 
  // 1. auto scroll var
  const terminalBodyRef = useRef(null);

  const commands = {
    whoami: "AI Engineer in progress | Developer",
    help: "Available commands: whoami, skills, ls, clear, contact,date, github, projects, sudo, sudo rm -rf /, neofetch, coffee, chai, hack, matrix",
    ls: "projects/    certificates/  about.txt   skills.json   secret.sh",
    certificates:"Stay tuned , too soon will be uploaded",
    skills: "Python | JavaScript | React | PyTorch | Git",projects: "1. Aria OS (AI Assistant)\n2. YOLOv8 Object Detector\n3. MD Studio\n(See my github to check my work!)",
  contact: "GitHub: github.com/Omi-nox | Ready for internships & freelance gigs.",
  sudo: "Nice try! You don't have root privileges on Omi's portfolio. Incident reported. ",
  "sudo rm -rf /": "Access Denied. Nice try, Mr. Robot, this portfolio is backed up in another galaxy. ",
  neofetch: "OS: Omi-OS v2.0 (Kali Custom)\nHost: Galaxy Portfolio\nUptime: 99.9% (Fueled by Chai )\nShell: zsh 5.9",
  coffee: "Error 418: I'm a teapot. Try 'chai' instead.",
  chai: "Brewing strong doodh patti... [██████████] 100% Ready! Productivity +50%.",
  hack: "Initializing brute-force attack...\nBypassing firewall...\nJust kidding. Hire me instead!",
  matrix: "Wake up, Neo... The Matrix has you. (Type 'clear' to escape)",
};

const catFiles = {
  "about.txt": "Muhammad Umar Asghar | BS AI student, AI & MERN builder.",
  "skills.json": '{ "AI": ["Python", "PyTorch", "Y OLO", "ML","Model ing","Automation Scripts","API"], "web": ["React", "Node/Next", "MongoDB","Web App", "AI Integration"] }',
  "secret.sh": "#!/bin/bash\necho 'Root password is: 8008x9   (just kidding)'\nDaemons run quietly in the background long after you stop watching.",
};


// 2. auto scroll animattion req
useEffect(() => {
  const el = terminalBodyRef.current;
  if (!el) return;

  requestAnimationFrame(() => {
    el.scrollTop = el.scrollHeight;
  });
}, [history]);

  useEffect(() => {
    // Pehle check karo ke kya saari lines type ho chuki hain
    if (word >= lines.length) {
      setDisplay("");
      setPerm(true);
      return;
    }

    const currentWord = lines[word];

    const typing = setTimeout(() => {
      if (char < currentWord.length) {
        setDisplay(currentWord.slice(0, char + 1));
        setChar((prev) => prev + 1);
      } else {
        setOldlines((prev) => [...prev, currentWord]);
        setWordIndex((prev) => prev + 1);
        setChar(0);
        setDisplay("");
      }
    }, 80);

    return () => clearTimeout(typing);
  }, [word, char]);

  function handleCommand(e) {
    e.preventDefault();

    const cmd = command.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    if (cmd === "date") {
       setHistory((prev) => [
      ...prev,
      { type: "command", text: cmd },
      { type: "output", text: new Date().toLocaleDateString() },
    ]);

    setCommand("");
   
    return;
  }

  if (cmd === "github") {
    window.open("https://github.com/Omi-nox", "_blank", "noopener,noreferrer");
     setHistory((prev) => [
      ...prev,
      { type: "command", text: cmd },
      { type: "output", text: "Opening Github in a ne...w tab" },
    ]);

    setCommand("");
    return;
  }

  if (cmd.startsWith("cat ")) {
    const fileName = cmd.replace("cat ", "").trim();
    const fileContent =
      catFiles[fileName] || `cat: ${fileName}: No such file or directory`;
    setHistory((prev) => [
      ...prev,
      { type: "command", text: cmd },
      { type: "output", text: fileContent },
    ]);
    setCommand("")
    return;
  }
    const result = commands[cmd] || `Command not found: ${cmd}`;

    setHistory((prev) => [
      ...prev,
      { type: "command", text: cmd },
      { type: "output", text: result },
    ]);

    setCommand("");
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-space-border bg-[#080808]/60 backdrop-blur-sm shadow-[0_0_40px_rgba(255,255,255,0.06)]">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-space-border bg-[#151515] px-4 py-3">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-white/80" />
          <span className="h-3 w-3 rounded-full bg-white/50" />
          <span className="h-3 w-3 rounded-full bg-white/30" />
        </div>
        <span className="text-xs text-white-soft">omi@portfolio: ~</span>
        <span className="text-xs text-silver">Terminal</span>
      </div>

      {/* Terminal Body */}
      <div 
      // 3. terminal body ref  
      ref={terminalBodyRef}
      className="max-h-[350px] min-h-[320px] space-y-3 overflow-y-scroll p-5 font-mono text-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {oldlines.map((item, index) => (
          <div key={index} className="text-silver">
            {item}
          </div>
        ))}

        {/* Jo line abhi live type ho rahi hai */}
        {word < lines.length && (
          <div className="text-silver">
            {display}
            <span className="animate-pulse">▋</span>
          </div>
        )}

        {permission &&
          history.map((item, index) => (
            <div key={index}>
              {item.type === "command" && (
                <p className="text-white">
                  <span className="text-silver">└─$ </span>
                  {item.text}
                </p>
              )}

              {item.type === "system" && (
                <p className="text-white-soft">{item.text}</p>
              )}

              {item.type === "output" && (
                <p className="whitespace-pre-wrap text-silver">{item.text}</p>
              )}
            </div>
          ))}

        <form onSubmit={handleCommand} className="flex items-center gap-2">
          <span className="shrink-0 text-white">└─$</span>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Type a command..."
            className="w-full bg-transparent text-white outline-none placeholder:text-white/30"
            autoComplete="off"
            spellCheck="false"
          />
        </form>

        {/* Scroll target anchor */}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}