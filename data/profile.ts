/* =====================================================================
   PROFILE — your name, links, bio, skills and experience.
   Edit the text between the quotes. Leave a value as "" to hide it.
   ===================================================================== */
import type { Profile } from "./types";

export const profile: Profile = {
  name: "Tejwant Lilboy",
  role: "Computer Engineering @ City Tech",
  school: "New York City College of Technology (CUNY)",
  tagline: "I design, build and program small robots: custom PCBs, ESP32 firmware, CAD and the apps that drive them.",

  // ---- Contact (leave a value as "" to show "coming soon") ----
  email: "tejlilboy@gmail.com",
  github: "https://github.com/Tejlilboy",
  linkedin: "https://www.linkedin.com/in/tejwant-lilboy-700810382",

  // ---- Resume: drop your PDF in the public/resume folder with this exact name ----
  resume: "/resume/Tejwant-Lilboy-Resume.pdf",
  resumeReady: true,    // set to false to hide the download button

  // ---- About ----
  bio: [
    "I'm a Computer Engineering student at New York City College of Technology who learns by building. My projects start as a sketch of a robot with a personality, then turn into schematics, KiCad boards, Fusion 360 parts and firmware that ties it all together.",
    "I like working where hardware meets software: picking parts, laying out power distribution, chasing down why a servo jitters, and then writing the phone app that makes the robot fun to drive."
  ],
  interests: ["Robotics", "Embedded systems", "PCB design", "Electronics", "FPV drones", "Human-robot interaction"],

  skills: [
    { group: "Hardware", items: ["KiCad schematic + PCB layout", "Soldering & board bring-up", "Power distribution (Li-ion, buck regulators)", "Servo & DC motor drivers", "Sensors: ToF, IMU, joysticks (I²C, analog)", "OLED / TFT displays"] },
    { group: "Software", items: ["C / C++ (Arduino framework)", "ESP32: LEDC PWM, WiFi, Bluetooth", "WebSockets", "HTML / CSS / JavaScript", "Android (Java)", "Bash scripting"] },
    { group: "Tools", items: ["Autodesk Fusion & AutoCAD", "3D printing (Bambu Studio)", "Multisim", "Oscilloscope & multimeter", "Arduino IDE", "Git & GitHub", "Linux / WSL"] }
  ],

  experience: [
    {
      title: "Administrative Assistant",
      org: "Loyalty Tax Services, Queens, NY",
      dates: "January 2022 – Present, part-time",
      text: "Manage a shared network drive across 6 office computers, explain tax information and procedures to 500+ clients each tax season, and handle day-to-day office operations and data entry alongside coursework."
    }
  ]
};
