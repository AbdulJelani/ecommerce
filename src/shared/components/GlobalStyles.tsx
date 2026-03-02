import React from "react";
import { T } from "../../shared/utils/constants";

export const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{background:${T.bg};color:${T.text};font-family:'DM Sans',sans-serif;font-size:14px;line-height:1.6;-webkit-font-smoothing:antialiased}
    ::-webkit-scrollbar{width:6px;height:6px}
    ::-webkit-scrollbar-track{background:${T.surface}}
    ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px}
    ::-webkit-scrollbar-thumb:hover{background:${T.borderLight}}
    input,select,textarea{font-family:inherit}
    .serif{font-family:'Cormorant Garamond',serif}
    .mono{font-family:'DM Mono',monospace}
    @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes slideInRight{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}
    @keyframes slideInLeft{from{opacity:0;transform:translateX(-100%)}to{opacity:1;transform:translateX(0)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    .fade-up{animation:fadeUp 0.5s ease forwards}
    .fade-in{animation:fadeIn 0.3s ease forwards}
    .slide-right{animation:slideInRight 0.35s cubic-bezier(0.16,1,0.3,1) forwards}
    .scale-in{animation:scaleIn 0.25s ease forwards}
    .product-card{transition:transform 0.3s ease,box-shadow 0.3s ease}
    .product-card:hover{transform:translateY(-4px);box-shadow:0 12px 40px rgba(0,0,0,0.7)}
    .btn-primary{transition:all 0.2s ease}
    .btn-primary:hover{filter:brightness(1.1);transform:translateY(-1px)}
    .btn-primary:active{transform:translateY(0)}
    .img-lazy{transition:opacity 0.4s ease}
    .gold-text{background:linear-gradient(135deg,${T.gold},${T.goldLight},${T.gold});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .border-gold{border-color:${T.gold}!important}
    .overlay{position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:40;backdrop-filter:blur(4px)}
    input[type=range]{-webkit-appearance:none;height:4px;border-radius:2px;background:${T.border};outline:none}
    input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:${T.gold};cursor:pointer}
    .checkbox-custom{width:16px;height:16px;border:1.5px solid ${T.borderLight};border-radius:2px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.2s}
    .stagger > *:nth-child(1){animation-delay:0.05s}
    .stagger > *:nth-child(2){animation-delay:0.1s}
    .stagger > *:nth-child(3){animation-delay:0.15s}
    .stagger > *:nth-child(4){animation-delay:0.2s}
    .stagger > *:nth-child(5){animation-delay:0.25s}
    .stagger > *:nth-child(6){animation-delay:0.3s}
    .stagger > *:nth-child(7){animation-delay:0.35s}
    .stagger > *:nth-child(8){animation-delay:0.4s}
    .stagger > *:nth-child(9){animation-delay:0.45s}
    .stagger > *:nth-child(10){animation-delay:0.5s}
    .stagger > *:nth-child(11){animation-delay:0.55s}
    .stagger > *:nth-child(12){animation-delay:0.6s}
    @media(max-width:768px){.hide-mobile{display:none!important}}
    @media(min-width:769px){.show-mobile{display:none!important}}
  `}</style>
);
