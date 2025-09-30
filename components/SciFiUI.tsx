"use client"

import React, { useEffect, useState } from 'react'

const SciFiUI: React.FC = () => {
  const [isIntroComplete, setIsIntroComplete] = useState(false)

  // Intro animation
  useEffect(() => {
    setTimeout(() => {
      setIsIntroComplete(true)
      document.body.classList.add('intro-anim-complete')
    }, 4000)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none select-none" style={{ zIndex: 1 }}>

      {/* SciFi UI Container with different colored elements */}
      <div className="scifi-ui-container">
        <div className="ui-border left-sci"></div>
        <div className="ui-border right-sci"></div>
        <div className="ui-corner top-left-sci"></div>
        <div className="ui-corner top-right-sci"></div>
        <div className="ui-corner bottom-left-sci"></div>
        <div className="ui-corner bottom-right-sci"></div>
      </div>

      {/* Main GUI */}
      <div className={`sci-fi-gui h-screen absolute inset-0 grid grid-cols-[15%_70%_15%] grid-rows-[25%_50%_25%] items-center justify-items-center select-none pointer-events-none ${isIntroComplete ? 'intro-anim-complete' : ''}`}>
        
        {/* Top Border */}
        <div className="sci-fi-ui-border-v2 absolute -top-1 left-1/2 transform -translate-x-1/2 w-[620px] h-[30px]" style={{ display: 'none' }}>
          <svg viewBox="0 0 620 30" className="w-full h-full fill-white">
            <path d="M628.587,25.19l-7.963-13.811h-0.008L617.525,6.03A12.244,12.244,0,0,0,607.74.994H409.994V0h198.43c4.149,0,8.2,2.1,9.748,4.781l2.949,5.089h0.028l8.086,14.062A12.237,12.237,0,0,0,639.03,29h80.976v0.006h77.735a12.243,12.243,0,0,0,9.784-5.037l3.091-5.348h0.008l7.963-13.811C820.142,2.113,824.192,0,828.345,0H1029.99V1H829.029a12.237,12.237,0,0,0-9.794,5.068L811.15,20.131h-0.029l-2.948,5.089C806.618,27.9,802.573,30,798.424,30H638.345C634.192,30,630.142,27.887,628.587,25.19Z" transform="translate(-410)"></path>
          </svg>
          <div className="sci-fi-batt absolute left-1/2 bottom-0 transform -translate-x-1/2 w-3 h-1 bg-[#f63b4c] z-10"></div>
        </div>

        {/* Corner Borders */}
        {['b'].map(pos => (
          <div key={pos} className={`sci-fi-ui-c-border absolute w-1/2 flex items-end justify-end transition-all duration-300 ${pos === 't' ? 'top-0 -translate-y-full' : 'bottom-0 translate-y-full scale-x-[-1] scale-y-[-1]'}`}>
            <svg viewBox="0 0 620 30" className="w-full fill-white opacity-30">
              <path d="M628.587,25.19l-7.963-13.811h-0.008L617.525,6.03A12.244,12.244,0,0,0,607.74.994H409.994V0h198.43c4.149,0,8.2,2.1,9.748,4.781l2.949,5.089h0.028l8.086,14.062A12.237,12.237,0,0,0,639.03,29h80.976v0.006h77.735a12.243,12.243,0,0,0,9.784-5.037l3.091-5.348h0.008l7.963-13.811C820.142,2.113,824.192,0,828.345,0H1029.99V1H829.029a12.237,12.237,0,0,0-9.794,5.068L811.15,20.131h-0.029l-2.948,5.089C806.618,27.9,802.573,30,798.424,30H638.345C634.192,30,630.142,27.887,628.587,25.19Z" transform="translate(-410)"></path>
            </svg>
            <span className="sci-fi-batt absolute left-1/2 bottom-0 transform -translate-x-1/2 w-3 h-1 bg-[#f63b4c]"></span>
          </div>
        ))}

        {/* Side Borders */}
        {['l', 'r'].map(side => (
          <div key={side} className={`sci-fi-ui-border absolute ${side === 'l' ? 'left-12' : 'right-12'} flex flex-col items-center justify-center select-none h-[80vh] z-10 before:absolute before:inset-y-0 before:w-px before:bg-[rgba(255,255,255,0.3)]`} style={{ display: 'flex' }}>
            <i className={`sci-fi-cap w-1 h-1 border-4 border-solid absolute -left-1 ${side === 'l' ? 'top-[-2vh]' : 'top-[-2vh]'} border-t-[#f63b4c] border-transparent`}></i>
            <span className="sci-fi-batt block w-1 h-3 bg-[#f63b4c]"></span>
            <i className={`sci-fi-cap w-1 h-1 border-4 border-solid absolute -left-1 ${side === 'l' ? 'bottom-[-2vh]' : 'bottom-[-2vh]'} border-b-[#f63b4c] border-transparent`}></i>
          </div>
        ))}

        {/* Cross Pattern */}
        <div className="sci-fi-ui-cross absolute inset-0 transition-all duration-600 opacity-50">
          <div className="sci-fi-border-x absolute top-[10%] bottom-[10%] left-1/2 w-px bg-[rgba(255,255,255,0.15)] transform rotate-[110deg]"></div>
          <div className="sci-fi-border-x absolute top-[10%] bottom-[10%] left-1/2 w-px bg-[rgba(255,255,255,0.15)] transform -rotate-[110deg]"></div>
          <div className="sci-fi-border-horz absolute top-1/2 left-0 right-0 h-px bg-[rgba(255,255,255,0.15)]" style={{ display: 'none' }}></div>
          <div className="sci-fi-border-vert absolute top-[10vh] bottom-[10vh] left-1/2 w-px bg-[rgba(255,255,255,0.15)]">
            {['t', 'b'].map(pos => (
              <div key={pos} className={`sci-fi-dot rounded-full w-1.5 h-1.5 bg-[rgba(255,255,255,0.5)] absolute -left-0.5 ${pos === 't' ? 'top-0' : 'bottom-0'}`}>
                <div className="sci-fi-x-hair w-8 h-8 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  {[...Array(4)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`sci-fi-line w-px h-[40%] bg-[rgba(255,255,255,0.15)] absolute ${
                        i === 0 ? 'top-0 left-0 origin-top-left -rotate-45' :
                        i === 1 ? 'top-0 right-0 origin-top-right rotate-45' :
                        i === 2 ? 'bottom-0 left-0 origin-bottom-left rotate-45' :
                        'bottom-0 right-0 origin-bottom-right -rotate-45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Side Circles */}
        {['l', 'r'].map(side => (
          <div key={side} className={`sci-fi-ui-circles ${side === 'l' ? 'col-start-1 row-start-2' : 'col-start-3 row-start-2'} justify-self-center self-center`}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="sci-fi-circle w-1.5 h-1.5 rounded-full border border-white block my-5"></div>
            ))}
          </div>
        ))}

        {/* Text Areas */}
        {[
          { side: 'r', title: 'SciFi Mission', pos: 'right-[15%]' },
          { side: 'l', title: 'Space Domination', pos: 'left-[15%]' }
        ].map(({ side, title, pos }) => (
          <div key={side} className={`sci-fi-ui-text w-25 absolute bottom-15 ${pos}`}>
            <h5 className="uppercase tracking-widest text-xs mb-1 invisible whitespace-nowrap">{title}</h5>
            <div className="sci-fi-t-o overflow-hidden h-0">
              <svg viewBox="0 0 101 67" className="w-full fill-white">
                <path d="M767,453h-1v-1h4v1h-3Zm1-22h1v1h-1v-1Zm-7,0h5v1h-5v-1Zm-9,0h4v1h-4v-1Zm-7,0h5v1h-5v-1Zm-4,0h2v1h-2v-1Zm-3,0h2v1h-2v-1Zm-2,0h1v1h-1v-1Zm17,3H735v-1h18v1Zm-20-3h2v1h-2v-1Zm-15,0h14v1H718v-1Zm16,3H715v-1h19v1Zm-37-3h18v1H697v-1Zm17,3H694v-1h20v1Zm-29-1h7v1h-7v-1Zm-4-2h10v1H681v-1Zm-12,0h9v1h-9v-1Zm15,3H669v-1h15v1Zm0,2H669v-1h15v1Zm-4,2H669v-1h11v1Zm-9,2h-2v-1h2v1Zm5-1v1h-4v-1h4Zm2,3h-9v-1h9v1Zm-7,2h-2v-1h2v1Zm0,2h-2v-1h2v1Zm4,2h-6v-1h6v1Zm-2,2h-4v-1h4v1Zm3,2h-7v-1h7v1Zm23,2H669v-1h30v1Zm-28,2h-2v-1h2v1Zm3-1v1h-2v-1h2Zm4,0v1h-3v-1h3Zm5,0v1h-4v-1h4Zm10,0v1h-8v-1h8Zm4,0v1h-3v-1h3Zm20,3H669v-1h48v1Zm-32,2H669v-1h16v1Zm-13,2h-3v-1h3v1Zm5-1v1h-4v-1h4Zm5,0v1h-2v-1h2Zm4,1v-1h4v1h-4Zm0-3h9v1h-9v-1Zm12,0v1h-1v-1h1Zm3,0v1h-1v-1h1Zm4,0v1h-2v-1h2Zm4,0v1h-3v-1h3Zm0,5H669v-1h40v1Zm-34,2h-6v-1h6v1Zm-5,32h-1v-1h1v1Zm45-18H671v-1h44v1Zm-38,18h-5v-1h5v1Zm9,0h-4v-1h4v1Zm7,0h-5v-1h5v1Zm4,0h-2v-1h2v1Zm3,0h-2v-1h2v1Zm2,0h-1v-1h1v1Zm-10-13v1h-2v-1h2Zm-7,10h18v1H685v-1Zm20,3h-2v-1h2v1Zm15,0H706v-1h14v1Zm-16-3h19v1H704v-1Zm37,3H723v-1h18v1Zm-17-3h20v1H724v-1Zm29,1h-7v-1h7v1Zm4,2H747v-1h10v1Zm12-2H754v-1h15v1Zm0-2H754v-1h15v1Zm0-2H758v-1h11v1Zm0-2h-2v-1h2v1Zm-7,0v-1h4v1h-4Zm7-2h-9v-1h9v1Zm0-2h-2v-1h2v1Zm0-2h-2v-1h2v1Zm0-2h-6v-1h6v1Zm0-2h-4v-1h4v1Zm0-2h-7v-1h7v1Zm0-2H739v-1h30v1Zm0-2h-2v-1h2v1Zm-5,0v-1h2v1h-2Zm-4,0v-1h3v1h-3Zm-5,0v-1h4v1h-4Zm-10,0v-1h8v1h-8Zm-4,0v-1h3v1h-3Zm28-2H721v-1h48v1Zm0-2H753v-1h16v1Zm0-2h-3v-1h3v1Zm-8,0v-1h4v1h-4Zm-5,0v-1h2v1h-2Zm-4-1v1h-4v-1h4Zm0,3h-9v-1h9v1Zm-12,0v-1h1v1h-1Zm-3,0v-1h1v1h-1Zm-4,0v-1h2v1h-2Zm-4,0v-1h3v1h-3Zm40-4H729v-1h40v1Zm0-2h-6v-1h6v1Zm-25-20H731v-1h13v1Zm-12,2h-2v-1h2v1Zm-1-10h-2v-1h2v1Zm-2,2h-2v-1h2v1Zm0,2H716v-1h13v1Zm-6-2v-1h2v1h-2Zm-3,0v-1h2v1h-2Zm-3,0v-1h2v1h-2Zm10-2H715v-1h12v1Zm-11,2H701v-1h15v1Zm-4-2H696v-1h16v1Zm-23,11h3v1h-3v-1Zm1-6h3v1h-3v-1Zm3,3h-3v-1h3v1Zm5,11h4v1h-4v-1Zm3-11h-6v-1h6v1Zm-3-2h-4v-1h4v1Zm3-2h-3v-1h3v1Zm0,1h4v1h-4v-1Zm2-2h7v1h-7v-1Zm7,3h-3v-1h3v1Zm-7,1h10v1H703v-1Zm0,2h8v1h-8v-1Zm0,10h7v1h-7v-1Zm3-8h13v1H706v-1Zm5,8h6v1h-6v-1Zm15-9v-1h2v1h-2Zm-5,0v-1h2v1h-2Zm-2,0v-1h1v1h-1Zm-4,0v-1h2v1h-2Zm14-2H715v-1h14v1Zm-15,2h-2v-1h2v1Zm-1-7h2v1h-2v-1Zm8,3h-7v-1h7v1Zm-4,10h15v1H717v-1Zm6,4h-5v-1h5v1Zm-2,1v1h-3v-1h3Zm2,0h6v1h-6v-1Zm10,3H715v-1h18v1Zm-17,4h-2v-1h2v1Zm6,1h2v1h-2v-1Zm33-5h-3v-1h3v1Zm-20,0v-1h15v1H735Zm-4-3h23v1H731v-1Zm27,2v1h-2v-1h2Zm-41,4h45v1H717v-1Zm10,2h1v1h-1v-1Zm-2,4h2v1h-2v-1Zm-5,2v1h-3v-1h3Zm-5,2h5v1h-5v-1Zm2,11h-2v-1h2v1Zm-8,7h2v1h-2v-1Zm0-2h13v1H709v-1Zm6,2v1h-2v-1h2Zm3,0v1h-2v-1h2Zm3,0v1h-2v-1h2Zm-10,2h12v1H711v-1Zm11-2h15v1H722v-1Zm4,2h16v1H726v-1Zm15-4h12v1H741v-1Zm7,4h4v1h-4v-1Zm2-2h7v1h-7v-1Zm10-1h-3v-1h3v1Zm-6-2v-1h5v1h-5Zm-1,0h-4v-1h4v1Zm-3-3h10v1H750v-1Zm12-3h-2v-1h2v1Zm-9-1h2v1h-2v-1Zm3,0h2v1h-2v-1Zm-7,3v-1h8v1h-8Zm-31-1h1v1h-1v-1Zm8,1h-2v-1h2v1Zm-9,3h7v1h-7v-1Zm6,2h2v1h-2v-1Zm4-5v-1h8v1h-8Zm-2,1h10v1H725v-1Zm3,2h3v1h-3v-1Zm0,2h7v1h-7v-1Zm5-2h4v1h-4v-1Zm4-2h6v1h-6v-1Zm0,4h3v1h-3v-1Zm3-2h4v1h-4v-1Zm0-6h4v1h-4v-1Zm0,3h-4v-1h12v1h-8Zm5,1h3v1h-3v-1Zm1-4h3v1h-3v-1Zm-1,6h3v1h-3v-1Zm-24-3v-1h2v1h-2Zm-2-3h13v1H719v-1Zm8-8v1h-6v-1h6Zm8,0v1h-7v-1h7Zm5,1h-4v-1h4v1Zm22,6H719v-1h43v1Zm4,6h-5v-1h5v1Zm-8-3h6v1h-6v-1Zm-15,11v-1h4v1h-4Zm-2-3h7v1h-7v-1Zm-32,3h-2v-1h2v1Zm-2-8H694v-1h13v1Zm1-2h-2v-1h2v1Zm4-1v1h-2v-1h2Zm11,3H709v-1h14v1Zm-8-14h-6v-1h6v1Zm-10-3h18v1H705v-1Zm-2,1H688v-1h15v1Zm-23,0v-1h5v1h-5Zm41-4H676v-1h45v1Zm-10-2h-1v-1h1v1Zm2-4h-2v-1h2v1Zm-15-12h-4v-1h4v1Zm-8-2v-1h12v1H690Zm7-6H685v-1h12v1Zm-7-4h-4v-1h4v1Zm-2,2h-7v-1h7v1Zm-10,1h3v1h-3v-1Zm6,2v1h-5v-1h5Zm1,0h4v1h-4v-1Zm-5,6h2v1h-2v-1Zm5,1h-2v-1h2v1Zm-4-3h8v1h-8v-1Zm7-1H678v-1h10v1Zm-12,4v-1h2v1h-2Zm-4-5h5v1h-5v-1Zm8,3h-6v-1h6v1Zm15-11v1h-4v-1h4Zm2,3h-7v-1h7v1Zm51,5v1h-2v-1h2Zm16,10H736v-1h28v1Zm5,45h-9v-1h9v1Z" transform="translate(-669 -431)"></path>
              </svg>
            </div>
          </div>
        ))}

        {/* Central Content Area */}
        <section className="col-start-2 row-start-2 relative perspective-[300px] pointer-events-auto">
          <div className="flex justify-center items-center transform-style-preserve-3d h-full">
            
            {/* Tics */}
            {['t', 'b'].map(pos => (
              <div key={pos} className={`sci-fi-ui-tics absolute left-0 right-0 select-none flex items-center justify-center ${pos === 't' ? 'bottom-[15vh]' : 'top-[15vh] scale-y-[-1]'}`}>
                {[...Array(50)].map((_, i) => (
                  <i key={i} className="sci-fi-tic bg-[rgba(255,255,255,0.3)] w-px h-2.5 relative inline-block mx-1 whitespace-nowrap before:absolute before:w-full before:h-0.5 before:left-0 before:bg-white"></i>
                ))}
              </div>
            ))}

            {/* Inner Borders */}
            {['b'].map(pos => (
              <div key={pos} className={`sci-fi-ui-inner-border absolute w-[40vw] border-l-[3px] border-r-[3px] border-white ${pos === 't' ? 'top-[7vh] border-t-[3px] h-2' : 'bottom-[7vh] border-b-[3px] h-2 flex items-center justify-center'}`}>
                {pos === 'b' && (
                  <button className="cursor-pointer m-auto bg-[#0f0026] border border-[#00ffc3] p-0 w-12 h-12 outline-none transition-all duration-1000 transform scale-100 text-[#afe3d7] rounded-full absolute hover:scale-125 hover:border-[#afe3d7] pointer-events-auto">
                    <span className="sci-fi-border w-full h-full absolute inset-0 border border-[#00ffc3] shadow-[0_0_10px_#00ffc3] rounded-full flex items-center justify-center animate-[zoomFade_2.3s_cubic-bezier(0.21,0.61,0.35,1)_infinite]"></span>
                    <svg viewBox="0 0 16 16" className="block w-4 h-4 m-auto object-contain fill-[#f63b4c] relative -left-px transition-all duration-300">
                      <path d="M8,12c-0.232,0-0.463-0.08-0.651-0.241l-7.759-6.65L0.892,3.59L8,9.683l7.108-6.093l1.302,1.519l-7.759,6.65 C8.463,11.92,8.232,12,8,12z"></path>
                    </svg>
                  </button>
                )}
              </div>
            ))}

            {/* Main Title Area */}
            <div className="sci-fi-ui-grid relative inset-0 h-screen w-screen grid grid-cols-[15%_70%_15%] grid-rows-[25%_50%_25%] pointer-events-none">
              <div className="sci-fi-ui-box col-start-2 row-start-2 text-center flex items-center justify-center relative select-none pointer-events-none">
                
                {/* UI Effects */}
                <div className="sci-fi-ui-fx absolute inset-0 border border-[rgba(255,255,255,0.3)] select-none pointer-events-none flex items-center">
                  {/* Corners */}
                  {[
                    'top-[-4px] left-[-4px] border-l border-t',
                    'top-[-4px] right-[-4px] border-r border-t', 
                    'bottom-[-4px] right-[-4px] border-b border-r',
                    'bottom-[-4px] left-[-4px] border-b border-l'
                  ].map((pos, i) => (
                    <span key={i} className={`sci-fi-ui-corner w-[1vw] h-[1vw] absolute border-[#f63b4c] ${pos}`}></span>
                  ))}
                  
                  {/* Inner Borders */}
                  {['l', 'r'].map(side => (
                    <div key={side} className={`sci-fi-ui-inner-border absolute h-4/5 w-2 border-t-[3px] border-b-[3px] border-white ${side === 'l' ? 'left-12 border-l-[3px]' : 'right-12 border-r-[3px]'}`}></div>
                  ))}
                  
                  {/* Battery Indicators */}
                  {[
                    { pos: 'l', classes: 'left-[-6px] flex-col', items: 'w-3 h-1 my-[70px] block' },
                    { pos: 'r', classes: 'right-[-6px] flex-col', items: 'w-3 h-1 my-[70px] block' },
                    { pos: 't', classes: 'top-[-6px] left-1/2 transform -translate-x-1/2', items: 'w-1 h-3 mx-[70px] inline-block' },
                    { pos: 'b', classes: 'bottom-[-6px] left-1/2 transform -translate-x-1/2', items: 'w-1 h-3 mx-[70px] inline-block' }
                  ].map(({ pos, classes, items }) => (
                    <div key={pos} className={`sci-fi-ui-batts absolute whitespace-nowrap flex items-center justify-center ${classes}`}>
                      {[...Array(2)].map((_, i) => (
                        <span key={i} className={`sci-fi-batt bg-white ${items}`}></span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        @keyframes zoomFade {
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .sci-fi-title {
          font-family: 'TTSquaresCondensed-Thin', sans-serif;
        }
        .intro-anim-complete .sci-fi-ui-cross {
          transition: opacity 1s cubic-bezier(0.445, 0.05, 0.55, 0.95) 3s;
        }
        .scifi-ui-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          pointer-events: none;
        }
        .ui-border.left-sci, .ui-border.right-sci {
          position: absolute;
          background: #ffffff;
          box-shadow: 0 0 10px #ffffff;
          width: 2px;
          height: 80vh;
          top: 10%;
        }
        .ui-border.left-sci {
          left: 3vw;
        }
        .ui-border.right-sci {
          right: 3vw;
        }
        .ui-corner.top-left-sci, .ui-corner.top-right-sci, .ui-corner.bottom-left-sci, .ui-corner.bottom-right-sci {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid #f63b4c;
        }
        .ui-corner.top-left-sci {
          top: 50px;
          left: 50px;
          border-right: none;
          border-bottom: none;
        }
        .ui-corner.top-right-sci {
          top: 50px;
          right: 50px;
          border-left: none;
          border-bottom: none;
        }
        .ui-corner.bottom-left-sci {
          bottom: 50px;
          left: 50px;
          border-right: none;
          border-top: none;
        }
        .ui-corner.bottom-right-sci {
          bottom: 50px;
          right: 50px;
          border-left: none;
          border-top: none;
        }
      `}</style>
    </div>
  )
}

export default SciFiUI