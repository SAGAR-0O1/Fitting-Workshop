(() => {
  // data/operationsData.ts
  var OPERATIONS = [
    {
      id: "hacksawing",
      order: "01",
      name: "Hacksawing",
      shortCategory: "Metal Cutting",
      primaryTool: "Hand Hacksaw & Bench Vise",
      priorityTag: "Core Demonstration",
      summary: "Reciprocating manual sawing that cuts metal rods, flats, and sections accurately along a scribed layout line.",
      definition: "Hacksawing is a manual metal-cutting operation used to sever bars, pipes, plates, and structural sections by moving a toothed high-speed steel blade forward and backward in a narrow slot called a kerf.",
      purpose: "To cut raw metal stock to the required rough length before subsequent fitting, filing, turning, or welding operations.",
      workingPrinciple: "The hacksaw blade is tensioned firmly in a rigid frame with teeth facing forward away from the handle. Each tooth acts like a tiny wedge: downward force is applied strictly during the forward (power) stroke to shear metal chips (swarf), while pressure is relieved on the return stroke to prevent tooth blunting.",
      principleSpecs: [
        { label: "Tooth Orientation", value: "Forward (away from handle)" },
        { label: "Recommended Stroke Rate", value: "40–50 strokes/min" },
        { label: "Cutting Action", value: "Forward stroke only" },
        { label: "Kerf Clearance", value: "0.8–1.2 mm (set teeth)" }
      ],
      tools: [
        {
          name: "Adjustable Hacksaw Frame",
          specification: "250–300 mm blade capacity",
          purpose: "Holds the blade rigid and straight under tension."
        },
        {
          name: "Hacksaw Blade (HSS)",
          specification: "18, 24, or 32 TPI",
          purpose: "Hardened multi-tooth cutter with staggered set to clear the kerf."
        },
        {
          name: "Bench Vise",
          specification: "100–150 mm jaw width",
          purpose: "Clamps the workpiece firmly with minimal overhang to stop vibration."
        },
        {
          name: "Scriber & Steel Rule",
          specification: "Hardened point, 300 mm rule",
          purpose: "Measures and marks the exact cutting line on the workpiece."
        },
        {
          name: "Wing Nut & Stud Pins",
          specification: "Front tension mechanism",
          purpose: "Tensions the blade tightly so it does not wander or snap."
        }
      ],
      steps: [
        {
          id: "clamp",
          title: "Mark & Clamp Workpiece",
          rangeStart: 0,
          rangeEnd: 0.14,
          callout: "Workpiece clamped rigidly; scribed line placed ~10 mm from vise jaws.",
          detail: "Measure the required length, scribe a crisp line, and clamp the bar securely in the bench vise so it cannot flex or chatter during cutting."
        },
        {
          id: "notch",
          title: "Start Guide Kerf",
          rangeStart: 0.14,
          rangeEnd: 0.28,
          callout: "Initial gentle forward strokes establish a straight guide groove.",
          detail: "Rest the blade at a slight forward tilt next to the scribed line and pull lightly to form a starter notch so the blade tracks cleanly without jumping."
        },
        {
          id: "cut",
          title: "Active Reciprocating Cut",
          rangeStart: 0.28,
          rangeEnd: 0.86,
          callout: "Push firmly on forward stroke to cut chips; relieve pressure on return.",
          detail: "Use steady full-length strokes at 40–50 strokes/min. Downward force generates curled swarf during the forward stroke; lift slightly on the return."
        },
        {
          id: "breakthrough",
          title: "Ease Pressure at Breakthrough",
          rangeStart: 0.86,
          rangeEnd: 0.96,
          callout: "Reduce downward force and support the off-cut section before parting.",
          detail: "As only a few millimeters remain, slow the stroke and lighten pressure so the off-cut falls safely without tearing teeth or injuring feet."
        },
        {
          id: "separated",
          title: "Cut Complete & Separated",
          rangeStart: 0.96,
          rangeEnd: 1,
          callout: "Off-cut cleanly separated; fresh kerf face ready for filing finish.",
          detail: "The two pieces are completely parted. Inspect the cut face for squareness, remove sharp burrs with a flat file, and release blade tension if storing."
        }
      ],
      applications: [
        "Cutting mild steel flats, angle iron, and round rods to fitting size.",
        "Trimming aluminum extrusions, copper pipes, and brass shafts.",
        "Slotting bolt heads and cutting rough step shoulders before filing.",
        "On-site maintenance where power saws are unavailable."
      ],
      safetyPrecautions: [
        "Wear safety goggles to protect eyes from sharp flying metal chips.",
        "Mount the blade with teeth facing forward and tension firmly before cutting.",
        "Always keep at least 2–3 teeth in contact with thin walls to prevent blade snapping.",
        "Support the free end near the end of the cut so heavy off-cuts do not drop on feet.",
        "Never use oil excessively or wipe hot metal chips with bare hands — use a brush."
      ],
      beforeCondition: "Full-length raw mild steel bar clamped in vise with a scribed cut line.",
      afterCondition: "Workpiece cleanly separated into two sections with a straight cut face.",
      demoGuide: {
        duration: "2–3 min",
        openingLine: "Start by showing the blade zoomed in the Magnifier Loupe so the teacher immediately sees every tooth facing forward.",
        whatToHighlight: [
          "Point out the amber downward arrow on the forward stroke versus the lifted return stroke.",
          "Switch Tooth Pitch from 18 TPI to 32 TPI to explain why thinner metals need finer teeth.",
          "Pause around 60% to show the deepening kerf and metal swarf chips exiting the cut.",
          "Let it finish to 100% to demonstrate controlled separation of the off-cut piece."
        ],
        vivaQuestions: [
          {
            question: "Why do hacksaw blade teeth face forward?",
            answer: "Because the operator pushes with better control on the forward stroke; cutting on the push prevents bending or snapping the blade."
          },
          {
            question: 'What is "set" on a hacksaw blade?',
            answer: "Alternate teeth are bent slightly left and right so the kerf is wider than the blade body, preventing friction and jamming."
          },
          {
            question: "Which blade pitch is suitable for thin sheet or pipe?",
            answer: "A fine-pitch blade (32 TPI) so at least two to three teeth always engage the wall thickness simultaneously."
          }
        ]
      }
    },
    {
      id: "filing",
      order: "02",
      name: "Filing",
      shortCategory: "Surface Finishing",
      primaryTool: "Flat Hand File & Bench Vise",
      priorityTag: "Core Demonstration",
      summary: "Precision hand tool process that removes small amounts of excess stock to flatten and smooth rough metal surfaces.",
      definition: "Filing is a manual metal-removal and surface-finishing operation in which a hardened steel bar with rows of sharp diagonal teeth removes tiny chips to achieve accurate dimensions, flatness, and smoothness.",
      purpose: "To eliminate hacksaw marks, sharp burrs, rust, and surface high spots while bringing a part to exact fit and smooth finish.",
      workingPrinciple: "Each tooth on the file acts as an inclined miniature cutting chisel. Applying controlled downward pressure across the forward push stroke shears off protruding surface peaks (asperities). On the return stroke, pressure is removed completely so the hardened teeth do not rub and dull against the work.",
      principleSpecs: [
        { label: "Cutting Stroke", value: "Forward stroke (push)" },
        { label: "Surface Roughness Shift", value: "Ra 12.5 µm → 0.8–3.2 µm" },
        { label: "Double-Cut Angles", value: "Overcut ~70°, Upcut ~51°" },
        { label: "Recommended Speed", value: "30–40 strokes/min" }
      ],
      tools: [
        {
          name: "Flat Bastard File",
          specification: "250–300 mm, double-cut",
          purpose: "Rapidly removes rough stock and flattens uneven surfaces."
        },
        {
          name: "Second-Cut & Smooth File",
          specification: "200–250 mm, finer pitch",
          purpose: "Produces a finer surface finish after bastard filing."
        },
        {
          name: "Wooden File Handle & Ferrule",
          specification: "Fitted securely on tang",
          purpose: "Provides safe grip and protects the palm from the sharp tang."
        },
        {
          name: "Bench Vise with Soft Jaws",
          specification: "Aluminum jaw caps",
          purpose: "Protects finished faces while holding the workpiece level."
        },
        {
          name: "File Card (Wire Brush)",
          specification: "Fine hardened steel bristles",
          purpose: 'Removes clogged metal particles ("pinning") from file teeth.'
        }
      ],
      steps: [
        {
          id: "mount",
          title: "Secure Workpiece Level",
          rangeStart: 0,
          rangeEnd: 0.14,
          callout: "Rough surface exposed slightly above soft vise jaws for level strokes.",
          detail: "Clamp the raw bar securely at elbow height with minimal projection to prevent flexing and noisy chattering."
        },
        {
          id: "position",
          title: "Align File & Grip",
          rangeStart: 0.14,
          rangeEnd: 0.28,
          callout: "Right hand grips handle; left palm guides the tip with balanced pressure.",
          detail: "Keep the file strictly horizontal across the workpiece surface to prevent rounding (rocking) the edges."
        },
        {
          id: "rough-file",
          title: "Active Stock Removal",
          rangeStart: 0.28,
          rangeEnd: 0.72,
          callout: "Forward stroke shears jagged peaks into fine filings; return stroke lifts.",
          detail: "Move the file smoothly using its full length. Watch the rough surface profile drop below the dashed original height line as high spots flatten."
        },
        {
          id: "finish-file",
          title: "Fine Smoothing Passes",
          rangeStart: 0.72,
          rangeEnd: 0.94,
          callout: "Light even strokes remove remaining micro-ridges for uniform flatness.",
          detail: "Switch to lighter finishing pressure (or draw filing) to refine the texture and bring surface roughness Ra down sharply."
        },
        {
          id: "inspect",
          title: "Flat & Smooth Surface Ready",
          rangeStart: 0.94,
          rangeEnd: 1,
          callout: "Jagged mill scale removed; surface finished flat and bright.",
          detail: "Brush filings clear with a file card (never blow with mouth), and verify flatness using a steel try-square against light."
        }
      ],
      applications: [
        "Smoothing and squaring hacksawn faces and welded joints.",
        "Deburring sharp edges after shearing, or machining.",
        "Precision fitting of keys, mating dovetails, and flat gauges.",
        "Finishing internal slots, curved contours, and chamfers with shaped files."
      ],
      safetyPrecautions: [
        "Never use a file without a tightly fitted handle — an exposed tang can pierce the palm.",
        "Do not strike a file like a hammer or lever with it; high-carbon steel is brittle and shatters.",
        "Brush away metal filings with a bench brush or file card, never with bare hands or mouth.",
        "Clean pinned chips promptly so they do not scratch the finished workpiece.",
        "Wear eye protection during heavy filing and keep the bench tidy."
      ],
      beforeCondition: "Rough, uneven metal surface with dark mill scale peaks (Ra 12.5 µm).",
      afterCondition: "Bright, flat, deburred surface with uniform texture (Ra 0.8–3.2 µm).",
      demoGuide: {
        duration: "2–3 min",
        openingLine: "Highlight the dashed original-height line and the live Surface Roughness (Ra) counter as it drops across each forward stroke.",
        whatToHighlight: [
          "Compare File Grades — switch from Rough to Smooth to show the resulting finish difference.",
          "Switch between Straight, Cross, and Draw Filing methods to explain different workshop techniques.",
          "Use the Before & After tab once complete so the teacher can visually compare peak removal side by side.",
          "Zoom attention on the Magnifier Loupe showing individual teeth flattening metal peaks."
        ],
        vivaQuestions: [
          {
            question: "Why should pressure be relieved on the return stroke?",
            answer: "File teeth are angled to cut forward only; dragging them backward under pressure breaks and rapidly dulls the cutting edges."
          },
          {
            question: 'What is "pinning" of a file?',
            answer: "Soft metal chips wedging between the teeth, causing deep scratches on the work surface. It is removed with a file card and reduced by rubbing chalk on the teeth."
          },
          {
            question: "What is the purpose of draw filing?",
            answer: "Holding the file perpendicular to the workpiece and pushing/pulling sideways produces an extra-smooth, mirror-flat longitudinal finish."
          }
        ]
      }
    },
    {
      id: "chipping",
      order: "04",
      name: "Chipping",
      shortCategory: "Bulk Removal",
      primaryTool: "Cold Flat Chisel & Ball-Peen Hammer",
      summary: "Impact material-removal process using a hardened wedge chisel struck by a hammer to shear layers of excess metal.",
      definition: "Chipping is a manual workshop operation used to remove excess thick layers of metal, cut grooves, or trim castings by driving a hardened cold chisel along the workpiece with controlled hammer blows.",
      purpose: "To rapidly remove heavy surplus stock, scale, weld spatter, or rivets where sawing or filing alone would be too slow.",
      workingPrinciple: "Kinetic energy from the swinging ball-peen hammer transfers through the chisel body into its hardened wedge tip. When held at the proper inclination angle, the cutting edge generates high compressive shear stress along the shear plane, peeling off a curled metal ribbon chip ahead of the tool.",
      principleSpecs: [
        { label: "Chisel Material", value: "High-carbon / tool steel" },
        { label: "Point Angle (Mild Steel)", value: "55°–60° (35° soft)" },
        { label: "Clearance Angle", value: "~8°–12° above surface" },
        { label: "Strike Focus", value: "Watch cutting edge, not head" }
      ],
      tools: [
        {
          name: "Cold Flat Chisel",
          specification: "150–200 mm long, 20 mm edge",
          purpose: "Hardened wedge cutting tool that shears away metal layers."
        },
        {
          name: "Ball-Peen Hammer",
          specification: "450–500 g forged head",
          purpose: "Supplies controlled impact energy to drive the chisel forward."
        },
        {
          name: "Bench Vise",
          specification: "Heavy cast-iron jaws",
          purpose: "Absorbs shock loads and prevents workpiece displacement."
        },
        {
          name: "Chipping Guard / Screen",
          specification: "Mesh or polycarbonate barrier",
          purpose: "Catches high-velocity ejected chips to protect nearby people."
        }
      ],
      steps: [
        {
          id: "setup",
          title: "Mark Depth & Secure Block",
          rangeStart: 0,
          rangeEnd: 0.14,
          callout: "Datum line scribed; block firmly supported on heavy bench vise.",
          detail: "Scribe the desired finished level across the metal block and clamp solidly so hammer blows drive the cut rather than bouncing the part."
        },
        {
          id: "align",
          title: "Set Chisel Inclination Angle",
          rangeStart: 0.14,
          rangeEnd: 0.28,
          callout: "Hold chisel at proper rake and clearance angle right on the starting edge.",
          detail: "Angle too steep makes the chisel dig below the line; angle too shallow causes the edge to slip upward and skim the surface."
        },
        {
          id: "strike",
          title: "Repeated Hammer Strikes",
          rangeStart: 0.28,
          rangeEnd: 0.88,
          callout: "Each impact drives the wedge forward, peeling off a curled steel chip.",
          detail: "Keep eyes strictly on the cutting edge, striking rhythmically from near the end of the hammer handle to transfer solid force cleanly."
        },
        {
          id: "complete",
          title: "Chipped Layer Removed",
          rangeStart: 0.88,
          rangeEnd: 1,
          callout: "Surplus stock cleared down to datum line; ready for finish filing.",
          detail: "Inspect the chipped face for evenness. Finish with a flat bastard file to remove minor chisel facets and burrs."
        }
      ],
      applications: [
        "Removing heavy excess metal from raw castings and forgings.",
        "Chipping off weld slag, spatter, and damaged rivet heads.",
        "Cutting keyways, oil grooves, and rough slots using cross-cut chisels.",
        "Splitting seized rusted nuts during industrial maintenance."
      ],
      safetyPrecautions: [
        "Always place a chipping guard screen opposite the direction of cut to stop flying chips.",
        "Wear impact-rated safety goggles at all times.",
        'Never use a chisel with a "mushroomed" struck head — grind off flared edges first to prevent shrapnel.',
        "Ease hammer force near the far edge of the workpiece to prevent breaking out the corner.",
        "Keep fingers clear behind the chisel body and use a secure hammer grip."
      ],
      beforeCondition: "Heavy metal block with a raised excess stock layer above the scribed datum line.",
      afterCondition: "Surplus layer sheared away as curled chips; surface brought down near datum level.",
      demoGuide: {
        duration: "1.5–2 min",
        openingLine: "Point out how each hammer strike creates an impact flash and peels off a curling chip along the wedge shear plane.",
        whatToHighlight: [
          "Toggle Chisel Angle (35°, 55°, 65°) to explain matching wedge angle to metal hardness.",
          "Explain why the user should watch the cutting edge — not the struck head — during real chipping."
        ],
        vivaQuestions: [
          {
            question: "Why must a mushroomed chisel head be ground smooth?",
            answer: "Because hammer strikes can snap brittle mushroomed steel flaps off at high velocity, causing severe eye or skin injury."
          },
          {
            question: "What happens if the inclination angle of the chisel is too large?",
            answer: "The cutting edge digs downward into the workpiece below the marked line instead of shearing evenly."
          }
        ]
      }
    },
    {
      id: "grinding",
      order: "05",
      name: "Grinding",
      shortCategory: "Abrasive Finishing",
      primaryTool: "Bench Grinding Machine",
      summary: "High-speed abrasive wheel process that shapes, sharpens, and refines hard metal surfaces into a smooth finish.",
      definition: "Grinding is a precision abrasive machining process in which a rapidly spinning bonded wheel made of hard mineral grains wears away microscopic chips of metal to produce smooth surfaces, sharp edges, or accurate dimensions.",
      purpose: "To sharpen cutting tools (chisels, scribers), remove hard scale or burrs, and achieve very fine surface finishes that hand files cannot cut.",
      workingPrinciple: "Thousands of randomly oriented abrasive grit particles act as miniature single-point cutters moving at high peripheral speed (~25–30 m/s). When the workpiece rests on the tool rest and meets the wheel face, friction and micro-shearing eject glowing incandescent sparks while rapidly flattening surface roughness.",
      principleSpecs: [
        { label: "Tool Rest Clearance", value: "2–3 mm max from wheel" },
        { label: "Wheel Speed", value: "2,800–3,200 RPM (bench)" },
        { label: "Roughness Improvement", value: "Ra 12.5 µm → 0.4–1.0 µm" },
        { label: "Spark Direction", value: "Downward along tangent" }
      ],
      tools: [
        {
          name: "Bench / Pedestal Grinder",
          specification: "Double-ended motor unit",
          purpose: "Spins coarse and fine abrasive wheels inside rigid guards."
        },
        {
          name: "Vitrified Abrasive Wheel",
          specification: "Aluminum oxide (36, 60, 120 grit)",
          purpose: "Multi-grain cutting wheel for steel sharpening and finishing."
        },
        {
          name: "Adjustable Tool Rest",
          specification: "Set 2–3 mm from periphery",
          purpose: "Supports the workpiece steadily so it cannot wedge between wheel and guard."
        },
        {
          name: "Eye Shield & Coolant Tray",
          specification: "Clear guard + water quench pot",
          purpose: "Deflects sparks and cools hot steel to preserve tool temper."
        }
      ],
      steps: [
        {
          id: "inspect",
          title: "Inspect Guard & Wheel Gap",
          rangeStart: 0,
          rangeEnd: 0.14,
          callout: "Tool rest checked at 2–3 mm gap; safety shield lowered into place.",
          detail: "Verify the wheel has no cracks, stands slightly clear of the tool rest, and reaches steady operating speed before bringing metal close."
        },
        {
          id: "approach",
          title: "Position Workpiece on Rest",
          rangeStart: 0.14,
          rangeEnd: 0.28,
          callout: "Stand slightly to the side while resting steel firmly against the tool rest.",
          detail: "Support the workpiece solidly with both hands to prevent chatter or sudden catching as it approaches the rotating periphery."
        },
        {
          id: "grind",
          title: "Active Abrasive Grinding",
          rangeStart: 0.28,
          rangeEnd: 0.88,
          callout: "Tangential spark shower marks active micro-cutting and heat transfer.",
          detail: "Apply gentle even pressure while moving the part side-to-side across the wheel face so the wheel wears evenly and does not overheat the edge."
        },
        {
          id: "finish",
          title: "Precision Ground Finish",
          rangeStart: 0.88,
          rangeEnd: 1,
          callout: "Rough oxide edge transformed into bright, precision-finished flat/chamfer.",
          detail: "Pull the workpiece back cleanly, quench periodically in water to maintain hardness, and inspect the glossy ground surface."
        }
      ],
      applications: [
        "Resharpening cold chisels, punches, and lathe tools.",
        "Removing rough weld beads, flash, and hardened scale.",
        "Chamfering sharp corners and deburring laser-cut or sheared plates.",
        "Precision finishing of hardened shafts, bearings, and die surfaces."
      ],
      safetyPrecautions: [
        "Keep tool rest within 2–3 mm of the wheel so thin parts cannot get dragged inside.",
        "Stand slightly to the side when starting the grinder in case a damaged wheel bursts.",
        "Wear safety goggles AND a full face shield; never wear gloves that can snag.",
        "Grind only on the wheel periphery (face), not the flat side of a standard straight wheel.",
        "Cool hot metal regularly in the water tray to prevent burns and loss of temper."
      ],
      beforeCondition: "Rough, dark oxidized steel edge with uneven bumps and burrs.",
      afterCondition: "Bright, mirror-smooth precision ground edge with controlled chamfer.",
      demoGuide: {
        duration: "1.5–2 min",
        openingLine: "Draw attention to the tangential spark shower and the safety tool-rest gap annotation right at the contact point.",
        whatToHighlight: [
          "Toggle Abrasive Grit (Coarse 36 → Fine 120) to compare spark intensity and final Ra finish.",
          "Explain why standing to the side and quenching in water are critical safety steps."
        ],
        vivaQuestions: [
          {
            question: "Why must the tool rest gap be kept under 3 mm?",
            answer: "If the gap is too wide, the workpiece can wedge downward between the spinning wheel and rest, shattering the wheel or pulling fingers in."
          },
          {
            question: "What does grit size number (e.g., 36 vs 120) tell us?",
            answer: "A lower grit number means larger, coarser abrasive grains for fast rough removal; a higher number means finer grains for smooth finishing."
          }
        ]
      }
    }
  ];
  var OPERATION_MAP = Object.fromEntries(
    OPERATIONS.map((op) => [op.id, op])
  );

  // scene_v4.js
  var { THREE, OrbitControls } = window;
  var V = (x, y, z) => new THREE.Vector3(x, y, z);
  var mat = (color, metalness = 0.5, roughness = 0.45) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
  function add(parent, geo, m, x = 0, y = 0, z = 0) {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  }
  var box = (p, w, h, d, m, x, y, z) => add(p, new THREE.BoxGeometry(w, h, d), m, x, y, z);
  var cyl = (p, r, h, m, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r, r2, h, 32), m, x, y, z);
  var group = (p, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  };
  var clamp = (v) => Math.max(0, Math.min(1, v));
  var work = (p) => clamp((p - 0.14) / 0.8);
  function label(p, text, x, y, z) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 80;
    const g = c.getContext("2d");
    g.font = "bold 40px sans-serif";
    const w = g.measureText(text).width + 32;
    g.fillStyle = "rgba(255,255,255,.92)";
    g.fillRect(256 - w / 2, 8, w, 64);
    g.fillStyle = "#24506b";
    g.textAlign = "center";
    g.fillText(text, 256, 54);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
    s.position.set(x, y, z);
    s.scale.set(2.6, 0.41, 1);
    s.renderOrder = 9;
    s.userData.label = true;
    p.add(s);
  }
  function arrows(p, dir, x, y, z) {
    const g = group(p, x, y, z);
    g.userData.arrow = true;
    g.add(new THREE.ArrowHelper(dir, V(0, 0, 0), 1.1, 16739146, 0.3, 0.2), new THREE.ArrowHelper(dir.clone().negate(), V(0, 0, 0), 1.1, 16739146, 0.3, 0.2));
  }
  function vise(p, x, depth) {
    const start = p.children.length;
    const m = mat(11065582);
    box(p, 1.6, 0.9, depth + 1.4, m, x, -1.15, 0);
    for (const s of [-1, 1]) box(p, 1.6, 1.1, 0.4, m, x, -0.2, s * (depth / 2 + 0.2));
    const screw = cyl(p, 0.1, 1, mat(13421772), x, -0.9, depth / 2 + 1.1);
    screw.rotation.x = Math.PI / 2;
    cyl(p, 0.06, 1.3, mat(13421772), x, -0.9, depth / 2 + 1.6);
    for (const i of [2, 3, 4]) p.children[start + i].userData.jaw = p.children[start + i].position.z;
    const edge = depth / 2 + 0.3, mid = edge - 2.5, iron = mat(11122882);
    box(p, 9, 0.3, 5, mat(14926746, 0, 0.8), 0, -1.75, mid);
    for (const s of [-4, 4]) for (const k of [-2.1, 2.1]) box(p, 0.3, 2, 0.3, iron, s, -2.9, mid + k);
    box(p, 1.3, 0.2, 0.9, iron, x, -2, edge - 0.3);
    box(p, 1.3, 0.6, 0.15, iron, x, -1.75, edge + 0.08);
    p.children.slice(start).forEach((o) => o.userData.fixed = true);
  }
  var TB = [4.5, -3.5, 1.4];
  function particles(p, color, size) {
    const n = 90, pos = new Float32Array(n * 3), vel = [];
    for (let i = 0; i < n; i++) {
      vel.push(V(0, 0, 0));
      pos[i * 3 + 1] = -99;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size }));
    pts.frustumCulled = false;
    p.add(pts);
    let next = 0;
    return {
      emit(at, dir, count = 2) {
        while (count--) {
          const i = next++ % n;
          pos.set([at.x, at.y, at.z], i * 3);
          vel[i].copy(dir).add(V(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).multiplyScalar(1.6));
        }
      },
      step(dt) {
        for (let i = 0; i < n; i++) {
          if (pos[i * 3 + 1] <= -3.87) continue;
          vel[i].y -= 7 * dt;
          pos[i * 3] += vel[i].x * dt;
          pos[i * 3 + 1] += vel[i].y * dt;
          pos[i * 3 + 2] += vel[i].z * dt;
          const t = TB, x = pos[i * 3], z = pos[i * 3 + 2];
          if (Math.abs(x) < t[0] && z > t[1] && z < t[2] && pos[i * 3 + 1] < -1.58 && pos[i * 3 + 1] - vel[i].y * dt >= -1.6) { pos[i * 3 + 1] = -1.58; vel[i].x = vel[i].z = 0; }
          if (pos[i * 3 + 1] < -3.87) pos[i * 3 + 1] = -3.87;
        }
        geo.attributes.position.needsUpdate = true;
      }
    };
  }
  function surface(p, w, d, y, depth) {
    const geo = new THREE.PlaneGeometry(w, d, 60, 24);
    geo.rotateX(-Math.PI / 2);
    const a = geo.attributes.position, noise = Array.from({ length: a.count }, () => Math.random());
    const colors = new THREE.BufferAttribute(new Float32Array(a.count * 3), 3);
    geo.setAttribute("color", colors);
    add(p, geo, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.45, flatShading: true }), 0, y, 0);
    const fine = new THREE.Color(TINT).lerp(new THREE.Color(16777215), 0.35), rough = new THREE.Color(TINT).lerp(new THREE.Color(7029288), 0.6), c = new THREE.Color();
    return (n, finish) => {
      for (let i = 0; i < a.count; i++) {
        const local = clamp(n * 1.25 - noise[i] * 0.25);
        a.setY(i, noise[i] * (0.1 * (1 - local) + finish * local) - depth * local);
        c.copy(rough).lerp(fine, local).multiplyScalar(0.75 + 0.25 * (local + noise[i] * (1 - local)));
        colors.setXYZ(i, c.r, c.g, c.b);
      }
      a.needsUpdate = colors.needsUpdate = true;
      geo.computeVertexNormals();
    };
  }
  var TINT = 12832468;
  var BUILD = {
    hacksawing(g, prm, tools) {
      const m = mat(prm.color), k = Math.tan(prm.angle * Math.PI / 180), cx = 0.5, H = 1;
      vise(g, -1.2, 1);
      const slab = (p, a0, a1, b0, b1, h) => {
        const s = new THREE.Shape();
        s.moveTo(a0, -0.5);
        s.lineTo(b0, -0.5);
        s.lineTo(b1, 0.5);
        s.lineTo(a1, 0.5);
        s.closePath();
        const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false });
        geo.rotateX(Math.PI / 2);
        geo.translate(0, h, 0);
        return add(p, geo, m);
      };
      const L = cx - 0.03, R = cx + 0.03, d = k / 2;
      slab(g, -3, -3, L - d, L + d, H);
      const off = group(g);
      slab(off, R - d, R + d, 2.6, 2.6, H);
      const bridge = slab(g, L - d, L + d, R - d, R + d, H);
      const face = group(off, R - 4e-3, H / 2, 0);
      face.rotation.order = "YXZ";
      face.rotation.set(0, Math.atan(k), Math.PI / 2);
      surface(face, H * 0.96, Math.hypot(1, k) * 0.96, 0, 0)(1, { low: 4e-3, normal: 0.012, high: 0.05 }[prm.feed]);
      const saw = group(tools, cx, 0, 0), metal = mat(8885923, 0.7, 0.3), yaw = group(saw);
      yaw.rotation.y = Math.atan(k);
      const run = group(yaw);
      box(run, 0.035, 0.16, 3.6, mat(14673641, 0.8, 0.25), 0, 0.08, 0);
      const gap = 3.5 / (prm.tpi * 2);
      for (let z = -1.72; z < 1.75; z += gap) add(run, new THREE.ConeGeometry(gap * 0.45, 0.08, 4), metal, 0, -0.03, z).rotation.x = Math.PI;
      for (const z of [-1.8, 1.8]) box(run, 0.1, 1.9, 0.1, metal, 0, 1, z);
      box(run, 0.12, 0.14, 3.7, metal, 0, 1.95, 0);
      cyl(run, 0.17, 0.9, mat(14711327, 0, 0.6), 0, 0.2, -2.3).rotation.x = Math.PI / 2 - 0.35;
      arrows(run, V(0, 0, 1), 0.1, 2.35, 0);
      const chips = particles(g, prm.color, 0.06);
      return (s) => {
        const c = work(s.p), left = H * (1 - c);
        saw.position.y = c < 1 ? left : H * 0.1 + 1.2 * clamp((s.p - 0.94) / 0.06);
        run.position.z = s.stroke(0.9);
        bridge.visible = c < 1;
        bridge.scale.y = Math.max(1e-3, 1 - c);
        const fall = clamp((s.p - 0.94) / 0.06);
        off.position.set(fall * 0.9, -fall * 0.5, 0);
        if (s.cutting && c < 1) chips.emit(V(cx, left, 0.5), V(0, 0.4, 1), prm.feed === "high" ? 4 : 2);
        chips.step(s.dt);
        return V(cx, left, 0.35);
      };
    },
    filing(g, prm, tools) {
      vise(g, 0, 1.4);
      box(g, 3.4, 0.9, 1.4, mat(prm.color), 0, 0.45, 0);
      const finish = { rough: 0.045, "second-cut": 0.018, smooth: 3e-3 }[prm.grade] * { low: 0.7, normal: 1, high: 1.8 }[prm.pressure] * (prm.method === "draw" ? 0.5 : 1);
      const skin = surface(g, 3.4, 1.4, 0.96, 0.04);
      const file = group(tools), steel = mat(9411749, 0.7, 0.4);
      box(file, 2.8, 0.14, 0.42, steel, 0, 0.07, 0);
      for (let i = 0; i < 34; i++) box(file, 0.025, 0.02, 0.44, mat(7766924), -1.3 + i * 0.079, -5e-3, 0).rotation.y = 0.5;
      cyl(file, 0.19, 1, mat(12597547, 0, 0.6), -1.9, 0.07, 0).rotation.z = Math.PI / 2;
      arrows(file, V(1, 0, 0), 0, 0.7, 0);
      const dust = particles(g, prm.color, 0.045), a = prm.angle * Math.PI / 180;
      return (s) => {
        const n = work(s.p);
        skin(n, finish);
        const move = s.stroke(0.8), y = 1 + (s.cutting || n === 0 ? 0 : 0.14) + (s.p >= 0.94 ? 0.9 : 0), across = Math.sin(n * Math.PI * 5) * 0.35;
        if (prm.method === "draw") {
          file.rotation.y = Math.PI / 2 + a;
          file.position.set(Math.sin(n * Math.PI * 5) * 1.3, y, move * 0.7);
        } else {
          file.rotation.y = -a;
          file.position.set(move * Math.cos(a), y, across + move * Math.sin(a));
        }
        if (s.cutting && n < 1) dust.emit(V(file.position.x, 1, file.position.z), V(0.5, 0.3, 0), prm.pressure === "high" ? 3 : 1);
        dust.step(s.dt);
        return V(file.position.x * 0.5, 1, file.position.z * 0.5);
      };
    },
    chipping(g, prm, tools) {
      vise(g, 0, 1.2);
      box(g, 3.6, 0.8, 1.2, mat(prm.color), 0, 0.4, 0);
      const N = { light: 12, medium: 9, heavy: 7 }[prm.force], w = 3.6 / N, inc = prm.angle * Math.PI / 180;
      const fresh = surface(g, 3.6, 1.2, 0.805, 0);
      fresh(1, prm.angle > 40 ? 0.07 : prm.force === "heavy" ? 0.03 : 6e-3);
      const left = prm.angle < 30 ? 0.06 : 0;
      const raw = mat(new THREE.Color(prm.color).multiplyScalar(0.65), 0.3, 0.8), layer = Array.from({ length: N }, (_, i) => box(g, w * 0.98, 0.22, 1.2, raw, 1.8 - w * (i + 0.5), 0.92, 0));
      const chisel = group(tools), steel = mat(6254202, 0.8, 0.35), tilt = group(chisel);
      tilt.rotation.z = inc - Math.PI / 2;
      cyl(tilt, 0.14, 1.45, steel, 0, 0.995, 0);
      cyl(tilt, 0.19, 0.08, steel, 0, 1.75, 0);
      add(tilt, new THREE.ConeGeometry(0.14, 0.3, 4), steel, 0, 0.14, 0).rotation.x = Math.PI;
      const seat = group(chisel, Math.cos(inc) * 1.79, Math.sin(inc) * 1.79, 0);
      seat.rotation.z = inc - Math.PI / 2;
      const pivot = group(seat, 1.9, 0.35, 0);
      cyl(pivot, 0.27, 0.7, mat(5596014, 0.8, 0.3), -1.9, 0, 0);
      cyl(pivot, 0.09, 1.9, mat(11565640, 0, 0.7), -0.9, 0, 0).rotation.z = Math.PI / 2;
      const flash = group(seat);
      for (let i = 0; i < 8; i++) {
        const r = group(flash);
        r.rotation.y = i * Math.PI / 4;
        box(r, 0.28, 0.04, 0.04, new THREE.MeshBasicMaterial({ color: 16749824 }), 0.45, 0, 0);
      }
      const chips = particles(g, prm.color, 0.14);
      let before = 0;
      return (s) => {
        const c = work(s.p), x = c * N, done = Math.min(N, Math.floor(x + 0.3)), b = x % 1;
        layer.forEach((o, i) => {
          o.visible = i >= done || left > 0;
          o.scale.y = i < done ? left / 0.22 : 1;
          o.position.y = i < done ? 0.81 + left / 2 : 0.92;
        });
        const lift = c <= 0 || c >= 1 ? 0.35 : b < 0.55 ? Math.sin(b / 0.55 * Math.PI / 2) * 0.9 : b < 0.7 ? 0.9 * (1 - Math.pow((b - 0.55) / 0.15, 2)) : 0;
        pivot.rotation.z = -lift;
        const hit = c > 0 && c < 1 && b >= 0.7 && b < 0.9;
        flash.visible = hit;
        flash.scale.setScalar(0.6 + (b - 0.7) * 4);
        const edge = 1.8 - w * done;
        chisel.position.set(Math.max(edge, -1.7), c < 1 ? 0.82 : 2, 0);
        if (done > before && s.playing) chips.emit(V(edge + w, 1.05, 0), V(1.4, 1.8, 0), 10);
        before = done;
        chips.step(s.dt);
        return V(chisel.position.x + Math.cos(inc) * 1.55, 0.82 + Math.sin(inc) * 1.6, 0);
      };
    },
    grinding(g, prm, tools) {
      const body = mat(11065582), light = mat(13094609, 0.8, 0.3), grit = mat({ 36: 9080722, 60: 10856611, 120: 13223611 }[prm.grit], 0, 1);
      box(g, 5, 0.3, 3, mat(14926746, 0, 0.8), 0, -1.75, -0.8);
      for (const lx of [-2.2, 2.2]) for (const lz of [-2, 0.4]) box(g, 0.3, 2, 0.3, mat(11122882), lx, -2.9, lz);
      box(g, 2, 1.6, 1.4, mat(11123915), 0, -0.8, -1);
      cyl(g, 0.75, 2.2, body, 0, 0.6, -1).rotation.z = Math.PI / 2;
      const wheels = [-1.5, 1.5].map((x) => {
        const w = group(g, x, 0.6, -1);
        cyl(w, 1.15, 0.55, grit).rotation.z = Math.PI / 2;
        cyl(w, 0.25, 0.62, light).rotation.z = Math.PI / 2;
        for (let i = 0; i < 4; i++) box(w, 0.57, 0.12, 0.1, light, 0, 0, 0).rotation.x = i * Math.PI / 4;
        add(g, new THREE.TorusGeometry(1.25, 0.09, 8, 40, Math.PI * 1.2), body, x, 0.6, -1).rotation.y = -Math.PI / 2;
        for (const e of [-0.3, 0.3]) { box(w, 0.04, 2, 0.16, mat(16747069), e, 0, 0); box(w, 0.04, 0.16, 1.2, light, e, 0, 0); }
        return w;
      });
      box(g, 1.2, 0.1, 0.55, light, 1.5, 0.18, 0.5);
      const burn = prm.speed === "high" && prm.pressure === "high";
      const piece = group(tools, 1.5, 0.23, 0.65), pm = mat(prm.color);
      box(piece, 0.7, 0.35, 1.1, pm, 0, 0.18, 0);
      const face = group(piece, 0, 0.18, -0.56);
      face.rotation.x = -Math.PI / 2;
      const skin = surface(face, 0.7, 0.35, 0, 0);
      const sparks = particles(g, prm.spark || 16749824, 0.08);
      const finish = { 36: 0.05, 60: 0.018, 120: 3e-3 }[prm.grit] * (prm.pressure === "high" ? 1.8 : 1), a = prm.angle * Math.PI / 180;
      return (s) => {
        const c = work(s.p), touch = s.p >= 0.14 && s.p < 0.94;
        skin(c, finish);
        pm.color.set(prm.color).lerp(new THREE.Color(6970061), burn ? c * 0.7 : 0);
        piece.rotation.y = a;
        piece.position.set(1.5 + (touch ? Math.sin(c * Math.PI * 12) * 0.18 : 0), 0.23, touch ? 0.72 + Math.abs(Math.sin(a)) * 0.3 : 1.35);
        piece.position.y += (1 - s.clamp) * 1.6;
        wheels.forEach((w) => w.rotation.x = s.spin);
        if (touch && s.playing && prm.spark) sparks.emit(V(piece.position.x, 0.3, 0.14), V(0, -0.5, 2.5), { low: 1, normal: 4, high: 7 }[prm.pressure === "high" ? "high" : prm.speed]);
        sparks.step(s.dt);
        return V(piece.position.x, 0.4, 0.2);
      };
    }
  };
  function board() {
    const c = document.createElement("canvas");
    c.width = 1600;
    c.height = 700;
    const g = c.getContext("2d");
    const R = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };
    const T = (s, x, y, size, col = "#1f3b4d") => {
      g.fillStyle = col;
      g.font = "bold " + size + "px sans-serif";
      g.textAlign = "center";
      g.fillText(s, x, y);
    };
    R(0, 0, 1600, 700, "#c9b89c");
    R(14, 14, 1572, 672, "#fbf6ea");
    for (let x = 50; x < 1580; x += 40) for (let y = 50; y < 680; y += 40) R(x, y, 6, 6, "#b9ad93");
    T("TOOL BOARD", 520, 75, 48);
    g.strokeStyle = "#333";
    g.lineWidth = 16;
    g.strokeRect(90, 130, 270, 100);
    R(90, 224, 270, 14, "#999");
    R(360, 140, 45, 120, "#e07a1f");
    T("Hacksaw", 240, 295, 32);
    R(480, 170, 250, 40, "#666");
    for (let x = 490; x < 720; x += 16) R(x, 172, 4, 36, "#aaa");
    R(730, 160, 90, 60, "#c0392b");
    T("Flat file", 650, 295, 32);
    R(900, 120, 36, 180, "#777");
    R(892, 100, 52, 30, "#444");
    T("Chisel", 918, 345, 32);
    R(175, 420, 34, 190, "#9a6b42");
    R(110, 390, 165, 70, "#333");
    T("Hammer", 192, 660, 32);
    R(370, 440, 300, 44, "#d9d9d9");
    for (let x = 380; x < 660; x += 15) R(x, 440, 3, (x - 380) % 75 ? 14 : 26, "#222");
    T("Steel rule", 520, 540, 32);
    R(780, 390, 24, 220, "#667");
    R(780, 390, 170, 24, "#667");
    T("Try square", 875, 660, 32);
    T("SAFETY", 1315, 75, 48, "#b3261e");
    const sign = (y, ok, a, b) => {
      R(1070, y, 490, 130, "#fff");
      g.fillStyle = ok ? "#1e8449" : "#c0392b";
      g.beginPath();
      g.arc(1140, y + 65, 48, 0, 7);
      g.fill();
      T(ok ? "✓" : "✕", 1140, y + 88, 66, "#fff");
      T(a, 1375, y + 55, 32);
      T(b, 1375, y + 100, 32);
    };
    sign(100, true, "DO wear goggles", "and safety shoes");
    sign(244, true, "DO clamp the job", "tightly in the vise");
    sign(388, false, "DON'T use a file", "without a handle");
    sign(532, false, "DON'T touch chips", "with bare hands");
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  function signs() {
    const c = document.createElement("canvas");
    c.width = 360;
    c.height = 700;
    const g = c.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 360, 700);
    g.strokeStyle = "#c9b89c";
    g.lineWidth = 14;
    g.strokeRect(0, 0, 360, 700);
    const word = (s, y) => {
      g.fillStyle = "#24506b";
      g.font = "bold 30px sans-serif";
      g.textAlign = "center";
      g.fillText(s, 180, y);
    };
    [["🥽", "WEAR GOGGLES"], ["🧤", "WEAR GLOVES"], ["🥾", "SAFETY SHOES"]].forEach(([icon, s], i) => {
      const y = 85 + i * 170;
      g.fillStyle = "#1769c2";
      g.beginPath();
      g.arc(180, y, 62, 0, 7);
      g.fill();
      g.fillStyle = "#fff";
      g.font = "70px sans-serif";
      g.textAlign = "center";
      g.fillText(icon, 180, y + 24);
      word(s, y + 100);
    });
    g.fillStyle = "#ffc928";
    g.strokeStyle = "#222";
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(180, 535);
    g.lineTo(260, 655);
    g.lineTo(100, 655);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = "#222";
    g.font = "bold 70px sans-serif";
    g.fillText("!", 180, 640);
    word("DANGER", 690);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function createStage(host) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);
    const lens = document.createElement("canvas");
    lens.className = "lens";
    lens.width = lens.height = 360;
    lens.hidden = true;
    host.appendChild(lens);
    const lg = lens.getContext("2d"), near = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    let focus = V(0, 1, 0);
    const magnify = () => {
      near.aspect = camera.aspect;
      near.updateProjectionMatrix();
      near.position.copy(camera.position).sub(controls.target).normalize().multiplyScalar(3.6).add(focus);
      near.lookAt(focus);
      const hidden = [];
      scene.traverse((o) => {
        if (o.visible && (o.userData.label || o.userData.arrow)) {
          o.visible = false;
          hidden.push(o);
        }
      });
      renderer.render(scene, near);
      hidden.forEach((o) => o.visible = true);
      const src = renderer.domElement, size = Math.min(src.width, src.height);
      lg.drawImage(src, (src.width - size) / 2, (src.height - size) / 2, size, size, 0, 0, 360, 360);
      lens.hidden = false;
    };
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(15660795);
    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 100);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 3;
    controls.maxDistance = 24;
    scene.add(new THREE.HemisphereLight(16777215, 15920354, 2.6));
    const sun = new THREE.DirectionalLight(16773596, 1.7);
    sun.position.set(5, 9, 6);
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
    scene.add(sun);
    const wall = add(scene, new THREE.PlaneGeometry(9, 4.8), new THREE.MeshBasicMaterial({ map: board() }), -1.3, 2, -6.5);
    wall.castShadow = false;
    add(scene, new THREE.PlaneGeometry(2.4, 4.8), new THREE.MeshBasicMaterial({ map: signs() }), 4.6, 2, -6.5).castShadow = false;
    const floor = add(scene, new THREE.PlaneGeometry(40, 40), mat(15327958, 0, 0.9), 0, -3.9, 0);
    for (const x of [-5.3, 2.7, 3.8, 5.4]) box(scene, 0.22, 3.6, 0.14, mat(11122882), x, -2.12, -6.55);
    floor.rotation.x = -Math.PI / 2;
    let root, parts = [], far = 1;
    const view = (name) => {
      const d = { "3D": [4, 4.5, 10], Front: [0, 1.5, 11], Side: [11, 1.5, 0], Top: [0, 12, 0.01], Back: [0, 3, -11] }[name];
      camera.position.set(...d).multiplyScalar(far);
      controls.target.set(0, 0.8, 0);
      controls.update();
    };
    view("3D");
    return {
      view,
      set autoRotate(v) {
        controls.autoRotate = v;
      },
      load(id, prm, compare) {
        if (root) {
          scene.remove(root);
          root.traverse((o) => {
            o.geometry?.dispose();
            o.material?.map?.dispose();
            o.material?.dispose();
          });
        }
        const wanted = compare ? 1.75 : 1;
        if (wanted !== far) {
          camera.position.multiplyScalar(wanted / far);
          far = wanted;
          controls.maxDistance = 24 * far;
        }
        root = new THREE.Group();
        scene.add(root);
        TINT = prm.color;
        TB = id === "grinding" ? [2.5, -2.3, 0.7] : [4.5, -3.5, 1.4];
        parts = (compare ? [[-4.6, 0, "Before"], [4.6, 1, "After"]] : [[0, null]]).map(([x, fixed, name]) => {
          const g = group(root, x, 0, 0), tools = group(g);
          const update = BUILD[id](g, prm, tools);
          const M = mat(1096065), mk = new THREE.Group();
          (id === "grinding" ? tools.children[0] : g).add(mk);
          const bar = (w, h, d, x, y, z) => box(mk, w, h, d, M, x, y, z);
          if (id === "hacksawing") for (const z of [-0.52, 0.52]) bar(1.3, 0.05, 0.03, 0.5, 0, z);
          if (id === "filing") { for (const z of [-0.72, 0.72]) bar(3.44, 0.04, 0.03, 0, 0.86, z); for (const x of [-1.72, 1.72]) bar(0.03, 0.04, 1.44, x, 0.86, 0); }
          if (id === "chipping") { bar(0.05, 0.05, 1.24, 0, 0.94, 0); bar(0.05, 0.9, 0.03, 0, 0.47, 0.62); }
          if (id === "grinding") { for (const y of [0, 0.36]) bar(0.74, 0.03, 0.03, 0, y, -0.57); for (const x of [-0.36, 0.36]) bar(0.03, 0.36, 0.03, x, 0.18, -0.57); }
          mk.visible = !compare;
          const jaws = g.children.filter((o) => o.userData.jaw !== void 0), job = g.children.some((o) => o.userData.fixed) ? group(g) : null;
          if (job) {
            for (const o of [...g.children]) if (o !== job && o !== tools && !o.userData.fixed && !o.isPoints) job.add(o);
          }
          if (compare) {
            tools.visible = id === "grinding";
            label(g, name, 0, 3, 0);
            g.scale.setScalar(0.9);
          }
          const setMark = (d) => { if (id === "hacksawing") mk.position.y = Math.max(0.03, 1 - d); if (id === "chipping") mk.position.x = 1.8 - 3.6 * d; };
          const V = new THREE.Group(); g.add(V); V.visible = false;
          const spec = { hacksawing: [-1.2, 1, 1, -1.7], filing: [0, 1.4, 0.96, 0], chipping: [0, 1.2, 0.8, 0] }[id];
          let cut, cap, line, capMat;
          if (spec) {
            const [vx, vd, , ] = spec;
            box(V, 1, 2.3, vd, mat(prm.color), vx, 1.05, 0);
            capMat = mat(9079434).clone();
            if (id !== "hacksawing") cap = box(V, 1.01, 0.08, vd + 0.01, capMat, vx, 2.23, 0);
            else cut = box(V, 0.07, 1, vd + 0.02, mat(2236962), vx, 2.2, 0);
            line = box(V, 1.04, 0.035, vd + 0.04, mat(1096065), vx, 2.0, 0);
          }
          const vertical = (on, p, d) => {
            V.visible = !!(on && spec); if (job) job.visible = !V.visible;
            if (!V.visible) return null;
            const c = compare ? 1 : Math.max(0, Math.min(1, (p - 0.14) / 0.8));
            if (cut) { cut.scale.y = Math.max(0.01, c); cut.position.y = 2.205 - c / 2; }
            if (cap && id === "filing") capMat.color.set(9079434).lerp(new THREE.Color(14542310), c);
            if (cap && id === "chipping") { cap.scale.x = Math.max(0.01, 1 - c); cap.position.x = spec[0] - c / 2; }
            line.visible = !compare; line.position.y = id === "hacksawing" ? 2.2 - d : 2.15;
            return { x: id === "chipping" ? -(1.8 - 3.6 * c) : spec[3], y: 2.2 - spec[2] };
          };
          const shift = (x) => {
            if (id === "grinding") tools.children[0].position.x += x;
            else { job.position.x = V.position.x = x; tools.position.x += x; }
            g.traverse((o) => { if (o.isPoints) o.position.x = x; });
          };
          return { g, update, fixed, tools, job, jaws, setMark, vertical, shift };
        });
      },
      render(state) {
        const w = host.clientWidth, h = host.clientHeight, size = renderer.getSize(new THREE.Vector2());
        if (size.x !== w || size.y !== h) {
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
        for (const part of parts) {
          const fixed = part.fixed !== null;
          const c = state.clamp;
          if (part.job) {
            part.job.position.y = (1 - Math.min(1, c / 0.6)) * 1.8;
            part.tools.visible = c >= 1;
            const open = 1 - Math.max(0, (c - 0.6) / 0.4);
            part.jaws.forEach((o, i) => {
              o.position.z = o.userData.jaw + open * 0.6;
              if (i === 2) o.rotation.z = open * 9;
            });
          }
          part.setMark(state.depth); const o = state.off; part.g.rotation.y = o.r;
          focus = part.update(fixed ? { ...state, p: part.fixed, playing: false, cutting: false, stroke: () => 0 } : state);
          part.tools.position.set(o.x, o.y + (o.x || o.z ? 0.8 : 0), o.z);
          const u = part.vertical(state.upright, state.p, state.depth);
          if (u) { part.tools.position.x += u.x; part.tools.position.y += u.y; }
          part.shift(state.jx);
          part.g.traverse((o) => {
            if (o.userData.arrow) o.visible = state.arrows;
            if (o.userData.label) o.visible = state.labels;
          });
        }
        controls.update();
        magnify();
        renderer.render(scene, camera);
      }
    };
  }

    var MAT = {
    "Mild steel": [12832468, 1, 1, 16753434],
    "Stainless steel": [14672872, 1.7, 1.35, 16761165],
    "Cast iron": [9278358, 1.15, 0.9, 16734751],
    "Brass": [14267482, 0.65, 0.7, 0],
    "Copper": [13665368, 0.75, 0.75, 0],
    "Aluminium": [15133422, 0.5, 0.55, 0]
  };
  var FORCE = { light: ["low", 1.35, 0.8], medium: ["normal", 1, 1], heavy: ["high", 0.75, 1.3] };
  var P = { hacksawing: { angle: 0, force: "medium", tpi: 24 }, filing: { angle: 30, force: "medium", method: "cross", grade: "second-cut" }, chipping: { angle: 35, force: "medium" }, grinding: { angle: 0, force: "medium", grit: 60, speed: "normal" } };
  var svg = (body) => `<figure><svg viewBox="0 0 420 180" role="img">${body}</svg></figure>`;
  var txt = (x, y, s) => `<text x="${x}" y="${y}">${s}</text>`;
  var FIG = {
    hacksawing: svg(`<path class="l" d="M70 100V40H320V100"/><rect class="m" x="60" y="100" width="270" height="10"/><path class="t" d="M70 110${"l8 9l4-9".repeat(21)}"/><rect class="h" x="326" y="60" width="28" height="80" rx="10"/>${txt(170, 32, "Frame")}${txt(120, 145, "Blade with teeth")}${txt(330, 160, "Handle")}${txt(20, 75, "Nut")}`) + "<figcaption>Parts of a hacksaw</figcaption>",
    filing: svg(`<rect class="m" x="50" y="70" width="240" height="38"/><path class="t" d="M60 72${"m14 0l-10 34m10-34".repeat(16)}"/><path class="m" d="M290 78L340 89L290 100Z"/><rect class="h" x="320" y="72" width="80" height="34" rx="14"/>${txt(38, 60, "Tip")}${txt(140, 60, "Face (teeth)")}${txt(275, 60, "Heel")}${txt(295, 130, "Tang in handle")}${txt(40, 130, "Edge")}`) + "<figcaption>Parts of a flat file</figcaption>",
    chipping: svg(`<rect class="m" x="50" y="120" width="300" height="40"/><path class="m" d="M190 120L250 45L268 58L215 122Z"/><path class="t" d="M190 120q-40-5-40-35q12 22 45 27"/><rect class="h" x="270" y="12" width="60" height="40" transform="rotate(38 300 32)"/>${txt(335, 45, "Hammer")}${txt(270, 95, "Chisel")}${txt(90, 75, "Chip")}${txt(160, 148, "Workpiece")}`) + "<figcaption>Chipping action</figcaption>",
    grinding: svg(`<circle class="m" cx="200" cy="85" r="65"/><circle class="h" cx="200" cy="85" r="12"/><path class="l" d="M135 70A68 68 0 0 1 250 38"/><rect class="m" x="265" y="92" width="80" height="18"/><rect class="t" x="268" y="112" width="75" height="10"/><path class="s" d="M266 115l18 30m-18-30l2 42m-2-42l34 22"/>${txt(60, 45, "Guard")}${txt(40, 100, "Wheel")}${txt(300, 82, "Job")}${txt(310, 145, "Tool rest")}${txt(215, 172, "Sparks")}`) + "<figcaption>Bench grinding</figcaption>"
  };
var $=(i)=>document.getElementById(i);
var IDS=["hacksawing","filing","chipping","grinding"];
var op,stage,p=0,time=0,playing=false,auto=true,cmp=false,matl="Mild steel",last,cur=-1,tab=0,grip=1,spin=0,motor=false,rate=1,depth=1;
var ANG={hacksawing:[0,60],filing:[0,90],chipping:[10,80],grinding:[0,60]};
var jx=0,upright=false,off={x:0,y:0,z:0,r:0},log=[],runs=[],secs=0;
var away=()=>off.x||off.y||off.z;
var lim=()=>depth<1?.14+.8*depth:1;
var prm=()=>{const s=P[op.id],m=MAT[matl],f=FORCE[s.force][0];return{...s,feed:f,pressure:f,color:m[0],spark:m[3]}};
var li=(a)=>"<ul>"+a.map(x=>"<li>"+x+"</li>").join("")+"</ul>";
var TABS=["About","Procedure","Uses and safety","Viva questions"];
function info(){
  $("tabs").innerHTML=TABS.map((t,i)=>`<button data-t="${i}" class="${i===tab?"on":""}">${t}</button>`).join("");
  $("info").innerHTML=[
    `<h3>Definition</h3><p>${op.definition}</p><h3>Working principle</h3><p>${op.workingPrinciple}</p><h3>Main tool</h3><p>${op.primaryTool}</p>`,
    "<ol>"+op.steps.map((s,i)=>`<li data-s="${i}" class="${i===cur?"on":""}"><b>${s.title}</b><br>${s.detail}</li>`).join("")+"</ol>",
    `<h3>Applications</h3>${li(op.applications)}<h3>Safety precautions</h3>${li(op.safetyPrecautions)}<h3>Before</h3><p>${op.beforeCondition}</p><h3>After</h3><p>${op.afterCondition}</p>`,
    op.demoGuide.vivaQuestions.map(q=>`<details><summary>${q.question}</summary><p>${q.answer}</p></details>`).join("")][tab];
}
function load(){stage.load(op.id,prm(),cmp);$("ba").textContent=cmp?"Back to simulation":"View before / after"}
function reset(){jx=0;off={x:0,y:0,z:0,r:0};log=[];secs=0;p=0;time=0;playing=false;motor=false;cmp=false;cur=-1;load();stage.view("3D")}
function home(){playing=false;op=null;$("lab").hidden=true;$("home").hidden=false}
function open(id){
  op=OPERATIONS.find(o=>o.id===id);$("home").hidden=true;$("lab").hidden=false;
  upright=false;$("up").textContent="Fit workpiece vertically";$("up").hidden=id==="grinding";depth=1;$("depth").value=100;$("depv").textContent="100%";$("title").textContent=op.name;$("tool").textContent=op.primaryTool;tab=0;
  $("tpi").hidden=id!=="hacksawing";$("grade").hidden=id!=="filing";$("speed").hidden=$("grit").hidden=$("motor").hidden=id!=="grinding";$("method").hidden=id!=="filing";
  Object.assign($("angle"),{min:ANG[id][0],max:ANG[id][1],value:P[id].angle});$("angv").textContent=P[id].angle+"°";
  ["tpi","grade","method","grit","speed"].forEach(k=>{if(P[id][k]!==undefined)$(k).querySelector("select").value=P[id][k]});
  $("force").value=P[id].force;
  try{stage=stage||createStage($("stage"));reset();info()}
  catch(e){console.error(e);$("status").textContent="The 3D view could not start. Turn on hardware acceleration or try another browser.";info()}
}
function step(d){
  if(cmp){cmp=false;load()}
  const i=Math.max(0,Math.min(op.steps.length-1,(cur<0?0:cur)+d));
  playing=false;p=Math.min(1,op.steps[i].rangeStart+.005);tab=1;info();
}
function mode(a){auto=a;playing=false;$("auto").className=a?"on":"";$("man").className=a?"":"on";$("start").hidden=!a}
function frame(now){
  const dt=Math.min((now-(last??now))/1000,.05);last=now;
  if(op&&stage){
    if(playing&&!away()){secs+=dt;p=Math.min(lim(),p+dt*rate/18);if(p>=lim())playing=false}
    if(motor||playing)spin+=dt*rate*{low:8,normal:18,high:34}[P.grinding.speed];
    if(playing)time+=dt;else if(!auto)time=p*18;
    const c=Math.max(0,Math.min(1,(p-.14)/.8)),s={hacksawing:[13,.56],filing:[12,.58]}[op.id];
    let fwd=false,pos=.5;
    if(s&&c>0&&c<1){const f=c*s[0]%1,h=s[1],e=x=>(1-Math.cos(Math.PI*x))/2;fwd=f<h;pos=fwd?e(f/h):1-e((f-h)/(1-h))}
    stage.render({jx,upright,depth,off,spin,p,time,dt,playing,clamp:grip,cutting:fwd&&!away(),arrows:true,labels:true,stroke:a=>(pos-.5)*2*a});
    let i=op.steps.findIndex(x=>p>=x.rangeStart&&p<=x.rangeEnd);if(i<0)i=op.steps.length-1;
    if(i!==cur){cur=i;info()}
    $("bar").value=p*100;$("slide").value=$("fsslide").value=Math.round(Math.max(0,(p-.14)/(lim()-.14))*1000);
    ["x","y","z","r"].forEach(k=>$("s"+k).value=off[k]);const lj=op.id==="grinding"?.25:1;$("sj").min=-lj;$("sj").max=lj;$("sj").value=jx;$("sz").min=op.id==="grinding"?0:-1.6;$("fsplay").textContent=playing?"Pause":"Play";
    const work=c*(s?s[0]:{light:12,medium:9,heavy:7}[P[op.id].force]);
    $("strokes").textContent=op.id==="grinding"?"Wheel: "+(motor||playing?"running":"stopped"):(op.id==="chipping"?"Hammer blows: ":"Strokes: ")+Math.floor(work);
    $("load").value=playing&&c>0&&c<1?{light:35,medium:60,heavy:90}[P[op.id].force]:0;
    $("pos").textContent=away()?"Tool moved away: press Centre":"Tool on job";
    if(playing&&!away()){log.push([p,$("load").value]);if(!$("graph").hidden)draw()}
    $("motor").textContent=motor?"Stop motor":"Start motor";
    const t=p>=lim()?"Finished. Select View before / after to compare.":`Step ${i+1} of ${op.steps.length}: ${op.steps[i].title} (${Math.round(p*100)}%)`;
    if($("status").textContent!==t)$("status").textContent=t;
    const b=playing?"Pause":p>=lim()?"Start again":p>0?"Resume":"Start simulation";
    if($("start").textContent!==b)$("start").textContent=b;
  }
  requestAnimationFrame(frame);
}
$("cards").innerHTML=IDS.map(id=>{const o=OPERATIONS.find(x=>x.id===id);return `<article>${FIG[id]}<h2>${o.name}</h2><p>${o.summary}</p><button data-op="${id}">Open simulation</button></article>`}).join("");
$("mat").innerHTML=Object.keys(MAT).map(m=>`<option>${m}</option>`).join("");
$("cards").onclick=e=>{const b=e.target.closest("[data-op]");if(b)open(b.dataset.op)};
$("tabs").onclick=e=>{if(e.target.dataset.t){tab=+e.target.dataset.t;info()}};
$("start").onclick=()=>{if(cmp||p>=lim())reset();playing=!playing};
$("reset").onclick=reset;$("back").onclick=home;
$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);
$("auto").onclick=()=>mode(true);$("man").onclick=()=>mode(false);
var byHand=e=>{const v=e.target.value/1000;if(cmp){cmp=false;load()}playing=false;off.x=off.y=off.z=0;p=v?.14+v*(lim()-.14):0};
$("slide").oninput=$("fsslide").oninput=byHand;
$("ba").onclick=()=>{playing=false;cmp=!cmp;load()};
$("mat").onchange=e=>{matl=e.target.value;reset()};
["tpi","grade","method","grit","speed"].forEach(k=>$(k).querySelector("select")?.addEventListener("change",e=>{P[op.id][k]=k==="tpi"||k==="grit"?+e.target.value:e.target.value;reset()}));
$("force").onchange=e=>{P[op.id].force=e.target.value;reset()};
$("angle").oninput=e=>{$("angv").textContent=e.target.value+"°"};
$("angle").onchange=e=>{P[op.id].angle=+e.target.value;reset()};
$("depth").oninput=e=>{depth=e.target.value/100;$("depv").textContent=e.target.value+"%";p=Math.min(p,lim())};
$("rate").oninput=e=>{rate=+e.target.value;$("ratev").textContent=rate+"×"};
$("motor").onclick=()=>{motor=!motor};
$("level").onclick=()=>{const a=document.body.classList.toggle("advanced");$("level").textContent=a?"Back to beginner view":"Show advanced controls";
  if(!a&&op){depth=1;$("depth").value=100;$("depv").textContent="100%";Object.assign(P,JSON.parse(DEF));open(op.id)}};
var DEF=JSON.stringify(P);
$("views").onclick=e=>{if(e.target.dataset.v)stage.view(e.target.dataset.v)};
function draw(){
  const g=$("graph").getContext("2d");g.clearRect(0,0,800,180);g.font="14px sans-serif";
  g.fillStyle="#258cc8";g.fillText("Progress %",10,16);g.fillStyle="#ff8a3d";g.fillText("Tool load (illustration) %",100,16);
  [["#258cc8",d=>d[0]*100],["#ff8a3d",d=>d[1]]].forEach(([col,f])=>{g.strokeStyle=col;g.beginPath();log.forEach((d,i)=>g.lineTo(i/Math.max(1,log.length-1)*800,175-f(d)*1.5));g.stroke()});
}
$("sj").oninput=e=>{jx=+e.target.value};
["x","y","z","r"].forEach(k=>$("s"+k).oninput=e=>{off[k]=+e.target.value});
$("centre").onclick=()=>{off={x:0,y:0,z:0,r:0}};
$("gbtn").onclick=()=>{$("graph").hidden=!$("graph").hidden;draw()};
function table(){$("runs").innerHTML=runs.length?"<tr><th>Operation</th><th>Material</th><th>Force</th><th>Angle</th><th>Depth</th><th>Progress</th><th>Time</th></tr>"+runs.map(r=>"<tr><td>"+r.join("</td><td>")+"</td></tr>").join(""):""}
$("save").onclick=()=>{runs.push([op.name,matl,P[op.id].force,P[op.id].angle+"°",depth*100+"%",Math.round(p*100)+"%",secs.toFixed(1)+" s"]);table()};
$("wipe").onclick=()=>{runs=[];table()};
$("dark").onclick=()=>document.body.classList.toggle("dark");
var big=on=>{$("fs").classList.toggle("big",on);
  if(on){if(cmp||p>=lim())reset();off.x=off.y=off.z=0;mode(true);rate=1;$("rate").value=1;$("ratev").textContent="1×";playing=true;$("fs").requestFullscreen?.()?.catch(()=>{})}
  else if(document.fullscreenElement)document.exitFullscreen()};
$("full").onclick=()=>big(true);$("fsexit").onclick=()=>big(false);$("fsplay").onclick=()=>$("start").onclick();
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)$("fs").classList.remove("big")});
$("up").onclick=()=>{upright=!upright;$("up").textContent=upright?"Fit workpiece horizontally":"Fit workpiece vertically";reset()};
$("cam").onclick=()=>stage.view("3D");
if(window.ONLY){open(ONLY);$("back").hidden=true;document.querySelector("header a").hidden=true}
mode(true);requestAnimationFrame(frame);
})();
