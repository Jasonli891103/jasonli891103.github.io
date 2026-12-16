// Add new portfolio content here. The page renders these arrays automatically.
window.PORTFOLIO = {
  ui: {
    viewProject: "View",
    details: "details",
    viewDetails: "View details ↗",
    projectStory: "Project story",
    scrollExplore: "Scroll to explore",
    photo: "photo",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    unsupportedVideo: "Your browser does not support this video format.",
    openVideo: "Open the video directly"
  },
  skills: {
    "Programming": ["C / C++", "Python", "MATLAB", "Simulink", "HTML / CSS"],
    "Robotics & AI": ["ROS", "OpenCV", "PyTorch", "TensorFlow", "YOLO", "SLAM", "PX4", "ArduPilot", "Linux"],
    "Hardware": ["STM32", "FPGA", "Raspberry Pi", "Jetson", "KiCAD", "Altium", "SolidWorks"]
  },
  experience: [
    {
      period: "2026.01 — Present",
      role: "Firmware Engineer",
      company: "Macronix International Co., Ltd. · MXIC",
      logo: "./data/company/macronix-international-logo-png_seeklogo-246324.png",
      detail: "Developing and maintaining embedded firmware, with a focus on reliable low-level system behavior, validation and cross-functional engineering collaboration."
    },
    {
      period: "2019.12 — 2021.06",
      role: "Electric Power Group Leader",
      company: "NCHU Racing ZR · Formula Student Team",
      logo: "./data/company/nchuracingzr.png",
      detail: "Led powertrain, battery and vehicle-control design; coordinated system integration with 3 international and 8 local companies."
    },
    {
      period: "2022.09 — 2024.06",
      role: "C/C++ Programming Course Trainer",
      company: "WINNERS Robotics Education Center",
      logo: "./data/company/WINNERS.png",
      detail: "Delivered beginner C/C++ courses for high-school students with a focus on APCS preparation."
    },
    {
      period: "2019.06 — 2019.08",
      role: "Low Voltage Engineer Intern",
      company: "CAMTI Technology Co., Ltd.",
      logo: "./data/company/CAMTI.png",
      detail: "Supported installation and maintenance of fire alarm, security and communication systems."
    }
  ],
  education: [
    { period: "2023.09 — 2025.08", degree: "M.S. Electrical Engineering, Systems & Control", school: "National Chung Hsing University", badge: "./data/school_badge/nchu.png", note: "GPA 3.87" },
    { period: "2019.09 — 2023.06", degree: "B.S. Electrical Engineering", school: "National Chung Hsing University", badge: "./data/school_badge/nchu.png", note: "GPA 3.44" }
  ],
  projects: [
    {
      number: "01", category: "Mobility", title: "High-Performance Electric Motorcycle",
      subtitle: "A ground-up electric motorcycle designed, built and validated as a complete vehicle",
      image: "./data/image/project/P1.ElectricMotorcycle/final2.JPG",
      tags: ["Battery Pack", "Motor Drive", "Vehicle Design", "Road Testing", "Industry Collaboration"],
      facts: [
        "Designed and assembled the battery, motor-drive layout, custom swingarm and supporting structure",
        "Built a 3.4 kWh lithium-ion battery system using 338 cells",
        "Received SAE recognition and the Best Implementation Award in a national university competition"
      ],
      story: [
        {
          type: "text",
          label: "Project Recognition",
          title: "The finished motorcycle earned recognition in two national competitions.",
          body: [
            "Before looking back at how the motorcycle was built, these awards represent the result of the team's long development process. The project received recognition at the 28th SAE Vehicle Engineering Academic Conference and won the Best Implementation Award in the National University-Industry Innovation Project Competition.",
            "Both events required us to present not only the final vehicle, but also the engineering decisions, physical implementation and validation behind it."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/sae_award1.JPG",
              alt: "Receiving recognition at the 28th SAE Vehicle Engineering Academic Conference"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/inno_award1.jpg",
              alt: "Receiving the Best Implementation Award in the national university competition"
            }
          ]
        },
        {
          type: "text",
          label: "Starting Point",
          title: "The project began with an empty motorcycle frame.",
          body: [
            "We started with a stripped frame and the goal of converting it into a complete high-performance electric motorcycle. Almost every major system had to be reconsidered because the battery, motor and controller required a layout very different from a combustion powertrain.",
            "The work grew into a full-vehicle project involving electrical architecture, mechanical design, fabrication, assembly, safety planning and repeated testing."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P1.ElectricMotorcycle/struct.jpg",
          alt: "Stripped motorcycle frame at the beginning of the project",
          caption: "The empty frame that became the foundation of the electric motorcycle."
        },
        {
          type: "text",
          label: "Vehicle Architecture",
          title: "Designing the battery, motor drive and chassis layout as one system.",
          body: [
            "We designed the placement of the battery pack, motor, motor controller, high-current wiring and supporting structures around the available frame volume. Component position affected weight distribution, serviceability, cable routing and the motorcycle's final body shape.",
            "The project also included a custom rear swingarm, battery-box mounts and the structural interfaces needed to connect our newly designed systems to the original frame."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/moto1.jpg",
              alt: "Electric motorcycle powertrain and battery structure during assembly"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/moto2.JPG",
              alt: "Electric motorcycle rolling chassis with custom rear swingarm"
            }
          ]
        },
        {
          type: "text",
          label: "Battery System",
          title: "A 338-cell battery pack designed around the motorcycle.",
          body: [
            "The 3.4 kWh lithium-ion battery system used 338 cells arranged into modules that fit the custom enclosure. Cell layout, electrical connections, BMS monitoring and mechanical support all had to work within a compact and vibration-prone vehicle environment.",
            "The battery enclosure and mounting structure were developed together with the power layout so the pack could be installed securely while remaining accessible for inspection and maintenance."
          ]
        },
        {
          type: "text",
          label: "Digital Design",
          title: "Using 3D design to verify packaging before fabrication.",
          body: [
            "A complete 3D model helped us study the battery enclosure, motor location, controller placement, rear swingarm and exterior bodywork before committing to physical parts.",
            "The rendered animation shows how the major systems fit together and how the bare engineering platform developed into the final motorcycle."
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P1.ElectricMotorcycle/3d_video.MP4",
          poster: "./data/image/project/P1.ElectricMotorcycle/final.JPG",
          caption: "3D rendering of the motorcycle, power-system packaging and exterior design."
        },
        {
          type: "text",
          label: "Assembly",
          title: "Turning individually designed systems into a working motorcycle.",
          body: [
            "Fabrication and assembly required many rounds of modification. The battery structure, motor drive, suspension, brakes, wiring and controls were installed and revised as interference, alignment and service issues became visible on the real vehicle.",
            "This was one of the most demanding parts of the project. Progress depended on patient troubleshooting and on the time and skills contributed by many friends and teammates."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/moto3.JPG",
              alt: "Electric motorcycle during workshop assembly"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/final.JPG",
              alt: "Completed electric motorcycle with exterior fairings and paint"
            }
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P1.ElectricMotorcycle/first_test.mp4",
          poster: "./data/image/project/P1.ElectricMotorcycle/moto2.JPG",
          caption: "One of the first powered tests after integrating the major vehicle systems."
        },
        {
          type: "text",
          label: "Industry Collaboration",
          title: "Working with specialists to improve the complete vehicle.",
          body: [
            "The project was supported by industry partners whose components and practical advice helped us move beyond a laboratory prototype. JDS supported the suspension and front-fork system, MAXXIS supplied the motorcycle tires, and Frando supported the braking system.",
            "These collaborations taught us how to communicate design requirements, integrate commercial components and coordinate engineering work across organizations."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/jds.jpg",
              alt: "Electric motorcycle project collaboration with JDS"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/maxxis.jpg",
              alt: "Electric motorcycle tire collaboration with MAXXIS"
            }
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P1.ElectricMotorcycle/frando.jpg",
          alt: "Electric motorcycle braking-system collaboration with Frando",
          caption: "Technical collaboration with Frando for the braking system."
        },
        {
          type: "text",
          label: "Road Validation",
          title: "Taking the completed motorcycle onto the road.",
          body: [
            "After the exterior panels and paint were completed, we conducted real road tests to evaluate the motorcycle under operating conditions that could not be reproduced in the workshop.",
            "We recorded the test route and speed data, then used the results to review vehicle behavior, power delivery and the reliability of the integrated systems."
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P1.ElectricMotorcycle/test_video1.MP4",
          poster: "./data/image/project/P1.ElectricMotorcycle/final2.JPG",
          caption: "Road testing the completed electric motorcycle."
        },
        {
          type: "video",
          src: "./data/image/project/P1.ElectricMotorcycle/test_video3.mp4",
          poster: "./data/image/project/P1.ElectricMotorcycle/final.JPG",
          caption: "Additional vehicle validation and riding test."
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/stats.PNG",
              alt: "Speed and altitude data collected during road testing"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/stats2.PNG",
              alt: "GPS route recorded during electric motorcycle road testing"
            }
          ]
        },
        {
          type: "text",
          label: "Technical Communication",
          title: "Presenting the engineering behind the finished vehicle.",
          body: [
            "We presented the motorcycle at the 28th SAE Vehicle Engineering Academic Conference, explaining the battery design, power-system analysis, mechanical integration and vehicle-validation results.",
            "The project received conference recognition, confirming that the work could stand as both a functioning vehicle and a documented engineering study."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/sae_presentation.jpg",
              alt: "Presenting the electric motorcycle project at the SAE conference"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/sae_award2.jpg",
              alt: "Award recipients at the 28th SAE Vehicle Engineering Academic Conference"
            }
          ]
        },
        {
          type: "text",
          label: "Best Implementation Award",
          title: "Demonstrating the motorcycle as a complete real-world implementation.",
          body: [
            "We also entered the National University-Industry Innovation Project Competition. The judges reviewed the actual vehicle, our design process and the way academic analysis was translated into a working system.",
            "The project received the Best Implementation Award, an especially meaningful result because it recognized the difficult work of building, integrating and validating the motorcycle rather than stopping at a concept."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P1.ElectricMotorcycle/inno_presentation2.jpg",
              alt: "Electric motorcycle project display at the innovation competition"
            },
            {
              src: "./data/image/project/P1.ElectricMotorcycle/inno_presentation3.jpg",
              alt: "Explaining the electric motorcycle to competition judges"
            }
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P1.ElectricMotorcycle/inno_award2.JPG",
          alt: "Electric motorcycle team after receiving the Best Implementation Award",
          caption: "The team with our advisor after receiving the Best Implementation Award."
        },
        {
          type: "text",
          label: "Reflection",
          title: "A complete vehicle built through persistence and teamwork.",
          body: [
            "The motorcycle took far more effort than any single photo can show. Every stage introduced new mechanical, electrical and coordination problems, and many solutions only emerged after repeated assembly and testing.",
            "I am deeply grateful to the friends, teammates, advisors and partner companies who contributed their time and expertise. The finished vehicle is the result of that shared effort, and the project remains one of the most formative engineering experiences of my life."
          ]
        }
      ]
    },
    {
      number: "02", category: "Control", title: "Mothership UAV & Swashplateless Parasite UAV",
      subtitle: "Master's thesis on composite UAV control, simulation and localization",
      image: "./data/image/project/P2.MasterThesis/mothership2.JPG",
      tags: ["Master Thesis", "UAV Control", "MATLAB / Simulink", "Flight Controller", "Localization"],
      facts: [
        "Developed the mothership UAV and a swashplateless parasite UAV as the core platform of my master's thesis",
        "Designed a nearly 4-meter, 16-kg V-shaped composite aircraft combining fixed-wing and multi-rotor flight modes",
        "Built nominal and disturbance simulations to evaluate the composite aircraft control behavior",
        "Integrated flight-control hardware, IMU/GPS sensing, communication modules and triangle-based localization"
      ],
      links: [
        {
          label: "Read master's thesis",
          href: "./data/image/project/P2.MasterThesis/碩士論文-7112064050.pdf"
        }
      ],
      story: [
        {
          type: "text",
          label: "Master Thesis",
          title: "A composite UAV system built from simulation to physical aircraft.",
          body: [
            "This project is the main work of my master's thesis. The research focused on a mothership UAV that can cooperate with a smaller swashplateless parasite UAV, combining aircraft modeling, control-system simulation, localization and hardware implementation.",
            "The thesis documents the control logic, simulation process, experimental setup and system architecture behind the composite aircraft. I used it as both a research platform and a real engineering build."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P2.MasterThesis/thesis cover.png",
          alt: "Master thesis cover",
          caption: "Master's thesis document for the mothership UAV research."
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P2.MasterThesis/mothership2.JPG",
              alt: "Holding the mothership UAV"
            },
            {
              src: "./data/image/project/P2.MasterThesis/Mothership.JPG",
              alt: "Mothership UAV prototype"
            }
          ]
        },
        {
          type: "text",
          label: "Aircraft Platform",
          title: "Mothership aircraft and swashplateless parasite UAV.",
          body: [
            "The physical implementation included a large mothership UAV and a smaller swashplateless parasite UAV. The smaller aircraft explored a rotorcraft configuration without a traditional swashplate, while the larger UAV served as the carrier platform for the composite aircraft concept.",
            "The mothership UAV had a wingspan of nearly four meters and weighed close to 16 kg. I designed the airframe myself, using high-density foam for the main structure, high-strength 3D-printed parts for key mounts and interfaces, and carbon-fiber tubes as the structural skeleton.",
            "The overall configuration used a V-shaped composite aircraft form that combined fixed-wing and multi-rotor flight characteristics. My thesis also analyzed aerodynamic effects and how the fixed-wing and rotor-driven flight modes influenced the aircraft behavior.",
            "Beyond the mechanical airframes, the project required motor testing, wiring, communication design and the integration of sensing and control hardware."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P2.MasterThesis/parasite uav.JPG",
              alt: "Swashplateless parasite UAV prototype"
            },
            {
              src: "./data/image/project/P2.MasterThesis/composite aircraft.png",
              alt: "Composite aircraft concept diagram"
            }
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P2.MasterThesis/motor test.mov",
          poster: "./data/image/project/P2.MasterThesis/test flight controller.JPG",
          caption: "Motor and hardware testing during the UAV implementation."
        },
        {
          type: "text",
          label: "Simulation",
          title: "Nominal and disturbance cases for mothership behavior.",
          body: [
            "I built simulation cases for the mothership UAV, including nominal behavior and disturbance-response scenarios. These simulations were used to study how the control system reacted under expected operating conditions and external perturbations.",
            "The simulation results and oral-defense slides helped connect the thesis theory with observable system behavior."
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P2.MasterThesis/nomial.mp4",
          poster: "./data/image/project/P2.MasterThesis/simulation.png",
          caption: "Nominal mothership UAV simulation."
        },
        {
          type: "video",
          src: "./data/image/project/P2.MasterThesis/disturbance.mp4",
          poster: "./data/image/project/P2.MasterThesis/result1.png",
          caption: "Disturbance-response simulation for the mothership UAV."
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P2.MasterThesis/simulation.png",
              alt: "Mothership UAV simulation slide"
            },
            {
              src: "./data/image/project/P2.MasterThesis/result1.png",
              alt: "Simulation result slide"
            }
          ]
        },
        {
          type: "text",
          label: "Flight Controller",
          title: "Custom flight-control board integration.",
          body: [
            "I assembled the flight-control hardware and integrated the required modules for the UAV system, including GBS IMU, GPS, gyroscope-related sensing and the communication system.",
            "This part of the work turned the thesis platform into a physical embedded system, where signal quality, wiring, module placement and testability all mattered."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P2.MasterThesis/FC.png",
              alt: "Flight controller hardware"
            },
            {
              src: "./data/image/project/P2.MasterThesis/test flight controller.JPG",
              alt: "Flight controller testing"
            },
            {
              src: "./data/image/project/P2.MasterThesis/Mothership UAV controller.png",
              alt: "Mothership UAV controller architecture"
            },
            {
              src: "./data/image/project/P2.MasterThesis/Parasite UAV controller.png",
              alt: "Parasite UAV controller architecture"
            }
          ]
        },
        {
          type: "text",
          label: "Localization",
          title: "Triangle-based localization for UAV positioning.",
          body: [
            "For positioning, the UAV system used a triangle-based localization method. I connected the localization concept with both simulation and experimental validation to evaluate how the UAV could estimate its position in the operating environment.",
            "The localization work supported the broader control problem by giving the aircraft a reference for where it was relative to the system setup."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P2.MasterThesis/localization.png",
          alt: "Triangle-based UAV localization diagram",
          caption: "Triangle-based localization concept used for UAV positioning."
        },
        {
          type: "image",
          src: "./data/image/project/P2.MasterThesis/IMG_8959.JPG",
          alt: "Master thesis oral defense presentation",
          caption: "Oral-defense and presentation material from the master's thesis."
        }
      ]
    },
    {
      number: "03", category: "AI / Robotics", title: "Autonomous Hexapod Robot",
      subtitle: "A from-scratch capstone project integrating vision, LiDAR and SLAM",
      image: "./data/image/project/P3.CapstoneProject/CapstonePresentation.jpg",
      tags: ["Raspberry Pi", "YOLO", "LiDAR", "SLAM", "Computer Vision"],
      facts: [
        "Received Third Place at the university capstone project exhibition",
        "Built and integrated the six-legged robot platform from the ground up",
        "Combined a Raspberry Pi, camera and LiDAR for obstacle recognition and environmental mapping"
      ],
      story: [
        {
          type: "text",
          label: "Recognition",
          title: "Third Place in the university capstone exhibition.",
          body: [
            "The project received Third Place in the National Chung Hsing University Department of Electrical Engineering capstone project exhibition.",
            "The award, presented by my advisor, marked the completion of a project that began with assembling the first mechanical parts and ended with a working autonomous robotics system."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P3.CapstoneProject/award2.JPG",
              alt: "Receiving the capstone project award from the faculty advisor"
            },
            {
              src: "./data/image/project/P3.CapstoneProject/award3.JPG",
              alt: "Third-place award presentation at the capstone ceremony"
            }
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P3.CapstoneProject/award.jpg",
          alt: "Third-place capstone project trophy",
          caption: "Third Place, 2023.06 undergraduate capstone project exhibition."
        },
        {
          type: "text",
          label: "Capstone Project",
          title: "Building an autonomous hexapod from the ground up.",
          body: [
            "This autonomous six-legged robot was my undergraduate capstone project. I began with the mechanical platform and assembled the robot from individual parts before developing its sensing, computing and navigation systems.",
            "Working from the physical structure upward gave me direct experience with actuator integration, wiring, power, communication and the practical debugging required to turn separate components into one functioning robot."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P3.CapstoneProject/hexapod2.jpg",
          alt: "Autonomous hexapod robot surrounded by test obstacles",
          caption: "The completed hexapod platform during obstacle-navigation testing."
        },
        {
          type: "text",
          label: "System Architecture",
          title: "Raspberry Pi, camera and LiDAR working as one system.",
          body: [
            "A Raspberry Pi served as the main computing platform. Camera input supported visual recognition, while the LiDAR measured the surrounding environment for localization and mapping.",
            "The project required coordinating perception results with the movement of six articulated legs, so software decisions had to remain reliable while the robot was physically walking."
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P3.CapstoneProject/hexapod1.mp4",
          poster: "./data/image/project/P3.CapstoneProject/hexapod2.jpg",
          caption: "Hexapod locomotion and integrated-system testing."
        },
        {
          type: "text",
          label: "Visual Recognition",
          title: "Recognizing predefined obstacles with YOLO.",
          body: [
            "I trained and integrated a YOLO-based vision pipeline to identify the obstacles defined for the project. Camera detections gave the robot semantic information about what was in front of it rather than relying only on distance measurements.",
            "The recognition results were combined with the robot's navigation logic to support obstacle-aware movement during the demonstration."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P3.CapstoneProject/hexapod.png",
              alt: "Hexapod robot moving near a test obstacle"
            },
            {
              src: "./data/image/project/P3.CapstoneProject/hexapod3.PNG",
              alt: "Hexapod robot during an obstacle-recognition test"
            }
          ]
        },
        {
          type: "text",
          label: "SLAM",
          title: "Mapping the surrounding environment with LiDAR.",
          body: [
            "The LiDAR data was also used for simultaneous localization and mapping. As the robot moved, it collected range measurements and generated a map of the surrounding indoor environment.",
            "This connected the robot's mechanical mobility with spatial awareness and provided a foundation for more autonomous navigation."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P3.CapstoneProject/SLAM.jpg",
          alt: "SLAM map generated from the hexapod robot's LiDAR data",
          caption: "Indoor environmental map generated from the robot's LiDAR measurements."
        },
        {
          type: "video",
          src: "./data/image/project/P3.CapstoneProject/hexapod2.mp4",
          poster: "./data/image/project/P3.CapstoneProject/hexapod2.jpg",
          caption: "Obstacle-course validation of the completed hexapod robot."
        },
        {
          type: "text",
          label: "Capstone Exhibition",
          title: "Presenting the complete engineering process.",
          body: [
            "At the capstone exhibition, I presented the robot, system architecture, object-recognition results and SLAM implementation. The demonstration showed both the finished platform and the development process behind it.",
            "Explaining the project to faculty and visitors was an important part of the experience because it required translating mechanical, embedded and AI work into one clear system story."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P3.CapstoneProject/CapstonePresentation.jpg",
          alt: "Presenting the autonomous hexapod at the capstone project exhibition",
          caption: "Presenting the robot and technical results at the capstone exhibition."
        }
      ]
    },
    {
      number: "04", category: "Robotics", title: "Agricultural Field Robot",
      subtitle: "Field robotics competition, computer vision and manipulator integration",
      image: "./data/image/project/P4.Agricultural Field Robot/agric5.jpg",
      coverFocus: { x: 44, y: 38, zoom: 4.2 },
      tags: ["Jetson Nano", "OpenCV", "Arduino", "Computer Vision", "Manipulator"],
      facts: [
        "Designed the integrated control architecture for autonomous agricultural field challenges",
        "Developed image-recognition, mobile-platform and gripper control systems",
        "Completed Stage 1 and identified critical simulation-to-reality robustness gaps"
      ],
      story: [
        {
          type: "text",
          label: "Competition Context",
          title: "A staged agricultural field-robot challenge",
          body: [
            "This robot was developed for an agricultural field-robot competition held alongside a bio-industrial mechatronics conference in Taiwan. Each stage presented a different field task, requiring the robot to perceive its surroundings, navigate the course and operate its mechanisms under time pressure.",
            "The project brought control, computer vision and mechanical design together in a single platform rather than treating them as separate demonstrations."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P4.Agricultural Field Robot/agric5.jpg",
          alt: "Agricultural field robot operating on the competition course",
          caption: "The robot entering the staged obstacle course during the competition."
        },
        {
          type: "text",
          label: "System Design",
          title: "From perception to physical action",
          body: [
            "The computing architecture combined a Jetson Nano for camera processing and OpenCV-based recognition with an Arduino for lower-level actuator control. The mobile chassis, sensors and control logic were integrated with a purpose-built gripper mechanism for completing the field tasks.",
            "Development included camera calibration, motion control, mechanism testing and coordination between perception results and physical actions."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P4.Agricultural Field Robot/agric.jpg",
              alt: "Assembled agricultural field robot in the workshop",
              caption: "The assembled prototype during workshop integration."
            },
            {
              src: "./data/image/project/P4.Agricultural Field Robot/agric2.jpg",
              alt: "Agricultural robot electronics and mechanical systems",
              caption: "Integrated computing, electronics and mechanical subsystems."
            }
          ]
        },
        {
          type: "text",
          label: "Field Result",
          title: "Where simulation stopped matching reality",
          body: [
            "The team completed Stage 1, but the real competition environment differed from the conditions used during development and simulation. Changes in lighting, terrain, obstacle placement and sensor behavior reduced the reliability of perception and control in later stages.",
            "Although the final result fell short of our target, the failure made the system's weak assumptions visible in a way that laboratory testing could not."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P4.Agricultural Field Robot/agric3.jpg",
              alt: "Agricultural robot competition obstacle course",
              caption: "The competition course introduced physical and visual conditions that were difficult to reproduce in simulation."
            },
            {
              src: "./data/image/project/P4.Agricultural Field Robot/agric4.jpg",
              alt: "Agricultural field robot during outdoor testing",
              caption: "Outdoor testing of the mobile platform and sensing system."
            }
          ]
        },
        {
          type: "text",
          label: "Engineering Reflection",
          title: "A valuable failure in real-world robotics",
          body: [
            "This experience changed how I approach validation. A robot that works in a controlled environment is only the beginning; robust field performance requires testing across varied lighting, terrain, noise and failure modes.",
            "The project became a practical lesson in simulation-to-reality transfer, system integration and designing recovery strategies before entering an unpredictable environment."
          ]
        }
      ]
    },
    {
      number: "05", category: "AI / Robotics", title: "AI Swarm Search-and-Rescue Drones",
      subtitle: "Multi-UAV search, mapping and emergency-supply delivery for mountain rescue",
      image: "./data/image/project/P5.AI_Drone/flight_test2.png",
      tags: ["ROS", "SLAM", "RViz", "Multi-UAV", "3D Design", "Payload Delivery"],
      facts: [
        "Developed the ROS integration and SLAM visualization workflow for a multi-UAV rescue concept",
        "Designed the 3D model and emergency-supply delivery mechanism",
        "Collected flight data and conducted field tests at the Asia UAV AI Innovation Application R&D Center"
      ],
      story: [
        {
          type: "text",
          label: "Rescue Concept",
          title: "Three drones working together across a large mountain area.",
          body: [
            "During my master's program, I joined laboratory teammates in developing an AI-enabled swarm-drone concept for mountain search and rescue. The system used three cooperating UAVs with different responsibilities rather than relying on one aircraft for every task.",
            "A search drone surveyed a wide area and mapped the surrounding terrain, a supply drone carried emergency materials, and another drone could remain near a detected location to continue monitoring and maintain situational awareness."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P5.AI_Drone/flight_test2.png",
          alt: "Multiple UAVs positioned for a coordinated field test",
          caption: "Multi-UAV field testing for the search-and-rescue concept."
        },
        {
          type: "text",
          label: "Detection Workflow",
          title: "From wide-area search to emergency delivery.",
          body: [
            "The concept combined environmental mapping with image recognition. If the vision system identified a person who remained stationary in one location, the system could flag that position as a possible rescue target.",
            "The coordinates could then be passed to the supply UAV for an initial material drop while another aircraft continued patrolling or observing the area until rescuers arrived."
          ]
        },
        {
          type: "text",
          label: "My Role",
          title: "ROS integration, 3D system design and the payload mechanism.",
          body: [
            "I was responsible for the ROS system workflow, the 3D modeling work and the design of the delivery device. This required connecting software visualization and mapping with the physical constraints of an airborne payload.",
            "The delivery mechanism was modeled around the UAV structure so that emergency supplies could be carried securely and released at the target location."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P5.AI_Drone/3d model.jpg",
              alt: "SolidWorks model of the UAV and payload-delivery structure"
            },
            {
              src: "./data/image/project/P5.AI_Drone/ros.jpg",
              alt: "ROS system integration test beside the UAV platform"
            }
          ]
        },
        {
          type: "text",
          label: "ROS & SLAM",
          title: "Validating mapping and vehicle data through RViz.",
          body: [
            "ROS coordinated the sensor data and mapping workflow, while RViz provided a real-time view of the UAV state and the environment reconstructed through SLAM.",
            "The tests helped us verify communication, coordinate frames and map generation before moving the system into larger outdoor flight areas."
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P5.AI_Drone/ros2.mp4",
          poster: "./data/image/project/P5.AI_Drone/ros.jpg",
          caption: "ROS integration and system testing with the UAV platform."
        },
        {
          type: "video",
          src: "./data/image/project/P5.AI_Drone/rviz_slam.mp4",
          poster: "./data/image/project/P5.AI_Drone/ros.jpg",
          caption: "SLAM and UAV-state visualization in RViz."
        },
        {
          type: "text",
          label: "Field Data",
          title: "Collecting real flight data in Chiayi.",
          body: [
            "We visited the Asia UAV AI Innovation Application R&D Center in Chiayi to collect data and conduct flight trials in a dedicated UAV environment.",
            "Moving from laboratory tests to an outdoor field exposed the system to real communication range, terrain, weather and operational constraints."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P5.AI_Drone/innovation_center.JPG",
              alt: "Asia UAV AI Innovation Application R&D Center in Chiayi"
            },
            {
              src: "./data/image/project/P5.AI_Drone/flight_test.jpg",
              alt: "Laboratory team conducting an outdoor UAV flight test"
            }
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P5.AI_Drone/innvation_center.JPG",
              alt: "UAV System R&D Center at National Chung-Shan Institute of Science and Technology"
            },
            {
              src: "./data/image/project/P5.AI_Drone/IMG_7092.JPG",
              alt: "Outdoor UAV communication and data-collection equipment"
            }
          ]
        },
        {
          type: "video",
          src: "./data/image/project/P5.AI_Drone/data_collect.mp4",
          poster: "./data/image/project/P5.AI_Drone/data_collect.png",
          caption: "Outdoor data collection and system validation."
        },
        {
          type: "text",
          label: "Competition",
          title: "Developed for the Yu-Shiu Cup competition.",
          body: [
            "The project was prepared for the Yu-Shiu Cup, where our team advanced into the competition with the multi-UAV rescue proposal.",
            "The experience brought together autonomous systems, mechanical design and field operations, and showed how a coordinated drone fleet could support responders before ground rescue teams reach a remote location."
          ]
        }
      ]
    },
    {
      number: "06", category: "Mobility", title: "Formula Student (FSAE/FST)",
      subtitle: "Three-electric system, modular battery pack and vehicle validation",
      image: "./data/image/project/P6.FSAE/fst.JPG",
      tags: ["Formula Student", "Battery Pack", "BMS", "Supercapacitor", "System Integration"],
      facts: [
        "Led the Electric Power Group and the design of the battery, motor and electronic-control systems",
        "Designed a modular battery pack using AMITA ternary lithium-ion pouch cells",
        "Integrated a Dasitek BMS, Dukosi sensor boards and a CPC supercapacitor collaboration"
      ],
      story: [
        {
          type: "text",
          label: "Leadership & scope",
          title: "Leading the electrical architecture of a Formula Student platform.",
          body: [
            "As Electric Power Group Leader at NCHU Racing ZR, I was responsible for the three-electric system: the traction battery, motor drive and electronic-control architecture.",
            "The work extended beyond component selection. It required safety planning, packaging, communication interfaces, system integration and coordination with external technical partners."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P6.FSAE/kart.jpg",
          alt: "NCHU Racing ZR electric kart prototype",
          caption: "Electric kart assembled as an integration and validation platform"
        },
        {
          type: "text",
          label: "Battery architecture",
          title: "A modular pack designed for serviceability and system-level monitoring.",
          body: [
            "I designed a modular battery-pack concept around AMITA ternary lithium-ion pouch cells, balancing electrical performance, mechanical packaging and maintainability.",
            "The monitoring architecture combined a Dasitek battery-management system with Dukosi sensor boards to improve cell-level sensing and support safer pack operation."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P6.FSAE/accumulator.jpg",
              alt: "CAD design of the modular Formula Student accumulator"
            },
            {
              src: "./data/image/project/P6.FSAE/battary pack.jpg",
              alt: "Physical prototype of a modular battery-pack enclosure"
            }
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P6.FSAE/amita2.jpg",
              alt: "NCHU Racing ZR team visiting the AMITA electrode manufacturing department"
            },
            {
              src: "./data/image/project/P6.FSAE/dasitek dukosi.jpg",
              alt: "Technical collaboration with Dasitek and Dukosi electronics"
            }
          ]
        },
        {
          type: "text",
          label: "Mechanical integration",
          title: "Designing the accumulator around the race-car chassis.",
          body: [
            "The accumulator enclosure, modular cell structure and high-voltage routing were developed alongside the Formula Student chassis packaging requirements.",
            "SolidWorks design and structural analysis were used to evaluate component placement, mounting points and the relationship between the electrical system and vehicle frame."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P6.FSAE/chassis.jpg",
              alt: "SolidWorks structural analysis of the Formula Student chassis"
            },
            {
              src: "./data/image/project/P6.FSAE/ctemotor.jpg",
              alt: "Electric motor technical visit and discussion"
            }
          ]
        },
        {
          type: "text",
          label: "Energy research",
          title: "Exploring supercapacitors with CPC Green Energy Research Institute.",
          body: [
            "The team collaborated with CPC's Green Energy Research Institute to study how supercapacitors could support high-power transient demands within an electric racing platform.",
            "This collaboration connected academic design work with practical energy-storage research and exposed the team to additional validation methods and system constraints."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P6.FSAE/cpc collaborate.jpg",
          alt: "Technical discussion during the CPC supercapacitor collaboration",
          caption: "Technical exchange with CPC Green Energy Research Institute"
        },
        {
          type: "text",
          label: "Vehicle validation",
          title: "Turning subsystem designs into a driveable test platform.",
          body: [
            "We assembled an electric kart to verify power delivery, controls, wiring, thermal behavior and subsystem communication before applying the lessons to the Formula Student vehicle.",
            "The kart also became a platform for technical demonstrations and collaboration with the Taichung City Sports Bureau."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P6.FSAE/taichung sport.JPG",
              alt: "NCHU Racing ZR electric kart and team at a Taichung collaboration event"
            },
            {
              src: "./data/image/project/P6.FSAE/cpc2.jpg",
              alt: "Electric kart electrical system during technical validation"
            }
          ]
        },
        {
          type: "text",
          label: "Technical exchange",
          title: "Learning from Formula SAE teams and industry engineers.",
          body: [
            "We visited the Formula SAE team at National Taipei University of Technology for a technical exchange covering vehicle architecture, subsystem integration and team development.",
            "I also attended an ADLINK autonomous-vehicle seminar to learn about industrial computing, sensing and real-world vehicle-system integration."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P6.FSAE/tpe teck fsae team.jpg",
              alt: "Technical exchange with the National Taipei University of Technology Formula SAE team"
            },
            {
              src: "./data/image/project/P6.FSAE/adlink.jpg",
              alt: "Attending the ADLINK autonomous-vehicle seminar"
            }
          ]
        },
        {
          type: "text",
          label: "Formula Student Taiwan",
          title: "Participating in FST and joining Taiwan's student racing community.",
          body: [
            "We participated in Formula Student Taiwan to experience the competition environment and exchange ideas with other student race-car teams.",
            "This was a competition and technical-learning experience. We did not conduct an exhibition demonstration at FST."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P6.FSAE/fst.JPG",
          alt: "NCHU Racing ZR members participating in Formula Student Taiwan",
          caption: "Formula Student Taiwan participation"
        },
        {
          type: "text",
          label: "Industry exposure",
          title: "Following Taiwan's electric-mobility ecosystem.",
          body: [
            "We attended E-Mobility Taiwan to observe industry developments, suppliers and emerging electric-vehicle technologies.",
            "The visit focused on learning and networking; the team did not present a project demonstration at the exhibition."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P6.FSAE/e_car.jpg",
          alt: "NCHU Racing ZR members attending E-Mobility Taiwan",
          caption: "Industry visit to E-Mobility Taiwan"
        }
      ]
    },
    {
      number: "07", category: "Agriculture / Entrepreneurship", title: "Coffee Cooperative Entrepreneurship",
      subtitle: "An organic coffee brand connecting local farmers through a cooperative model",
      image: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno.jpg",
      tags: ["Business Model", "Organic Coffee", "Local Farmers", "Cooperative", "Brand Strategy"],
      facts: [
        "Developed a coffee brand built around organic production and partnerships with local farmers",
        "Proposed a cooperative model to reduce shared production and distribution costs",
        "Advanced from the preliminary competition to the national semifinal"
      ],
      story: [
        {
          type: "text",
          label: "The Opportunity",
          title: "Building a brand around local organic coffee.",
          body: [
            "For the New Agriculture Innovation and Entrepreneurship Program, our team created a coffee-brand proposal that connected organic coffee with small local farms.",
            "Instead of treating coffee only as a product, we explored how a shared brand could communicate origin, production values and the stories of the farmers behind each batch."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno2.jpg",
          alt: "Green coffee cherries growing at a local coffee farm",
          caption: "Coffee cherries observed during our visit to a local producer."
        },
        {
          type: "text",
          label: "Business Model",
          title: "A cooperative structure for shared costs and wider distribution.",
          body: [
            "The proposal used a cooperative model so participating farmers could share resources across production, processing, packaging and shipment. Consolidating these activities could reduce individual operating costs and make small-scale production more competitive.",
            "A unified consumer brand would then bring the coffee to broader sales channels while preserving the identity and value of its local origin."
          ]
        },
        {
          type: "text",
          label: "Field Research",
          title: "Learning the product from the farm onward.",
          body: [
            "We visited a coffee farmer and experienced the production process directly. The visit included walking through the coffee garden, learning how beans are grown and selected, and understanding the work required before coffee reaches the customer.",
            "This field experience helped us test the assumptions in our proposal against the realities faced by a producer."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno5.jpg",
              alt: "Team visiting a local coffee garden"
            },
            {
              src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno3.jpg",
              alt: "Hands-on selection and inspection of green coffee beans"
            }
          ]
        },
        {
          type: "text",
          label: "Coffee Experience",
          title: "Understanding quality through roasting and brewing.",
          body: [
            "Beyond the farm, we learned about bean selection and roasting, then experienced different preparation methods including pour-over and pressure-based extraction.",
            "Tasting and brewing the coffee ourselves connected product quality with processing choices, customer experience and the story the brand needed to communicate."
          ]
        },
        {
          type: "gallery",
          items: [
            {
              src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno4.jpg",
              alt: "Hands-on pour-over coffee brewing experience"
            },
            {
              src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno.jpg",
              alt: "Coffee cooperative entrepreneurship competition team"
            }
          ]
        },
        {
          type: "text",
          label: "Competition Result",
          title: "From an agricultural idea to the national semifinal.",
          body: [
            "Our project, Coffee Cooperative, received recognition in the preliminary round of the New Agriculture Innovation and Entrepreneurship Program in 2021.08 and advanced to the national semifinal.",
            "The experience was especially valuable because it combined entrepreneurship with real agricultural fieldwork, turning an initial business concept into a proposal grounded in production, cooperation and local relationships."
          ]
        },
        {
          type: "image",
          src: "./data/image/project/P7.New Agriculture Innovation and Entrepreneurship/inno6.png",
          alt: "Preliminary competition certificate for the Coffee Cooperative project",
          caption: "Recognition for the Coffee Cooperative project in the 2021.08 preliminary competition."
        }
      ]
    }
  ],
  activities: [
    {
      category: "Company Visit",
      title: "ASML Visit",
      tag: "Semiconductor",
      date: "2024.10",
      summary: "I learned about ASML’s culture and how its teams and partners work together.",
      images: [
        "./data/image/activities/企業參訪/asml/IMG_7529.JPG",
        "./data/image/activities/企業參訪/asml/IMG_7453.JPG",
        "./data/image/activities/企業參訪/asml/IMG_7456.JPG",
        "./data/image/activities/企業參訪/asml/IMG_7473.JPG",
        "./data/image/activities/企業參訪/asml/IMG_7528.JPG",
        "./data/image/activities/企業參訪/asml/IMG_7530.JPG"
      ]
    },
    {
      category: "Company Visit",
      title: "SPIL Visit",
      tag: "IC Packaging",
      date: "2021.12",
      summary: "I toured SPIL’s cleanroom to see how teams work on the production line.",
      images: [
        "./data/image/activities/企業參訪/SPIL/10F28632-3937-4B65-9108-8B46E6C8FE11.jpg",
        "./data/image/activities/企業參訪/SPIL/5E033983-9933-4D02-9E4A-21359F783941.jpg",
        "./data/image/activities/企業參訪/SPIL/8970770D-37DB-4C39-8549-00E44FE14B64.jpg",
        "./data/image/activities/企業參訪/SPIL/AB4C7E1F-E82F-4ABF-BE28-212A2AA49BB1.jpg"
      ]
    },
    {
      category: "Company Visit",
      title: "TCC Group Visit",
      tag: "Green Energy",
      date: "2025.05",
      summary: "Learning from energy transition, green technology and industrial-scale sustainability systems.",
      images: [
        "./data/image/activities/企業參訪/TCC/IMG_8611.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8487.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8500.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8574.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8614.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8638.JPG",
        "./data/image/activities/企業參訪/TCC/IMG_8647.JPG"
      ]
    },
    {
      category: "Company Visit",
      title: "Aeontek Visit",
      tag: "Industry Visit",
      date: "2021.11",
      summary: "A compact company visit focused on product development and industry-side engineering practice.",
      images: [
        "./data/image/activities/企業參訪/Aeontek/IMG_6541.jpg",
        "./data/image/activities/企業參訪/Aeontek/IMG_6507.jpg"
      ]
    },
    {
      category: "Company Visit",
      title: "Apple Visitor Center",
      tag: "Product Design",
      date: "2025.11",
      summary: "Observing product experience, retail interaction and the design language behind Apple systems.",
      images: [
        "./data/image/activities/visit/APPLE/IMG_9699.JPG",
        "./data/image/activities/visit/APPLE/IMG_9654.JPG",
        "./data/image/activities/visit/APPLE/IMG_9659.JPG",
        "./data/image/activities/visit/APPLE/IMG_9665.JPG",
        "./data/image/activities/visit/APPLE/IMG_9694.JPG"
      ]
    },
    {
      category: "Company Visit",
      title: "Google Visit",
      tag: "Tech Campus",
      date: "2025.11",
      summary: "A look into software culture, workspace design and the rhythm of a global tech campus.",
      images: [
        "./data/image/activities/visit/Google/IMG_9675.JPG",
        "./data/image/activities/visit/Google/IMG_9668.JPG",
        "./data/image/activities/visit/Google/IMG_9672.JPG",
        "./data/image/activities/visit/Google/IMG_9679.JPG"
      ]
    },
    {
      category: "Company Visit",
      title: "Intel Visit",
      tag: "Computing",
      date: "2025.11",
      summary: "Exploring computing platforms, hardware ecosystems and global semiconductor innovation.",
      images: [
        "./data/image/activities/visit/INTEL/IMG_9733.JPG",
        "./data/image/activities/visit/INTEL/IMG_9713.JPG",
        "./data/image/activities/visit/INTEL/IMG_9720.JPG",
        "./data/image/activities/visit/INTEL/IMG_9721.JPG",
        "./data/image/activities/visit/INTEL/IMG_9722.JPG"
      ]
    }
  ],
  activityExtra: [
    {
      category: "Technical Exchange",
      title: "Nexuni AI x Semicon x Robotic 333",
      tag: "Quadruped Robotics",
      date: "2026.09",
      summary: "I attended Nexuni AI’s talk at Robotic 333 and saw its robot at SEMICON.",
      images: [
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI01.jpg",
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI02.jpg",
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI03.jpg",
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI04.jpg",
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI05.jpg",
        "./data/image/activities/workshop_seminar/semicon_nexuai/nexuniAI06.jpg"
      ]
    },
    {
      category: "Workshop",
      title: "NVIDIA Robotics Workshop",
      tag: "Robotics AI",
      date: "2026.03",
      summary: "Hands-on robotics and AI workshop experience with NVIDIA ecosystem topics.",
      images: [
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1628.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1639.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1641.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1655.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1659.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1662.JPG",
        "./data/image/activities/workshop_seminar/nvidia_robotic_workshop/IMG_1670.JPG"
      ]
    },
    {
      category: "Talk",
      title: "Christina Wallace NTU Talk",
      tag: "Guest Lecture",
      date: "2026.05",
      summary: "I attended Christina Wallace’s talk at National Taiwan University.",
      images: [
        "./data/image/activities/other/Christina Wallace/IMG_2002.JPG",
        "./data/image/activities/other/Christina Wallace/IMG_2007.JPG",
        "./data/image/activities/other/Christina Wallace/IMG_2011 (2).JPG",
        "./data/image/activities/other/Christina Wallace/IMG_2018.JPG",
        "./data/image/activities/other/Christina Wallace/IMG_2046.JPG"
      ]
    },
    {
      category: "Conference",
      title: "NVIDIA GTC Taipei",
      tag: "AI Seminar",
      date: "2026.06",
      summary: "Following AI computing, robotics and accelerated platform trends at NVIDIA GTC Taipei.",
      images: [
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2104.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2105.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2106.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2107.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2108.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2118.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2124.JPG",
        "./data/image/activities/workshop_seminar/nvidia_gtc_tpe/IMG_2126.JPG"
      ]
    },
    {
      category: "Industry Collaboration",
      title: "AMITA Battery Collaboration",
      tag: "Battery Pack",
      date: "2021.05",
      summary: "Battery-cell and modular pack discussions for vehicle power-system development.",
      images: [
        "./data/image/activities/企業合作/AMITA/amita.jpg",
        "./data/image/activities/企業合作/AMITA/amita2.jpg",
        "./data/image/activities/企業合作/AMITA/battary pack.jpg"
      ]
    },
    {
      category: "Industry Collaboration",
      title: "CPC Green Energy Collaboration",
      tag: "Supercapacitor",
      date: "2021.12",
      summary: "Green-energy collaboration and supercapacitor integration for electric vehicle experiments.",
      images: [
        "./data/image/activities/企業合作/CPC/4B60D8F9-40AB-412F-9E08-CC7795A31D5F.jpg",
        "./data/image/activities/企業合作/CPC/56F19CFC-CBAF-4FB8-B87F-EF88BDB5B654.jpg",
        "./data/image/activities/企業合作/CPC/IMG_1156 (1).JPG",
        "./data/image/activities/企業合作/CPC/IMG_6917.jpg",
        "./data/image/activities/企業合作/CPC/IMG_6934.jpg",
        "./data/image/activities/企業合作/CPC/IMG_6940.jpg"
      ]
    },
    {
      category: "Technical Collaboration",
      title: "Electric Motorcycle Technical Collaboration",
      tag: "Industry Collaboration",
      date: "2022.09",
      summary: "Technical collaboration with JDS, Frando and MAXXIS on suspension, braking and tires.",
      imageFit: "contain",
      images: [
        "./data/image/activities/other/technical exchange/jds.jpg",
        "./data/image/activities/other/technical exchange/frando.jpg",
        "./data/image/activities/other/technical exchange/maxxis.jpg"
      ]
    },
    {
      category: "Event",
      title: "SAE Energy-Efficient Vehicle Competition",
      tag: "Vehicle",
      date: "2022.05",
      summary: "Vehicle engineering field moments connected to student mobility and SAE learning.",
      images: [
        "./data/image/activities/other/SAE car/IMG_1167.JPG",
        "./data/image/activities/other/SAE car/IMG_1168.JPG"
      ]
    }
  ],
  honors: [
    ["2024.11", "Best Implementation Award", "National University-Industry Innovation Project Competition"],
    ["2023.11", "Poster Merit Award", "28th SAE Vehicle Engineering Academic Conference"],
    ["2023.06", "3rd Place", "Undergraduate Capstone Project"],
    ["2021.08", "Preliminary Round Winner", "New Agriculture Innovation & Entrepreneurship Program"],
    ["2017.07", "1st Place", "National Small-Scale Hydropower Generation Competition"]
  ],
  partners: [
    { name: "Macronix International · MXIC", image: "./data/company/macronix-international-logo-png_seeklogo-246324.png" },
    { name: "ASML", image: "./data/company/ASML.jpg" },
    { name: "SPIL", image: "./data/company/G-SPILweb.png" },
    { name: "Micrometal", image: "./data/company/Micrometal.png" },
    { name: "Aeontek", image: "./data/company/aeontek.png" },
    { name: "TCC Group Holdings", image: "./data/company/TCC_Group_Holdings-LOGO.png" },
    { name: "MAXXIS", image: "./data/company/MAXXIS_logo.png" },
    { name: "Frando", image: "./data/company/frando.png" },
    { name: "JDS", image: "./data/company/jds.png", logoScale: 1.6 },
    { name: "TSC Moto", image: "./data/company/TSCmoto.png" },
    { name: "Dasitek", image: "./data/company/dasitek.png" },
    { name: "Dukosi", image: "./data/company/dukosi.png" },
    { name: "CT Power", image: "./data/company/ctpower.png" },
    { name: "AMITA Technologies", image: "./data/company/amita.png", logoScale: 2.6 },
    { name: "CPC Corporation, Taiwan", image: "./data/company/CPC_Corporation,_Taiwan_Logo.svg.png" },
    { name: "ADLINK Technology", image: "./data/company/adlink.png" },
    { name: "NCHU Racing ZR", image: "./data/company/nchuracingzr.png" },
    { name: "WINNERS Robotics", image: "./data/company/WINNERS.png" },
    { name: "CAMTI Technology", image: "./data/company/CAMTI.png" },
    { name: "T-Global", image: "./data/company/T-global.png" },
    { name: "Phoenix", image: "./data/company/phoenix.jpg" }
  ],
  certificates: [
    {
      title: "Best Implementation Award · Ceremony",
      subtitle: "University-Industry Innovation · 2024.11",
      image: "./data/certificates/innovation competition.jpeg",
      display: "photo"
    },
    {
      title: "Innovation Competition Finalist",
      subtitle: "University-Industry Innovation · 2024.11",
      image: "./data/certificates/innovation competition 2.png",
      revision: "20261024",
      display: "document"
    },
    {
      title: "Capstone Project · Trophy",
      subtitle: "Third Place · 2023.06",
      image: "./data/certificates/capstone project.jpg",
      display: "photo"
    },
    {
      title: "Capstone Project · Ceremony",
      subtitle: "Third Place · 2023.06",
      image: "./data/certificates/capstone project (2).JPG",
      display: "photo"
    },
    {
      title: "Poster Merit Award",
      subtitle: "28th SAE Vehicle Engineering Conference · 2023.11",
      image: "./data/certificates/sae conference award.png",
      revision: "20261024-poster-v2",
      display: "document"
    },
    {
      title: "SAE Conference · Ceremony",
      subtitle: "28th Vehicle Engineering Conference · 2023.11",
      image: "./data/certificates/sae conference.jpg",
      display: "photo"
    },
    {
      title: "New Agriculture · Preliminary Round Winner",
      subtitle: "Innovation & Entrepreneurship Program · 2021.08",
      image: "./data/certificates/NewAgriculture.png",
      display: "document"
    },
    {
      title: "Eco-Energy Vehicle · Participation Certificate",
      subtitle: "30th National University Competition · 2021.05",
      image: "./data/certificates/SAE green car .png",
      revision: "20261024",
      display: "document"
    },
    {
      title: "Small-Scale Hydropower · First Place",
      subtitle: "National Competition · High School Division · 2017.07",
      image: "./data/certificates/Small-Scale Hydropower Generation Competition.png",
      display: "document"
    },
    {
      title: "High School Science Fair · Excellence Award",
      subtitle: "58th Public & Private High School Science Fair · Engineering (I) · 2018.06",
      image: "./data/certificates/High School Information Technology Contest .png",
      display: "document"
    }
  ]
};
