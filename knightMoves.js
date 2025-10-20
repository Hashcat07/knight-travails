function knightMoves(start, end) {
    if (start[0] === end[0] && start[1] === end[1]) {
        console.log("You're already at the destination!");
        return [start];
    }

    if (
        start[0] < 0 || start[0] > 7 || start[1] < 0 || start[1] > 7 ||
        end[0] < 0 || end[0] > 7 || end[1] < 0 || end[1] > 7
    ) {
        console.log("Invalid input");
        return [];
    }

    let queue = [{ position: start, path: [start] }];
    let visited = new Set();
    visited.add(start.toString());

    while (queue.length > 0) {
        let { position, path } = queue.shift();

        if (position[0] === end[0] && position[1] === end[1]) {
            console.log(`You made it in ${path.length - 1} moves!`);
            console.log("Path:");
            path.forEach(p => console.log(`[${p[0]}, ${p[1]}]`));
            return path;
        }

        let next = nextMoves(position);
        next.forEach(node => {
            let key = node.toString();
            if (!visited.has(key)) {
                visited.add(key);
                queue.push({ position: node, path: [...path, node] });
            }
        });
    }

    console.log("No path found");
    return [];
}

function nextMoves(node) {
    let generated = [
        [node[0] + 2, node[1] + 1],
        [node[0] + 1, node[1] + 2],
        [node[0] - 1, node[1] + 2],
        [node[0] - 2, node[1] + 1],
        [node[0] - 2, node[1] - 1],
        [node[0] - 1, node[1] - 2],
        [node[0] + 1, node[1] - 2],
        [node[0] + 2, node[1] - 1]
    ];
    return generated.filter(([x, y]) => x >= 0 && x <= 7 && y >= 0 && y <= 7);
}

knightMoves([0,0],[7,7])