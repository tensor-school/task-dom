export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level) {
    function buildNode(depth) {
        const node = document.createElement('div');
        node.classList.add(`item_${depth}`);

        if (depth < level) {
            for (let i = 0; i < childrenCount; i++) {
                node.appendChild(buildNode(depth + 1));
            }
        }

        return node;
    }

    return buildNode(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);

    const nodesToReplace = tree.querySelectorAll('.item_2');

    nodesToReplace.forEach((oldNode) => {
        const newNode = document.createElement('section');
        oldNode.classList.forEach((cls) => newNode.classList.add(cls));
        while (oldNode.firstChild) {
            newNode.appendChild(oldNode.firstChild);
        }
        oldNode.parentNode.replaceChild(newNode, oldNode);
    });

    return tree;
}
