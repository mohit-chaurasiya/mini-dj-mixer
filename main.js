const sketch = require("./sketch");

const loop = (world) => {
    while (sketch.running()) {
        sketch.update();
        sketch.draw();
    }
};

const main = () => {
    const world = sketch.setup();
    loop(world);
    sketch.teardown();
};

main();
