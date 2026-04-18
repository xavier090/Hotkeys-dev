/* ═══════════════════════════════════════════════════════════════
   HotKeys.dev — script.js
═══════════════════════════════════════════════════════════════ */

const DATA = [
  {
    id: "os", name: "OS / Platform", icon: "🖥",
    apps: [
      { id: "windows", name: "Windows", desc: "Essential shortcuts for Windows 10 & 11",
        sections: [
          { name: "Basic", hotkeys: [
            { keys: ["Ctrl","C"], desc: "Copy" },
            { keys: ["Ctrl","V"], desc: "Paste" },
            { keys: ["Ctrl","X"], desc: "Cut" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","Y"], desc: "Redo" },
            { keys: ["Ctrl","A"], desc: "Select all" },
            { keys: ["Ctrl","S"], desc: "Save" },
            { keys: ["Ctrl","F"], desc: "Find" },
            { keys: ["Ctrl","P"], desc: "Print" },
            { keys: ["Ctrl","N"], desc: "New window" },
            { keys: ["Ctrl","W"], desc: "Close window" },
            { keys: ["Alt","F4"], desc: "Close app" }
          ]},
          { name: "Window Management", hotkeys: [
            { keys: ["Win","D"], desc: "Show / hide desktop" },
            { keys: ["Win","E"], desc: "Open File Explorer" },
            { keys: ["Win","L"], desc: "Lock screen" },
            { keys: ["Alt","Tab"], desc: "Switch windows" },
            { keys: ["Win","Tab"], desc: "Task view" },
            { keys: ["Win","←"], desc: "Snap window left" },
            { keys: ["Win","→"], desc: "Snap window right" },
            { keys: ["Win","↑"], desc: "Maximize window" },
            { keys: ["Win","↓"], desc: "Minimize window" },
            { keys: ["Win","Shift","S"], desc: "Screenshot snip" },
            { keys: ["Win","V"], desc: "Clipboard history" },
            { keys: ["Win","I"], desc: "Open Settings" }
          ]},
          { name: "Virtual Desktops", hotkeys: [
            { keys: ["Win","Ctrl","D"], desc: "New virtual desktop" },
            { keys: ["Win","Ctrl","→"], desc: "Next desktop" },
            { keys: ["Win","Ctrl","←"], desc: "Previous desktop" },
            { keys: ["Win","Ctrl","F4"], desc: "Close desktop" }
          ]}
        ]
      },
      { id: "macos", name: "macOS", desc: "Keyboard shortcuts for macOS Ventura & Sonoma",
        sections: [
          { name: "Basic", hotkeys: [
            { keys: ["⌘","C"], desc: "Copy" },
            { keys: ["⌘","V"], desc: "Paste" },
            { keys: ["⌘","X"], desc: "Cut" },
            { keys: ["⌘","Z"], desc: "Undo" },
            { keys: ["⌘","Shift","Z"], desc: "Redo" },
            { keys: ["⌘","A"], desc: "Select all" },
            { keys: ["⌘","S"], desc: "Save" },
            { keys: ["⌘","F"], desc: "Find" },
            { keys: ["⌘","W"], desc: "Close window" },
            { keys: ["⌘","Q"], desc: "Quit app" },
            { keys: ["⌘","Space"], desc: "Spotlight search" },
            { keys: ["⌘","Tab"], desc: "Switch apps" }
          ]},
          { name: "System & Navigation", hotkeys: [
            { keys: ["⌃","↑"], desc: "Mission Control" },
            { keys: ["⌃","↓"], desc: "App windows" },
            { keys: ["⌘","H"], desc: "Hide app" },
            { keys: ["⌘","M"], desc: "Minimize window" },
            { keys: ["⌘","⇧","3"], desc: "Screenshot full screen" },
            { keys: ["⌘","⇧","4"], desc: "Screenshot selection" },
            { keys: ["⌘","⇧","5"], desc: "Screenshot toolbar" },
            { keys: ["⌘","⌥","Esc"], desc: "Force quit" }
          ]}
        ]
      },
      { id: "linux", name: "Linux", desc: "Keyboard shortcuts for Linux (GNOME & KDE)",
        sections: [
          { name: "Basic", hotkeys: [
            { keys: ["Ctrl","C"], desc: "Copy" },
            { keys: ["Ctrl","V"], desc: "Paste" },
            { keys: ["Ctrl","X"], desc: "Cut" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","A"], desc: "Select all" },
            { keys: ["Ctrl","S"], desc: "Save" },
            { keys: ["Super","D"], desc: "Show desktop" },
            { keys: ["Alt","F4"], desc: "Close window" }
          ]},
          { name: "GNOME System", hotkeys: [
            { keys: ["Super"], desc: "Activities overview" },
            { keys: ["Super","L"], desc: "Lock screen" },
            { keys: ["Super","↑"], desc: "Maximize window" },
            { keys: ["Super","↓"], desc: "Restore window" },
            { keys: ["Super","←"], desc: "Snap left" },
            { keys: ["Super","→"], desc: "Snap right" },
            { keys: ["Ctrl","Alt","T"], desc: "Open terminal" },
            { keys: ["Alt","Tab"], desc: "Switch windows" }
          ]}
        ]
      }
    ]
  },
  {
    id: "browsers", name: "Browsers", icon: "🌐",
    apps: [
      { id: "chrome", name: "Chrome", desc: "Keyboard shortcuts for Google Chrome",
        sections: [
          { name: "Tabs & Windows", hotkeys: [
            { keys: ["Ctrl","T"], desc: "New tab" },
            { keys: ["Ctrl","W"], desc: "Close tab" },
            { keys: ["Ctrl","Shift","T"], desc: "Reopen closed tab" },
            { keys: ["Ctrl","Tab"], desc: "Next tab" },
            { keys: ["Ctrl","Shift","Tab"], desc: "Previous tab" },
            { keys: ["Ctrl","1-8"], desc: "Go to tab by number" },
            { keys: ["Ctrl","N"], desc: "New window" },
            { keys: ["Ctrl","Shift","N"], desc: "New incognito window" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","L"], desc: "Focus address bar" },
            { keys: ["Ctrl","R"], desc: "Reload page" },
            { keys: ["Ctrl","Shift","R"], desc: "Hard reload" },
            { keys: ["Alt","←"], desc: "Go back" },
            { keys: ["Alt","→"], desc: "Go forward" },
            { keys: ["Ctrl","D"], desc: "Bookmark page" },
            { keys: ["Ctrl","H"], desc: "Open history" },
            { keys: ["Ctrl","J"], desc: "Open downloads" },
            { keys: ["F12"], desc: "Open DevTools" },
            { keys: ["Ctrl","+"], desc: "Zoom in" },
            { keys: ["Ctrl","-"], desc: "Zoom out" },
            { keys: ["Ctrl","0"], desc: "Reset zoom" }
          ]}
        ]
      },
      { id: "firefox", name: "Firefox", desc: "Keyboard shortcuts for Mozilla Firefox",
        sections: [
          { name: "Tabs & Windows", hotkeys: [
            { keys: ["Ctrl","T"], desc: "New tab" },
            { keys: ["Ctrl","W"], desc: "Close tab" },
            { keys: ["Ctrl","Shift","T"], desc: "Reopen closed tab" },
            { keys: ["Ctrl","Tab"], desc: "Next tab" },
            { keys: ["Ctrl","N"], desc: "New window" },
            { keys: ["Ctrl","Shift","P"], desc: "New private window" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","L"], desc: "Focus address bar" },
            { keys: ["Ctrl","R"], desc: "Reload" },
            { keys: ["Ctrl","Shift","R"], desc: "Hard reload" },
            { keys: ["Alt","←"], desc: "Go back" },
            { keys: ["Alt","→"], desc: "Go forward" },
            { keys: ["Ctrl","D"], desc: "Bookmark page" },
            { keys: ["Ctrl","H"], desc: "Open history" },
            { keys: ["F12"], desc: "Open DevTools" }
          ]}
        ]
      },
      { id: "brave", name: "Brave", desc: "Keyboard shortcuts for Brave browser",
        sections: [
          { name: "Tabs & Windows", hotkeys: [
            { keys: ["Ctrl","T"], desc: "New tab" },
            { keys: ["Ctrl","W"], desc: "Close tab" },
            { keys: ["Ctrl","Shift","T"], desc: "Reopen closed tab" },
            { keys: ["Ctrl","Shift","N"], desc: "New private window" },
            { keys: ["Ctrl","Tab"], desc: "Next tab" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","L"], desc: "Focus address bar" },
            { keys: ["Ctrl","R"], desc: "Reload" },
            { keys: ["Alt","←"], desc: "Go back" },
            { keys: ["F12"], desc: "Open DevTools" },
            { keys: ["Ctrl","Shift","B"], desc: "Toggle bookmarks bar" }
          ]}
        ]
      },
      { id: "edge", name: "Edge", desc: "Keyboard shortcuts for Microsoft Edge",
        sections: [
          { name: "Tabs & Windows", hotkeys: [
            { keys: ["Ctrl","T"], desc: "New tab" },
            { keys: ["Ctrl","W"], desc: "Close tab" },
            { keys: ["Ctrl","Shift","T"], desc: "Reopen closed tab" },
            { keys: ["Ctrl","Shift","N"], desc: "New InPrivate window" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","L"], desc: "Focus address bar" },
            { keys: ["Ctrl","R"], desc: "Reload" },
            { keys: ["F12"], desc: "Open DevTools" },
            { keys: ["Ctrl","Shift","O"], desc: "Open favorites" }
          ]}
        ]
      },
      { id: "safari", name: "Safari", desc: "Keyboard shortcuts for Apple Safari",
        sections: [
          { name: "Tabs & Windows", hotkeys: [
            { keys: ["⌘","T"], desc: "New tab" },
            { keys: ["⌘","W"], desc: "Close tab" },
            { keys: ["⌘","Shift","T"], desc: "Reopen closed tab" },
            { keys: ["⌘","Shift","]"], desc: "Next tab" },
            { keys: ["⌘","Shift","["], desc: "Previous tab" },
            { keys: ["⌘","N"], desc: "New window" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["⌘","L"], desc: "Focus address bar" },
            { keys: ["⌘","R"], desc: "Reload" },
            { keys: ["⌘","←"], desc: "Go back" },
            { keys: ["⌘","→"], desc: "Go forward" },
            { keys: ["⌘","D"], desc: "Bookmark page" },
            { keys: ["⌘","Y"], desc: "Open history" },
            { keys: ["⌘","⌥","I"], desc: "Open DevTools" }
          ]}
        ]
      }
    ]
  },
  {
    id: "code-editors", name: "Code Editors", icon: "💻",
    apps: [
      { id: "vscode", name: "VS Code", desc: "Keyboard shortcuts for Visual Studio Code",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","P"], desc: "Quick open file" },
            { keys: ["Ctrl","Shift","P"], desc: "Command palette" },
            { keys: ["Ctrl","`"], desc: "Toggle terminal" },
            { keys: ["Ctrl","B"], desc: "Toggle sidebar" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Ctrl","D"], desc: "Select next match" },
            { keys: ["Alt","↑"], desc: "Move line up" },
            { keys: ["Alt","↓"], desc: "Move line down" },
            { keys: ["Ctrl","K","Z"], desc: "Zen mode" },
            { keys: ["Ctrl","Shift","K"], desc: "Delete line" },
            { keys: ["Alt","Shift","↓"], desc: "Duplicate line" },
            { keys: ["Ctrl","Shift","L"], desc: "Select all occurrences" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","G"], desc: "Go to line" },
            { keys: ["F12"], desc: "Go to definition" },
            { keys: ["Alt","←"], desc: "Go back" },
            { keys: ["Ctrl","\\"], desc: "Split editor" },
            { keys: ["Ctrl","Tab"], desc: "Switch open files" },
            { keys: ["Ctrl","Shift","E"], desc: "Explorer panel" },
            { keys: ["Ctrl","Shift","F"], desc: "Search panel" },
            { keys: ["Ctrl","Shift","G"], desc: "Git panel" }
          ]}
        ]
      },
      { id: "vim", name: "Vim / Neovim", desc: "Essential Vim keybindings and commands",
        sections: [
          { name: "Modes", hotkeys: [
            { keys: ["i"], desc: "Insert mode" },
            { keys: ["Esc"], desc: "Normal mode" },
            { keys: ["v"], desc: "Visual mode" },
            { keys: [":"], desc: "Command mode" },
            { keys: ["R"], desc: "Replace mode" }
          ]},
          { name: "Normal Mode", hotkeys: [
            { keys: ["h","j","k","l"], desc: "Move left / down / up / right" },
            { keys: ["w"], desc: "Jump forward by word" },
            { keys: ["b"], desc: "Jump backward by word" },
            { keys: ["dd"], desc: "Delete line" },
            { keys: ["yy"], desc: "Yank (copy) line" },
            { keys: ["p"], desc: "Paste" },
            { keys: ["u"], desc: "Undo" },
            { keys: ["Ctrl","r"], desc: "Redo" },
            { keys: ["/"], desc: "Search forward" },
            { keys: ["gg"], desc: "Go to top of file" },
            { keys: ["G"], desc: "Go to bottom of file" },
            { keys: [":wq"], desc: "Save and quit" }
          ]}
        ]
      },
      { id: "intellij", name: "IntelliJ", desc: "Keyboard shortcuts for IntelliJ IDEA",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Shift","Shift"], desc: "Search everywhere" },
            { keys: ["Ctrl","Shift","A"], desc: "Find action" },
            { keys: ["Ctrl","E"], desc: "Recent files" },
            { keys: ["Alt","Enter"], desc: "Show intentions / fix" },
            { keys: ["Ctrl","Alt","L"], desc: "Reformat code" },
            { keys: ["Ctrl","B"], desc: "Go to declaration" },
            { keys: ["Ctrl","Alt","B"], desc: "Go to implementation" },
            { keys: ["Ctrl","R"], desc: "Run" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","D"], desc: "Duplicate line" },
            { keys: ["Ctrl","Y"], desc: "Delete line" },
            { keys: ["Ctrl","Shift","↑"], desc: "Move statement up" },
            { keys: ["Ctrl","W"], desc: "Extend selection" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" }
          ]}
        ]
      },
      { id: "sublime", name: "Sublime Text", desc: "Keyboard shortcuts for Sublime Text",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","P"], desc: "Quick open file" },
            { keys: ["Ctrl","Shift","P"], desc: "Command palette" },
            { keys: ["Ctrl","D"], desc: "Select next match" },
            { keys: ["Ctrl","L"], desc: "Select line" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Ctrl","Shift","D"], desc: "Duplicate line" },
            { keys: ["Ctrl","K","B"], desc: "Toggle sidebar" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","G"], desc: "Go to line" },
            { keys: ["Ctrl","R"], desc: "Go to symbol" },
            { keys: ["Alt","←"], desc: "Go back" },
            { keys: ["Ctrl","\\"], desc: "Split view" }
          ]}
        ]
      },
      { id: "cursor", name: "Cursor", desc: "Keyboard shortcuts for Cursor AI editor",
        sections: [
          { name: "AI Features", hotkeys: [
            { keys: ["Ctrl","K"], desc: "Inline AI edit" },
            { keys: ["Ctrl","L"], desc: "Open AI chat" },
            { keys: ["Ctrl","Shift","L"], desc: "Add selection to chat" },
            { keys: ["Ctrl","I"], desc: "Composer (multi-file AI)" },
            { keys: ["Tab"], desc: "Accept AI suggestion" },
            { keys: ["Esc"], desc: "Dismiss AI suggestion" }
          ]},
          { name: "Editor (VS Code)", hotkeys: [
            { keys: ["Ctrl","P"], desc: "Quick open file" },
            { keys: ["Ctrl","Shift","P"], desc: "Command palette" },
            { keys: ["Ctrl","`"], desc: "Toggle terminal" },
            { keys: ["Ctrl","B"], desc: "Toggle sidebar" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Alt","↑"], desc: "Move line up" }
          ]}
        ]
      },
      { id: "androidstudio", name: "Android Studio", desc: "Keyboard shortcuts for Android Studio",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Shift","Shift"], desc: "Search everywhere" },
            { keys: ["Ctrl","Shift","A"], desc: "Find action" },
            { keys: ["Alt","Enter"], desc: "Show intentions / quick fix" },
            { keys: ["Ctrl","Alt","L"], desc: "Reformat code" },
            { keys: ["Ctrl","B"], desc: "Go to declaration" },
            { keys: ["Ctrl","Shift","R"], desc: "Run" },
            { keys: ["Ctrl","Shift","D"], desc: "Debug" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","D"], desc: "Duplicate line" },
            { keys: ["Ctrl","Y"], desc: "Delete line" },
            { keys: ["Ctrl","W"], desc: "Extend selection" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Ctrl","Alt","O"], desc: "Optimize imports" }
          ]}
        ]
      }
    ]
  },
  {
    id: "creative", name: "Creative", icon: "🎨",
    apps: [
      { id: "figma", name: "Figma", desc: "Keyboard shortcuts for Figma design tool",
        sections: [
          { name: "Tools", hotkeys: [
            { keys: ["V"], desc: "Move tool" },
            { keys: ["F"], desc: "Frame tool" },
            { keys: ["R"], desc: "Rectangle" },
            { keys: ["O"], desc: "Ellipse" },
            { keys: ["L"], desc: "Line" },
            { keys: ["T"], desc: "Text tool" },
            { keys: ["P"], desc: "Pen tool" },
            { keys: ["I"], desc: "Color picker" }
          ]},
          { name: "Canvas & Arrange", hotkeys: [
            { keys: ["Ctrl","G"], desc: "Group selection" },
            { keys: ["Ctrl","Shift","G"], desc: "Ungroup" },
            { keys: ["Ctrl","D"], desc: "Duplicate" },
            { keys: ["Ctrl","0"], desc: "Fit to screen" },
            { keys: ["Ctrl","1"], desc: "Actual size (100%)" },
            { keys: ["Space","Drag"], desc: "Pan canvas" },
            { keys: ["Ctrl","["], desc: "Send backward" },
            { keys: ["Ctrl","]"], desc: "Bring forward" },
            { keys: ["Ctrl","Shift","H"], desc: "Flip horizontal" },
            { keys: ["Ctrl","Shift","V"], desc: "Flip vertical" }
          ]}
        ]
      },
      { id: "photoshop", name: "Photoshop", desc: "Keyboard shortcuts for Adobe Photoshop",
        sections: [
          { name: "Tools", hotkeys: [
            { keys: ["V"], desc: "Move tool" },
            { keys: ["M"], desc: "Marquee (select) tool" },
            { keys: ["L"], desc: "Lasso tool" },
            { keys: ["W"], desc: "Magic wand" },
            { keys: ["B"], desc: "Brush tool" },
            { keys: ["E"], desc: "Eraser tool" },
            { keys: ["G"], desc: "Gradient tool" },
            { keys: ["T"], desc: "Type tool" },
            { keys: ["C"], desc: "Crop tool" },
            { keys: ["Z"], desc: "Zoom tool" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","J"], desc: "Duplicate layer" },
            { keys: ["Ctrl","T"], desc: "Free transform" },
            { keys: ["Ctrl","E"], desc: "Merge layers" },
            { keys: ["["], desc: "Decrease brush size" },
            { keys: ["]"], desc: "Increase brush size" },
            { keys: ["Ctrl","D"], desc: "Deselect" },
            { keys: ["Ctrl","Shift","I"], desc: "Invert selection" }
          ]}
        ]
      },
      { id: "illustrator", name: "Illustrator", desc: "Keyboard shortcuts for Adobe Illustrator",
        sections: [
          { name: "Tools", hotkeys: [
            { keys: ["V"], desc: "Selection tool" },
            { keys: ["A"], desc: "Direct selection tool" },
            { keys: ["P"], desc: "Pen tool" },
            { keys: ["T"], desc: "Type tool" },
            { keys: ["L"], desc: "Ellipse tool" },
            { keys: ["M"], desc: "Rectangle tool" },
            { keys: ["B"], desc: "Paintbrush tool" },
            { keys: ["E"], desc: "Eraser tool" },
            { keys: ["Z"], desc: "Zoom tool" },
            { keys: ["H"], desc: "Hand tool" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","G"], desc: "Group" },
            { keys: ["Ctrl","Shift","G"], desc: "Ungroup" },
            { keys: ["Ctrl","J"], desc: "Join paths" },
            { keys: ["Ctrl","D"], desc: "Transform again" },
            { keys: ["Ctrl","7"], desc: "Make clipping mask" },
            { keys: ["Ctrl","Shift","O"], desc: "Create outlines" }
          ]}
        ]
      },
      { id: "aftereffects", name: "After Effects", desc: "Keyboard shortcuts for Adobe After Effects",
        sections: [
          { name: "Playback", hotkeys: [
            { keys: ["Space"], desc: "Play / pause" },
            { keys: ["0"], desc: "RAM preview" },
            { keys: ["Home"], desc: "Go to start" },
            { keys: ["End"], desc: "Go to end" },
            { keys: ["Page Up"], desc: "Go back 1 frame" },
            { keys: ["Page Down"], desc: "Go forward 1 frame" }
          ]},
          { name: "Layers & Editing", hotkeys: [
            { keys: ["Ctrl","D"], desc: "Duplicate layer" },
            { keys: ["Ctrl","Shift","D"], desc: "Split layer" },
            { keys: ["Ctrl","Alt","Home"], desc: "Fit layer to comp" },
            { keys: ["T"], desc: "Reveal opacity" },
            { keys: ["P"], desc: "Reveal position" },
            { keys: ["R"], desc: "Reveal rotation" },
            { keys: ["S"], desc: "Reveal scale" },
            { keys: ["U"], desc: "Reveal keyframes" }
          ]}
        ]
      },
      { id: "davinci", name: "DaVinci Resolve", desc: "Keyboard shortcuts for DaVinci Resolve",
        sections: [
          { name: "Playback", hotkeys: [
            { keys: ["Space"], desc: "Play / pause" },
            { keys: ["J"], desc: "Play reverse" },
            { keys: ["K"], desc: "Stop" },
            { keys: ["L"], desc: "Play forward" },
            { keys: ["←"], desc: "Previous frame" },
            { keys: ["→"], desc: "Next frame" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Blade / split clip" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","D"], desc: "Duration" },
            { keys: ["Ctrl","C"], desc: "Copy" },
            { keys: ["Ctrl","V"], desc: "Paste" },
            { keys: ["Delete"], desc: "Ripple delete" },
            { keys: ["Ctrl","Shift","["], desc: "Move clip left" },
            { keys: ["Ctrl","Shift","]"], desc: "Move clip right" }
          ]}
        ]
      },
      { id: "flstudio", name: "FL Studio", desc: "Keyboard shortcuts for FL Studio DAW",
        sections: [
          { name: "Playback & Transport", hotkeys: [
            { keys: ["Space"], desc: "Play / pause" },
            { keys: ["Enter"], desc: "Play from start" },
            { keys: ["Ctrl","Space"], desc: "Stop" },
            { keys: ["R"], desc: "Toggle recording" },
            { keys: ["L"], desc: "Toggle loop" },
            { keys: ["P"], desc: "Toggle pattern / song mode" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","A"], desc: "Select all" },
            { keys: ["Ctrl","C"], desc: "Copy" },
            { keys: ["Ctrl","V"], desc: "Paste" },
            { keys: ["Delete"], desc: "Delete selected" },
            { keys: ["Ctrl","M"], desc: "Open Mixer" },
            { keys: ["Ctrl","E"], desc: "Open Piano Roll" },
            { keys: ["F5"], desc: "Open Playlist" },
            { keys: ["F6"], desc: "Open Step Sequencer" }
          ]}
        ]
      },
      { id: "blender", name: "Blender", desc: "Keyboard shortcuts for Blender 3D",
        sections: [
          { name: "Viewport", hotkeys: [
            { keys: ["G"], desc: "Grab / move" },
            { keys: ["R"], desc: "Rotate" },
            { keys: ["S"], desc: "Scale" },
            { keys: ["Tab"], desc: "Toggle Edit mode" },
            { keys: ["Numpad 0"], desc: "Camera view" },
            { keys: ["Numpad 1"], desc: "Front view" },
            { keys: ["Numpad 5"], desc: "Toggle perspective" },
            { keys: ["Z"], desc: "Shading pie menu" }
          ]},
          { name: "Edit Mode", hotkeys: [
            { keys: ["1"], desc: "Vertex select mode" },
            { keys: ["2"], desc: "Edge select mode" },
            { keys: ["3"], desc: "Face select mode" },
            { keys: ["E"], desc: "Extrude" },
            { keys: ["I"], desc: "Inset faces" },
            { keys: ["Ctrl","B"], desc: "Bevel" },
            { keys: ["K"], desc: "Knife tool" },
            { keys: ["Alt","M"], desc: "Merge vertices" }
          ]}
        ]
      }
    ]
  },
  {
    id: "game-engines", name: "Game Engines", icon: "🎮",
    apps: [
      { id: "unity", name: "Unity", desc: "Keyboard shortcuts for Unity editor",
        sections: [
          { name: "Editor Tools", hotkeys: [
            { keys: ["Ctrl","P"], desc: "Play / stop" },
            { keys: ["W"], desc: "Move tool" },
            { keys: ["E"], desc: "Rotate tool" },
            { keys: ["R"], desc: "Scale tool" },
            { keys: ["Ctrl","D"], desc: "Duplicate object" },
            { keys: ["F"], desc: "Focus selected object" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","Shift","N"], desc: "New empty GameObject" }
          ]},
          { name: "Panels & View", hotkeys: [
            { keys: ["Ctrl","1"], desc: "Scene view" },
            { keys: ["Ctrl","2"], desc: "Game view" },
            { keys: ["Ctrl","3"], desc: "Inspector" },
            { keys: ["Ctrl","4"], desc: "Hierarchy" },
            { keys: ["Ctrl","5"], desc: "Project window" },
            { keys: ["Ctrl","Shift","F"], desc: "Align with view" }
          ]}
        ]
      },
      { id: "unreal", name: "Unreal Engine", desc: "Keyboard shortcuts for Unreal Engine 5",
        sections: [
          { name: "Viewport", hotkeys: [
            { keys: ["W"], desc: "Translate tool" },
            { keys: ["E"], desc: "Rotate tool" },
            { keys: ["R"], desc: "Scale tool" },
            { keys: ["F"], desc: "Focus selected" },
            { keys: ["G"], desc: "Toggle game view" },
            { keys: ["Alt","P"], desc: "Play in editor" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","D"], desc: "Duplicate" }
          ]},
          { name: "Blueprint", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Find in content browser" },
            { keys: ["C"], desc: "Comment selected nodes" },
            { keys: ["Delete"], desc: "Delete node" },
            { keys: ["Ctrl","W"], desc: "Duplicate node" }
          ]}
        ]
      },
      { id: "godot", name: "Godot", desc: "Keyboard shortcuts for Godot Engine",
        sections: [
          { name: "Editor", hotkeys: [
            { keys: ["F5"], desc: "Run project" },
            { keys: ["F6"], desc: "Run current scene" },
            { keys: ["F7"], desc: "Pause scene" },
            { keys: ["F8"], desc: "Stop scene" },
            { keys: ["Ctrl","S"], desc: "Save scene" },
            { keys: ["Ctrl","D"], desc: "Duplicate node" },
            { keys: ["Ctrl","Z"], desc: "Undo" }
          ]},
          { name: "Script Editor", hotkeys: [
            { keys: ["Ctrl","Shift","P"], desc: "Command palette" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Ctrl","F"], desc: "Find in file" },
            { keys: ["Ctrl","G"], desc: "Go to line" }
          ]}
        ]
      },
      { id: "gamemaker", name: "GameMaker", desc: "Keyboard shortcuts for GameMaker Studio",
        sections: [
          { name: "Editor", hotkeys: [
            { keys: ["F5"], desc: "Run project" },
            { keys: ["F6"], desc: "Run in debug mode" },
            { keys: ["Ctrl","S"], desc: "Save" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["Ctrl","D"], desc: "Duplicate resource" }
          ]},
          { name: "Code Editor", hotkeys: [
            { keys: ["Ctrl","Space"], desc: "Autocomplete" },
            { keys: ["Ctrl","/"], desc: "Toggle comment" },
            { keys: ["Ctrl","F"], desc: "Find" },
            { keys: ["Ctrl","G"], desc: "Go to line" }
          ]}
        ]
      }
    ]
  },
  {
    id: "productivity", name: "Productivity", icon: "📋",
    apps: [
      { id: "excel", name: "Excel", desc: "Keyboard shortcuts for Microsoft Excel",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","N"], desc: "New workbook" },
            { keys: ["F2"], desc: "Edit active cell" },
            { keys: ["Ctrl","T"], desc: "Create table" },
            { keys: ["Alt","="], desc: "AutoSum" },
            { keys: ["Ctrl",";"], desc: "Insert today's date" },
            { keys: ["Ctrl","Shift","+"], desc: "Insert cells" },
            { keys: ["Ctrl","Z"], desc: "Undo" },
            { keys: ["F11"], desc: "Create chart" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","→"], desc: "Jump to data edge" },
            { keys: ["Ctrl","PgDn"], desc: "Next worksheet" },
            { keys: ["Ctrl","Home"], desc: "Go to cell A1" },
            { keys: ["Ctrl","End"], desc: "Last used cell" },
            { keys: ["Ctrl","F1"], desc: "Collapse ribbon" },
            { keys: ["Ctrl","Shift","L"], desc: "Toggle filters" }
          ]}
        ]
      },
      { id: "word", name: "Word", desc: "Keyboard shortcuts for Microsoft Word",
        sections: [
          { name: "Formatting", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Bold" },
            { keys: ["Ctrl","I"], desc: "Italic" },
            { keys: ["Ctrl","U"], desc: "Underline" },
            { keys: ["Ctrl","E"], desc: "Center align" },
            { keys: ["Ctrl","L"], desc: "Left align" },
            { keys: ["Ctrl","R"], desc: "Right align" },
            { keys: ["Ctrl","Shift","C"], desc: "Copy formatting" },
            { keys: ["Ctrl","Shift","V"], desc: "Paste formatting" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","Home"], desc: "Go to start" },
            { keys: ["Ctrl","End"], desc: "Go to end" },
            { keys: ["Ctrl","F"], desc: "Find" },
            { keys: ["Ctrl","H"], desc: "Find and replace" },
            { keys: ["Ctrl","G"], desc: "Go to page" }
          ]}
        ]
      },
      { id: "notion", name: "Notion", desc: "Keyboard shortcuts for Notion",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","P"], desc: "Quick find / search" },
            { keys: ["Ctrl","N"], desc: "New page" },
            { keys: ["Ctrl","Shift","L"], desc: "Toggle dark mode" },
            { keys: ["Ctrl","\\"], desc: "Toggle sidebar" },
            { keys: ["Ctrl","D"], desc: "Duplicate block" },
            { keys: ["Ctrl","/"], desc: "Edit block type" }
          ]},
          { name: "Text Formatting", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Bold" },
            { keys: ["Ctrl","I"], desc: "Italic" },
            { keys: ["Ctrl","U"], desc: "Underline" },
            { keys: ["Ctrl","E"], desc: "Inline code" },
            { keys: ["Ctrl","K"], desc: "Add link" },
            { keys: ["Ctrl","Shift","M"], desc: "Add comment" }
          ]}
        ]
      },
      { id: "obsidian", name: "Obsidian", desc: "Keyboard shortcuts for Obsidian notes",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","N"], desc: "New note" },
            { keys: ["Ctrl","O"], desc: "Quick switcher" },
            { keys: ["Ctrl","Shift","F"], desc: "Search all notes" },
            { keys: ["Ctrl","G"], desc: "Open graph view" },
            { keys: ["Ctrl","P"], desc: "Command palette" },
            { keys: ["Ctrl","E"], desc: "Toggle edit / preview" }
          ]},
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Bold" },
            { keys: ["Ctrl","I"], desc: "Italic" },
            { keys: ["Ctrl","K"], desc: "Insert link" },
            { keys: ["Ctrl","["], desc: "Insert internal link" },
            { keys: ["Ctrl","Shift","I"], desc: "Insert image" }
          ]}
        ]
      },
      { id: "gdocs", name: "Google Docs", desc: "Keyboard shortcuts for Google Docs",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","B"], desc: "Bold" },
            { keys: ["Ctrl","I"], desc: "Italic" },
            { keys: ["Ctrl","U"], desc: "Underline" },
            { keys: ["Ctrl","K"], desc: "Insert link" },
            { keys: ["Ctrl","Alt","M"], desc: "Insert comment" },
            { keys: ["Ctrl","Shift","C"], desc: "Word count" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","F"], desc: "Find in document" },
            { keys: ["Ctrl","H"], desc: "Find and replace" },
            { keys: ["Ctrl","Home"], desc: "Go to top" },
            { keys: ["Ctrl","End"], desc: "Go to bottom" }
          ]}
        ]
      },
      { id: "gsheets", name: "Google Sheets", desc: "Keyboard shortcuts for Google Sheets",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","Enter"], desc: "Fill range with input" },
            { keys: ["Ctrl","Shift","V"], desc: "Paste values only" },
            { keys: ["Ctrl","Shift","1"], desc: "Format as number" },
            { keys: ["Ctrl","Shift","4"], desc: "Format as currency" },
            { keys: ["Ctrl","Shift","5"], desc: "Format as percentage" },
            { keys: ["Ctrl","Alt","9"], desc: "Hide row" },
            { keys: ["Ctrl","Alt","0"], desc: "Hide column" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","Home"], desc: "Go to cell A1" },
            { keys: ["Ctrl","End"], desc: "Last cell with data" },
            { keys: ["Ctrl","→"], desc: "Jump to data edge" },
            { keys: ["Ctrl","PgDn"], desc: "Next sheet" },
            { keys: ["Ctrl","F"], desc: "Find" }
          ]}
        ]
      }
    ]
  },
  {
    id: "terminal", name: "Terminal", icon: "⬛",
    apps: [
      { id: "bash", name: "Bash", desc: "Keyboard shortcuts for Bash terminal",
        sections: [
          { name: "Process & Screen", hotkeys: [
            { keys: ["Ctrl","C"], desc: "Kill process" },
            { keys: ["Ctrl","Z"], desc: "Suspend process" },
            { keys: ["Ctrl","D"], desc: "Exit shell" },
            { keys: ["Tab"], desc: "Autocomplete" },
            { keys: ["Ctrl","L"], desc: "Clear screen" },
            { keys: ["Ctrl","R"], desc: "Reverse history search" },
            { keys: ["↑"], desc: "Previous command" },
            { keys: ["↓"], desc: "Next command" }
          ]},
          { name: "Cursor & Edit", hotkeys: [
            { keys: ["Ctrl","A"], desc: "Move to line start" },
            { keys: ["Ctrl","E"], desc: "Move to line end" },
            { keys: ["Ctrl","U"], desc: "Clear to start" },
            { keys: ["Ctrl","K"], desc: "Clear to end" },
            { keys: ["Ctrl","W"], desc: "Delete previous word" },
            { keys: ["Alt","F"], desc: "Move forward one word" },
            { keys: ["Alt","B"], desc: "Move back one word" }
          ]}
        ]
      },
      { id: "tmux", name: "tmux", desc: "Keyboard shortcuts for tmux terminal multiplexer",
        sections: [
          { name: "Sessions & Windows", hotkeys: [
            { keys: ["Ctrl","B","C"], desc: "New window" },
            { keys: ["Ctrl","B","N"], desc: "Next window" },
            { keys: ["Ctrl","B","P"], desc: "Previous window" },
            { keys: ["Ctrl","B","W"], desc: "List windows" },
            { keys: ["Ctrl","B","D"], desc: "Detach session" },
            { keys: ["Ctrl","B","$"], desc: "Rename session" }
          ]},
          { name: "Panes", hotkeys: [
            { keys: ["Ctrl","B","%"], desc: "Split pane vertically" },
            { keys: ["Ctrl","B",'"'], desc: "Split pane horizontally" },
            { keys: ["Ctrl","B","→"], desc: "Switch to right pane" },
            { keys: ["Ctrl","B","←"], desc: "Switch to left pane" },
            { keys: ["Ctrl","B","X"], desc: "Close pane" },
            { keys: ["Ctrl","B","Z"], desc: "Zoom pane" }
          ]}
        ]
      },
      { id: "powershell", name: "PowerShell", desc: "Keyboard shortcuts for Windows PowerShell",
        sections: [
          { name: "Editing", hotkeys: [
            { keys: ["Ctrl","A"], desc: "Move to line start" },
            { keys: ["Ctrl","E"], desc: "Move to line end" },
            { keys: ["Ctrl","←"], desc: "Move back one word" },
            { keys: ["Ctrl","→"], desc: "Move forward one word" },
            { keys: ["Ctrl","K"], desc: "Clear to end of line" },
            { keys: ["Ctrl","U"], desc: "Clear to start of line" },
            { keys: ["Tab"], desc: "Autocomplete" }
          ]},
          { name: "History & Control", hotkeys: [
            { keys: ["↑"], desc: "Previous command" },
            { keys: ["↓"], desc: "Next command" },
            { keys: ["Ctrl","R"], desc: "Search history" },
            { keys: ["Ctrl","C"], desc: "Cancel / kill" },
            { keys: ["Ctrl","L"], desc: "Clear screen" },
            { keys: ["F7"], desc: "Show command history popup" }
          ]}
        ]
      }
    ]
  },
  {
    id: "communication", name: "Communication", icon: "💬",
    apps: [
      { id: "slack", name: "Slack", desc: "Keyboard shortcuts for Slack",
        sections: [
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","K"], desc: "Quick switcher" },
            { keys: ["Ctrl","Shift","K"], desc: "Direct messages" },
            { keys: ["Ctrl","Shift","A"], desc: "All unreads" },
            { keys: ["Ctrl","Shift","T"], desc: "Threads" },
            { keys: ["Alt","↑"], desc: "Previous channel" },
            { keys: ["Alt","↓"], desc: "Next channel" }
          ]},
          { name: "Messaging", hotkeys: [
            { keys: ["Ctrl","Shift","\\"], desc: "React with emoji" },
            { keys: ["Ctrl","Shift","M"], desc: "Mentions & reactions" },
            { keys: ["Ctrl","Shift","E"], desc: "Browse emoji" },
            { keys: ["↑"], desc: "Edit last message" },
            { keys: ["Ctrl","B"], desc: "Bold text" },
            { keys: ["Ctrl","I"], desc: "Italic text" }
          ]}
        ]
      },
      { id: "discord", name: "Discord", desc: "Keyboard shortcuts for Discord",
        sections: [
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","K"], desc: "Quick switcher" },
            { keys: ["Ctrl","Alt","↑"], desc: "Previous server" },
            { keys: ["Ctrl","Alt","↓"], desc: "Next server" },
            { keys: ["Alt","↑"], desc: "Previous channel" },
            { keys: ["Alt","↓"], desc: "Next channel" },
            { keys: ["Ctrl","Shift","D"], desc: "Toggle deafen" }
          ]},
          { name: "Messaging", hotkeys: [
            { keys: ["Ctrl","Shift","U"], desc: "Upload file" },
            { keys: ["↑"], desc: "Edit last message" },
            { keys: ["Ctrl","Shift","M"], desc: "Toggle mute" },
            { keys: ["Ctrl","E"], desc: "Open emoji picker" },
            { keys: ["Shift","Enter"], desc: "New line in message" }
          ]}
        ]
      },
      { id: "zoom", name: "Zoom", desc: "Keyboard shortcuts for Zoom meetings",
        sections: [
          { name: "Meeting Controls", hotkeys: [
            { keys: ["Alt","A"], desc: "Toggle mute" },
            { keys: ["Alt","V"], desc: "Toggle video" },
            { keys: ["Alt","S"], desc: "Start / stop screen share" },
            { keys: ["Alt","H"], desc: "Show / hide chat" },
            { keys: ["Alt","U"], desc: "Show / hide participants" },
            { keys: ["Alt","Y"], desc: "Raise / lower hand" },
            { keys: ["Alt","F4"], desc: "Leave meeting" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","W"], desc: "Close current window" },
            { keys: ["Ctrl","Shift","H"], desc: "Show meeting controls" },
            { keys: ["Ctrl","Shift","F"], desc: "Enter / exit fullscreen" },
            { keys: ["Ctrl","Shift","S"], desc: "Switch to speaker view" },
            { keys: ["Ctrl","Shift","G"], desc: "Switch to gallery view" }
          ]}
        ]
      },
      { id: "teams", name: "Microsoft Teams", desc: "Keyboard shortcuts for Microsoft Teams",
        sections: [
          { name: "Calls & Meetings", hotkeys: [
            { keys: ["Ctrl","Shift","M"], desc: "Toggle mute" },
            { keys: ["Ctrl","Shift","O"], desc: "Toggle video" },
            { keys: ["Ctrl","Shift","E"], desc: "Share screen" },
            { keys: ["Ctrl","Shift","K"], desc: "Raise hand" },
            { keys: ["Ctrl","Shift","H"], desc: "Hang up" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","E"], desc: "Search" },
            { keys: ["Ctrl","1"], desc: "Activity" },
            { keys: ["Ctrl","2"], desc: "Chat" },
            { keys: ["Ctrl","3"], desc: "Teams" },
            { keys: ["Ctrl","4"], desc: "Calendar" },
            { keys: ["Ctrl","N"], desc: "New chat" }
          ]}
        ]
      }
    ]
  },
  {
    id: "version-control", name: "Version Control", icon: "🔀",
    apps: [
      { id: "git", name: "Git CLI", desc: "Essential Git command-line shortcuts and commands",
        sections: [
          { name: "Core Commands", hotkeys: [
            { keys: ["git init"], desc: "Initialize a repository" },
            { keys: ["git clone <url>"], desc: "Clone a repository" },
            { keys: ["git status"], desc: "Show working tree status" },
            { keys: ["git add ."], desc: "Stage all changes" },
            { keys: ["git commit -m"], desc: "Commit with message" },
            { keys: ["git push"], desc: "Push to remote" },
            { keys: ["git pull"], desc: "Pull from remote" },
            { keys: ["git fetch"], desc: "Fetch from remote" }
          ]},
          { name: "Branching", hotkeys: [
            { keys: ["git branch"], desc: "List branches" },
            { keys: ["git checkout -b"], desc: "Create and switch branch" },
            { keys: ["git merge <branch>"], desc: "Merge branch" },
            { keys: ["git rebase <branch>"], desc: "Rebase onto branch" },
            { keys: ["git stash"], desc: "Stash changes" },
            { keys: ["git stash pop"], desc: "Apply stashed changes" },
            { keys: ["git log --oneline"], desc: "Compact commit log" }
          ]}
        ]
      },
      { id: "githubdesktop", name: "GitHub Desktop", desc: "Keyboard shortcuts for GitHub Desktop app",
        sections: [
          { name: "Core", hotkeys: [
            { keys: ["Ctrl","Shift","G"], desc: "Push to remote" },
            { keys: ["Ctrl","Shift","P"], desc: "Pull from remote" },
            { keys: ["Ctrl","Shift","F"], desc: "Fetch origin" },
            { keys: ["Ctrl","'"], desc: "Open repository in terminal" },
            { keys: ["Ctrl","Shift","A"], desc: "Open in editor" },
            { keys: ["Ctrl","Enter"], desc: "Commit to branch" }
          ]},
          { name: "Navigation", hotkeys: [
            { keys: ["Ctrl","T"], desc: "New branch" },
            { keys: ["Ctrl","B"], desc: "Switch branch" },
            { keys: ["Ctrl","H"], desc: "Show history" },
            { keys: ["Ctrl","1"], desc: "Show changes" },
            { keys: ["Ctrl","2"], desc: "Show history" }
          ]}
        ]
      }
    ]
  }
];

let favorites = JSON.parse(localStorage.getItem('hk_favs') || '[]');

// track collapsed categories: Set of cat ids
let collapsedCats = new Set();

// navigation history stack for back button
let navHistory = [];

// current state
let activeCatId = null;
let activeAppId = null;

/* ─── Boot ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', init);

function init() {
  const homeInput = document.getElementById('home-search');
  homeInput.addEventListener('input', () => onHomeSearch(homeInput.value));
  homeInput.addEventListener('keydown', e => { if (e.key === 'Escape') closeDropdown(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.home-search-wrap')) closeDropdown();
  });

  document.getElementById('browse-btn').addEventListener('click', () => goTo('browse'));
  document.getElementById('browse-close-btn').addEventListener('click', goBack);
  document.getElementById('app-back-btn').addEventListener('click', goBack);

  document.getElementById('browse-home-logo').addEventListener('click', () => goTo('home'));
  document.getElementById('browse-home-text').addEventListener('click', () => goTo('home'));
  document.getElementById('app-home-logo').addEventListener('click', () => goTo('home'));
  document.getElementById('app-home-text').addEventListener('click', () => goTo('home'));
}

/* ─── Navigation history ─────────────────────────────────────── */
function goTo(view, catId = null, appId = null) {
  navHistory.push({ view, catId, appId });
  applyView(view, catId, appId);
}

function goBack() {
  navHistory.pop(); // remove current
  const prev = navHistory[navHistory.length - 1];
  if (!prev) { applyView('home'); navHistory = []; return; }
  applyView(prev.view, prev.catId, prev.appId);
}

function applyView(view, catId = null, appId = null) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));

  if (view === 'home') {
    document.getElementById('view-home').classList.add('active');
    document.getElementById('home-search').value = '';
    closeDropdown();
    navHistory = [];
  } else if (view === 'browse') {
    document.getElementById('view-browse').classList.add('active');
    buildBrowseBody(catId);
    updateBackBtn('browse');
  } else if (view === 'app') {
    document.getElementById('view-app').classList.add('active');
    activeCatId = catId;
    activeAppId = appId;
    buildSidebar();
    loadApp(catId, appId);
    updateBackBtn('app');
  }
}

function updateBackBtn(view) {
  const btn = document.getElementById('app-back-btn');
  const hasPrev = navHistory.length > 1;
  btn.style.display = (view === 'app' && hasPrev) ? 'flex' : 'none';
}

/* ─── HOME SEARCH ────────────────────────────────────────────── */
function onHomeSearch(q) {
  const trimmed = q.trim().toLowerCase();
  const dd = document.getElementById('home-dropdown');
  if (!trimmed) { closeDropdown(); return; }

  const appMatches = [], catMatches = [];
  DATA.forEach(cat => {
    if (cat.name.toLowerCase().includes(trimmed)) catMatches.push({ type: 'cat', cat });
    cat.apps.forEach(app => {
      if (app.name.toLowerCase().includes(trimmed)) appMatches.push({ type: 'app', cat, app });
    });
  });

  const results = [...appMatches, ...catMatches].slice(0, 8);
  if (!results.length) {
    dd.innerHTML = `<div class="dropdown-empty">No results for "${q}"</div>`;
    dd.classList.add('open'); return;
  }

  dd.innerHTML = results.map(r => {
    if (r.type === 'app') {
      return `<div class="dropdown-item" onclick="goTo('app','${r.cat.id}','${r.app.id}')">
        <span class="dropdown-item-icon">${r.cat.icon}</span>
        <span class="dropdown-item-name">${r.app.name}</span>
        <span class="dropdown-item-cat">${r.cat.name}</span>
      </div>`;
    } else {
      return `<div class="dropdown-item" onclick="goTo('browse','${r.cat.id}')">
        <span class="dropdown-item-icon">${r.cat.icon}</span>
        <span class="dropdown-item-name">${r.cat.name}</span>
        <span class="dropdown-item-cat">Category</span>
      </div>`;
    }
  }).join('');
  dd.classList.add('open');
}

function closeDropdown() {
  document.getElementById('home-dropdown').classList.remove('open');
}

/* ─── BROWSE VIEW ────────────────────────────────────────────── */
function buildBrowseBody(filteredCatId = null) {
  const cats = filteredCatId ? DATA.filter(c => c.id === filteredCatId) : DATA;
  document.getElementById('browse-body').innerHTML = cats.map(cat => {
    const appsHTML = cat.apps.map(app => {
      const total = app.sections.reduce((s, sec) => s + sec.hotkeys.length, 0);
      return `<div class="browse-app-card" onclick="goTo('app','${cat.id}','${app.id}')">
        <div class="browse-app-name">${app.name}</div>
        <div class="browse-app-count">${total} shortcuts</div>
      </div>`;
    }).join('');
    return `<div class="browse-category">
      <div class="browse-cat-header">
        <span class="browse-cat-icon">${cat.icon}</span>
        <span>${cat.name}</span>
        <div class="browse-cat-line"></div>
      </div>
      <div class="browse-apps-grid">${appsHTML}</div>
    </div>`;
  }).join('');
}

/* ─── APP VIEW ───────────────────────────────────────────────── */
function buildSidebar() {
  document.getElementById('sidebar').innerHTML = DATA.map(cat => {
    const isCollapsed = collapsedCats.has(cat.id);
    return `
      <div class="sidebar-cat-header" onclick="toggleSidebarCat('${cat.id}')">
        <span class="sidebar-cat-icon">${cat.icon}</span>
        <span class="sidebar-cat-name">${cat.name}</span>
        <span class="sidebar-cat-arrow${isCollapsed ? '' : ' open'}">▶</span>
      </div>
      <div class="sidebar-cat-apps${isCollapsed ? '' : ' open'}" id="cat-apps-${cat.id}">
        ${cat.apps.map(app => `
          <div class="sidebar-app${app.id === activeAppId ? ' active' : ''}"
               onclick="loadApp('${cat.id}','${app.id}')" id="sidebar-${app.id}">
            ${app.name}
          </div>
        `).join('')}
      </div>`;
  }).join('');
}

function toggleSidebarCat(catId) {
  if (collapsedCats.has(catId)) {
    collapsedCats.delete(catId);
  } else {
    collapsedCats.add(catId);
  }
  const appsEl = document.getElementById(`cat-apps-${catId}`);
  const arrow = appsEl?.previousElementSibling?.querySelector('.sidebar-cat-arrow');
  if (appsEl) appsEl.classList.toggle('open', !collapsedCats.has(catId));
  if (arrow) arrow.classList.toggle('open', !collapsedCats.has(catId));
}

function loadApp(catId, appId) {
  activeCatId = catId;
  activeAppId = appId;

  document.querySelectorAll('.sidebar-app').forEach(el => {
    el.classList.toggle('active', el.id === `sidebar-${appId}`);
  });

  const cat = DATA.find(c => c.id === catId);
  const app = cat?.apps.find(a => a.id === appId);
  if (!app) return;

  document.getElementById('app-title').textContent = app.name;
  document.getElementById('app-desc').textContent   = app.desc;
  document.getElementById('inner-search').value = '';
  renderSections(app, '');

  // scroll sidebar active item into view
  const activeEl = document.getElementById(`sidebar-${appId}`);
  activeEl?.scrollIntoView({ block: 'nearest' });
}

function renderSections(app, filter) {
  const q = filter.trim().toLowerCase();
  const html = app.sections.map(sec => {
    const matched = sec.hotkeys.filter(hk =>
      !q || hk.keys.join(' ').toLowerCase().includes(q) || hk.desc.toLowerCase().includes(q)
    );
    if (!matched.length) return '';
    return `<div class="hk-section">
      <div class="hk-section-label">${sec.name}</div>
      <div class="hk-grid">${matched.map(hk => cardHTML(activeAppId, hk)).join('')}</div>
    </div>`;
  }).join('');
  document.getElementById('hotkey-sections').innerHTML =
    html || `<div class="no-results">No hotkeys match your search.</div>`;
}

function onInnerSearch(val) {
  const cat = DATA.find(c => c.id === activeCatId);
  const app = cat?.apps.find(a => a.id === activeAppId);
  if (app) renderSections(app, val);
}

/* ─── HOTKEY CARD ────────────────────────────────────────────── */
function cardHTML(appId, hk) {
  const faved   = isFaved(appId, hk.keys);
  const keysStr = hk.keys.join('+');
  const keysHTML = hk.keys.map((k, i) =>
    `<kbd>${k}</kbd>${i < hk.keys.length - 1 ? '<span class="hk-plus">+</span>' : ''}`
  ).join('');
  return `<div class="hk-card${faved ? ' favorited' : ''}" onclick="copyCard(this,'${keysStr}')">
    <button class="hk-fav-btn${faved ? ' starred' : ''}"
      onclick="toggleFav(event,'${appId}',${JSON.stringify(hk.keys)},'${hk.desc.replace(/'/g,"\\'")}')">★</button>
    <div class="hk-keys">${keysHTML}</div>
    <div class="hk-desc">${hk.desc}</div>
    <div class="hk-copy-hint">click to copy</div>
  </div>`;
}

function copyCard(card, combo) {
  navigator.clipboard.writeText(combo).catch(() => {});
  card.classList.add('copied');
  const hint = card.querySelector('.hk-copy-hint');
  hint.textContent = 'copied!'; hint.style.opacity = '1';
  setTimeout(() => {
    card.classList.remove('copied');
    hint.textContent = 'click to copy'; hint.style.opacity = '';
  }, 1400);
}

/* ─── FAVORITES ──────────────────────────────────────────────── */
function favKey(appId, keys) { return appId + ':' + keys.join('+'); }
function isFaved(appId, keys) { return favorites.some(f => f.key === favKey(appId, keys)); }
function saveFavs() { localStorage.setItem('hk_favs', JSON.stringify(favorites)); }

function toggleFav(e, appId, keys, desc) {
  e.stopPropagation();
  const k = favKey(appId, keys);
  if (isFaved(appId, keys)) {
    favorites = favorites.filter(f => f.key !== k);
  } else {
    favorites.push({ key: k, appId, keys, desc });
  }
  saveFavs();
  const cat = DATA.find(c => c.id === activeCatId);
  const app = cat?.apps.find(a => a.id === activeAppId);
  if (app) renderSections(app, document.getElementById('inner-search').value);
}
