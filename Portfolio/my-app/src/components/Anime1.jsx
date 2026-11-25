"use client"
import React,{useEffect,useRef} from "react"

function Stars(){
    const canvasRef = useRef(null);

    useEffect(()=>{
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx=canvas.getContext("2d");
        if(!ctx) return;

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


        let width=0;
        let height=0
        let dpr=1;

        const resize = () =>{
            if(!canvas.parentElement) return;
            width = canvas.parentElement.clientWidth;
            height = canvas.parentElement.clientHeight;

            dpr=window.devicePixelRatio || 1;

            canvas.width = width * dpr;
            canvas.height= height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.scale(dpr,dpr)
        
        }
              resize();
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
      
        let time=0;
        let animfps;
        const render=()=>{
            time+=1;
            ctx.clearRect(0,0,width,height);
          
       
            for(let i=0; i<nodes.length;i++){
                const n =nodes[i];
              
        n.x += n.vx*2; // X position badalna
        n.y += n.vy*2; // Y position badalna
           // Wall Bounce System (Deewar se takra kar wapas aana)
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

         ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}0.7)`;
        ctx.fill();
        // Mouse Repulsion & Connection logic
        
            }
            animfps=requestAnimationFrame(render);
        }
        render();
        window.addEventListener("resize",resize)
        return()=>{
                window.removeEventListener("resize",resize)
                cancelAnimationFrame(animfps)
                window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            window.removeEventListener("touchmove", handleTouchMove);
        }

    },[]);

    return(
        <canvas ref={canvasRef}
         className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >  

        </canvas>
    )

}
export default Stars;