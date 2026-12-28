const $=i=>document.getElementById(i);
const db=()=>JSON.parse(localStorage.getItem("db")||"{}");
const save=d=>localStorage.setItem("db",JSON.stringify(d));
const me=()=>localStorage.getItem("me");
function koru(){if(!me()||!db()[me()])location.href="index.html"}
function out(){localStorage.removeItem("me");location.href="index.html"}
