const emojiContainer = document.getElementById("emoji-container");
const emojis = [...CONFIG.floatingEmojis.hearts, ...CONFIG.floatingEmojis.bears];

for(let i=0; i<30; i++){
    const span = document.createElement("span");
    span.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    span.style.position = "absolute";
    span.style.left = Math.random()*100 + "%";
    span.style.top = Math.random()*100 + "%";
    span.style.fontSize = (Math.random()*30 + 20) + "px";
    span.style.opacity = Math.random();
    span.style.animation = `float ${CONFIG.animations.floatDuration} linear infinite`;
    emojiContainer.appendChild(span);
}
