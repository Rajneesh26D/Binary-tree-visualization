class Explorer {
    static ZOOMFACTOR = 1.1;

    constructor(canvas, graphicsBuffer, drawFunction, zoomFactor = Explorer.ZOOMFACTOR) {
        this.canvas = canvas;
        this.graphicsBuffer = graphicsBuffer;
        this.drawFunction = drawFunction;

        this.offsetX = 0;
        this.offsetY = 0;
        this.zoom = 1;

        this.zoomFactor = zoomFactor;

        this.graphicsBuffer.push();

        canvas.addEventListener("wheel", this.wheel.bind(this));
        canvas.addEventListener("mousemove", this.mouseMove.bind(this));
    }

    reset() {
        this.offsetX = 0;
        this.offsetY = 0;
        this.zoom = 1;

        this.graphicsBuffer.pop();
        this.graphicsBuffer.push();

        this.drawFunction();
    }

    resetView() {
        this.graphicsBuffer.pop();
        this.graphicsBuffer.push();

        this.offsetX = 0;
        this.offsetY = 0;
        this.zoom = 1;

        this.drawFunction();
        
        // Update zoom display if it exists
        let zoomDisplay = document.getElementById('zoom-display');
        if (zoomDisplay) {
            zoomDisplay.innerText = `Zoom: ${this.zoom.toFixed(2)}`;
        }
    }

    mouseMove(event) {
        if(mouseIsPressed) {
            var deltaX = (1/this.zoom) * event.movementX;
            var deltaY = (1/this.zoom) * event.movementY;

            this.graphicsBuffer.translate(deltaX, deltaY);

            this.offsetX += deltaX;
            this.offsetY += deltaY;

            this.drawFunction();
        }
    }

    wheel(event) {
        // Zoom toward cursor instead of center
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const deltaX = (mouseX - this.offsetX) / this.zoom;
        const deltaY = (mouseY - this.offsetY) / this.zoom;

        var zoomFactor;

        if(event.deltaY < 0) {
            zoomFactor = this.zoomFactor
        } else if(event.deltaY > 0){
            zoomFactor = 1/this.zoomFactor
        } else {
            zoomFactor = 1;
        }

        // Limit zoom range
        const newZoom = this.zoom * zoomFactor;
        if (newZoom < 0.2 || newZoom > 5) return;

        this.graphicsBuffer.translate(deltaX, deltaY);
        this.graphicsBuffer.scale(zoomFactor);
        this.graphicsBuffer.translate(-deltaX, -deltaY);

        this.zoom = newZoom;

        this.drawFunction();

        // Update zoom display if it exists
        let zoomDisplay = document.getElementById('zoom-display');
        if (zoomDisplay) {
            zoomDisplay.innerText = `Zoom: ${this.zoom.toFixed(2)}`;
        }

        event.preventDefault();
        return false;
    }
}
