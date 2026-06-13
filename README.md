# IP Address Class Viewer - Web Interface

A web-based interface to display IP address ranges for different network classes using your C program.

## Features

✨ **Interactive Web Interface** - Select IP classes with buttons
- **Class A, B, C Support** - View different network class ranges
- **Beautiful UI** - Modern, responsive design with gradient backgrounds
- **Copy Output** - Easily copy generated IP addresses
- **Real-time Compilation** - Automatically compiles your C program

## Setup Instructions

### Step 1: Install Node.js dependencies
```bash
npm install
```

This will install Express and other required packages.

### Step 2: Start the server
```bash
npm start
```

Or directly run:
```bash
node server.js
```

You should see:
```
Compiling C program...
Compilation successful!
Server running at http://localhost:3000
```

### Step 3: Open in Browser
- Navigate to **http://localhost:3000**
- Click any of the three class buttons (A, B, C)
- The web interface will run your C program and display the IP addresses

## File Structure

```
.
├── main.c              # Your C program
├── package.json        # Node.js dependencies
├── server.js           # Express backend server
└── public/
    └── index.html      # Web interface (frontend)
```

## How It Works

1. **Backend (server.js)**:
   - Compiles your C program when the server starts
   - Receives requests from the web interface
   - Pipes the selected class (A, B, or C) to your C program
   - Captures and returns the output as JSON

2. **Frontend (index.html)**:
   - Provides an interactive interface with three buttons
   - Sends the selected class to the backend API
   - Displays the generated IP addresses
   - Allows copying the output to clipboard

## Troubleshooting

**Port already in use?**
- Edit `server.js` and change `PORT = 3000` to another number like `3001`

**Compilation fails?**
- Make sure gcc is installed on your system
- Check that main.c is in the same directory as server.js

**Large output?**
- The server can handle up to 10MB of output
- The web interface scrolls automatically if output is large

## Stop the Server

Press `Ctrl+C` in the terminal to stop the server.
