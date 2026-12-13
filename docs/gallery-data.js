// Verified training examples and registered benchmark pairs. Paths are relative to assets/media/.
const geoReactGallery = {
  "training": [
    {
      "id": "gate-passage",
      "label": "Gate passage",
      "samples": [
        {
          "id": "pipe-gate-passage-01",
          "title": "Narrowing a gate from the left",
          "caption": "A wallet approaches two posts. Moving the left post inward narrows the opening.",
          "stem": "training/gate-passage-01",
          "tallStem": "training/gate-passage-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "−0.72 m"
            },
            {
              "role": "Variant",
              "value": "−0.39 m"
            }
          ],
          "property": "Left post position (x)"
        },
        {
          "id": "pipe-gate-passage-02",
          "featured": true,
          "title": "Narrowing a gate from the right",
          "caption": "A ball approaches the gate as the right post moves inward.",
          "stem": "training/gate-passage-02",
          "tallStem": "training/gate-passage-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.63 m"
            },
            {
              "role": "Variant",
              "value": "0.30 m"
            }
          ],
          "property": "Right post position (x)"
        },
        {
          "id": "train-gate-passage",
          "title": "A rubber band ball at the gate",
          "caption": "A rubber band ball approaches the posts with two different clearances between them.",
          "stem": "training/gate-passage-finetune",
          "tallStem": "training/gate-passage-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.22 m"
            },
            {
              "role": "Configuration B",
              "value": "0.81 m"
            }
          ],
          "property": "Passage clearance"
        },
        {
          "id": "triplet-channel",
          "title": "Three passage widths",
          "sourceKind": "finetune",
          "caption": "The three simulated configurations have passage widths of 0.218 m, 0.531 m and 0.852 m.",
          "stem": "train-channel-wide",
          "tallStem": "train-channel-tall",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.218 m"
            },
            {
              "role": "Configuration B",
              "value": "0.531 m"
            },
            {
              "role": "Configuration C",
              "value": "0.852 m"
            }
          ],
          "property": "Passage width"
        }
      ]
    },
    {
      "id": "tabletop-aperture",
      "label": "Tabletop aperture",
      "samples": [
        {
          "id": "pipe-tabletop-aperture-01",
          "title": "A narrower opening",
          "caption": "A wallet moves across a tabletop. The rectangular opening narrows across its width.",
          "stem": "training/tabletop-aperture-01",
          "tallStem": "training/tabletop-aperture-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.85 m"
            },
            {
              "role": "Variant",
              "value": "0.19 m"
            }
          ],
          "property": "Opening width"
        },
        {
          "id": "pipe-tabletop-aperture-02",
          "title": "An off-center opening",
          "caption": "A ball moves across the table as the center of the opening shifts sideways.",
          "stem": "training/tabletop-aperture-02",
          "tallStem": "training/tabletop-aperture-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0 m"
            },
            {
              "role": "Variant",
              "value": "0.49 m"
            }
          ],
          "property": "Opening lateral offset"
        },
        {
          "id": "train-tabletop-aperture",
          "title": "A tin can at an opening",
          "caption": "A tin can travels across a raised tabletop with two different opening widths.",
          "stem": "training/tabletop-aperture-finetune",
          "tallStem": "training/tabletop-aperture-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.21 m"
            },
            {
              "role": "Configuration B",
              "value": "0.46 m"
            }
          ],
          "property": "Opening width"
        },
        {
          "id": "triplet-hole",
          "title": "Three tabletop openings",
          "sourceKind": "finetune",
          "caption": "The three simulated configurations have opening widths of 0.093 m, 0.240 m and 0.388 m.",
          "stem": "train-hole-wide",
          "tallStem": "train-hole-tall",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.093 m"
            },
            {
              "role": "Configuration B",
              "value": "0.240 m"
            },
            {
              "role": "Configuration C",
              "value": "0.388 m"
            }
          ],
          "property": "Opening width"
        }
      ]
    },
    {
      "id": "edge-drop",
      "label": "Edge drop",
      "samples": [
        {
          "id": "pipe-edge-drop-01",
          "title": "A longer tabletop",
          "caption": "A box moves across a raised table. Extending the tabletop moves its edge.",
          "stem": "training/edge-drop-01",
          "tallStem": "training/edge-drop-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "2.42 m"
            },
            {
              "role": "Variant",
              "value": "2.62 m"
            }
          ],
          "property": "Tabletop length"
        },
        {
          "id": "pipe-edge-drop-02",
          "title": "Moving the table edge",
          "caption": "A soccer ball moves across a raised table. The tabletop shifts along the x-axis.",
          "stem": "training/edge-drop-02",
          "tallStem": "training/edge-drop-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "−0.33 m"
            },
            {
              "role": "Variant",
              "value": "−0.46 m"
            }
          ],
          "property": "Tabletop shift (x)"
        },
        {
          "id": "train-edge-drop",
          "title": "A crate at the table edge",
          "caption": "A wooden crate moves across a raised table. The two configurations place the end of the supporting surface at different x-coordinates.",
          "stem": "training/edge-drop-finetune",
          "tallStem": "training/edge-drop-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.28 m"
            },
            {
              "role": "Configuration B",
              "value": "1.08 m"
            }
          ],
          "property": "Support endpoint (x)"
        }
      ]
    },
    {
      "id": "barrier-deflection",
      "label": "Barrier deflection",
      "samples": [
        {
          "id": "pipe-barrier-deflection-01",
          "title": "Rotating a panel",
          "caption": "A beach ball approaches a fixed panel. Rotating the panel changes the angle at which the ball meets it.",
          "stem": "training/barrier-deflection-01",
          "tallStem": "training/barrier-deflection-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "17°"
            },
            {
              "role": "Variant",
              "value": "−34.53°"
            }
          ],
          "property": "Panel yaw"
        },
        {
          "id": "pipe-barrier-deflection-02",
          "title": "Moving the second panel",
          "caption": "A ball approaches several panels. The second panel shifts sideways across the work surface.",
          "stem": "training/barrier-deflection-02",
          "tallStem": "training/barrier-deflection-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.1 m"
            },
            {
              "role": "Variant",
              "value": "1.6 m"
            }
          ],
          "property": "Second panel offset"
        },
        {
          "id": "train-barrier-deflection",
          "title": "A soccer ball and an angled panel",
          "caption": "A soccer ball approaches a panel set at two different angles.",
          "stem": "training/barrier-deflection-finetune",
          "tallStem": "training/barrier-deflection-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "−10.35°"
            },
            {
              "role": "Configuration B",
              "value": "18.97°"
            }
          ],
          "property": "Panel yaw"
        },
        {
          "id": "triplet-deflection",
          "title": "Three barrier angles",
          "sourceKind": "finetune",
          "caption": "The three simulated configurations have barrier angles of −48.8°, 3.5° and 57.1°.",
          "stem": "train-deflection-wide",
          "tallStem": "train-deflection-tall",
          "panels": [
            {
              "role": "Configuration A",
              "value": "−48.8°"
            },
            {
              "role": "Configuration B",
              "value": "3.5°"
            },
            {
              "role": "Configuration C",
              "value": "57.1°"
            }
          ],
          "property": "Barrier yaw"
        }
      ]
    },
    {
      "id": "pendulum-interaction",
      "label": "Pendulum interaction",
      "samples": [
        {
          "id": "pipe-pendulum-interaction-01",
          "title": "Moving a pendulum obstacle",
          "caption": "A suspended basketball swings near a fixed obstacle. The obstacle shifts along the x-axis.",
          "stem": "training/pendulum-interaction-01",
          "tallStem": "training/pendulum-interaction-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.61 m"
            },
            {
              "role": "Variant",
              "value": "1.27 m"
            }
          ],
          "property": "Obstacle position (x)"
        },
        {
          "id": "pipe-pendulum-interaction-02",
          "title": "A taller pendulum obstacle",
          "caption": "A ball swings from a fixed pivot. Raising the obstacle changes which part of the swing it can intercept.",
          "stem": "training/pendulum-interaction-02",
          "tallStem": "training/pendulum-interaction-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.66 m"
            },
            {
              "role": "Variant",
              "value": "0.85 m"
            }
          ],
          "property": "Obstacle height"
        },
        {
          "id": "train-pendulum-interaction",
          "title": "A basketball on a pendulum",
          "caption": "A basketball swings past a fixed obstacle placed at two different distances along the x-axis.",
          "stem": "training/pendulum-interaction-finetune",
          "tallStem": "training/pendulum-interaction-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.37 m"
            },
            {
              "role": "Configuration B",
              "value": "1.33 m"
            }
          ],
          "property": "Obstacle distance (x)"
        }
      ]
    },
    {
      "id": "platform-landing",
      "label": "Platform landing",
      "samples": [
        {
          "id": "pipe-platform-landing-01",
          "title": "A taller landing platform",
          "caption": "A wallet moves toward a platform. Increasing the platform height changes the elevation of the receiving surface.",
          "stem": "training/platform-landing-01",
          "tallStem": "training/platform-landing-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.1 m"
            },
            {
              "role": "Variant",
              "value": "0.34 m"
            }
          ],
          "property": "Platform height"
        },
        {
          "id": "pipe-platform-landing-02",
          "title": "A longer landing platform",
          "caption": "A beach ball travels toward a fixed platform. Extending the platform increases the length of its top surface.",
          "stem": "training/platform-landing-02",
          "tallStem": "training/platform-landing-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.51 m"
            },
            {
              "role": "Variant",
              "value": "2.19 m"
            }
          ],
          "property": "Platform length"
        },
        {
          "id": "train-platform-landing",
          "title": "A tin can above a landing platform",
          "caption": "A tin can moves through the air. The landing platform occupies a different lateral position in each configuration.",
          "stem": "training/platform-landing-finetune",
          "tallStem": "training/platform-landing-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "−0.15 m"
            },
            {
              "role": "Configuration B",
              "value": "0.17 m"
            }
          ],
          "property": "Platform lateral offset"
        }
      ]
    },
    {
      "id": "ramp-inclination",
      "label": "Ramp inclination",
      "samples": [
        {
          "id": "pipe-ramp-inclination-01",
          "title": "Lowering the ramp",
          "caption": "A ball approaches a ramp. Reducing the height of the ramp changes its incline.",
          "stem": "training/ramp-inclination-01",
          "tallStem": "training/ramp-inclination-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.22 m"
            },
            {
              "role": "Variant",
              "value": "0.08 m"
            }
          ],
          "property": "Ramp height"
        },
        {
          "id": "pipe-ramp-inclination-02",
          "title": "A shorter incline",
          "caption": "A beach ball approaches a ramp whose surface spans a shorter distance along its local x-axis.",
          "stem": "training/ramp-inclination-02",
          "tallStem": "training/ramp-inclination-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.1 m"
            },
            {
              "role": "Variant",
              "value": "0.63 m"
            }
          ],
          "property": "Ramp span (local x)"
        },
        {
          "id": "train-ramp-inclination",
          "title": "A magazine on an incline",
          "caption": "A magazine moves toward the ramp at two different ramp inclinations.",
          "stem": "training/ramp-inclination-finetune",
          "tallStem": "training/ramp-inclination-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "9.26°"
            },
            {
              "role": "Configuration B",
              "value": "37.37°"
            }
          ],
          "property": "Ramp inclination"
        }
      ]
    },
    {
      "id": "ramp-length-profile",
      "label": "Ramp length/profile",
      "samples": [
        {
          "id": "pipe-ramp-length-profile-01",
          "title": "Shortening the ramp surface",
          "caption": "A ball approaches the ramp. The variant reduces the length of the ramp surface along its local x-axis.",
          "stem": "training/ramp-length-profile-01",
          "tallStem": "training/ramp-length-profile-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.72 m"
            },
            {
              "role": "Variant",
              "value": "0.37 m"
            }
          ],
          "property": "Surface length (local x)"
        },
        {
          "id": "pipe-ramp-length-profile-02",
          "title": "Moving the ramp",
          "caption": "A closed magazine moves toward a ramp. The ramp shifts along the x-axis.",
          "stem": "training/ramp-length-profile-02",
          "tallStem": "training/ramp-length-profile-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.12 m"
            },
            {
              "role": "Variant",
              "value": "−0.25 m"
            }
          ],
          "property": "Ramp position (x)"
        },
        {
          "id": "train-ramp-length-profile",
          "title": "A barrel on a ramp",
          "caption": "A barrel approaches two ramps with different surface lengths.",
          "stem": "training/ramp-length-profile-finetune",
          "tallStem": "training/ramp-length-profile-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.92 m"
            },
            {
              "role": "Configuration B",
              "value": "1.68 m"
            }
          ],
          "property": "Surface length"
        }
      ]
    },
    {
      "id": "uneven-terrain",
      "label": "Uneven terrain",
      "samples": [
        {
          "id": "pipe-uneven-terrain-01",
          "title": "A taller ridge",
          "caption": "A soccer ball approaches a raised ridge. Increasing the height of its rising section changes the climb.",
          "stem": "training/uneven-terrain-01",
          "tallStem": "training/uneven-terrain-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.06 m"
            },
            {
              "role": "Variant",
              "value": "0.3 m"
            }
          ],
          "property": "Ridge height"
        },
        {
          "id": "pipe-uneven-terrain-02",
          "title": "Changing the track profile",
          "caption": "A ball travels along a corrugated track. Changing the signed wave amplitude reverses and deepens the profile.",
          "stem": "training/uneven-terrain-02",
          "tallStem": "training/uneven-terrain-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.06 m"
            },
            {
              "role": "Variant",
              "value": "−0.17 m"
            }
          ],
          "property": "Signed wave amplitude"
        },
        {
          "id": "train-uneven-terrain",
          "title": "A cup at a ridge",
          "caption": "A plastic cup approaches a ridge with two different heights.",
          "stem": "training/uneven-terrain-finetune",
          "tallStem": "training/uneven-terrain-finetune-tall",
          "sourceKind": "finetune",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.15 m"
            },
            {
              "role": "Configuration B",
              "value": "0.39 m"
            }
          ],
          "property": "Ridge height"
        },
        {
          "id": "triplet-hump",
          "title": "Three ridge heights",
          "sourceKind": "finetune",
          "caption": "The three simulated configurations have ridge heights of 0.071 m, 0.233 m and 0.406 m.",
          "stem": "train-hump-wide",
          "tallStem": "train-hump-tall",
          "panels": [
            {
              "role": "Configuration A",
              "value": "0.071 m"
            },
            {
              "role": "Configuration B",
              "value": "0.233 m"
            },
            {
              "role": "Configuration C",
              "value": "0.406 m"
            }
          ],
          "property": "Ridge height"
        }
      ]
    },
    {
      "id": "gap-crossing",
      "label": "Gap crossing",
      "samples": [
        {
          "id": "pipe-gap-crossing-01",
          "title": "Moving the stop beyond the gap",
          "caption": "A ball approaches the gap between two tables. The stop on the receiving side moves along the x-axis.",
          "stem": "training/gap-crossing-01",
          "tallStem": "training/gap-crossing-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1 m"
            },
            {
              "role": "Variant",
              "value": "0.21 m"
            }
          ],
          "property": "Stop position (x)"
        },
        {
          "id": "pipe-gap-crossing-02",
          "title": "Shortening the first table",
          "caption": "A tennis ball approaches a gap. The first tabletop is shorter in the variant.",
          "stem": "training/gap-crossing-02",
          "tallStem": "training/gap-crossing-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.9 m"
            },
            {
              "role": "Variant",
              "value": "1.11 m"
            }
          ],
          "property": "First table length"
        }
      ]
    },
    {
      "id": "containment",
      "label": "Containment",
      "samples": [
        {
          "id": "pipe-containment-01",
          "title": "A longer launch deck",
          "caption": "A ball travels along a deck toward a tray. Extending the deck changes where the supporting surface ends.",
          "stem": "training/containment-01",
          "tallStem": "training/containment-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "2.12 m"
            },
            {
              "role": "Variant",
              "value": "2.67 m"
            }
          ],
          "property": "Launch deck length"
        },
        {
          "id": "pipe-containment-02",
          "title": "Moving the catch tray",
          "caption": "A ball travels toward a tray. The tray shifts along the x-axis.",
          "stem": "training/containment-02",
          "tallStem": "training/containment-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.95 m"
            },
            {
              "role": "Variant",
              "value": "0.67 m"
            }
          ],
          "property": "Catch tray position (x)"
        }
      ]
    },
    {
      "id": "multibody-collision",
      "label": "Multibody collision",
      "samples": [
        {
          "id": "pipe-multibody-collision-01",
          "title": "Shifting a gate near three balls",
          "caption": "A ball approaches a tennis ball and a beach ball. The gate moves laterally across the table.",
          "stem": "training/multibody-collision-01",
          "tallStem": "training/multibody-collision-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.61 m"
            },
            {
              "role": "Variant",
              "value": "−0.22 m"
            }
          ],
          "property": "Gate lateral position"
        },
        {
          "id": "pipe-multibody-collision-02",
          "title": "Rotating the guide",
          "caption": "A basketball approaches a row of cylinders. The angle of the nearby fixed guide changes.",
          "stem": "training/multibody-collision-02",
          "tallStem": "training/multibody-collision-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "180°"
            },
            {
              "role": "Variant",
              "value": "132.19°"
            }
          ],
          "property": "Guide yaw"
        }
      ]
    },
    {
      "id": "domino-cascade",
      "label": "Domino cascade",
      "samples": [
        {
          "id": "pipe-domino-cascade-01",
          "title": "Raising the domino barrier",
          "caption": "A ball moves toward a row of dominoes. The nearby barrier extends farther above the surface.",
          "stem": "training/domino-cascade-01",
          "tallStem": "training/domino-cascade-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.03 m"
            },
            {
              "role": "Variant",
              "value": "0.16 m"
            }
          ],
          "property": "Barrier height"
        },
        {
          "id": "pipe-domino-cascade-02",
          "title": "Moving the domino barrier aside",
          "caption": "A ball moves toward a row of dominoes. The nearby barrier shifts sideways.",
          "stem": "training/domino-cascade-02",
          "tallStem": "training/domino-cascade-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0 m"
            },
            {
              "role": "Variant",
              "value": "0.78 m"
            }
          ],
          "property": "Barrier lateral offset"
        }
      ]
    },
    {
      "id": "stack-stability",
      "label": "Stack stability",
      "samples": [
        {
          "id": "pipe-stack-stability-01",
          "title": "Shortening the support",
          "caption": "A stack of blocks rests on a platform. The top supporting surface is shorter in the variant.",
          "stem": "training/stack-stability-01",
          "tallStem": "training/stack-stability-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.24 m"
            },
            {
              "role": "Variant",
              "value": "0.26 m"
            }
          ],
          "property": "Support surface length"
        },
        {
          "id": "pipe-stack-stability-02",
          "title": "Shifting the support",
          "caption": "A stack of blocks rests on a platform. The top supporting surface shifts sideways along the x-axis.",
          "stem": "training/stack-stability-02",
          "tallStem": "training/stack-stability-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0 m"
            },
            {
              "role": "Variant",
              "value": "−0.13 m"
            }
          ],
          "property": "Support shift (x)"
        }
      ]
    },
    {
      "id": "loaded-lever",
      "label": "Loaded lever",
      "samples": [
        {
          "id": "pipe-loaded-lever-01",
          "title": "Lowering the lever stop",
          "caption": "Blocks sit on a hinged beam. Lowering the top of the fixed stop changes the beam’s available travel.",
          "stem": "training/loaded-lever-01",
          "tallStem": "training/loaded-lever-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.54 m"
            },
            {
              "role": "Variant",
              "value": "0.44 m"
            }
          ],
          "property": "Stop top height"
        },
        {
          "id": "pipe-loaded-lever-02",
          "title": "Moving the lever stop",
          "caption": "Blocks sit on a hinged beam. The fixed stop moves from one side of the scene origin to the other.",
          "stem": "training/loaded-lever-02",
          "tallStem": "training/loaded-lever-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "1.02 m"
            },
            {
              "role": "Variant",
              "value": "−1.18 m"
            }
          ],
          "property": "Stop position (x)"
        }
      ]
    },
    {
      "id": "ring-retention",
      "label": "Ring retention",
      "samples": [
        {
          "id": "pipe-ring-retention-01",
          "title": "A smaller peg shoulder",
          "caption": "A rigid ring moves along a horizontal peg. Reducing the radial extent of the shoulder changes the clearance around the ring.",
          "stem": "training/ring-retention-01",
          "tallStem": "training/ring-retention-01-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "0.37 m"
            },
            {
              "role": "Variant",
              "value": "0.13 m"
            }
          ],
          "property": "Shoulder radius"
        },
        {
          "id": "pipe-ring-retention-02",
          "title": "Moving the peg shoulder",
          "caption": "A rigid ring moves along a horizontal peg. The shoulder moves to a different point along the peg.",
          "stem": "training/ring-retention-02",
          "tallStem": "training/ring-retention-02-tall",
          "sourceKind": "pipeline",
          "panels": [
            {
              "role": "Baseline",
              "value": "−0.25 m"
            },
            {
              "role": "Variant",
              "value": "−0.84 m"
            }
          ],
          "property": "Shoulder position"
        }
      ]
    }
  ],
  "bench": [
    {
      "id": "bench-01",
      "anchorStem": "bench-01",
      "mechanism": "Gate passage",
      "title": "Striped ball",
      "caption": "A striped ball moves across a tabletop near a vertical barrier.",
      "anchorLabel": "Gate width 0.8 m",
      "variants": [
        {
          "stem": "bench-variants/01-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Gate width 0.25 m",
          "referenceStem": "bench-01",
          "referenceLabel": "Gate width 0.8 m"
        },
        {
          "stem": "bench-variants/01-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Gate width 1.1 m",
          "referenceStem": "bench-01",
          "referenceLabel": "Gate width 0.8 m"
        },
        {
          "stem": "bench-variants/01-03",
          "relation": "preserving",
          "label": "Variant 3",
          "control": "Left gatepost removed",
          "referenceStem": "bench-01",
          "referenceLabel": "Gate width 0.8 m"
        },
        {
          "stem": "bench-variants/01-04",
          "relation": "preserving",
          "label": "Variant 4",
          "control": "Right gatepost removed",
          "referenceStem": "bench-01",
          "referenceLabel": "Gate width 0.8 m"
        }
      ]
    },
    {
      "id": "bench-02",
      "anchorStem": "bench-02",
      "mechanism": "Gate passage",
      "title": "Wooden block",
      "caption": "A wooden block moves across a tabletop near a vertical barrier.",
      "anchorLabel": "Gate width 0.86 m",
      "variants": [
        {
          "stem": "bench-variants/02-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Gate width 1.1 m",
          "referenceStem": "bench-02",
          "referenceLabel": "Gate width 0.86 m"
        },
        {
          "stem": "bench-variants/02-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Gate width 0.3 m",
          "referenceStem": "bench-02",
          "referenceLabel": "Gate width 0.86 m"
        },
        {
          "stem": "bench-variants/02-03",
          "relation": "preserving",
          "label": "Variant 3",
          "control": "Left gatepost removed",
          "referenceStem": "bench-02",
          "referenceLabel": "Gate width 0.86 m"
        },
        {
          "stem": "bench-variants/02-04",
          "relation": "preserving",
          "label": "Variant 4",
          "control": "Right gatepost removed",
          "referenceStem": "bench-02",
          "referenceLabel": "Gate width 0.86 m"
        }
      ]
    },
    {
      "id": "bench-03",
      "anchorStem": "bench-03",
      "mechanism": "Gate passage",
      "title": "Wooden barrel",
      "caption": "A wooden barrel moves across a tabletop near a vertical barrier.",
      "anchorLabel": "Gate width 0.175 m",
      "variants": [
        {
          "stem": "bench-variants/03-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Gate width 0.426 m",
          "referenceStem": "bench-03",
          "referenceLabel": "Gate width 0.175 m"
        },
        {
          "stem": "bench-variants/03-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Gateposts 30% taller",
          "referenceStem": "bench-03",
          "referenceLabel": "Gate width 0.175 m"
        },
        {
          "stem": "bench-variants/03-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Gate width 0.055 m",
          "referenceStem": "bench-03",
          "referenceLabel": "Gate width 0.175 m"
        },
        {
          "stem": "bench-variants/03-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Left gatepost only",
          "referenceStem": "bench-03",
          "referenceLabel": "Gate width 0.175 m"
        },
        {
          "stem": "bench-variants/03-05",
          "relation": "changing",
          "label": "Variant 5",
          "control": "Right gatepost only",
          "referenceStem": "bench-03",
          "referenceLabel": "Gate width 0.175 m"
        }
      ]
    },
    {
      "id": "bench-04",
      "anchorStem": "bench-04",
      "mechanism": "Gate passage",
      "title": "Wooden box",
      "caption": "A wooden box moves across a tabletop toward a rectangular doorway.",
      "anchorLabel": "Gate width 0.098 m",
      "variants": [
        {
          "stem": "bench-variants/04-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Gate width 0.225 m",
          "referenceStem": "bench-04",
          "referenceLabel": "Gate width 0.098 m"
        },
        {
          "stem": "bench-variants/04-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Doorframe raised by 0.18 m",
          "referenceStem": "bench-04",
          "referenceLabel": "Gate width 0.098 m"
        }
      ]
    },
    {
      "id": "bench-05",
      "anchorStem": "bench-05",
      "mechanism": "Gate passage",
      "title": "Beach ball",
      "caption": "A beach ball moves across a tabletop toward a freestanding doorway.",
      "anchorLabel": "Gate width 0.282 m",
      "variants": [
        {
          "stem": "bench-variants/05-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Gate width 0.654 m",
          "referenceStem": "bench-05",
          "referenceLabel": "Gate width 0.282 m"
        },
        {
          "stem": "bench-variants/05-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Flat, rounded outer arch frame",
          "referenceStem": "bench-05",
          "referenceLabel": "Gate width 0.282 m"
        }
      ]
    },
    {
      "id": "bench-06",
      "anchorStem": "bench-06",
      "mechanism": "Barrier deflection",
      "title": "Blue handball",
      "caption": "A blue handball moves across a tabletop toward a fixed panel.",
      "anchorLabel": "Barrier normal angle −35°",
      "variants": [
        {
          "stem": "bench-variants/06-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Barrier extended to the table edge",
          "referenceStem": "bench-06",
          "referenceLabel": "Barrier normal angle −35°"
        },
        {
          "stem": "bench-variants/06-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Barrier normal angle −70°",
          "referenceStem": "bench-06",
          "referenceLabel": "Barrier normal angle −35°"
        },
        {
          "stem": "bench-variants/06-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Barrier normal angle 15°",
          "referenceStem": "bench-06",
          "referenceLabel": "Barrier normal angle −35°"
        }
      ]
    },
    {
      "id": "bench-07",
      "anchorStem": "bench-07",
      "mechanism": "Barrier deflection",
      "title": "Metal drum",
      "caption": "A metal drum moves across a tabletop toward a fixed panel.",
      "anchorLabel": "Baseline geometry",
      "variants": [
        {
          "stem": "bench-variants/07-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Barrier rotated by 52.6°",
          "referenceStem": "bench-07",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/07-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Barrier 30% taller",
          "referenceStem": "bench-07",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/07-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Barrier rotated by 13.1°",
          "referenceStem": "bench-07",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/07-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Barrier rotated by 26.3°",
          "referenceStem": "bench-07",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/07-05",
          "relation": "changing",
          "label": "Variant 5",
          "control": "Barrier rotated by 39.4°",
          "referenceStem": "bench-07",
          "referenceLabel": "Baseline geometry"
        }
      ]
    },
    {
      "id": "bench-08",
      "anchorStem": "bench-08",
      "mechanism": "Barrier deflection",
      "title": "Book",
      "caption": "A closed book moves across a tabletop toward a fixed panel.",
      "anchorLabel": "Baseline geometry",
      "variants": [
        {
          "stem": "bench-variants/08-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Barrier rotated by 57°",
          "referenceStem": "bench-08",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/08-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Far side of tabletop widened",
          "referenceStem": "bench-08",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/08-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Barrier rotated by 14.2°",
          "referenceStem": "bench-08",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/08-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Barrier rotated by 28.5°",
          "referenceStem": "bench-08",
          "referenceLabel": "Baseline geometry"
        },
        {
          "stem": "bench-variants/08-05",
          "relation": "changing",
          "label": "Variant 5",
          "control": "Barrier rotated by 42.7°",
          "referenceStem": "bench-08",
          "referenceLabel": "Baseline geometry"
        }
      ]
    },
    {
      "id": "bench-09",
      "anchorStem": "bench-09",
      "mechanism": "Pendulum interaction",
      "title": "Blue ball",
      "caption": "A blue ball, suspended by a cord from a fixed support beside a yellow obstacle, is released from rest.",
      "anchorLabel": "Obstacle center (x) −1.45 m",
      "variants": [
        {
          "stem": "bench-variants/09-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Obstacle center (x) 1.62 m",
          "referenceStem": "bench-09",
          "referenceLabel": "Obstacle center (x) −1.45 m"
        },
        {
          "stem": "bench-variants/09-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Obstacle center (x) −0.2 m",
          "referenceStem": "bench-09",
          "referenceLabel": "Obstacle center (x) −1.45 m"
        },
        {
          "stem": "bench-variants/09-03",
          "relation": "preserving",
          "label": "Variant 3",
          "control": "Obstacle center (x) −1.8 m",
          "referenceStem": "bench-09",
          "referenceLabel": "Obstacle center (x) −1.45 m"
        }
      ]
    },
    {
      "id": "bench-10",
      "anchorStem": "bench-10",
      "mechanism": "Pendulum interaction",
      "title": "Cylindrical bob",
      "caption": "A cylindrical pendulum bob suspended from a fixed pivot above a tabletop near a barrier is released from rest.",
      "anchorLabel": "Obstacle offset 0.34 pendulum lengths",
      "variants": [
        {
          "stem": "bench-variants/10-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Obstacle offset 0.58 pendulum lengths",
          "referenceStem": "bench-10",
          "referenceLabel": "Obstacle offset 0.34 pendulum lengths"
        },
        {
          "stem": "bench-variants/10-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Obstacle 30% taller",
          "referenceStem": "bench-10",
          "referenceLabel": "Obstacle offset 0.34 pendulum lengths"
        }
      ]
    },
    {
      "id": "bench-11",
      "anchorStem": "bench-11",
      "mechanism": "Pendulum interaction",
      "title": "Rectangular bob",
      "caption": "A rectangular pendulum bob, suspended by a cord from a fixed support near a barrier, is released from rest.",
      "anchorLabel": "Obstacle offset 0.58 pendulum lengths",
      "variants": [
        {
          "stem": "bench-variants/11-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Obstacle offset 0.98 pendulum lengths",
          "referenceStem": "bench-11",
          "referenceLabel": "Obstacle offset 0.58 pendulum lengths"
        },
        {
          "stem": "bench-variants/11-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Obstacle thickened behind its contact face",
          "referenceStem": "bench-11",
          "referenceLabel": "Obstacle offset 0.58 pendulum lengths"
        }
      ]
    },
    {
      "id": "bench-12",
      "anchorStem": "bench-12",
      "mechanism": "Tabletop aperture",
      "title": "Baseball",
      "caption": "A baseball moves across a raised platform with a rectangular opening.",
      "anchorLabel": "Aperture offset from path −0.8 m",
      "variants": [
        {
          "stem": "bench-variants/12-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Aperture offset from path 0 m",
          "referenceStem": "bench-12",
          "referenceLabel": "Aperture offset from path −0.8 m"
        },
        {
          "stem": "bench-variants/12-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Aperture offset from path 0.85 m",
          "referenceStem": "bench-12",
          "referenceLabel": "Aperture offset from path −0.8 m"
        }
      ]
    },
    {
      "id": "bench-13",
      "anchorStem": "bench-13",
      "mechanism": "Tabletop aperture",
      "title": "Basketball",
      "caption": "A basketball rolls forward across a tabletop toward an opening.",
      "anchorLabel": "Rectangular opening",
      "variants": [
        {
          "stem": "bench-variants/13-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Square opening 0.224 m across",
          "referenceStem": "bench-13",
          "referenceLabel": "Rectangular opening"
        },
        {
          "stem": "bench-variants/13-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Opening shifted sideways by 0.72 m",
          "referenceStem": "bench-13",
          "referenceLabel": "Rectangular opening"
        },
        {
          "stem": "bench-variants/13-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Square opening 0.402 m across",
          "referenceStem": "bench-13",
          "referenceLabel": "Rectangular opening"
        }
      ]
    },
    {
      "id": "bench-14",
      "anchorStem": "bench-14",
      "mechanism": "Tabletop aperture",
      "title": "Soccer ball",
      "caption": "A soccer ball moves across a tabletop containing an opening.",
      "anchorLabel": "Narrow elliptical opening",
      "variants": [
        {
          "stem": "bench-variants/14-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Wider elliptical opening",
          "referenceStem": "bench-14",
          "referenceLabel": "Narrow elliptical opening"
        },
        {
          "stem": "bench-variants/14-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Tabletop 25% wider",
          "referenceStem": "bench-14",
          "referenceLabel": "Narrow elliptical opening"
        },
        {
          "stem": "bench-variants/14-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Elliptical opening 0.432 × 0.298 m",
          "referenceStem": "bench-14",
          "referenceLabel": "Narrow elliptical opening"
        }
      ]
    },
    {
      "id": "bench-15",
      "anchorStem": "bench-15",
      "mechanism": "Platform landing",
      "title": "Volleyball",
      "caption": "A volleyball moves toward the edge of a raised platform, with a separate surface nearby.",
      "anchorLabel": "Receiving surface height 0.55 m",
      "variants": [
        {
          "stem": "bench-variants/15-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Far side of landing surface extended",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        },
        {
          "stem": "bench-variants/15-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Receiving surface height 0.18 m",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        },
        {
          "stem": "bench-variants/15-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Receiving surface angle −12.5°",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        },
        {
          "stem": "bench-variants/15-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Receiving surface angle −6.3°",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        },
        {
          "stem": "bench-variants/15-05",
          "relation": "changing",
          "label": "Variant 5",
          "control": "Receiving surface angle 6.3°",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        },
        {
          "stem": "bench-variants/15-06",
          "relation": "changing",
          "label": "Variant 6",
          "control": "Receiving surface angle 12.5°",
          "referenceStem": "bench-15",
          "referenceLabel": "Receiving surface height 0.55 m"
        }
      ]
    },
    {
      "id": "bench-16",
      "anchorStem": "bench-16",
      "mechanism": "Ramp inclination",
      "title": "Wooden box",
      "caption": "A wooden box is released from rest on a ramp.",
      "anchorLabel": "Ramp inclination 25°",
      "variants": [
        {
          "stem": "bench-variants/16-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Far side of ramp widened",
          "referenceStem": "bench-16",
          "referenceLabel": "Ramp inclination 25°"
        },
        {
          "stem": "bench-variants/16-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Ramp inclination 5°",
          "referenceStem": "bench-16",
          "referenceLabel": "Ramp inclination 25°"
        },
        {
          "stem": "bench-variants/16-03",
          "relation": "preserving",
          "label": "Variant 3",
          "control": "Ramp width 0.5 m",
          "referenceStem": "bench-16",
          "referenceLabel": "Ramp inclination 25°"
        },
        {
          "stem": "bench-variants/16-04",
          "relation": "preserving",
          "label": "Variant 4",
          "control": "Ramp width 1.5 m",
          "referenceStem": "bench-16",
          "referenceLabel": "Ramp inclination 25°"
        }
      ]
    },
    {
      "id": "bench-17",
      "anchorStem": "bench-17",
      "mechanism": "Ramp inclination",
      "title": "Metal drum",
      "caption": "A metal drum moves across a flat tabletop toward an inclined ramp.",
      "anchorLabel": "Ramp inclination 9°",
      "variants": [
        {
          "stem": "bench-variants/17-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ramp inclination 23.5°",
          "referenceStem": "bench-17",
          "referenceLabel": "Ramp inclination 9°"
        },
        {
          "stem": "bench-variants/17-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Ramp widened to the table width",
          "referenceStem": "bench-17",
          "referenceLabel": "Ramp inclination 9°"
        },
        {
          "stem": "bench-variants/17-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Ramp inclination 16.3°",
          "referenceStem": "bench-17",
          "referenceLabel": "Ramp inclination 9°"
        }
      ]
    },
    {
      "id": "bench-18",
      "anchorStem": "bench-18",
      "mechanism": "Ramp inclination",
      "title": "Soccer ball",
      "caption": "A soccer ball moves across a tabletop toward a ramp.",
      "anchorLabel": "Ramp inclination 9.1°",
      "variants": [
        {
          "stem": "bench-variants/18-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ramp inclination 23.1°",
          "referenceStem": "bench-18",
          "referenceLabel": "Ramp inclination 9.1°"
        },
        {
          "stem": "bench-variants/18-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Ramp inclination 16.1°",
          "referenceStem": "bench-18",
          "referenceLabel": "Ramp inclination 9.1°"
        }
      ]
    },
    {
      "id": "bench-19",
      "anchorStem": "bench-19",
      "mechanism": "Ramp length/profile",
      "title": "Wooden block",
      "caption": "A wooden block is released from rest on a ramp.",
      "anchorLabel": "Ramp length 1.7 m",
      "variants": [
        {
          "stem": "bench-variants/19-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Far side of ramp widened",
          "referenceStem": "bench-19",
          "referenceLabel": "Ramp length 1.7 m"
        },
        {
          "stem": "bench-variants/19-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Downhill ramp with an uphill return",
          "referenceStem": "bench-19",
          "referenceLabel": "Ramp length 1.7 m"
        },
        {
          "stem": "bench-variants/19-03",
          "relation": "preserving",
          "label": "Variant 3",
          "control": "Ramp width 0.5 m",
          "referenceStem": "bench-19",
          "referenceLabel": "Ramp length 1.7 m"
        },
        {
          "stem": "bench-variants/19-04",
          "relation": "preserving",
          "label": "Variant 4",
          "control": "Ramp width 1.5 m",
          "referenceStem": "bench-19",
          "referenceLabel": "Ramp length 1.7 m"
        }
      ]
    },
    {
      "id": "bench-20",
      "anchorStem": "bench-20",
      "mechanism": "Ramp length/profile",
      "title": "Basketball",
      "caption": "A basketball moves across a flat tabletop toward an inclined ramp.",
      "anchorLabel": "Ramp length 0.704 m",
      "variants": [
        {
          "stem": "bench-variants/20-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ramp length 1.311 m",
          "referenceStem": "bench-20",
          "referenceLabel": "Ramp length 0.704 m"
        },
        {
          "stem": "bench-variants/20-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Front corner extended by 0.45 m",
          "referenceStem": "bench-20",
          "referenceLabel": "Ramp length 0.704 m"
        },
        {
          "stem": "bench-variants/20-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Ramp length 1.008 m",
          "referenceStem": "bench-20",
          "referenceLabel": "Ramp length 0.704 m"
        }
      ]
    },
    {
      "id": "bench-21",
      "anchorStem": "bench-21",
      "mechanism": "Ramp length/profile",
      "title": "Soccer ball",
      "caption": "A soccer ball moves across a tabletop toward a ramp.",
      "anchorLabel": "Ramp length 0.688 m",
      "variants": [
        {
          "stem": "bench-variants/21-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ramp length 1.297 m",
          "referenceStem": "bench-21",
          "referenceLabel": "Ramp length 0.688 m"
        },
        {
          "stem": "bench-variants/21-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Oval tabletop 50% wider",
          "referenceStem": "bench-21",
          "referenceLabel": "Ramp length 0.688 m"
        },
        {
          "stem": "bench-variants/21-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Ramp length 0.992 m",
          "referenceStem": "bench-21",
          "referenceLabel": "Ramp length 0.688 m"
        }
      ]
    },
    {
      "id": "bench-22",
      "anchorStem": "bench-22",
      "mechanism": "Uneven terrain",
      "title": "Tennis ball",
      "caption": "A tennis ball rolls along a raised track toward a smooth hump.",
      "anchorLabel": "Ridge height 0.52 m",
      "variants": [
        {
          "stem": "bench-variants/22-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ridge height 0.1 m",
          "referenceStem": "bench-22",
          "referenceLabel": "Ridge height 0.52 m"
        },
        {
          "stem": "bench-variants/22-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Ridge extended across the table",
          "referenceStem": "bench-22",
          "referenceLabel": "Ridge height 0.52 m"
        }
      ]
    },
    {
      "id": "bench-23",
      "anchorStem": "bench-23",
      "mechanism": "Uneven terrain",
      "title": "Orange barrel",
      "caption": "An orange barrel moves across a tabletop toward a raised ridge.",
      "anchorLabel": "Ridge height 0.16 m",
      "variants": [
        {
          "stem": "bench-variants/23-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ridge height 0.444 m",
          "referenceStem": "bench-23",
          "referenceLabel": "Ridge height 0.16 m"
        },
        {
          "stem": "bench-variants/23-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Ridge slopes 50% wider",
          "referenceStem": "bench-23",
          "referenceLabel": "Ridge height 0.16 m"
        },
        {
          "stem": "bench-variants/23-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Ridge height 0.231 m",
          "referenceStem": "bench-23",
          "referenceLabel": "Ridge height 0.16 m"
        },
        {
          "stem": "bench-variants/23-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Ridge height 0.302 m",
          "referenceStem": "bench-23",
          "referenceLabel": "Ridge height 0.16 m"
        }
      ]
    },
    {
      "id": "bench-24",
      "anchorStem": "bench-24",
      "mechanism": "Uneven terrain",
      "title": "Blue die",
      "caption": "A blue die moves across a tabletop toward a hump with a flat top.",
      "anchorLabel": "Ridge height 0.208 m",
      "variants": [
        {
          "stem": "bench-variants/24-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Ridge height 0.333 m",
          "referenceStem": "bench-24",
          "referenceLabel": "Ridge height 0.208 m"
        },
        {
          "stem": "bench-variants/24-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Table lengthened behind the starting point",
          "referenceStem": "bench-24",
          "referenceLabel": "Ridge height 0.208 m"
        },
        {
          "stem": "bench-variants/24-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Ridge moved 0.8 m along the table",
          "referenceStem": "bench-24",
          "referenceLabel": "Ridge height 0.208 m"
        },
        {
          "stem": "bench-variants/24-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Ridge moved 1.98 m along the table",
          "referenceStem": "bench-24",
          "referenceLabel": "Ridge height 0.208 m"
        }
      ]
    },
    {
      "id": "bench-25",
      "anchorStem": "bench-25",
      "mechanism": "Multibody collision",
      "title": "Pool balls",
      "caption": "Three pool balls are on a tabletop: a cue ball, a blue ball, and a yellow ball. The cue ball is moving toward the blue ball, while the other two are at rest.",
      "anchorLabel": "Target offset 0 m",
      "variants": [
        {
          "stem": "bench-variants/25-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Far side of tabletop extended",
          "referenceStem": "bench-25",
          "referenceLabel": "Target offset 0 m"
        },
        {
          "stem": "bench-variants/25-02",
          "relation": "changing",
          "label": "Variant 2",
          "control": "Target offset 0.7 m",
          "referenceStem": "bench-25",
          "referenceLabel": "Target offset 0 m"
        },
        {
          "stem": "bench-variants/25-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Table end at 1.65 m",
          "referenceStem": "bench-25",
          "referenceLabel": "Target offset 0 m"
        },
        {
          "stem": "bench-variants/25-04",
          "relation": "preserving",
          "label": "Variant 4",
          "control": "Table end at 3.8 m",
          "referenceStem": "bench-25",
          "referenceLabel": "Target offset 0 m"
        }
      ]
    },
    {
      "id": "bench-26",
      "anchorStem": "bench-26",
      "mechanism": "Edge drop",
      "title": "Golf ball and cube",
      "caption": "A golf ball is moving across a raised platform toward a wooden cube that is at rest.",
      "anchorLabel": "Support edge (x) 0.63 m",
      "variants": [
        {
          "stem": "bench-variants/26-01",
          "relation": "preserving",
          "label": "Variant 1",
          "control": "Far side of tabletop extended by 0.65 m",
          "referenceStem": "bench-26",
          "referenceLabel": "Support edge (x) 0.63 m"
        },
        {
          "stem": "bench-variants/26-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Rear of tabletop extended by 0.25 m",
          "referenceStem": "bench-variants/26-03",
          "referenceLabel": "Support edge (x) 1.4 m"
        },
        {
          "stem": "bench-variants/26-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Support edge (x) 1.4 m",
          "referenceStem": "bench-26",
          "referenceLabel": "Support edge (x) 0.63 m"
        },
        {
          "stem": "bench-variants/26-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Support edge (x) 0.95 m",
          "referenceStem": "bench-26",
          "referenceLabel": "Support edge (x) 0.63 m"
        }
      ]
    },
    {
      "id": "bench-27",
      "anchorStem": "bench-27",
      "mechanism": "Edge drop",
      "title": "Basketball",
      "caption": "A basketball moves across a raised tabletop toward its edge.",
      "anchorLabel": "Table edge position 0.135 m",
      "variants": [
        {
          "stem": "bench-variants/27-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Table edge position 0.749 m",
          "referenceStem": "bench-27",
          "referenceLabel": "Table edge position 0.135 m"
        },
        {
          "stem": "bench-variants/27-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Tabletop 25% wider",
          "referenceStem": "bench-27",
          "referenceLabel": "Table edge position 0.135 m"
        },
        {
          "stem": "bench-variants/27-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Table edge position 0.447 m",
          "referenceStem": "bench-27",
          "referenceLabel": "Table edge position 0.135 m"
        }
      ]
    },
    {
      "id": "bench-28",
      "anchorStem": "bench-28",
      "mechanism": "Gap crossing",
      "title": "Soda can",
      "caption": "A soda can lying on its side rolls across a tabletop toward a gap between two tables.",
      "anchorLabel": "Table gap 1.1 m",
      "variants": [
        {
          "stem": "bench-variants/28-01",
          "relation": "changing",
          "label": "Variant 1",
          "control": "Table gap 0.2 m",
          "referenceStem": "bench-28",
          "referenceLabel": "Table gap 1.1 m"
        },
        {
          "stem": "bench-variants/28-02",
          "relation": "preserving",
          "label": "Variant 2",
          "control": "Approach table extended away from the gap",
          "referenceStem": "bench-28",
          "referenceLabel": "Table gap 1.1 m"
        },
        {
          "stem": "bench-variants/28-03",
          "relation": "changing",
          "label": "Variant 3",
          "control": "Table gap 0.875 m",
          "referenceStem": "bench-28",
          "referenceLabel": "Table gap 1.1 m"
        },
        {
          "stem": "bench-variants/28-04",
          "relation": "changing",
          "label": "Variant 4",
          "control": "Table gap 0.65 m",
          "referenceStem": "bench-28",
          "referenceLabel": "Table gap 1.1 m"
        }
      ]
    }
  ]
};
