"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
// import useGSAP from "@gsap/react";
import { useGSAP } from "@gsap/react";

function App() {
    const letters = ["S", "Y", "N", "O", "N", "Y", "S"];
    const containerRef = useRef(null);

    // useEffect(() => {
    //     const spans = containerRef.current.querySelectorAll(".letter");

    //     const tl = gsap.timeline({
    //         defaults: {
    //             duration: 0.7,
    //             ease: "power3.out"
    //         }
    //     });

    //     // Both N's come from above
    //     tl.fromTo(
    //         [spans[2], spans[4]],
    //         { opacity: 0, y: -100 },
    //         { opacity: 1, y: 0 }
    //     );

    //     // Both Y's come from below
    //     tl.fromTo(
    //         [spans[1], spans[5]],
    //         { opacity: 0, y: 100 },
    //         { opacity: 1, y: 0 }
    //     );

    //     // Both S's come from opposite sides
    //     tl.fromTo(
    //         [spans[0], spans[6]],
    //         { opacity: 0, x: (i) => i === 0 ? -100 : 100 },
    //         { opacity: 1, x: 0 }
    //     );

    //     // O appears in the center
    //     tl.fromTo(
    //         spans[3],
    //         { opacity: 0, scale: 0 },
    //         { opacity: 1, scale: 1 }
    //     );

    // }, []);

    useGSAP(() => {
        const spans = containerRef.current.querySelectorAll(".letter");
        gsap.from(spans, {
            x: -400,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.03,
            mask: "letters"
        });

    }, []);

    return (
        <div className="bg-gray-200 overflow-hidden w-full h-[100dvh] flex justify-center items-center  ">

            <div className="text h-screen  w-full  relative">



                <h1
          ref={containerRef}
className=" text-[20dvw] leading-none  m-0 p-0 absolute bottom-[-15vh] overflow-hidden"
                >
                  

                    {letters.map((letter, index) => (
                        <div
                            key={index}
                            className="overflow-hidden  inline-block  "
                        >
                            <span className="letter inline-block">
                                {letter}
                            </span>
                        </div>
                    ))}
                </h1>
            </div>

        </div>
    );
}

export default App;