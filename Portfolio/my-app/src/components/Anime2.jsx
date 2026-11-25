"use client"

import React, { useEffect , useRef} from "react"

export default function Anime2() {
    //1 canvas ko pkrna chimti ref sy
    const canvasRef = useRef(null);

    useEffect(() => {
        // 2. control room
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const mouse = {
            x: -1000,
            y: -1000,
            targetX: -1000,
            targetY: -1000,
            active: false,
        }
        // 2. Mouse Move Hone Par: Canvas ke mutabiq coordinates nikalna takybher screen or canva ke coordinate align hogy
        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.targetX = e.clientX - rect.left;
            mouse.targetY = e.clientY - rect.top;
            mouse.active = true;
        };

        // 3. Mouse Screen Se Baahir Jane Par: Reset karna
        const handleMouseLeave = () => {
            mouse.active = false;
            mouse.targetX = -1000;
            mouse.targetY = -1000;
        };

        // 4. Mobile Screen Par Touch Track Karna
        const handleTouchMove = (e) => {
            if (e.touches.length > 0) { // ek finger ha ye multiple fingers ha 
                const rect = canvas.getBoundingClientRect();
                mouse.targetX = e.touches[0].clientX - rect.left;
                mouse.targetY = e.touches[0].clientY - rect.top;
                mouse.active = true;
            }
        };
        // 5. Browser Events standard tracking start karna
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);


        // 1. Resolution aur dimensions track karne ke liye variables
        let width = 0;
        let height = 0;
        let dpr = 1; // Device Pixel Ratio for safety when program runs at start

        // 2. Resize function jo screen ke pixels ko auto-adjust karega
        const resize = () => {
            if (!canvas.parentElement) return;

            // Canvas ke parent container (div/section) ka size naapna
            width = canvas.parentElement.clientWidth; // agr full scroll bar window browser screen chy to inner.width use kro jo dosry file me hint ha
            height = canvas.parentElement.clientHeight;

            // Screen ki screen quality (pixel density) naapna
            dpr = window.devicePixelRatio || 1;  // Browser run-time par real screen quality se value auto-update karna  future ke lia.

            // Sharpness Fix: Canvas ke andar ke actual pixels barhana
            canvas.width = width * dpr; // yahan multiply na kry to drawing blurry ho jati  ,pixel achy hpgaty ha 4k devices ke lia 
            // inner resolutionn ha ye browser screen ki 
            canvas.height = height * dpr;

            // CSS display size ko fix rakhna ye screen canvas ki outer size ha   
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            // Paintbrush (ctx) ko scale karna taake drawing ultra-sharp ho
            ctx.scale(dpr, dpr); // screen sqeuze ya bry hoony pr scale rhy, 500px ke hisab sy 250px na kry blky 500px pr draw kry ,ye mltiply krta ha  usy pixels me paint krta ha
        };


        // isy phly animation array packet bny gy
        // 4. Engine ke chalne ka global time counter variable
        let time = 0;
        let animationFrameId;
        const threadColors = [
    "rgba(255, 255, 255, ",  // Pure White
    "rgba(220, 220, 220, ",  // Silver White
    "rgba(180, 180, 180, ",  // Soft Silver
    "rgba(245, 245, 245, "   // Moonlight White
];
        const nodeCount=35;
        const nodes=Array.from({length:nodeCount}).map(()=>({
             x: Math.random() * (width || 800),        // Screen par random X jagah
            y: Math.random() * (height || 600),       // Screen par random Y jagah
            vx: (Math.random() - 0.5) * 0.5,          // Left ya right ghoomne ki random speed
            vy: (Math.random() - 0.5) * 0.5,          // Upar ya neeche ghoomne ki random speed
            radius: 1.5 + Math.random() * 2,          // Dot ka size (chota-bada)
            color: threadColors[Math.floor(Math.random() * threadColors.length)],
        }))
      
        resize();
        window.addEventListener("resize",resize);
        
        const render = () => {
            time += 1;
            // Mouse standard smoothing (Lerp effect)
            mouse.x += (mouse.targetX - mouse.x) * 0.1;
            mouse.y += (mouse.targetY - mouse.y) * 0.1;
            
            ctx.clearRect(0, 0, width, height)
            for(let i=0;i<nodes.length;i++){
                const n=nodes[i];
              n.x += n.vx; // X position badalna
        n.y += n.vy; // Y position badalna
           // Wall Bounce System (Deewar se takra kar wapas aana)
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}0.7`;
        ctx.fill();
                

        // Auto Connection Line Check (Nested Loop)
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          //phly node point sy dosry node point tk ka distance 
          const dx = n.x - n2.x;
          const dy = n.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy); // Distance Formulla

          // Agar faasla 130px se kam hai toh line khincho
          if (dist < 80) {
            const lineAlpha = (1 - dist / 130) * 0.15;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
           // Fix 2: Backticks Ke Sath Safe RGBA Syntax
            ctx.strokeStyle = `${n.color}0.7`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          
          
        }
           if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = "#f5f5f5";
        ctx.lineWidth = 2;
        ctx.stroke();
      } // Mouse Repulsion & Connection logic
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          // Agar mouse node ke paas ho (150px ke andar)
          if (dist < 140) {
            // 1. Mouse se Node tak line draw karo
            const lineAlpha = (1 - dist / 150) * 0.4;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `${n.color}0.7)`; // Cyan connection line
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // 2. Mouse ke hilne se nodes ko push karna (Interactive Physics)
            const force = (150 - dist) * 0.02;
            const angle = Math.atan2(dy, dx);
            n.x -= Math.cos(angle) * force;
            n.y -= Math.sin(angle) * force;
          }}

            }

         

            
      
        
            // Engine ko batana ke agla frame dobara run kare 60fps
            animationFrameId = requestAnimationFrame(render);



        }
        render();
        // 3. cleanup function 
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("resize", resize)
            cancelAnimationFrame(animationFrameId)
        }


    }, []);



    return (
        <canvas ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >

        </canvas>
    )

}
