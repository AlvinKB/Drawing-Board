let canvas = document.createElement("canvas");
document.body.appendChild(canvas);

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
canvas.style.border = "1px solid black";

let ctx = canvas.getContext("2d");

let isMouseDown = false;



document.addEventListener("mousedown", function(clientInfo) {
    isMouseDown = true;

        if (isMouseDown) {
        drawMarker(clientInfo);
    }
});

document.addEventListener("mouseup", function() {
    isMouseDown = false;
});

function drawMarker(clientInfo) {
    let ctx = canvas.getContext("2d");

    ctx.lineWidth = 15;
    ctx.strokeStyle = "#58A8D8";
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(clientInfo.clientX, clientInfo.clientY);

    let ctxCordinateXDirection = clientInfo.clientX
    let ctxCordinateYDirection = clientInfo.clientY

    ctx.stroke(); 

    document.addEventListener("mousemove", (clientInfo) => {
        console.log(ctxCordinateXDirection + ctxCordinateYDirection);

        ctx.bezierCurveTo(  
            clientInfo.clientX, clientInfo.clientY,
            clientInfo.clientX, clientInfo.clientY,
            clientInfo.clientX, clientInfo.clientY
        );
        ctx.stroke();
    });
}