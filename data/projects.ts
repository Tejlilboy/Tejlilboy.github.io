/* =====================================================================
   PROJECTS — every project on the site lives here.

   To add a project: copy one { ... } block, paste it into the list,
   and change the text. See README.md for what each field does.

   status must be one of:  "completed"  "in-progress"  "upcoming"  "paused"
   cover: path to a photo, or "" to show the animated robot-eye placeholder.
   hidden: true keeps a project in this file but off the site.
   ===================================================================== */
import type { Project } from "./types";

export const projects: Project[] = [

  /* ------------------------------------------------------------------ */
  {
    id: "trackbot",
    title: "Trackbot",
    status: "completed",
    tagline: "Pip: a cat-eared tracked desk robot with moods, memory, a forklift and his own phone app.",
    cover: "/images/trackbot/hero.jpg",
    tags: ["Fusion 360", "KiCad", "PCB", "ESP32", "Motor Control", "Sensors", "Web App", "Firmware", "3D Printing"],
    links: [
      { label: "GitHub repo", url: "https://github.com/Tejlilboy/Trackbot" },
      { label: "Android app (APK)", url: "https://github.com/Tejlilboy/Trackbot/releases" }
    ],
    overview: [
      "Trackbot, or Pip, is a small tracked robot that lives on a desk and has a personality, in the spirit of Anki's Cozmo. I designed the chassis, tracks, drivetrain and forklift from scratch. The top shell is by Dorian Todd, from the open-source Sesame project.",
      "Pip has moods, remembers how he's been treated across power-offs, naps during a study timer, and gets stubborn when he's angry. You can drive him from any phone browser or from a full-screen Android app."
    ],
    built: [
      "Chassis, 35-link-per-side track system and four-bar forklift arm, all modeled in Fusion 360",
      "Custom 75 × 25 mm 2-layer KiCad PCB that carries the ESP32-S3, motor driver and IMU, with connectors for every other part",
      "Drivetrain: two N20 90° worm-gear motors (one per side) on a DRV8833 driver",
      "Personality engine in C++: mood states that drift with how he's treated, saved to flash, driving animated OLED eyes, LED glow, motion and sound",
      "Sound bank of 99 clips synthesized with a Python script, picked without immediate repeats",
      "Phone controller served by the robot over WebSocket: drive joystick, fork slider, pet pad, mood rings for happiness, energy and trust, live 8×8 distance view, focus timer and music streaming",
      "Android app that finds the robot on the network and opens the controller full screen",
      "Bench-test sketch that checks each part on its own before running the full firmware"
    ],
    parts: [
      ["Microcontroller", "Seeed XIAO ESP32-S3"],
      ["Drive", "2× N20 worm-gear motors + DRV8833"],
      ["Forklift", "MG90S servo, four-bar arm"],
      ["Sensors", "VL53L5CX 8×8 Time-of-Flight array, MPU6050 IMU"],
      ["Output", "SSD1306 OLED face, WS2812B LED, PAM8302 amp + speaker"],
      ["Board", "Custom 2-layer KiCad PCB"],
      ["Power", "2S Li-ion → 3 A buck → 5 V"]
    ],
    challenges: [
      { problem: "Off-the-shelf tracks didn't fit the chassis or the motor layout.",
        solution: "I modeled my own track system in Fusion 360 (35 links per side) around Technic-style treads and the worm-gear motors." },
      { problem: "Making a robot feel alive, not just remote-controlled.",
        solution: "The 8×8 ToF sensor gives Pip 'sight' for hand tracking and wander mode, and mood values drift with how he's treated." },
      { problem: "The copper-foil touch pad for petting wouldn't stay stuck inside the curved head.",
        solution: "I dropped the pad and used the IMU instead: a couple of light taps count as petting and one tap is a knock. The phone app has a pet pad too." },
      { problem: "The usual ESP32 servo library broke on the newer ESP32 board package, and the fork jittered at rest.",
        solution: "I drive the servo straight from the ESP32's LEDC PWM hardware and stop the signal once the fork is resting." }
    ],
    gallery: [
      { src: "/images/trackbot/hero.jpg", caption: "Pip with his eyes on and fork down" },
      { src: "/images/trackbot/side.jpg", caption: "Side view: printed tracks, four-bar arm and glowing shell" },
      { src: "/images/trackbot/app-drive.jpg", caption: "Phone controller: drive, pet pad, fork and mood rings" },
      { src: "/images/trackbot/app-modes.jpg", caption: "Modes: free, follow, wander and sleep" },
      { src: "/images/trackbot/app-focus.jpg", caption: "Focus timer: Pip naps until it ends" },
      { src: "/images/trackbot/app-vision.jpg", caption: "Live 8×8 distance grid from the ToF sensor" },
      { src: "/images/trackbot/app-music.jpg", caption: "Music tab: pick a song to stream to Pip" },
      { src: "/images/trackbot/app-more.jpg", caption: "Live tuning sliders and memory" },
      { src: "/images/trackbot/schematic.png", caption: "Schematic (KiCad)" },
      { src: "/images/trackbot/pcb-layout.jpg", caption: "2-layer PCB layout" },
      { src: "/images/trackbot/pcb-3d.png", caption: "3D board preview" },
      { src: "/images/trackbot/pcb-unsoldered.jpg", caption: "Bare board" },
      { src: "/images/trackbot/pcb-soldered.jpg", caption: "Board with the motor driver and IMU fitted" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "quadbot",
    title: "Quadbot",
    status: "completed",
    tagline: "Eight-servo quadruped with a custom power PCB, hand-written servo driver and a phone controller.",
    cover: "/images/quadbot/hero.jpg",
    tags: ["KiCad", "PCB", "ESP32", "Firmware", "Servos", "Web App", "3D Printing"],
    links: [
      { label: "GitHub repo", url: "https://github.com/Tejlilboy/QuadBot" }
    ],
    overview: [
      "Quadbot is a four-legged walking robot driven by a Seeed XIAO ESP32-S3 and eight MG90S servos. It walks, turns, crab-walks and performs tricks (wave, dance, push-ups, bow, play dead), while an OLED face with rounded-rectangle eyes reacts to everything it does.",
      "The body is printed from the open-source Sesame project's STL files. Everything else is my own work: component selection, a custom 2-layer power distribution PCB, the firmware, the phone web app and an Android app."
    ],
    built: [
      "Custom 2-layer power distribution PCB in KiCad that feeds eight servos and the ESP32 from one 2S Li-ion pack through a 5 V buck converter",
      "Full firmware in C++: a non-blocking gait engine, pose tables, 8 tricks and an auto-sleep state machine",
      "A servo driver written directly on the ESP32's LEDC PWM peripheral (50 Hz, 14-bit, one channel per servo) with speed-limited, smooth motion",
      "OLED face engine drawn in code: blink transitions between faces and 24 random idle animations",
      "Three ways to drive it: an Xbox controller over Bluetooth, any phone browser over the robot's own WiFi network, or a full-screen Android app"
    ],
    parts: [
      ["Microcontroller", "Seeed XIAO ESP32-S3"],
      ["Actuators", "8× MG90S metal-gear servos"],
      ["Display", "SSD1306 128×64 OLED (I²C)"],
      ["Power", "7.4 V 800 mAh 2S Li-ion → 5 V buck converter"],
      ["Distribution", "Custom KiCad power distribution PCB"],
      ["Control", "Xbox controller (Bluetooth) or phone (WiFi + WebSocket)"]
    ],
    challenges: [
      { problem: "Standard Arduino servo libraries wouldn't reliably drive all eight servos on the ESP32-S3.",
        solution: "I skipped the libraries and configured the ESP32's LEDC PWM peripheral by hand: one 50 Hz, 14-bit channel per servo. Writing an angle sets a target, and the driver glides toward it at a limited speed, which also made every motion smoother." },
      { problem: "Eight servos in a small body need a lot of current and a lot of wiring.",
        solution: "I designed a compact 2-layer PCB that distributes regulated 5 V to every servo header and the microcontroller from a single point." },
      { problem: "Phone control has to be safe when the connection drops.",
        solution: "A 0.5 s deadman timer releases all inputs if the phone goes quiet, and the face shows a 'connection lost' expression after 4 s. Only one phone can drive at a time." }
    ],
    gallery: [
      { src: "/images/quadbot/hero.jpg", caption: "Quadbot with its OLED eyes lit" },
      { src: "/images/quadbot/schematic.jpg", caption: "Power distribution schematic (KiCad)" },
      { src: "/images/quadbot/pcb-layout.jpg", caption: "2-layer PCB layout" },
      { src: "/images/quadbot/pcb-unsoldered.jpg", caption: "Bare boards back from the fab" },
      { src: "/images/quadbot/pcb-soldered.jpg", caption: "Assembled power board" },
      { src: "/images/quadbot/web-app.jpg", caption: "Phone web controller: dual joysticks + trick buttons" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "famlink",
    title: "FamLink",
    status: "completed",
    tagline: "An end-to-end encrypted messenger for my family's Android phones and tablets, paired in person by QR code.",
    cover: "",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Encryption", "Firebase", "Cloudflare Workers"],
    links: [
      { label: "GitHub repo", url: "https://github.com/Tejlilboy/famlink" }
    ],
    overview: [
      "FamLink is a private messenger built for one family rather than the public. There's no sign-up, phone number, username or user search: you can only message someone you've paired with in person by scanning their QR code.",
      "Every message, photo, voice note and location is encrypted on the phone before it leaves. The server only ever relays ciphertext and deletes each message once it's been delivered. Because it doesn't need a SIM, it also works on Wi-Fi-only tablets."
    ],
    built: [
      "End-to-end encryption with libsodium: each device generates an X25519 keypair on first launch, and messages are sealed with crypto_box (XSalsa20-Poly1305)",
      "Private keys never leave the device and are wrapped by an AES key held in the Android Keystore; cloud backup is disabled",
      "In-person pairing by QR code, plus a single-use FAM-XXXX-XXXX code that expires after 5 minutes, with 30-digit safety numbers to catch a man-in-the-middle",
      "Encrypted text, photos (resized, EXIF/GPS stripped), 60-second voice notes, one-time location sharing, reactions and delivered/read ticks",
      "Firestore security rules so only trusted contacts can write to your inbox and users can't be listed, with automated tests against the Firestore emulator",
      "A Cloudflare Worker that verifies the sender and sends a content-free \"you have mail\" push, so notification text is built on the phone and Firebase stays on the free plan"
    ],
    parts: [
      ["Platform", "Android 8.0+ (sideloaded APK)"],
      ["App", "Kotlin, Jetpack Compose, Room"],
      ["Encryption", "libsodium via Lazysodium, Android Keystore"],
      ["Relay / storage", "Firebase Firestore + Anonymous Auth"],
      ["Push", "Firebase Cloud Messaging, sent from a Cloudflare Worker"],
      ["QR codes", "ZXing (generate), ML Kit + CameraX (scan)"]
    ],
    challenges: [
      { problem: "Encryption can't protect you if you're handed the wrong public key in the first place.",
        solution: "Pairing happens in person by scanning a QR code, so keys never pass through the server. For pairing codes, which do, both people compare a 30-digit safety number derived from both keys." },
      { problem: "Sending push notifications normally needs Firebase Cloud Functions, which require a paid plan.",
        solution: "A small Cloudflare Worker checks the sender's Firebase ID token and trust relationship, then sends a data-only FCM push. Both services stay on their free tiers." },
      { problem: "Staying inside Firestore's free daily limits while adding photos, voice notes and read receipts.",
        solution: "Messages are deleted after delivery so the inbox never re-downloads history, there's only one listener per device, pushes are debounced, and reactions and receipts skip the push entirely. That works out to roughly 12,000 messages a day for free." }
    ],
    gallery: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "gripper",
    title: "Gripper Arm",
    status: "completed",
    tagline: "My first robot: a five-servo, dual-joystick robotic arm on a custom Arduino Nano PCB.",
    cover: "/images/gripper/hero.jpg",
    tags: ["KiCad", "PCB", "Arduino", "Firmware", "Servos", "3D Printing"],
    links: [
      { label: "GitHub repo", url: "https://github.com/Tejlilboy/Gripper" }
    ],
    overview: [
      "A desk-clamped robotic arm driven by an Arduino Nano and five SG90 metal-gear servos, controlled with two analog joysticks. It has a rotating base, two arm joints, a rotating wrist and a gear-driven claw.",
      "It was my first personal hardware project and the one where I learned the basics of power planning, analog input and PCB design that later projects build on."
    ],
    built: [
      "Custom KiCad PCB carrying the Nano, servo headers, bulk capacitance and RC low-pass filters on every joystick axis",
      "Firmware mapping four analog axes to servo angles with safe limits, a joystick dead zone, and a debounced claw open/close button",
      "Separate 5 V / 5 A buck supply for the servos, sharing a common ground with the Arduino"
    ],
    parts: [
      ["Microcontroller", "Arduino Nano V3"],
      ["Actuators", "5× SG90 metal-gear servos"],
      ["Input", "2× analog joystick modules"],
      ["Power", "5 V, 5 A buck converter"],
      ["Board", "Custom KiCad PCB"]
    ],
    challenges: [
      { problem: "Joystick noise made the arm twitch even when the sticks were centered.",
        solution: "RC low-pass filters on the PCB plus a software dead zone keep the arm still until you mean to move it." },
      { problem: "Five servos stalling at once can brown out the Arduino.",
        solution: "Servos run from a dedicated 5 A buck converter sized for a five-servo stall, with a shared ground." }
    ],
    gallery: [
      { src: "/images/gripper/hero.jpg", caption: "Arm with its joystick controller box" },
      { src: "/images/gripper/side.jpg", caption: "Side view" },
      { src: "/images/gripper/schematic.jpg", caption: "Schematic (KiCad)" },
      { src: "/images/gripper/pcb-layout.jpg", caption: "PCB layout" },
      { src: "/images/gripper/pcb-3d.jpg", caption: "3D board preview" },
      { src: "/images/gripper/pcb-unsoldered.jpg", caption: "Bare board" },
      { src: "/images/gripper/pcb-soldered.jpg", caption: "Assembled board in the controller box" }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "deskbot",
    title: "Deskbot",
    status: "upcoming",
    tagline: "A USB-powered desk companion that gives an LLM eyes, ears and a face.",
    cover: "",
    tags: ["ESP32", "LLM", "Audio", "Sensors"],
    links: [],
    progress: "Next up",
    overview: [
      "Deskbot is a stationary companion that acts as a physical extension an LLM can talk through. It listens, speaks, shows expressions on a color screen and follows a person's movement around the desk."
    ],
    built: [
      "Full-size ESP32 with a 2.7\" color TFT for expressions",
      "Microphone and speaker for voice conversation with an LLM",
      "Trackbot-style sensors to track a person's movement",
      "A single USB cable carries both power and data"
    ],
    parts: [
      ["Microcontroller", "ESP32 (full-size dev board)"],
      ["Display", "2.7\" color TFT"],
      ["Audio", "Microphone + speaker"],
      ["Link", "USB power + data"]
    ],
    challenges: [],
    gallery: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "watchbot",
    title: "Watchbot",
    status: "upcoming",
    tagline: "A smartwatch with a character named Bit living inside it.",
    cover: "",
    tags: ["ESP32", "Low Power", "Bluetooth", "CAD"],
    links: [],
    progress: "Concept",
    overview: [
      "Watchbot is a watch first: a wake animation and many selectable digital and analog faces. A dedicated button switches to Bit, an interactive character. After about a minute idle, Bit yawns and the watch drops into deep sleep."
    ],
    built: [
      "XIAO ESP32-S3 with a 0.96\" OLED and a small 3.7 V LiPo charged over USB",
      "Four buttons plus a sleep/wake slide switch",
      "Deep-sleep power management",
      "Planned Gadgetbridge Bluetooth sync for time and weather from Android"
    ],
    parts: [
      ["Microcontroller", "Seeed XIAO ESP32-S3"],
      ["Display", "0.96\" OLED"],
      ["Power", "3.7 V LiPo, USB charging"],
      ["Input", "4 buttons + slide switch"]
    ],
    challenges: [],
    gallery: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "hexbot",
    title: "Hexbot",
    status: "upcoming",
    tagline: "An 18-servo hexapod with inverse-kinematics gaits and a ToF 'HUD'.",
    cover: "",
    tags: ["Inverse Kinematics", "Servos", "PCA9685", "Sensors", "Web App"],
    links: [],
    progress: "Concept",
    overview: [
      "Hexbot is a six-legged walker with three servos per leg. Version 1 uses a standard inverse-kinematics gait, and terrain adaptation from foot-contact switches comes later."
    ],
    built: [
      "Full-size ESP32 driving 16 servos through a PCA9685 plus 2 directly from GPIO",
      "8×8 ToF sensor, IMU, larger OLED and microswitch foot-contact sensors",
      "Web app: walk/strafe stick, front-leg height to aim the ToF sensor, body height and tilt, live ToF HUD"
    ],
    parts: [
      ["Microcontroller", "ESP32 (full-size)"],
      ["Actuators", "18 servos (16 on PCA9685 + 2 direct)"],
      ["Sensors", "8×8 ToF, IMU, foot microswitches"],
      ["Display", "OLED"]
    ],
    challenges: [],
    gallery: []
  },

  /* ------------------------------------------------------------------ */
  {
    id: "dronebot",
    title: "Dronebot",
    status: "upcoming",
    tagline: "A brushed-motor micro drone with a flight controller I build myself on an ESP32.",
    cover: "",
    tags: ["ESP32", "Flight Control"],
    links: [],
    progress: "Concept",
    overview: [
      "A small brushed-motor quadcopter with an ESP32 flight controller. I already fly BetaFPV micro FPV quads, and this project is about building the flight controller side myself."
    ],
    built: [],
    parts: [],
    challenges: [],
    gallery: [],
    hidden: false
  }

];
