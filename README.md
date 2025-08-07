# Binary Tree Visualizer

A modern, interactive web-based visualization for binary search trees with advanced pan/zoom controls, real-time status tracking, and smooth animations.

## What is a Binary Tree

A binary search tree is a hierarchical data structure where each node can have at most two children. The key property is that for any given node:
- All values in the left subtree are **less than** the node's value
- All values in the right subtree are **greater than** the node's value

This ordering enables efficient searching, insertion, and deletion operations with O(log n) average time complexity.

## How It Works

- **Insertion**: New values traverse from root to leaf, going left for smaller values and right for larger values
- **Search**: Finding values follows the same path, eliminating half the remaining nodes at each step
- **Animation**: Each operation is visualized step-by-step with color-coded nodes (blue = visiting, green = found/inserted, red = eliminated)

## Features

- **🎯 Modern dark theme** with professional styling and improved contrast
- **🖱️ Advanced navigation** - zoom toward cursor, smooth panning, reset view button
- **⚡ Real-time status** tracking with live operation display and node counter
- **🎮 Interactive controls** - add, search, quick fill, animated fill with speed control
- **📊 Visual feedback** - color-coded animations and zoom level indicator
- **🔧 Performance optimized** with selective redrawing and graphics buffering


## Code Structure
* **Node.js** - Defines the Node class, the building block of the binary tree.
Nodes store their value, references to both of their child nodes, and
information to to draw them on-screen (e.g. x and y-coordinates, colors, etc.)
* **Tree.js** - Defines the Tree class, which serves as both a wrapper for the
root node of the binary tree (e.g. providing functions for searching the tree
    for values), and the primary class responsible for animating the binary tree
* **Controls.js** - Defines the Controls class, which connects the buttons
(e.g. Clear, Quick Fill, etc.) to the animation functions of the Tree class
* **Explorer.js** - Defines the Explorer class, which adjusts the size and
position of the tree to allow for panning and zooming over the entire tree
* **sketch.js** - Instantiates all the necessary objects to run the
visualization

**See each file for more detailed documentation, and in-depth explanations of
how each class functions**

## Built With

- **p5.js** - Graphics and animation library
- **HTML5 Canvas** - High-performance rendering
- **Modern JavaScript** - ES6+ with clean, maintainable code
