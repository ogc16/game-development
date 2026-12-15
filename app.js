/* =========================================================================
   GameDev Launchpad — LMS front-end logic
   Unity 6 + C# · 15 lessons · beginner level
   Pure HTML/CSS/JS, no build step. Progress is stored in localStorage.
   ========================================================================= */

'use strict';

/* ------------------------------ Data ----------------------------------- */

const SIDEBAR_KEY = 'gamedev-launchpad-sidebar-collapsed';
const LESSONS_PANEL_KEY = 'gamedev-launchpad-lessons-open';
const COURSE_KEY = 'gamedev-launchpad-course';
const THEME_KEY = 'gamedev-launchpad-theme';

function cb(lang, body) { return { lang: lang, body: body.trim() }; }

const courseLevel = { label: 'Beginner' };

const unityLessons = [
  {
    id: 'l01', num: 1,
    title: 'Unity Setup & the Editor', short: 'Unity setup', time: '1 hr',
    prerequisite: 'None — start here',
    outcome: 'A saved 2D scene with a script that logs a message when you press Play.',
    summary: 'Install Unity, create your first 2D project, and learn the four panels you will use every day. You will also write a tiny C# script so you understand what a script actually is.',
    sections: [
      {
        heading: 'How Unity thinks', icon: 'compass',
        steps: [
          { title: 'The Unity frame loop', desc: 'Unity repeats three jobs: read input, update game state, then draw the frame.', detail: 'The gap between frames is called delta time. Unity gives it to you as Time.deltaTime. Use it in Update for smooth visual changes; use FixedUpdate for physics so forces stay stable.' },
          { title: 'Scenes, GameObjects and components', desc: 'A Scene holds everything in one level. A GameObject is an item in that scene. Components give the item abilities.', detail: 'A car is a GameObject with a SpriteRenderer (looks), a Rigidbody2D (physics), a Collider2D (shape), and your own script (behaviour). This pattern is the heart of Unity.' },
          { title: 'Edit mode versus Play mode', desc: 'Changes in Play mode are temporary. Stop Play and your scene returns to its saved state.', detail: 'Treat Play mode as a test drive. If you like a value you changed while playing, copy it into the Inspector after you stop. This habit prevents lost work.' }
        ]
      },
      {
        heading: 'Install and create the project', icon: 'tool',
        steps: [
          { title: 'Install Unity Hub and Unity 6 LTS', desc: 'Download Unity Hub, sign in, and install the latest Unity 6 LTS editor with the 2D support module.', detail: 'LTS means Long Term Support — fewer surprises while you learn. During install, include "Microsoft Visual Studio" or your preferred C# editor if offered.', note: 'Personal licence is free for learning and small projects.' },
          { title: 'Create a 2D Core project', desc: 'In Unity Hub: New project → 2D Core → name it MiniCarCity → Create project.', detail: 'The 2D template sets the camera to orthographic and gives you sensible 2D defaults. This saves setup time and avoids a 3D camera pointing at flat art.' },
          { title: 'Save your first scene', desc: 'Open SampleScene, then File → Save As → Main.unity inside Assets/Scenes.', detail: 'Create the Scenes folder if it does not exist. A clean folder structure now makes later lessons much easier.' },
          {
            title: 'Write a tiny script', desc: 'Create Assets/Scripts/HelloUnity.cs and paste the code below. Attach it to any GameObject, then press Play.',
            detail: 'Scripts are components. Start runs once when Play begins. Debug.Log writes a message to the Console window.',
            code: cb('C#', `
using UnityEngine;

public class HelloUnity : MonoBehaviour
{
    void Start()
    {
        Debug.Log("Hello from Mini Car City!");
    }
}
`)
          }
        ]
      },
      {
        heading: 'Find your way around', icon: 'layout',
        steps: [
          { title: 'Learn the five panels', desc: 'Hierarchy lists objects, Scene shows them, Inspector edits the selected object, Project holds files, Console shows messages.', detail: 'Keep Console visible while you work. Red errors are bugs to fix; yellow warnings are hints; ordinary logs are your own messages.' },
          { title: 'Navigate the Scene view', desc: 'Right-drag to pan, scroll to zoom, and press F with an object selected to frame it.', detail: 'In 2D the Scene view has a 2D/3D toggle at the top-right. Stay in 2D mode until Lesson 8 asks you to think about camera depth.' }
        ]
      }
    ],
    task: 'Install Unity 6 LTS, create MiniCarCity with the 2D Core template, save Main.unity, and attach HelloUnity.cs. Press Play and confirm the Console prints your message.',
    checkpoint: ['Unity opens the project without missing-package errors.', 'Main.unity exists under Assets/Scenes.', 'The Console shows "Hello from Mini Car City!" after pressing Play.'],
    vocab: [
      { term: 'Editor', def: 'The visual application where you build scenes and press Play.' },
      { term: 'Scene', def: 'One level or screen, saved as a .unity file.' },
      { term: 'GameObject', def: 'An item in a scene. It becomes useful when components are attached.' },
      { term: 'Component', def: 'A reusable behaviour or feature attached to a GameObject.' }
    ],
    quiz: {
      question: 'What gives a plain GameObject behaviour in Unity?',
      options: ['Its name', 'A component', 'The Scene view zoom level'],
      answer: 1,
      explanation: 'GameObjects are containers. Components such as scripts, renderers, and colliders provide the actual behaviour.'
    }
  },

  {
    id: 'l02', num: 2,
    title: 'GameObjects, Transforms & Prefabs', short: 'Objects & prefabs', time: '1 hr',
    prerequisite: 'Lesson 1 complete',
    outcome: 'A reusable Car prefab that you can place multiple times in your scene.',
    summary: 'Build the car as a proper GameObject, understand Transform values, and save it as a Prefab so one edit updates every copy.',
    sections: [
      {
        heading: 'Build the car object', icon: 'layers',
        steps: [
          { title: 'Create the Car GameObject', desc: 'In the Hierarchy: right-click → Create Empty → name it Car. Add SpriteRenderer and BoxCollider2D.', detail: 'Use a coloured square as a placeholder sprite. Focus on structure first; art comes in Lesson 4. Set the Collider size roughly to the sprite so physics matches what you see.' },
          { title: 'Understand Transform', desc: 'Position moves, Rotation turns, Scale resizes. In 2D, the Z value of Position controls draw depth.', detail: 'For this game keep Z at 0 for gameplay objects. You will control visual layering with Sorting Layers instead, which is cleaner and easier to reason about.' },
          { title: 'Add a custom component', desc: 'Create CarMarker.cs and attach it. Change driverName in the Inspector to see public fields become editable.', detail: 'Public fields appear in the Inspector automatically. Later you will use [SerializeField] to show private fields safely.' }
        ]
      },
      {
        heading: 'Save it as a Prefab', icon: 'grid',
        steps: [
          { title: 'Drag into the Project window', desc: 'Drag Car from the Hierarchy into Assets/Prefabs. The object turns blue to show it is now a Prefab instance.', detail: 'Create the Prefabs folder first. Blue means linked to the template; plain black means an ordinary scene object.' },
          {
            title: 'See the power of one edit', desc: 'Open the Prefab, change the sprite colour, save, then return to the scene. Every instance updates.',
            code: cb('C#', `
using UnityEngine;

public class CarMarker : MonoBehaviour
{
    public string driverName = "Player 1";

    void Start()
    {
        Debug.Log(driverName + " ready at " + transform.position);
    }
}
`)
          },
          { title: 'Place a second instance', desc: 'Drag Car.prefab from the Project window into the scene twice. Move them apart and press Play.', detail: 'Both cars run the same script but keep their own values. That separation — shared code, individual state — is a core Unity idea.' }
        ]
      }
    ],
    task: 'Create Car.prefab with SpriteRenderer, BoxCollider2D and CarMarker.cs, then place two instances in Main.unity. Change the Prefab colour once and confirm both cars update.',
    checkpoint: ['Car.prefab exists in Assets/Prefabs.', 'Two blue Prefab instances are visible in the Hierarchy.', 'Both cars log their own position when Play starts.'],
    vocab: [
      { term: 'Transform', def: 'Position, Rotation and Scale — where an object is in the world.' },
      { term: 'Prefab', def: 'A saved GameObject template. Instances inherit changes from it.' },
      { term: 'Instance', def: 'One copy of a Prefab placed in a scene.' },
      { term: 'Public field', def: 'A script variable shown in the Inspector and editable without code changes.' }
    ],
    quiz: {
      question: 'Why save the car as a Prefab?',
      options: ['It makes the game run faster', 'So one edit updates every instance', 'Unity requires every object to be a Prefab'],
      answer: 1,
      explanation: 'Prefabs keep repeated objects consistent. Change the template once and all instances follow.'
    }
  },

  {
    id: 'l03', num: 3,
    title: 'C# Basics You Actually Need', short: 'C# basics', time: '1 hr',
    prerequisite: 'Lesson 2 complete',
    outcome: 'A warm-up script using variables, an if statement, and an Inspector-editable field.',
    summary: 'Learn just enough C# to be dangerous: variables, methods, conditions, and the difference between Update and FixedUpdate. No computer-science theory — only what this game needs.',
    sections: [
      {
        heading: 'The small C# vocabulary', icon: 'code',
        steps: [
          { title: 'Variables hold values', desc: 'float speed = 5f stores a number with decimals. bool debugMode = true stores yes/no. string stores text.', detail: 'The f after 5 tells C# this is a float. Omit it and C# assumes double, which Unity fields do not use.' },
          { title: 'Methods are named blocks', desc: 'Start, Update and FixedUpdate are methods Unity calls for you. You can also write your own.', detail: 'A method has a name, parentheses, and braces. Code inside braces runs when something calls the method.' },
          { title: 'if statements make decisions', desc: 'Use if (condition) { ... } to run code only when something is true.', detail: 'Add else to handle the other case. Keep conditions simple while learning; complex logic can always be split into smaller checks.' }
        ]
      },
      {
        heading: 'Inspector-friendly fields', icon: 'tune',
        steps: [
          { title: 'Serialize private fields', desc: '[SerializeField] shows a private variable in the Inspector without making it public.', detail: 'This keeps your code tidy while still letting you tune values by eye. You will use it for acceleration, speed, and torque in Lesson 5.' },
          {
            title: 'Try the warm-up script', desc: 'Create CSharpWarmup.cs, attach it, then press Space in Play mode.',
            code: cb('C#', `
using UnityEngine;
using UnityEngine.InputSystem;

public class CSharpWarmup : MonoBehaviour
{
    [SerializeField] float speed = 5f;
    [SerializeField] bool debugMode = true;

    void Start()
    {
        Debug.Log("Starting speed: " + speed);
    }

    void Update()
    {
        if (debugMode && Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            Debug.Log("Space pressed this frame");
        }
    }
}
`)
          },
          { title: 'Update versus FixedUpdate', desc: 'Update follows the screen frame rate. FixedUpdate follows a fixed physics clock.', detail: 'Read input in Update. Apply forces in FixedUpdate. This split prevents physics from changing when a device runs faster or slower.', note: 'If Keyboard.current gives an error, install the Input System package via Window → Package Manager.' }
        ]
      }
    ],
    task: 'Write CSharpWarmup.cs, attach it to a GameObject, change speed in the Inspector, and confirm Space logs a message only while debugMode is ticked.',
    checkpoint: ['The script compiles with no Console errors.', 'speed appears in the Inspector even though it is private.', 'Unticking debugMode stops the Space log.'],
    vocab: [
      { term: 'Field', def: 'A variable declared on a class, usually shown in the Inspector.' },
      { term: '[SerializeField]', def: 'An attribute that exposes a private field in the Inspector.' },
      { term: 'Condition', def: 'A true/false expression used by if statements.' },
      { term: 'Time.deltaTime', def: 'The time since the last frame, used for frame-rate-independent updates.' }
    ],
    quiz: {
      question: 'What does [SerializeField] do?',
      options: ['Deletes the variable', 'Shows a private field in the Inspector', 'Makes the script run faster'],
      answer: 1,
      explanation: 'It exposes a private field to the Inspector while keeping it private to other scripts.'
    }
  },

  {
    id: 'l04', num: 4,
    title: 'Sprites, Pixels & Sorting', short: 'Sprites & sorting', time: '1 hr',
    prerequisite: 'Lesson 3 complete',
    outcome: 'A car and city block that render crisply in the correct order.',
    summary: 'Import sprites properly, understand pixels per unit, and control which objects draw in front using Sorting Layers and Order in Layer.',
    sections: [
      {
        heading: 'Import art without blur', icon: 'image',
        steps: [
          { title: 'Bring sprites into the project', desc: 'Download free assets (Kenney is a good source) or draw a simple rectangle. Drag images into Assets/Art.', detail: 'Keep original files in Assets/Art/Sources and exported sprites in Assets/Art/Sprites. You will thank yourself when you replace placeholder art later.' },
          { title: 'Set Pixels Per Unit', desc: 'Select a sprite in the Project window and set Pixels Per Unit (PPU) in the Inspector.', detail: 'PPU converts pixels into Unity world units. A 64x64 car at 32 PPU is 2 units wide. Keep one PPU for all sprites so sizes compare predictably.' },
          { title: 'Choose Filter Mode: Point', desc: 'For pixel art set Filter Mode to Point (no filter) and Compression to None.', detail: 'Bilinear filtering smooths pixels and makes pixel art look muddy. Point keeps edges sharp.' }
        ]
      },
      {
        heading: 'Control draw order', icon: 'layers',
        steps: [
          { title: 'Create Sorting Layers', desc: 'Edit → Project Settings → Tags and Layers → Sorting Layers. Add Ground, Roads, Buildings, Cars, UI.', detail: 'Layers are processed top to bottom: later layers draw in front. Put Cars above Buildings if you want the car to pass visually in front of scenery.' },
          { title: 'Use Order in Layer', desc: 'Within one Sorting Layer, Order in Layer breaks ties. Higher numbers draw in front.', detail: 'Example: road markings Order 1, cars Order 5, particles Order 10. This avoids fiddling with Transform Z.' },
          { title: 'Swap in your car art', desc: 'Assign the new sprite to Car.prefab and verify both instances update.', detail: 'This is the payoff from Lesson 2: one Prefab edit changes every car in every scene.' }
        ]
      }
    ],
    task: 'Import one car sprite and one road/building sprite, set PPU and Point filtering, create the five Sorting Layers, and update Car.prefab with the new art.',
    checkpoint: ['Sprites look sharp, not blurred.', 'The car renders above roads and buildings.', 'Both car instances show the new sprite after one Prefab edit.'],
    vocab: [
      { term: 'Sprite', def: 'A 2D image rendered by SpriteRenderer.' },
      { term: 'Pixels Per Unit', def: 'How many image pixels equal one Unity world unit.' },
      { term: 'Sorting Layer', def: 'A named draw-order group for 2D renderers.' },
      { term: 'Order in Layer', def: 'A number that breaks draw-order ties inside a Sorting Layer.' }
    ],
    quiz: {
      question: 'Which setting controls which 2D sprite draws in front?',
      options: ['Transform Position X', 'Sorting Layer and Order in Layer', 'Camera field of view'],
      answer: 1,
      explanation: 'Sorting Layers and Order in Layer define 2D draw order independently of world position.'
    }
  },

  {
    id: 'l05', num: 5,
    title: 'Rigidbody2D Car Physics', short: 'Car physics', time: '1.5 hr',
    prerequisite: 'Lesson 4 complete',
    outcome: 'A car that accelerates, turns, coasts and has a top speed.',
    summary: 'Give the car real 2D physics. You will use forces for acceleration, torque for steering, damping for friction, and a speed clamp for control.',
    sections: [
      {
        heading: 'Configure the physics body', icon: 'physics',
        steps: [
          { title: 'Add and set Rigidbody2D', desc: 'Add Rigidbody2D to Car.prefab. Set Body Type to Dynamic, Gravity Scale to 0, Linear Damping to 1.5, Angular Damping to 4.', detail: 'Gravity Scale 0 makes the car live on a flat top-down plane. Damping is your friction: higher Linear Damping stops coasting sooner; higher Angular Damping stops spinning sooner.' },
          { title: 'Match the collider', desc: 'Resize BoxCollider2D so it matches the sprite body, not the wheels or shadows.', detail: 'Physics reacts to the collider, not the picture. A huge collider makes the car feel like it hits invisible walls.' }
        ]
      },
      {
        heading: 'Write the controller', icon: 'code',
        steps: [
          { title: 'Apply force along transform.up', desc: 'In a top-down game the car sprite usually points up. transform.up is therefore "forward".', detail: 'AddForce applies smooth acceleration instead of teleporting the car. ForceMode2D.Force respects the Rigidbody mass.' },
          {
            title: 'Add torque, braking and a speed clamp', desc: 'Paste CarController.cs below. It exposes public methods so keyboard, gamepad and later touch buttons all use the same code.',
            code: cb('C#', `
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public class CarController : MonoBehaviour
{
    [SerializeField] float acceleration = 12f;
    [SerializeField] float maxSpeed = 9f;
    [SerializeField] float turnTorque = 8f;

    Rigidbody2D body;
    float throttle;
    float steer;
    bool braking;

    void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        body.gravityScale = 0f;
        body.linearDamping = 1.5f;
        body.angularDamping = 4f;
    }

    public void SetThrottle(float value) => throttle = Mathf.Clamp(value, -1f, 1f);
    public void SetSteer(float value) => steer = Mathf.Clamp(value, -1f, 1f);
    public void SetBraking(bool value) => braking = value;

    void FixedUpdate()
    {
        if (throttle != 0f)
            body.AddForce(transform.up * throttle * acceleration, ForceMode2D.Force);

        if (steer != 0f)
            body.AddTorque(-steer * turnTorque, ForceMode2D.Force);

        if (braking || throttle < 0f)
            body.linearVelocity *= 0.9f;

        Vector2 velocity = body.linearVelocity;
        if (velocity.magnitude > maxSpeed)
            body.linearVelocity = velocity.normalized * maxSpeed;
    }
}
`),
            note: 'Unity 6 uses linearVelocity and linearDamping. On older versions use velocity and drag.'
          },
          { title: 'Tune the feel', desc: 'Start with acceleration 12, maxSpeed 9, turnTorque 8. Change one value at a time while playing.', detail: 'If the car drifts too far, raise Linear Damping. If it turns like a boat, raise Angular Damping or turnTorque. Write down the values you settle on.' }
        ]
      }
    ],
    task: 'Attach CarController.cs to Car.prefab, set the Rigidbody2D values listed above, then temporarily add a test script that calls SetThrottle(1f). Confirm the car moves, turns and stops.',
    checkpoint: ['The car accelerates forward, not sideways.', 'Releasing input coasts to a stop.', 'Speed never exceeds maxSpeed.', 'There are no Console errors in Play mode.'],
    vocab: [
      { term: 'Rigidbody2D', def: 'The component that moves an object using 2D physics.' },
      { term: 'Force', def: 'A push applied over time, producing smooth acceleration.' },
      { term: 'Torque', def: 'Rotational force — used here for steering.' },
      { term: 'Damping', def: 'Resistance that gradually slows linear or angular motion.' }
    ],
    quiz: {
      question: 'Which Unity method should apply physics forces?',
      options: ['Start', 'Update', 'FixedUpdate'],
      answer: 2,
      explanation: 'FixedUpdate runs on a fixed physics timestep, making forces predictable across devices.'
    }
  },

  {
    id: 'l06', num: 6,
    title: 'Input System: Keyboard & Gamepad', short: 'Input system', time: '1 hr',
    prerequisite: 'Lesson 5 complete',
    outcome: 'One input script that drives the car from keyboard or gamepad and feeds the same public methods.',
    summary: 'Read keyboard and gamepad input with Unity Input System, then pass those values into CarController. This design makes adding touch buttons in Lesson 11 trivial.',
    sections: [
      {
        heading: 'Check your input setup', icon: 'tool',
        steps: [
          { title: 'Confirm Input System is installed', desc: 'Window → Package Manager → Input System. Unity 6 projects usually include it.', detail: 'If asked about Active Input Handling, choose "Input System Package (New)" or "Both" while following this course.' },
          { title: 'Read devices directly', desc: 'Keyboard.current and Gamepad.current give you the active devices. Check for null before using them.', detail: 'A phone has no keyboard, so Keyboard.current can be null. The null check prevents errors on mobile.' }
        ]
      },
      {
        heading: 'One script, many devices', icon: 'code',
        steps: [
          {
            title: 'Create PlayerInput.cs', desc: 'Attach it to the Car GameObject beside CarController. Paste the code below.',
            code: cb('C#', `
using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(CarController))]
public class PlayerInput : MonoBehaviour
{
    CarController car;

    void Awake() => car = GetComponent<CarController>();

    void Update()
    {
        float throttle = 0f;
        float steer = 0f;
        bool brake = false;

        Keyboard keyboard = Keyboard.current;
        if (keyboard != null)
        {
            if (keyboard.wKey.isPressed || keyboard.upArrowKey.isPressed) throttle += 1f;
            if (keyboard.sKey.isPressed || keyboard.downArrowKey.isPressed) throttle -= 1f;
            if (keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed) steer -= 1f;
            if (keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed) steer += 1f;
            if (keyboard.spaceKey.isPressed) brake = true;
        }

        Gamepad pad = Gamepad.current;
        if (pad != null)
        {
            throttle += pad.leftStick.y.ReadValue();
            steer += pad.leftStick.x.ReadValue();
            if (pad.buttonSouth.isPressed) brake = true;
        }

        car.SetThrottle(Mathf.Clamp(throttle, -1f, 1f));
        car.SetSteer(Mathf.Clamp(steer, -1f, 1f));
        car.SetBraking(brake);
    }
}
`)
          },
          { title: 'Test both devices', desc: 'Drive with WASD/arrows, then with a gamepad if you have one.', detail: 'Notice that CarController never changed. Input is a separate concern — a choice you will reuse for touch controls.' }
        ]
      }
    ],
    task: 'Add PlayerInput.cs to the Car prefab, drive with W/S/A/D and arrow keys, and verify braking with Space. Test a gamepad if available.',
    checkpoint: ['W/S and up/down control throttle.', 'A/D and left/right steer.', 'Space brakes without reversing.', 'No errors appear when no gamepad is connected.'],
    vocab: [
      { term: 'Input System', def: 'Unity package for reading keyboard, mouse, gamepad and touch via one API.' },
      { term: 'Device', def: 'A source of input, such as Keyboard.current or Gamepad.current.' },
      { term: 'Null check', def: 'Testing that a device exists before reading it.' },
      { term: 'Separation of concerns', def: 'Keeping input code separate from movement code so both stay simple.' }
    ],
    quiz: {
      question: 'Why does PlayerInput call CarController methods instead of applying forces itself?',
      options: ['It makes each script do one job and lets touch buttons reuse the same methods', 'Unity forbids two scripts on one object', 'It removes the need for a Rigidbody2D'],
      answer: 0,
      explanation: 'Input translates devices into values; the controller turns values into physics. Touch controls can later call the same methods.'
    }
  },

  {
    id: 'l07', num: 7,
    title: 'Build the Small City Map', short: 'City map', time: '1.5 hr',
    prerequisite: 'Lesson 6 complete',
    outcome: 'A contained top-down city with roads, buildings and boundaries.',
    summary: 'Create the world the car drives in. Use a grid, simple shapes, sorting layers and colliders to make a readable mini city without needing advanced art.',
    sections: [
      {
        heading: 'Plan before placing', icon: 'grid',
        steps: [
          { title: 'Sketch a tiny map', desc: 'Draw two crossing roads and four building blocks on paper.', detail: 'A plus-shaped intersection is enough. Small, readable levels teach more than large confusing ones.' },
          { title: 'Set up folders and Grid', desc: 'Create Assets/Scenes, Art, Prefabs, Scripts. Enable grid snapping in the Scene toolbar.', detail: 'Use 1-unit snap for shapes. Consistent units make distances and speed values easier to judge.' }
        ]
      },
      {
        heading: 'Assemble the level', icon: 'layers',
        steps: [
          { title: 'Ground and roads', desc: 'Create SpriteRenderer squares for grass, then darker rectangles for roads. Assign Ground and Roads sorting layers.', detail: 'Scale a white sprite and tint it via the SpriteRenderer Color field. You do not need custom images for a prototype.' },
          { title: 'Buildings and details', desc: 'Add building blocks on the Buildings layer. Add trees or markings on Roads layer with a higher Order in Layer.', detail: 'Repeat shapes with slight size and colour variations. Repetition with small differences reads as a city quickly.' },
          { title: 'Walls and borders', desc: 'Add BoxCollider2D to border objects and to buildings you want solid. Leave the road gap open.', detail: 'If you add a collider to the ground, use a separate object without SpriteRenderer so the visual layer stays clean.' },
          { title: 'Try Tilemap when ready', desc: 'Optional: use Grid → Tilemap to paint repeating road tiles instead of individual squares.', detail: 'Tilemap shines when a level grows. For a two-road map, plain sprites are faster; keep Tilemap as a next step.' }
        ]
      }
    ],
    task: 'Build a city with two crossing roads, at least four buildings, road markings, and border colliders. Drive around and confirm the car cannot leave the map.',
    checkpoint: ['Roads are readable at Game view size.', 'Car cannot pass through solid buildings.', 'Car cannot leave the map edges.', 'No sprite flickers or disappears due to sorting.'],
    vocab: [
      { term: 'Grid snapping', def: 'Placing objects on fixed increments for neat alignment.' },
      { term: 'Tilemap', def: 'A Unity system for painting a grid of reusable tiles.' },
      { term: 'Static collider', def: 'A Collider2D with no Rigidbody2D, used for walls and scenery.' },
      { term: 'Sorting order', def: 'The draw priority inside a Sorting Layer.' }
    ],
    quiz: {
      question: 'Before placing level art, what saves the most time?',
      options: ['Adding twenty enemies', 'Sketching a simple layout', 'Randomising all positions'],
      answer: 1,
      explanation: 'A quick sketch keeps the level readable and prevents rework.'
    }
  },

  {
    id: 'l08', num: 8,
    title: 'Camera Follow & Boundaries', short: 'Camera follow', time: '45 min',
    prerequisite: 'Lesson 7 complete',
    outcome: 'A camera that follows the car smoothly and stops at the city edges.',
    summary: 'Keep the car framed while driving. Use LateUpdate for the follow, smoothing with Lerp, and clamps so the camera never reveals empty space.',
    sections: [
      {
        heading: 'Follow without jitter', icon: 'camera',
        steps: [
          { title: 'Set the main camera', desc: 'Set Main Camera to Orthographic, size 8, position (0, 0, -10).', detail: 'Orthographic removes perspective, which suits 2D art. Negative Z places the camera in front of objects at Z 0.' },
          {
            title: 'Write CameraFollow.cs', desc: 'Attach it to Main Camera and drag the Car into the Target field.',
            code: cb('C#', `
using UnityEngine;

public class CameraFollow : MonoBehaviour
{
    public Transform target;
    [SerializeField] float followSpeed = 6f;
    [SerializeField] float minX = -18f, maxX = 18f;
    [SerializeField] float minY = -12f, maxY = 12f;

    Vector3 offset;

    void Start() => offset = transform.position - target.position;

    void LateUpdate()
    {
        Vector3 wanted = target.position + offset;
        wanted.x = Mathf.Clamp(wanted.x, minX, maxX);
        wanted.y = Mathf.Clamp(wanted.y, minY, maxY);
        transform.position = Vector3.Lerp(transform.position, wanted, followSpeed * Time.deltaTime);
    }
}
`)
          },
          { title: 'Why LateUpdate?', desc: 'LateUpdate runs after Update, so the car has already moved this frame.', detail: 'Following in Update can make the camera lag behind by a frame and produce visible jitter. LateUpdate keeps the view stable.' }
        ]
      },
      {
        heading: 'Lock the view to your city', icon: 'frame',
        steps: [
          { title: 'Set clamp values', desc: 'Change min/max X and Y until the camera stops just before showing the world edge.', detail: 'These values depend on your camera size and map size. Tune them visually in Play mode, then copy them back after stopping.' },
          { title: 'Consider Cinemachine later', desc: 'Cinemachine is powerful, but a 20-line script is easier to understand right now.', detail: "Once this works, Cinemachine's Follow Camera with a Confiner is a natural upgrade — not a requirement for this course." }
        ]
      }
    ],
    task: 'Add CameraFollow.cs to Main Camera, assign the Car as Target, and tune clamps so the city edge stays off-screen while driving.',
    checkpoint: ['Car stays near the centre of the Game view.', 'Camera motion is smooth, not jittery.', 'Camera never shows empty space beyond the map.'],
    vocab: [
      { term: 'Orthographic camera', def: 'A camera with no perspective distortion, ideal for 2D.' },
      { term: 'LateUpdate', def: 'Unity method called after all Update calls — good for following.' },
      { term: 'Lerp', def: 'Linear interpolation: moving gradually toward a target.' },
      { term: 'Clamp', def: 'Restricting a value to a minimum and maximum range.' }
    ],
    quiz: {
      question: 'Why follow the car in LateUpdate instead of Update?',
      options: ['It runs after the car has moved that frame', 'It makes the camera faster', 'Update cannot read Transform values'],
      answer: 0,
      explanation: 'LateUpdate avoids one-frame lag and the jitter it causes.'
    }
  },

  {
    id: 'l09', num: 9,
    title: 'HUD & Minimap', short: 'HUD & minimap', time: '1.5 hr',
    prerequisite: 'Lesson 8 complete',
    outcome: 'A readable speed label and an optional dot-on-map minimap.',
    summary: 'Add UI that helps instead of clutters. Show speed with TextMeshPro and build a simple minimap that tracks the car inside the city bounds.',
    sections: [
      {
        heading: 'Build the HUD', icon: 'ui',
        steps: [
          { title: 'Create a Canvas', desc: 'Hierarchy → UI → Canvas. If prompted, import TextMeshPro Essentials.', detail: 'Set Canvas Scaler UI Scale Mode to Scale With Screen Size, reference 1920x1080. This keeps text readable on phones.' },
          { title: 'Add a speed label', desc: 'Create a TextMeshProUGUI element in the top-left. Name it SpeedLabel.', detail: 'Anchor it to the top-left so it stays put when the resolution changes. Add a semi-transparent Image behind it if the road makes text hard to read.' },
          {
            title: 'Show live speed', desc: 'Create SpeedHud.cs, attach it to the Canvas, and wire the references.',
            code: cb('C#', `
using UnityEngine;
using TMPro;

public class SpeedHud : MonoBehaviour
{
    public Rigidbody2D carBody;
    public TextMeshProUGUI speedLabel;

    void Update()
    {
        float kmh = carBody.linearVelocity.magnitude * 10f;
        speedLabel.text = Mathf.RoundToInt(kmh) + " km/h";
    }
}
`)
          }
        ]
      },
      {
        heading: 'Add a simple minimap', icon: 'map',
        steps: [
          { title: 'Make the map frame', desc: 'Add a UI Image in the top-right, roughly square, with a faint city-colour background.', detail: 'This is a stylised map, not a second camera. It is cheap and works on mobile.' },
          {
            title: 'Move a dot with the car', desc: 'Add a small circular UI Image as a child of the map frame. Attach MinimapDot.cs.',
            code: cb('C#', `
using UnityEngine;

public class MinimapDot : MonoBehaviour
{
    public RectTransform mapArea;
    public Transform car;
    public Vector2 worldMin = new Vector2(-20f, -14f);
    public Vector2 worldMax = new Vector2(20f, 14f);

    void Update()
    {
        float x = Mathf.InverseLerp(worldMin.x, worldMax.x, car.position.x);
        float y = Mathf.InverseLerp(worldMin.y, worldMax.y, car.position.y);

        transform.localPosition = new Vector3(
            (x - 0.5f) * mapArea.rect.width,
            (y - 0.5f) * mapArea.rect.height,
            0f
        );
    }
}
`)
          },
          { title: 'Match world to UI', desc: 'Set worldMin/worldMax to your city bounds.', detail: 'InverseLerp converts a world position into a 0–1 value. The dot then sits at the matching spot inside the UI rectangle.' }
        ]
      }
    ],
    task: 'Create a Canvas with a speed label that updates while driving, then add a square minimap frame with a dot that moves with the car.',
    checkpoint: ['Speed changes as the car accelerates.', 'UI stays anchored on different aspect ratios.', 'Minimap dot stays inside its frame and tracks the car.'],
    vocab: [
      { term: 'Canvas', def: 'The UI container that holds screenspace elements.' },
      { term: 'Canvas Scaler', def: 'Component that adapts UI to different screen sizes.' },
      { term: 'Anchor', def: 'UI rule that pins an element to a screen edge or centre.' },
      { term: 'InverseLerp', def: 'Math function that turns a value in a range into a 0–1 ratio.' }
    ],
    quiz: {
      question: 'Why set Canvas Scaler to Scale With Screen Size?',
      options: ['It deletes old UI', 'It keeps UI readable across resolutions', 'It makes the car faster'],
      answer: 1,
      explanation: 'Scaling with screen size keeps labels and buttons usable on phones and desktops alike.'
    }
  },

  {
    id: 'l10', num: 10,
    title: 'Audio & Visual Polish', short: 'Audio & polish', time: '1 hr',
    prerequisite: 'Lesson 9 complete',
    outcome: 'A looping engine sound whose pitch follows speed, plus simple visual feedback.',
    summary: 'Make the car feel alive with engine audio and small effects. Polish is about feedback, not complexity — one good sound and one clear effect go a long way.',
    sections: [
      {
        heading: 'Engine audio', icon: 'audio',
        steps: [
          { title: 'Add an AudioSource', desc: 'Add AudioSource to the Car GameObject. Assign a short looping engine hum.', detail: 'Kenney and other free libraries provide royalty-free loops. Keep the clip short and seamless.' },
          {
            title: 'Map speed to pitch', desc: 'Create EngineAudio.cs and attach it to the Car.',
            code: cb('C#', `
using UnityEngine;

[RequireComponent(typeof(AudioSource))]
public class EngineAudio : MonoBehaviour
{
    public Rigidbody2D carBody;
    [SerializeField] float minPitch = 0.7f;
    [SerializeField] float maxPitch = 1.6f;
    [SerializeField] float maxSpeed = 9f;

    AudioSource source;

    void Awake() => source = GetComponent<AudioSource>();

    void Start()
    {
        source.loop = true;
        source.Play();
    }

    void Update()
    {
        float speed01 = Mathf.Clamp01(carBody.linearVelocity.magnitude / maxSpeed);
        source.pitch = Mathf.Lerp(minPitch, maxPitch, speed01);
        source.volume = Mathf.Lerp(0.15f, 0.6f, speed01);
    }
}
`)
          },
          { title: 'Add one collision sound', desc: 'Play a short thud when the car hits an obstacle. You will add the collision code in Lesson 12.', detail: 'Audio on impact makes collisions feel physical even with simple graphics.' }
        ]
      },
      {
        heading: 'Small visual feedback', icon: 'sparkle',
        steps: [
          { title: 'Add skid dust', desc: 'Create a Particle System on the Car, set it to play on brake or hard steer.', detail: 'A tiny grey puff at the rear wheels reads as "tyres sliding" without any shader work.' },
          { title: 'Check contrast', desc: 'View the Game tab at actual phone size. Make sure car, roads and buildings are easy to tell apart.', detail: 'If you squint and cannot see the car, increase contrast before adding more features.' }
        ]
      }
    ],
    task: 'Add a looping engine sound with speed-based pitch and one visual effect (dust, shadow or highlight). Play for two minutes and note anything that feels confusing.',
    checkpoint: ['Engine pitch rises as speed rises.', 'Audio stops when Play stops.', 'The car remains easy to spot on the road.'],
    vocab: [
      { term: 'AudioSource', def: 'Unity component that plays an AudioClip.' },
      { term: 'Pitch', def: 'Playback speed of a sound — higher sounds faster.' },
      { term: 'Particle System', def: 'Unity system for sparks, smoke, dust and other effects.' },
      { term: 'Contrast', def: 'Visual difference that makes important objects stand out.' }
    ],
    quiz: {
      question: 'Why change engine pitch with speed?',
      options: ['It gives the player feedback about acceleration', 'It reduces file size', 'It disables collisions'],
      answer: 0,
      explanation: 'Sound that reacts to speed communicates state without needing another UI element.'
    }
  },

  {
    id: 'l11', num: 11,
    title: 'Mobile Touch Controls', short: 'Mobile controls', time: '1.5 hr',
    prerequisite: 'Lesson 10 complete',
    outcome: 'On-screen buttons that drive the same CarController methods as the keyboard.',
    summary: 'Add touch buttons, an EventSystem, and a safe-area fitter so the HUD works on notched phones. This is the step that makes the game genuinely mobile-ready.',
    sections: [
      {
        heading: 'UI buttons that hold', icon: 'touch',
        steps: [
          { title: 'Add an EventSystem', desc: 'Hierarchy → UI → EventSystem. Without it, Unity UI cannot receive pointer events.', detail: 'You should only have one EventSystem in the scene. Unity usually adds one when you create the first Canvas.' },
          { title: 'Create four control buttons', desc: 'Add UI Buttons bottom-left (left, right) and bottom-right (throttle, brake).', detail: 'Make them at least 80x80 pixels so they are usable with thumbs. Use transparent images with a simple symbol.' },
          {
            title: 'Use hold, not click', desc: 'A normal onClick fires once. Attach HoldButton.cs so pressing and releasing set values continuously.',
            code: cb('C#', `
using UnityEngine;
using UnityEngine.EventSystems;

public class HoldButton : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IPointerExitHandler
{
    public CarController car;
    public string action = "throttle"; // throttle, brake, left, right

    public void OnPointerDown(PointerEventData data) => Apply(1f);
    public void OnPointerUp(PointerEventData data) => Apply(0f);
    public void OnPointerExit(PointerEventData data) => Apply(0f);

    void Apply(float value)
    {
        if (car == null) return;

        switch (action)
        {
            case "throttle": car.SetThrottle(value); break;
            case "brake": car.SetBraking(value > 0f); break;
            case "left": car.SetSteer(-value); break;
            case "right": car.SetSteer(value); break;
        }
    }
}
`)
          },
          { title: 'Wire each button', desc: 'On each Button, add HoldButton, drag in the Car, and set action to throttle, brake, left or right.', detail: 'Because these call the same public methods as PlayerInput, CarController needs no changes at all.' }
        ]
      },
      {
        heading: 'Respect the phone screen', icon: 'ui',
        steps: [
          { title: 'Fit the safe area', desc: 'Attach SafeAreaFitter.cs to a full-screen Canvas child that holds your HUD and buttons.', detail: 'Safe area avoids notches, status bars and gesture bars. Without it, controls can sit under system UI.' },
          {
            title: 'Add the fitter script', desc: 'Paste the code below and press Play with Game view set to a phone aspect ratio.',
            code: cb('C#', `
using UnityEngine;

public class SafeAreaFitter : MonoBehaviour
{
    RectTransform panel;
    Rect lastSafe;

    void Awake()
    {
        panel = GetComponent<RectTransform>();
        lastSafe = Screen.safeArea;
        Apply(lastSafe);
    }

    void Update()
    {
        if (Screen.safeArea != lastSafe)
        {
            lastSafe = Screen.safeArea;
            Apply(lastSafe);
        }
    }

    void Apply(Rect safe)
    {
        Vector2 size = new Vector2(Screen.width, Screen.height);
        panel.anchorMin = safe.position / size;
        panel.anchorMax = (safe.position + safe.size) / size;
        panel.offsetMin = Vector2.zero;
        panel.offsetMax = Vector2.zero;
    }
}
`)
          }
        ]
      }
    ],
    task: 'Add an EventSystem, four hold buttons wired to CarController, and a SafeAreaFitter panel. Test in Game view at a 9:16 aspect ratio and confirm buttons are reachable.',
    checkpoint: ['Holding throttle moves the car; releasing stops input.', 'Steering buttons turn the car.', 'No control sits under the notch or gesture bar in a phone aspect ratio.', 'Keyboard still works after adding touch controls.'],
    vocab: [
      { term: 'EventSystem', def: 'Unity system that routes pointer and keyboard UI events.' },
      { term: 'Pointer event', def: 'A touch or mouse interaction with UI.' },
      { term: 'Safe area', def: 'The part of the screen not covered by system UI or cutouts.' },
      { term: 'Aspect ratio', def: 'Width divided by height — phones are often 9:16.' }
    ],
    quiz: {
      question: 'Why use hold handlers instead of Button.onClick for driving?',
      options: ['onClick only fires once per press', 'onClick cannot be coloured', 'onClick deletes the Canvas'],
      answer: 0,
      explanation: 'Driving needs continuous input while a finger stays down; hold handlers provide that.'
    }
  },

  {
    id: 'l12', num: 12,
    title: 'Collisions & Car Reset', short: 'Collisions & reset', time: '1 hr',
    prerequisite: 'Lesson 11 complete',
    outcome: 'The car reacts to obstacles and can be reset to a safe spawn point.',
    summary: 'Handle 2D collision callbacks, tag solid obstacles, and add a reset that clears velocity before teleporting the car back to the road.',
    sections: [
      {
        heading: 'Detect impacts', icon: 'collision',
        steps: [
          { title: 'Tag obstacles', desc: 'Edit → Project Settings → Tags and Layers. Add a tag named Obstacle and apply it to solid buildings.', detail: 'Tags let you react to a category without referencing every object individually.' },
          { title: 'Use OnCollisionEnter2D', desc: 'This callback fires when two Collider2D objects touch and at least one has a Rigidbody2D.', detail: 'Collision2D gives you the other collider, the contact points, and the relative velocity. For now a simple tag check is enough.' }
        ]
      },
      {
        heading: 'Reset safely', icon: 'tool',
        steps: [
          {
            title: 'Write CarCollisionHandler.cs', desc: 'Attach it to Car, drag in the controller, and create an empty RespawnPoint on the road.',
            code: cb('C#', `
using UnityEngine;

public class CarCollisionHandler : MonoBehaviour
{
    public CarController car;
    public Transform respawnPoint;

    void OnCollisionEnter2D(Collision2D hit)
    {
        if (hit.collider.CompareTag("Obstacle"))
            ResetCar();
    }

    public void ResetCar()
    {
        Rigidbody2D body = car.GetComponent<Rigidbody2D>();
        body.linearVelocity = Vector2.zero;
        body.angularVelocity = 0f;

        transform.position = respawnPoint.position;
        transform.rotation = Quaternion.identity;
    }
}
`)
          },
          { title: 'Add a reset button', desc: 'Add a UI button labelled RESET that calls ResetCar from the Canvas.', detail: 'Clearing velocity before moving prevents the car from shooting away from the spawn point. This is a classic physics bug.' }
        ]
      }
    ],
    task: 'Tag buildings as Obstacle, add CarCollisionHandler.cs with a RespawnPoint, and verify the car resets after hitting a building or pressing the RESET button.',
    checkpoint: ['Hitting an obstacle resets the car.', 'The car stops moving immediately after reset.', 'The RESET button works during Play mode.'],
    vocab: [
      { term: 'Collision2D', def: 'Data about a 2D impact, including the other collider.' },
      { term: 'Tag', def: 'A label used to identify groups of objects in code.' },
      { term: 'Respawn', def: 'Returning an object to a safe starting position.' },
      { term: 'angularVelocity', def: 'Current spinning speed of a Rigidbody2D.' }
    ],
    quiz: {
      question: 'Why clear velocity before respawning the car?',
      options: ['So it does not keep flying from the old speed', 'So the audio stops', 'So the collider disappears'],
      answer: 0,
      explanation: 'Otherwise the Rigidbody keeps its old motion and immediately drives away from the spawn point.'
    }
  },

  {
    id: 'l13', num: 13,
    title: 'Mission Triggers & Checkpoints', short: 'Missions', time: '1.5 hr',
    prerequisite: 'Lesson 12 complete',
    outcome: 'A simple checkpoint mission that tells the player where to drive next.',
    summary: 'Add goal structure to the sandbox. Create waypoints, detect when the car reaches them, and update a mission label — the foundation for bigger mission systems.',
    sections: [
      {
        heading: 'Place waypoints', icon: 'flag',
        steps: [
          { title: 'Create waypoint markers', desc: 'Add empty GameObjects or glowing circles at three spots around the city.', detail: 'Make them visual so the player knows where to go. A pulsing ring is enough; save it as Waypoint.prefab.' },
          { title: 'Store them in an array', desc: 'Add CheckpointMission.cs to the Car and drag the waypoints into the Waypoints list in order.', detail: 'An array is a list of references. The order you drag them is the route order.' }
        ]
      },
      {
        heading: 'Detect arrival', icon: 'code',
        steps: [
          {
            title: 'Advance the mission', desc: 'Paste the script below. It checks distance each frame and loops back to the first checkpoint.',
            code: cb('C#', `
using UnityEngine;
using TMPro;

public class CheckpointMission : MonoBehaviour
{
    public Transform[] waypoints;
    public TextMeshProUGUI prompt;
    [SerializeField] float reachDistance = 1.2f;

    int current;

    void Start() => ShowPrompt();

    void Update()
    {
        if (waypoints.Length == 0) return;

        if (Vector2.Distance(transform.position, waypoints[current].position) < reachDistance)
        {
            current = (current + 1) % waypoints.Length;
            ShowPrompt();
        }
    }

    void ShowPrompt()
    {
        if (prompt != null)
            prompt.text = "Drive to checkpoint " + (current + 1) + " / " + waypoints.Length;
    }
}
`)
          },
          { title: 'Try trigger colliders', desc: 'Optional: use a CircleCollider2D with Is Trigger on each waypoint and OnTriggerEnter2D on the car.', detail: 'Distance checks are simpler to debug at first. Trigger colliders become useful when many objects need to detect the same area.' }
        ]
      }
    ],
    task: 'Place three waypoints, add CheckpointMission.cs to Car, wire the TextMeshPro prompt, and drive the route until it loops back to checkpoint 1.',
    checkpoint: ['Mission label shows the current checkpoint.', 'Driving into a waypoint advances the goal.', 'After the last waypoint the route loops.', 'Label remains readable while driving.'],
    vocab: [
      { term: 'Waypoint', def: 'A marked position the player must reach.' },
      { term: 'Array', def: 'An ordered list of values or references.' },
      { term: 'Trigger collider', def: 'A Collider2D that detects overlap without physically blocking movement.' },
      { term: 'Modulo (%)', def: 'Remainder operator — used here to wrap back to checkpoint 0.' }
    ],
    quiz: {
      question: 'What does current = (current + 1) % waypoints.Length do?',
      options: ['Deletes the waypoint', 'Advances and wraps back to the first waypoint', 'Pauses the game'],
      answer: 1,
      explanation: 'Modulo wraps the index back to 0 when it reaches the array length.'
    }
  },

  {
    id: 'l14', num: 14,
    title: 'Wanted Level & Simple Pursuit', short: 'Wanted system', time: '1.5 hr',
    prerequisite: 'Lesson 13 complete',
    outcome: 'A heat meter that rises with speeding and a basic police car that follows the player.',
    summary: 'Add a light version of the wanted mechanic: a 0–100 heat value, star display, and a simple chasing car. Keep it readable and tunable — no complex AI required.',
    sections: [
      {
        heading: 'Build the heat meter', icon: 'sparkle',
        steps: [
          { title: 'Define heat rules', desc: 'Driving fast adds heat each second; slowing down cools it. Clamp heat between 0 and 100.', detail: 'Clamping keeps the UI stable. Five stars is a familiar readable range, so map each 25 heat to one star.' },
          {
            title: 'Write WantedSystem.cs', desc: 'Attach it to Car and wire a TextMeshPro label in the HUD.',
            code: cb('C#', `
using UnityEngine;
using TMPro;

public class WantedSystem : MonoBehaviour
{
    public CarController car;
    public TextMeshProUGUI wantedLabel;
    [SerializeField] float heatPerSecond = 8f;
    [SerializeField] float coolPerSecond = 3f;

    Rigidbody2D body;
    float heat;
    int stars;

    void Awake() => body = car.GetComponent<Rigidbody2D>();

    void Update()
    {
        bool speeding = body.linearVelocity.magnitude > 6f;
        float change = (speeding ? heatPerSecond : -coolPerSecond) * Time.deltaTime;
        heat = Mathf.Clamp(heat + change, 0f, 100f);

        int newStars = Mathf.FloorToInt(heat / 25f);
        if (newStars != stars)
        {
            stars = newStars;
            Refresh();
        }
    }

    void Refresh()
    {
        wantedLabel.text = "WANTED  " + new string('★', stars) + new string('☆', 5 - stars);
    }
}
`)
          }
        ]
      },
      {
        heading: 'Add a simple pursuit', icon: 'test',
        steps: [
          {
            title: 'Create a Police Prefab', desc: 'Duplicate Car.prefab, tint it blue, and add PoliceChaser.cs. Remove PlayerInput from this prefab.', detail: 'Duplicating a Prefab as a variant would be even cleaner: right-click Car.prefab → Create Variant. Changes to the base car can still flow through.' },
          {
            title: 'Follow the player', desc: 'Paste PoliceChaser.cs and assign the Player car as Target.',
            code: cb('C#', `
using UnityEngine;

public class PoliceChaser : MonoBehaviour
{
    public Transform target;
    [SerializeField] float speed = 5f;

    void Update()
    {
        transform.position = Vector2.MoveTowards(
            transform.position,
            target.position,
            speed * Time.deltaTime
        );
    }
}
`)
          },
          { title: 'Tie pursuit to stars', desc: 'Enable the police car only when stars > 0 by checking WantedSystem.stars in a small wrapper script.', detail: 'A single chaser is enough to communicate the idea. Add more only if the frame rate stays smooth.' }
        ]
      }
    ],
    task: 'Add WantedSystem.cs, confirm stars rise while speeding and fall while cruising, then add a Police prefab that follows the player when heat is above zero.',
    checkpoint: ['Wanted label updates without flicker.', 'Heat cools when the car slows.', 'Police car follows but does not block all roads.', 'No errors when stars change.'],
    vocab: [
      { term: 'Heat', def: 'A number representing how much attention the player has attracted.' },
      { term: 'Clamp', def: 'Limiting a value to a fixed range.' },
      { term: 'Prefab variant', def: 'A Prefab that inherits from another Prefab but overrides some values.' },
      { term: 'MoveTowards', def: 'Moving a point toward a target at a fixed maximum speed.' }
    ],
    quiz: {
      question: 'Why clamp the heat value?',
      options: ['To keep it between 0 and 100 so the UI stays correct', 'To make the police faster', 'To remove the Rigidbody'],
      answer: 0,
      explanation: 'Clamping prevents negative heat or star counts above the display range.'
    }
  },

  {
    id: 'l15', num: 15,
    title: 'Playtest, Fix & Export', short: 'Playtest & ship', time: '1.5 hr',
    prerequisite: 'Lesson 14 complete',
    outcome: 'A tested build that runs outside the Unity Editor, plus a short changelog.',
    summary: 'Finish like a developer: play with purpose, fix the worst issues, export to your target platforms, and write down what you built and what comes next.',
    sections: [
      {
        heading: 'Playtest with purpose', icon: 'test',
        steps: [
          { title: 'Do a five-minute drive', desc: 'Play without stopping and write down anything confusing, unfair or broken.', detail: 'Focus on blockers first: controls, collisions, readability. Ignore tiny polish until the core loop works.' },
          { title: 'Fix the top three issues', desc: 'Pick three problems that hurt fun most and fix only those.', detail: 'Ship a small working game rather than a large broken one. You can add more features after the build is stable.' },
          { title: 'Watch someone else play', desc: 'Let a friend play without instructions. Note where they hesitate.', detail: 'Confusion is feedback about your communication, not about the player.' }
        ]
      },
      {
        heading: 'Export and finish', icon: 'flag',
        steps: [
          { title: 'Build for desktop first', desc: 'File → Build Settings → add Main.unity → Build. Run the .exe outside Unity.', detail: 'Desktop builds are the fastest way to catch missing scripts and broken references before mobile packaging.' },
          { title: 'Export for mobile', desc: 'Switch platform to Android or iOS in Build Settings, install the module, configure package name, and build.', detail: 'For Android use Build; for iOS Xcode is required. Test on a real device if possible — touch feel is hard to judge on a PC.' },
          {
            title: 'Write your changelog', desc: 'Save a text file beside the build using the template below.',
            code: cb('text', `
MINI CAR CITY — v1.0

Built:
- Top-down car with force-based physics
- Small city with roads, buildings and borders
- Follow camera, speed HUD and minimap
- Engine audio and touch controls
- Checkpoint mission and wanted heat meter

Fixed this session:
- 1.
- 2.
- 3.

Next ideas:
- Traffic cars
- More missions
- Multiple districts
`)
          }
        ]
      }
    ],
    task: 'Playtest for five minutes, fix three issues, export a desktop build that runs outside Unity, and write a changelog with your next three ideas.',
    checkpoint: ['Build opens without the Editor.', 'No missing-script or missing-reference errors.', 'Controls work in the build.', 'Changelog lists what you built and what is next.'],
    vocab: [
      { term: 'Playtest', def: 'Playing deliberately to find problems, then fixing them.' },
      { term: 'Build', def: 'A standalone version of the game outside the Editor.' },
      { term: 'Missing script', def: 'An error caused by a script reference that Unity cannot find.' },
      { term: 'Changelog', def: 'A short record of what changed in a version.' }
    ],
    quiz: {
      question: 'What should you verify before sharing a build?',
      options: ['It runs outside the Editor with no missing scripts', 'The Editor is closed', 'The scene has more objects'],
      answer: 0,
      explanation: 'A standalone build with clean references is the real test of a finished game.'
    }
  }
];

﻿const godotLessons = [
  {
    id: 'g01', num: 1,
    title: 'Godot Setup & the Editor', short: 'Godot setup', time: '1 hr',
    prerequisite: 'None — start here',
    outcome: 'A saved 2D scene that prints a message when you press Play.',
    summary: 'Install Godot 4, create your first 2D project, and learn the editor panels you will use every day. You will also write a tiny GDScript so you know what a script is.',
    sections: [
      { heading: 'How Godot thinks', icon: 'compass', steps: [
        { title: 'The game loop', desc: 'Godot repeats: read input, update state, draw the frame.', detail: 'The time since the last frame is delta. In GDScript you receive it as the delta argument in _process or _physics_process.' },
        { title: 'Scenes and nodes', desc: 'A scene is a reusable tree of nodes. A node does one job.', detail: 'A car scene might contain a CharacterBody2D (movement), Sprite2D (looks), and CollisionShape2D (shape). You build games by composing scenes.' },
        { title: 'Play the current scene', desc: 'Press F6 to play the current scene, or F5 for the main scene.', detail: 'If nothing happens, make sure you saved the scene and set it as the main scene in Project Settings or via the play prompt.' }
      ]},
      { heading: 'Install and create', icon: 'tool', steps: [
        { title: 'Download Godot 4', desc: 'Get the standard Godot 4 build from godotengine.org. No install wizard is needed — unzip and run.', detail: 'The .NET version is only needed for C#. For this course use GDScript (standard build).' },
        { title: 'Create project', desc: 'New Project → name it MiniCarCity → choose Compatibility renderer → Create & Edit.', detail: 'Compatibility is a good default for simple 2D and wide device support.' },
        { title: 'Save Main scene', desc: 'Create a Node2D root, rename it Main, save as res://scenes/Main.tscn.', detail: 'Create a scenes folder first. Godot paths use res:// for project files.' },
        { title: 'Write a tiny script', desc: 'Attach a script to Main and add the code below.', code: cb('GDScript', `
extends Node2D

func _ready() -> void:
    print("Hello from Mini Car City!")
`) }
      ]}
    ],
    task: 'Install Godot 4, create MiniCarCity, save Main.tscn, attach a script that prints a message, and press F6.',
    checkpoint: ['Godot opens the project.', 'Main.tscn is saved in res://scenes/.', 'Output panel shows the hello message.'],
    vocab: [
      { term: 'Node', def: 'A building block with one job (sprite, collision, sound, etc.).' },
      { term: 'Scene', def: 'A reusable tree of nodes saved as a .tscn file.' },
      { term: 'GDScript', def: "Godot's built-in scripting language, designed for game code." },
      { term: 'delta', def: 'Time since the last frame, used for smooth movement.' }
    ],
    quiz: { question: 'What is a node in Godot?', options: ['A whole game engine', 'A building block with a specific job', 'A sound file only'], answer: 1, explanation: 'Nodes are small pieces with focused jobs. You combine them into scenes.' }
  },
  {
    id: 'g02', num: 2,
    title: 'Scenes, Nodes & the Car', short: 'Scenes & car', time: '1 hr',
    prerequisite: 'Lesson 1 complete',
    outcome: 'A reusable Car scene you can instance in Main.',
    summary: 'Build a Car scene with a sprite and collision shape. Learn how instancing lets one scene be reused many times.',
    sections: [
      { heading: 'Build the car scene', icon: 'layers', steps: [
        { title: 'Create Car.tscn', desc: 'New scene → CharacterBody2D root named Car → save as res://scenes/Car.tscn.', detail: 'CharacterBody2D is ideal for movement you control with code.' },
        { title: 'Add visuals and collision', desc: 'Add a Sprite2D (placeholder square texture) and a CollisionShape2D with a RectangleShape2D.', detail: 'Match the collision shape to the sprite so hits feel fair.' },
        { title: 'Set transform', desc: 'Position moves, rotation turns, scale resizes. Keep scale at 1 when possible and size the art instead.', detail: 'Consistent scale makes physics and level layout easier to reason about.' }
      ]},
      { heading: 'Instance the scene', icon: 'grid', steps: [
        { title: 'Instance into Main', desc: 'Open Main.tscn and drag Car.tscn into the scene tree.', detail: 'An instance is a copy linked to the original scene. Change Car.tscn and instances update.' },
        { title: 'Add a marker script', desc: 'Attach a simple script to Car to confirm it is ready.', code: cb('GDScript', `
extends CharacterBody2D

@export var driver_name: String = "Player 1"

func _ready() -> void:
    print(driver_name + " ready at " + str(global_position))
`) }
      ]}
    ],
    task: 'Create Car.tscn with Sprite2D and CollisionShape2D, instance it into Main.tscn, and confirm the ready message prints.',
    checkpoint: ['Car.tscn exists and can be instanced.', 'Car appears in Main when played.', 'Console prints the driver name and position.'],
    vocab: [
      { term: 'CharacterBody2D', def: 'A 2D body moved by code using velocity and move_and_slide().' },
      { term: 'Instance', def: 'A scene placed inside another scene.' },
      { term: '@export', def: 'Makes a variable editable in the Inspector.' },
      { term: 'CollisionShape2D', def: 'Node that defines a body’s collision shape.' }
    ],
    quiz: { question: 'Why instance Car.tscn instead of rebuilding it in every level?', options: ['It makes sound louder', 'One change updates every instance', 'Godot requires it for 2D'], answer: 1, explanation: 'Scenes are reusable templates. Instancing keeps projects maintainable.' }
  },
  {
    id: 'g03', num: 3,
    title: 'GDScript Basics You Need', short: 'GDScript basics', time: '1 hr',
    prerequisite: 'Lesson 2 complete',
    outcome: 'A script using variables, if statements, and an exported value.',
    summary: 'Learn just enough GDScript for the car game: variables, functions, conditions, and the difference between _process and _physics_process.',
    sections: [
      { heading: 'The small GDScript vocabulary', icon: 'code', steps: [
        { title: 'Variables', desc: 'var speed := 200.0 stores a number. var label := "Car" stores text. var active := true stores yes/no.', detail: 'Using := lets Godot infer the type. Typed variables catch mistakes earlier.' },
        { title: 'Functions', desc: '_ready runs once. _process runs every frame. _physics_process runs on the physics tick.', detail: 'Use _physics_process for movement and collisions; use _process for visual/UI updates.' },
        { title: 'Conditions', desc: 'Use if to make decisions.', code: cb('GDScript', `
extends Node2D

@export var speed: float = 200.0
@export var debug_mode: bool = true

func _ready() -> void:
    print("Speed: ", speed)

func _process(_delta: float) -> void:
    if debug_mode and Input.is_action_just_pressed("ui_accept"):
        print("Space pressed")
`) }
      ]},
      { heading: 'Good habits', icon: 'tune', steps: [
        { title: 'Name things clearly', desc: 'Use names like speed, turn_rate, max_speed. Future-you will read this code.', detail: 'Avoid one-letter names except for small loop counters.' },
        { title: 'Use the Output panel', desc: 'print() is your first debugger. Print values when behavior is confusing.', detail: 'Remove noisy prints when done, or guard them behind debug_mode.' }
      ]}
    ],
    task: 'Create a warm-up script with an exported speed and a debug print on Space. Toggle debug_mode in the Inspector.',
    checkpoint: ['Script compiles with no errors.', 'Exported variables appear in Inspector.', 'Space prints only when debug_mode is true.'],
    vocab: [
      { term: 'Variable', def: 'A named value stored by your script.' },
      { term: 'Function', def: 'A named block of code that runs when called.' },
      { term: '_process', def: 'Runs every frame; good for visuals and non-physics checks.' },
      { term: '_physics_process', def: 'Runs on fixed physics ticks; good for movement/collisions.' }
    ],
    quiz: { question: 'Where should physics-based movement go?', options: ['_ready', '_process', '_physics_process'], answer: 2, explanation: 'Physics movement should run on the fixed physics tick for stable behavior.' }
  },
  {
    id: 'g04', num: 4,
    title: 'Sprites, Input Map & Movement', short: 'Movement', time: '1.5 hr',
    prerequisite: 'Lesson 3 complete',
    outcome: 'A car that moves and turns with keyboard input.',
    summary: 'Map input actions and write a simple top-down car controller using velocity, rotation, and delta time.',
    sections: [
      { heading: 'Input actions', icon: 'tool', steps: [
        { title: 'Create actions', desc: 'Project Settings → Input Map: add accelerate, brake, steer_left, steer_right.', detail: 'Map WASD and arrow keys. Actions let you support keyboard, gamepad, and touch with one code path.' },
        { title: 'Read actions in code', desc: 'Use Input.get_action_strength() or Input.get_axis() to read values.', detail: 'Axis gives -1..1 for paired actions, which is perfect for steering.' }
      ]},
      { heading: 'Car controller', icon: 'code', steps: [
        { title: 'Move forward', desc: 'Set velocity based on rotation and speed, then call move_and_slide().', detail: 'In Godot 2D, Vector2.UP rotated by the body rotation points forward when your sprite faces up.' },
        { title: 'Steer and brake', desc: 'Rotate when moving, apply friction when no throttle.', code: cb('GDScript', `
extends CharacterBody2D

@export var max_speed: float = 320.0
@export var acceleration: float = 500.0
@export var friction: float = 400.0
@export var turn_speed: float = 2.4

func _physics_process(delta: float) -> void:
    var steer := Input.get_axis("steer_left", "steer_right")
    var throttle := Input.get_axis("brake", "accelerate")

    if throttle != 0.0:
        velocity += transform.y * -throttle * acceleration * delta
    else:
        velocity = velocity.move_toward(Vector2.ZERO, friction * delta)

    velocity = velocity.limit_length(max_speed)

    if velocity.length() > 10.0:
        rotation += steer * turn_speed * delta

    move_and_slide()
`) , note: 'If your sprite faces a different direction, adjust the forward vector accordingly.'}
      ]}
    ],
    task: 'Map the four input actions and make the car accelerate, steer, and coast to a stop in Main.tscn.',
    checkpoint: ['Car moves with WASD/arrows.', 'Car slows down when input stops.', 'Steering feels stable.'],
    vocab: [
      { term: 'Input Map', def: 'Project settings where you name actions and bind keys/buttons.' },
      { term: 'velocity', def: 'Current movement vector of a CharacterBody2D.' },
      { term: 'move_and_slide()', def: 'Moves the body using velocity and handles collisions.' },
      { term: 'Axis', def: 'A -1 to 1 value from two opposite actions.' }
    ],
    quiz: { question: 'Why use Input Map actions instead of hardcoding keys?', options: ['It supports multiple devices with one code path', 'It makes sprites bigger', 'It removes collisions'], answer: 0, explanation: 'Actions decouple input devices from gameplay code.' }
  },
  {
    id: 'g05', num: 5,
    title: 'City Map with TileMap', short: 'City map', time: '1.5 hr',
    prerequisite: 'Lesson 4 complete',
    outcome: 'A small drivable city with roads, buildings, and borders.',
    summary: 'Build a simple top-down city. Use TileMap or sprites for roads and buildings, then add collisions so the car stays in bounds.',
    sections: [
      { heading: 'Plan the layout', icon: 'grid', steps: [
        { title: 'Sketch first', desc: 'Draw a plus-shaped road intersection and a few building blocks.', detail: 'Keep the map small so driving feels good immediately.' },
        { title: 'Add a TileMap', desc: 'Add a TileMap node to Main and create a TileSet with road/ground tiles.', detail: 'If you do not have tiles, use colored rectangles/sprites as placeholders.' }
      ]},
      { heading: 'Collisions and layers', icon: 'layers', steps: [
        { title: 'Paint roads and ground', desc: 'Use separate layers or nodes for ground and roads.', detail: 'Keep visual layers organized: ground below, roads middle, car above.' },
        { title: 'Add solid buildings', desc: 'Place buildings with collision shapes or collision-enabled tiles.', detail: 'Test every edge — stuck cars are frustrating.' },
        { title: 'Add borders', desc: 'Place invisible walls around the map.', detail: 'Borders keep the player in the playable area.' }
      ]}
    ],
    task: 'Create a small city with two roads, at least four solid buildings, and borders. Drive around without leaving the map.',
    checkpoint: ['Roads are readable.', 'Buildings block the car.', 'Car cannot leave the map.'],
    vocab: [
      { term: 'TileMap', def: 'A node for painting grid-based levels from a TileSet.' },
      { term: 'TileSet', def: 'A collection of tiles used by a TileMap.' },
      { term: 'Collision layer', def: 'Physics grouping used to control what collides with what.' },
      { term: 'Placeholder art', def: 'Simple temporary visuals used while building gameplay.' }
    ],
    quiz: { question: 'What should you add before decorating heavily?', options: ['A simple playable layout', 'Random props everywhere', 'Ten menus'], answer: 0, explanation: 'A clear layout makes the level playable and easy to iterate on.' }
  },
  {
    id: 'g06', num: 6,
    title: 'Camera Follow & World Limits', short: 'Camera follow', time: '45 min',
    prerequisite: 'Lesson 5 complete',
    outcome: 'A smooth camera that follows the car and stays inside the map.',
    summary: 'Add a Camera2D, enable smoothing, and clamp it to the city bounds so players never see empty space.',
    sections: [
      { heading: 'Camera2D basics', icon: 'camera', steps: [
        { title: 'Add Camera2D to Car', desc: 'Make Camera2D a child of the car scene.', detail: 'This is the quickest follow setup. You can also use a separate camera script later.' },
        { title: 'Enable smoothing', desc: 'Turn on Position Smoothing and tune the speed.', detail: 'A little smoothing makes motion feel natural.' }
      ]},
      { heading: 'Limits', icon: 'frame', steps: [
        { title: 'Set limits', desc: 'Set left/top/right/bottom limits to match your city edges.', detail: 'Use the map’s pixel/world bounds. Test by driving into corners.' },
        { title: 'Check zoom', desc: 'Adjust zoom so the car and nearby roads are readable.', detail: 'On mobile, readability matters more than seeing far away.' }
      ]}
    ],
    task: 'Add Camera2D follow with smoothing and limits that match your city bounds.',
    checkpoint: ['Camera follows car smoothly.', 'No empty space appears outside map.', 'Car remains readable.'],
    vocab: [
      { term: 'Camera2D', def: 'Node that controls the 2D view.' },
      { term: 'Smoothing', def: 'Gradual camera movement to reduce harsh jumps.' },
      { term: 'Limits', def: 'Bounds that prevent the camera from showing outside the world.' },
      { term: 'Zoom', def: 'How close or far the camera view is.' }
    ],
    quiz: { question: 'Why set camera limits?', options: ['To prevent showing empty space outside the map', 'To speed up the car', 'To disable collisions'], answer: 0, explanation: 'Limits keep the view inside the playable world.' }
  },
  {
    id: 'g07', num: 7,
    title: 'UI, Score & Minimap', short: 'UI & minimap', time: '1.5 hr',
    prerequisite: 'Lesson 6 complete',
    outcome: 'A simple HUD with speed/mission text and a basic minimap.',
    summary: 'Use CanvasLayer for HUD elements and create a simple minimap marker. Learn the difference between world space and screen space.',
    sections: [
      { heading: 'HUD', icon: 'ui', steps: [
        { title: 'Add CanvasLayer', desc: 'Create a CanvasLayer and add Labels for speed or mission prompt.', detail: 'CanvasLayer stays fixed while the camera moves.' },
        { title: 'Update speed label', desc: 'Read car speed and update text each frame.', code: cb('GDScript', `
extends Label

@export var car: CharacterBody2D

func _process(_delta: float) -> void:
    var speed := car.velocity.length()
    text = "Speed: %d" % int(speed)
`) }
      ]},
      { heading: 'Simple minimap', icon: 'map', steps: [
        { title: 'Create a minimap box', desc: 'Add a small Panel/ColorRect in a corner of the CanvasLayer.', detail: 'Keep it simple: a dot for the player is enough.' },
        { title: 'Move a dot', desc: 'Map world position to minimap coordinates.', detail: 'Convert player position into a 0..1 range based on map bounds, then place the dot.' }
      ]}
    ],
    task: 'Add a speed label and a minimap dot that tracks the car.',
    checkpoint: ['HUD stays fixed on screen.', 'Speed value updates.', 'Minimap dot moves with the car.'],
    vocab: [
      { term: 'CanvasLayer', def: 'Draws UI separately from world camera movement.' },
      { term: 'Label', def: 'A UI node for displaying text.' },
      { term: 'Screen space', def: 'Coordinates relative to the screen/UI.' },
      { term: 'World space', def: 'Coordinates inside the game world.' }
    ],
    quiz: { question: 'Why put HUD in a CanvasLayer?', options: ['So it stays fixed while camera moves', 'So it collides with cars', 'So it becomes a TileMap'], answer: 0, explanation: 'CanvasLayer is for UI that should not move with the world camera.' }
  },
  {
    id: 'g08', num: 8,
    title: 'Collisions, Signals & Hazards', short: 'Collisions & signals', time: '1 hr',
    prerequisite: 'Lesson 7 complete',
    outcome: 'A hazard that detects the car and triggers a response.',
    summary: 'Use collision signals to react when the car hits something. Signals are Godot’s clean way to connect events without tight coupling.',
    sections: [
      { heading: 'Signals', icon: 'sparkle', steps: [
        { title: 'Add an Area2D hazard', desc: 'Create a hazard scene with Area2D and CollisionShape2D.', detail: 'Area2D detects overlaps; it’s great for pickups, hazards, and triggers.' },
        { title: 'Connect body_entered', desc: 'Connect the signal to a script and check for the car.', code: cb('GDScript', `
extends Area2D

func _on_body_entered(body: Node2D) -> void:
    if body.name == "Car":
        print("Hazard hit!")
        body.global_position = Vector2(100, 100)
        body.velocity = Vector2.ZERO
`) }
      ]},
      { heading: 'Safe reset', icon: 'tool', steps: [
        { title: 'Reset velocity', desc: 'When teleporting/resetting, set velocity to zero.', detail: 'Otherwise the body keeps old movement and shoots away.' },
        { title: 'Use groups/tags equivalent', desc: 'Add Car to a "player" group and check body.is_in_group("player").', detail: 'Groups are more reliable than checking names.' }
      ]}
    ],
    task: 'Create a hazard that resets the car on contact using a signal.',
    checkpoint: ['Hazard detects car.', 'Car resets to a safe point.', 'Velocity is cleared on reset.'],
    vocab: [
      { term: 'Signal', def: 'A message emitted when something happens (like a collision).' },
      { term: 'Area2D', def: 'Node used for overlap detection/triggers.' },
      { term: 'Group', def: 'A tag-like label you can assign to nodes for easy checks.' },
      { term: 'Reset', def: 'Returning an object to a safe state/position.' }
    ],
    quiz: { question: 'Why clear velocity before teleporting the car?', options: ['To prevent old motion from continuing', 'To change the sprite color', 'To disable the camera'], answer: 0, explanation: 'Physics bodies keep their velocity unless you reset it.' }
  },
  {
    id: 'g09', num: 9,
    title: 'Checkpoints & Mission Flow', short: 'Checkpoints', time: '1.5 hr',
    prerequisite: 'Lesson 8 complete',
    outcome: 'A checkpoint route that advances and loops.',
    summary: 'Create waypoint checkpoints and a mission label. This gives the player a goal and teaches arrays/state.',
    sections: [
      { heading: 'Waypoints', icon: 'flag', steps: [
        { title: 'Place markers', desc: 'Add three Marker2D or Area2D nodes around the map.', detail: 'Make them visible with a sprite or icon.' },
        { title: 'Track current index', desc: 'Store waypoints in an array and track which one is active.', code: cb('GDScript', `
extends Node2D

@export var car: CharacterBody2D
@export var prompt: Label
@export var waypoints: Array[Node2D] = []
var current := 0

func _process(_delta: float) -> void:
    if waypoints.is_empty():
        return
    if car.global_position.distance_to(waypoints[current].global_position) < 40:
        current = (current + 1) % waypoints.size()
        _update_prompt()

func _ready() -> void:
    _update_prompt()

func _update_prompt() -> void:
    prompt.text = "Drive to checkpoint %d / %d" % [current + 1, waypoints.size()]
`) }
      ]},
      { heading: 'Feedback', icon: 'ui', steps: [
        { title: 'Show the goal', desc: 'Update the HUD label whenever the checkpoint changes.', detail: 'Clear goals make prototypes feel like games.' },
        { title: 'Optional trigger areas', desc: 'Use Area2D signals instead of distance checks for more precision.', detail: 'Distance checks are simpler to start with.' }
      ]}
    ],
    task: 'Add three checkpoints and a HUD prompt that advances when the car reaches the active checkpoint.',
    checkpoint: ['Prompt shows current checkpoint.', 'Reaching checkpoint advances target.', 'Route loops after last checkpoint.'],
    vocab: [
      { term: 'Waypoint', def: 'A target point in the world.' },
      { term: 'Array', def: 'An ordered list of values.' },
      { term: 'State', def: 'Data that represents current progress (like current checkpoint).' },
      { term: 'Modulo', def: 'Wrap-around math used to loop back to the start.' }
    ],
    quiz: { question: 'What does modulo (%) help with in the checkpoint script?', options: ['Wrapping back to the first checkpoint', 'Drawing sprites', 'Saving files'], answer: 0, explanation: 'Modulo wraps the index when it passes the end of the array.' }
  },
  {
    id: 'g10', num: 10,
    title: 'Police Chaser & Wanted Heat', short: 'Wanted system', time: '1.5 hr',
    prerequisite: 'Lesson 9 complete',
    outcome: 'A heat meter and a simple police car that chases the player.',
    summary: 'Add a wanted mechanic: speeding increases heat, heat decays over time, and a police car follows when wanted.',
    sections: [
      { heading: 'Heat meter', icon: 'sparkle', steps: [
        { title: 'Track heat', desc: 'Increase heat when speed is high; decrease when slow.', detail: 'Clamp heat between 0 and 100 and convert to stars.' },
        { title: 'Show stars', desc: 'Display stars in a HUD label.', code: cb('GDScript', `
extends Node

@export var car: CharacterBody2D
@export var label: Label
var heat := 0.0

func _process(delta: float) -> void:
    var speeding := car.velocity.length() > 260.0
    heat += (8.0 if speeding else -3.0) * delta
    heat = clamp(heat, 0.0, 100.0)
    var stars := int(heat / 25.0)
    label.text = "WANTED: " + "★".repeat(stars) + "☆".repeat(5 - stars)
`) }
      ]},
      { heading: 'Simple chase', icon: 'test', steps: [
        { title: 'Create Police.tscn', desc: 'Duplicate the car style, tint it, and give it a chase script.', detail: 'Keep AI simple: move toward player position.' },
        { title: 'Chase when wanted', desc: 'Only enable chase when stars > 0.', code: cb('GDScript', `
extends CharacterBody2D

@export var target: Node2D
@export var speed: float = 180.0

func _physics_process(_delta: float) -> void:
    if target == null:
        return
    var dir := (target.global_position - global_position).normalized()
    velocity = dir * speed
    move_and_slide()
`) }
      ]}
    ],
    task: 'Add a wanted label that rises when speeding and a police car that follows the player.',
    checkpoint: ['Heat rises/falls.', 'Stars display updates.', 'Police car follows the player.'],
    vocab: [
      { term: 'Clamp', def: 'Limit a value between min and max.' },
      { term: 'AI', def: 'Simple logic controlling a non-player character.' },
      { term: 'Normalize', def: 'Make a direction vector length 1.' },
      { term: 'HUD', def: 'On-screen information shown to the player.' }
    ],
    quiz: { question: 'Why normalize the direction vector before moving the police car?', options: ['To keep speed consistent in all directions', 'To change the map size', 'To create audio'], answer: 0, explanation: 'Normalization gives direction without making diagonal movement faster.' }
  },
  {
    id: 'g11', num: 11,
    title: 'Audio & Game Feel', short: 'Audio & feel', time: '1 hr',
    prerequisite: 'Lesson 10 complete',
    outcome: 'Engine audio and at least one impact/pickup sound.',
    summary: 'Add sound and small feedback so driving feels responsive. Good game feel comes from clear feedback, not complexity.',
    sections: [
      { heading: 'Engine sound', icon: 'audio', steps: [
        { title: 'Add AudioStreamPlayer2D', desc: 'Add an engine loop to the car and play it on start.', detail: 'Use a short seamless loop.' },
        { title: 'Adjust pitch by speed', desc: 'Increase pitch as velocity increases.', code: cb('GDScript', `
extends AudioStreamPlayer2D

@export var car: CharacterBody2D

func _process(_delta: float) -> void:
    var t := clamp(car.velocity.length() / 320.0, 0.0, 1.0)
    pitch_scale = lerp(0.8, 1.6, t)
    volume_db = lerp(-18.0, -6.0, t)
`) }
      ]},
      { heading: 'Feedback', icon: 'sparkle', steps: [
        { title: 'Add collision sound', desc: 'Play a short sound when hitting hazards or walls.', detail: 'Keep it subtle to avoid annoyance.' },
        { title: 'Add visual feedback', desc: 'Use a small particle or screen shake (optional).', detail: 'Even a tiny effect improves impact feel.' }
      ]}
    ],
    task: 'Add looping engine audio that reacts to speed and one impact sound.',
    checkpoint: ['Engine sound plays.', 'Pitch changes with speed.', 'Impact feedback works.'],
    vocab: [
      { term: 'AudioStreamPlayer2D', def: 'Node that plays audio in 2D space.' },
      { term: 'Pitch', def: 'How high/fast a sound feels.' },
      { term: 'Lerp', def: 'Interpolates between two values.' },
      { term: 'Game feel', def: 'How responsive and satisfying controls/feedback feel.' }
    ],
    quiz: { question: 'Why tie engine pitch to speed?', options: ['It gives feedback about movement', 'It fixes collisions', 'It saves files'], answer: 0, explanation: 'Audio feedback helps players understand speed without looking at UI.' }
  },
  {
    id: 'g12', num: 12,
    title: 'Touch Controls & Mobile UI', short: 'Mobile controls', time: '1.5 hr',
    prerequisite: 'Lesson 11 complete',
    outcome: 'On-screen controls that work on touch screens.',
    summary: 'Add touch buttons for steering and throttle. Use the same input actions so keyboard and touch both work.',
    sections: [
      { heading: 'Touch buttons', icon: 'touch', steps: [
        { title: 'Add TouchScreenButton nodes', desc: 'Create buttons for left, right, accelerate, brake in a CanvasLayer.', detail: 'Place them where thumbs naturally rest.' },
        { title: 'Map to actions', desc: 'Set each button’s action to accelerate/brake/steer_left/steer_right.', detail: 'Because you used Input Map actions, no car code changes are needed.' }
      ]},
      { heading: 'Safe layout', icon: 'ui', steps: [
        { title: 'Anchor controls', desc: 'Use Control anchors/containers so buttons stay in corners on different screen sizes.', detail: 'Test with different aspect ratios in the editor.' },
        { title: 'Keep HUD readable', desc: 'Make buttons large enough (thumb-friendly) and semi-transparent.', detail: 'Do not cover the road.' }
      ]}
    ],
    task: 'Add touch controls for all four actions and verify they drive the car.',
    checkpoint: ['Touch buttons move/steer car.', 'Keyboard still works.', 'Controls are visible on a phone-like aspect ratio.'],
    vocab: [
      { term: 'TouchScreenButton', def: 'Godot UI node that triggers input actions on touch.' },
      { term: 'Anchor', def: 'UI positioning rule relative to screen edges/corners.' },
      { term: 'Aspect ratio', def: 'Screen width to height proportion.' },
      { term: 'Input action', def: 'Named control mapping used by code.' }
    ],
    quiz: { question: 'Why map touch buttons to existing input actions?', options: ['So the same gameplay code works for all inputs', 'To remove the HUD', 'To make the map bigger'], answer: 0, explanation: 'Shared actions keep input handling simple and consistent.' }
  },
  {
    id: 'g13', num: 13,
    title: 'Menus, Pause & Scene Flow', short: 'Menus & flow', time: '1 hr',
    prerequisite: 'Lesson 12 complete',
    outcome: 'A start menu and pause flow.',
    summary: 'Create a simple main menu and pause screen. Learn scene changes and how to pause the game tree.',
    sections: [
      { heading: 'Main menu', icon: 'layout', steps: [
        { title: 'Create Menu.tscn', desc: 'Add a title label and Play button.', detail: 'Keep it simple and readable.' },
        { title: 'Load the game scene', desc: 'On Play pressed, change to Main.tscn.', code: cb('GDScript', `
extends Control

func _on_play_pressed() -> void:
    get_tree().change_scene_to_file("res://scenes/Main.tscn")
`) }
      ]},
      { heading: 'Pause', icon: 'test', steps: [
        { title: 'Add pause UI', desc: 'Create a CanvasLayer pause panel hidden by default.', detail: 'Show Resume and Restart buttons.' },
        { title: 'Toggle pause', desc: 'Set get_tree().paused = true/false and show the panel.', detail: 'Make sure pause UI process mode allows it to work while paused.' }
      ]}
    ],
    task: 'Add a menu scene with Play and a pause overlay with Resume.',
    checkpoint: ['Play opens Main scene.', 'Pause stops gameplay.', 'Resume continues gameplay.'],
    vocab: [
      { term: 'Scene tree', def: 'The runtime hierarchy of active nodes.' },
      { term: 'change_scene_to_file', def: 'Loads and switches to another scene.' },
      { term: 'Pause', def: 'Stopping game processing while keeping UI responsive.' },
      { term: 'Process mode', def: 'Controls whether a node runs while paused.' }
    ],
    quiz: { question: 'What does get_tree().paused do?', options: ['Pauses processing for nodes configured to pause', 'Deletes scenes', 'Exports the game'], answer: 0, explanation: 'Pausing the tree stops paused nodes while UI can still be allowed to run.' }
  },
  {
    id: 'g14', num: 14,
    title: 'Save, Polish & Performance', short: 'Polish & save', time: '1 hr',
    prerequisite: 'Lesson 13 complete',
    outcome: 'A polished build with a simple saved value.',
    summary: 'Do a quick polish pass and save a small piece of data (like best time or completed runs) using a local file.',
    sections: [
      { heading: 'Polish pass', icon: 'sparkle', steps: [
        { title: 'Fix rough edges', desc: 'Tune speed, camera zoom, and collision shapes.', detail: 'Small tuning makes a big difference.' },
        { title: 'Add simple feedback', desc: 'Confirm checkpoint reached with sound/text.', detail: 'Players need to know their action mattered.' }
      ]},
      { heading: 'Simple save', icon: 'tool', steps: [
        { title: 'Save a value', desc: 'Write a small JSON/file with best score/time.', code: cb('GDScript', `
func save_best_time(value: float) -> void:
    var file := FileAccess.open("user://save.json", FileAccess.WRITE)
    file.store_string(JSON.stringify({"best_time": value}))

func load_best_time() -> float:
    if not FileAccess.file_exists("user://save.json"):
        return 0.0
    var file := FileAccess.open("user://save.json", FileAccess.READ)
    var data = JSON.parse_string(file.get_as_text())
    return float(data.get("best_time", 0.0))
`) }
      ]}
    ],
    task: 'Polish three rough edges and save/load one value (like best lap/checkpoint time).',
    checkpoint: ['Game feels smoother after tuning.', 'Value saves and loads.', 'No errors when save file is missing.'],
    vocab: [
      { term: 'user://', def: 'Godot path for user-writable saved data.' },
      { term: 'JSON', def: 'A simple text format for structured data.' },
      { term: 'Polish', def: 'Small improvements that make the game feel better.' },
      { term: 'Performance', def: 'How smoothly the game runs.' }
    ],
    quiz: { question: 'Where should user save data go in Godot?', options: ['user://', 'res://', 'C://Windows'], answer: 0, explanation: 'user:// is the correct writable location for saves.' }
  },
  {
    id: 'g15', num: 15,
    title: 'Export, Test & Next Steps', short: 'Export & ship', time: '1 hr',
    prerequisite: 'Lesson 14 complete',
    outcome: 'An exported playable build and a short changelog.',
    summary: 'Export your game for desktop (and optionally mobile), test outside the editor, and plan your next improvements.',
    sections: [
      { heading: 'Test and fix', icon: 'test', steps: [
        { title: 'Playtest', desc: 'Do a 5-minute play session and note top 3 issues.', detail: 'Fix blockers first: controls, stuck spots, confusing UI.' },
        { title: 'Check release basics', desc: 'Confirm main scene, window size, and input all work.', detail: 'Test the exported build, not only the editor.' }
      ]},
      { heading: 'Export', icon: 'flag', steps: [
        { title: 'Install export templates', desc: 'Editor → Manage Export Templates → install templates for your Godot version.', detail: 'Templates are required for exports.' },
        { title: 'Add export preset', desc: 'Project → Export → add Windows/Linux/macOS or Android preset, then export.', detail: 'For Android you’ll need Android SDK setup; desktop is quickest first.' },
        { title: 'Write changelog', desc: 'List what you built and 3 next improvements.', code: cb('text', `
MINI CAR CITY (Godot) — v1.0
Built:
- Drivable car with steering
- Small city map
- HUD + minimap
- Checkpoints and wanted heat
- Touch controls / menu

Next:
- Traffic
- Better police AI
- More missions
`) }
      ]}
    ],
    task: 'Export a desktop build, run it outside Godot, and write a short changelog.',
    checkpoint: ['Export runs outside editor.', 'Main scene loads correctly.', 'Controls work in export.'],
    vocab: [
      { term: 'Export template', def: 'Platform files Godot uses to build your game.' },
      { term: 'Preset', def: 'Saved export settings for a target platform.' },
      { term: 'Build', def: 'A runnable version of your game.' },
      { term: 'Changelog', def: 'A list of what changed in a version.' }
    ],
    quiz: { question: 'What should you test before sharing your game?', options: ['The exported build outside the editor', 'Only the code font', 'Only the project folder name'], answer: 0, explanation: 'The exported build is what players will actually run.' }
  }
];


const courses = {
  unity: {
    id: 'unity', name: 'Unity', storageKey: 'gamedev-launchpad-progress-v2',
    sidebarTagline: 'A beginner-friendly 15-lesson Unity 6 path from zero to a playable game.',
    goal: 'Build and ship a playable Unity car game in 15 lessons.',
    heroEyebrow: 'Welcome to your learning hub',
    heroTitle: 'Build your first Unity game <span class="title-highlight">in 15 lessons</span>',
    heroLead: 'A practical, beginner-friendly path through Unity 6 and C#. Work at your own pace, build a small "Mini Car City" game, and finish with a playable build you can share. About 1–1.5 hours per lesson.',
    levelText: 'No game-engine experience required. You should be comfortable with files, folders, dragging and dropping, and editing text. We explain every line of C# as we go — if you have seen a variable or an <code>if</code> statement before, you are ahead.',
    levelMeta: '<p><strong>You will learn:</strong> Unity Editor, C# scripts, GameObjects and components, Rigidbody2D physics, Input System, cameras, UI, audio, and mobile export.</p><p><strong>You do not need:</strong> drawing skills, advanced maths, or prior Unity/C# experience.</p>',
    tags: ['Unity 6 + C#', '2D top-down', 'Car physics', 'Small city map', 'Mobile-ready'],
    lessons: unityLessons
  },
  godot: {
    id: 'godot', name: 'Godot', storageKey: 'gamedev-launchpad-progress-godot-v1',
    sidebarTagline: 'A beginner-friendly 15-lesson Godot 4 path from zero to a playable game.',
    goal: 'Build and ship a playable Godot car game in 15 lessons.',
    heroEyebrow: 'Godot course',
    heroTitle: 'Build your first Godot game <span class="title-highlight">in 15 lessons</span>',
    heroLead: 'A practical, beginner-friendly path through Godot 4 and GDScript. Work at your own pace, build a small "Mini Car City" game, and finish with a playable export you can share. About 1–1.5 hours per lesson.',
    levelText: 'No game-engine experience required. You should be comfortable with files, folders, dragging and dropping, and editing text. We explain each GDScript line as we go — if you have seen a variable or an <code>if</code> statement before, you are ahead.',
    levelMeta: '<p><strong>You will learn:</strong> Godot editor, scenes/nodes, GDScript, movement, TileMap, Camera2D, UI, signals, audio, touch controls, and exporting.</p><p><strong>You do not need:</strong> drawing skills, advanced maths, or prior Godot/GDScript experience.</p>',
    tags: ['Godot 4 + GDScript', '2D top-down', 'Car physics', 'Small city map', 'Mobile-ready'],
    lessons: godotLessons
  }
};

let activeCourseId = (function(){ try { return localStorage.getItem(COURSE_KEY) === 'godot' ? 'godot' : 'unity'; } catch(e){ return 'unity'; } })();
function getCourse(){ return courses[activeCourseId]; }
function getLessons(){ return getCourse().lessons; }
let lessons = getLessons();

/* ----------------------------- State ----------------------------------- */

let progress = loadProgress();
let activeView = 'dashboard';
let activeLessonId = lessons[0].id;
const quizSelections = {};
let toastTimer = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem(getCourse().storageKey);
    if (!raw) return { completed: [], quizCorrect: [] };
    const parsed = JSON.parse(raw);
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      quizCorrect: Array.isArray(parsed.quizCorrect) ? parsed.quizCorrect : []
    };
  } catch (e) {
    return { completed: [], quizCorrect: [] };
  }
}

function saveProgress() {
  try { localStorage.setItem(getCourse().storageKey, JSON.stringify(progress)); } catch (e) { /* storage may be unavailable */ }
}

/* --------------------------- Utilities --------------------------------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function stepCount(lesson) {
  return lesson.sections.reduce((sum, section) => sum + section.steps.length, 0);
}

function isCompleted(id) { return progress.completed.includes(id); }
function completedCount() { return lessons.filter(l => isCompleted(l.id)).length; }

function showToast(message) {
  const toast = $('#toast');
  toast.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + escapeHtml(message) + '</span>';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function nextLesson() { return lessons.find(l => !isCompleted(l.id)) || null; }

const sectionIcons = {
  compass: '→', tool: '⚙', layout: '▦', code: '{}', tune: '⌁',
  layers: '▤', grid: '▦', image: '▧', physics: '●', camera: '◎',
  frame: '▢', ui: '▥', map: '◫', audio: '♪', sparkle: '✦',
  touch: '☝', collision: '✕', test: '✓', flag: '⚑'
};

/* --------------------------- Rendering --------------------------------- */

function renderAll() {
  renderProgress();
  renderDashboard();
  renderCurriculum();
  renderLessonDetail();
}

function renderProgress() {
  const count = completedCount();
  const total = lessons.length;
  const pct = Math.round((count / total) * 100);
  $('#sidebarProgressValue').textContent = pct + '%';
  $('#sidebarProgressFill').style.width = pct + '%';
  $('#sidebarProgressBar').setAttribute('aria-valuenow', String(pct));
  $('#sidebarProgressNote').textContent = count + ' of ' + total + ' lessons complete';
  $('#mobileProgressPill').textContent = pct + '%';
  $('#curriculumProgressValue').textContent = count + '/' + total;
  $('#statCompleted').textContent = count + ' / ' + total;
  $('#statLevel').textContent = courseLevel.label;

  const remainingMinutes = lessons.reduce((sum, l) => {
    if (isCompleted(l.id)) return sum;
    const hr = l.time.match(/(\d+(?:\.\d+)?)\s*hr/);
    if (hr) return sum + Math.round(parseFloat(hr[1]) * 60);
    const min = l.time.match(/(\d+)\s*min/);
    return sum + (min ? parseInt(min[1], 10) : 0);
  }, 0);
  $('#statTime').textContent = remainingMinutes === 0
    ? 'Done!'
    : (remainingMinutes >= 60 ? '~' + (Math.round(remainingMinutes / 60 * 10) / 10) + ' hrs' : '~' + remainingMinutes + ' min');
}

function renderDashboard() {
  const next = nextLesson();
  const total = lessons.length;

  if (!next) {
    $('#nextLessonTitle').textContent = 'All ' + total + ' lessons complete!';
    $('#nextLessonDesc').textContent = 'You built and shipped Mini Car City. Revisit any lesson to review, or start extending your game with traffic, more missions and new districts.';
    $('#nextLessonBadge').textContent = 'Finished';
    $('#nextLessonTime').textContent = 'Nice work';
    $('#nextLessonSteps').textContent = total + ' lessons';
    $('#continueLearningLabel').textContent = 'Review the curriculum';
    $('#continueLearningBtn').onclick = () => switchView('curriculum');
  } else {
    $('#nextLessonTitle').textContent = 'Lesson ' + next.num + ': ' + next.title;
    $('#nextLessonDesc').textContent = next.summary;
    $('#nextLessonBadge').textContent = completedCount() === 0 ? 'Start here' : 'Up next';
    $('#nextLessonTime').textContent = next.time;
    $('#nextLessonSteps').textContent = stepCount(next) + ' steps';
    $('#continueLearningLabel').textContent = completedCount() === 0 ? 'Start learning' : 'Continue learning';
    $('#continueLearningBtn').onclick = () => {
      activeLessonId = next.id;
      renderCurriculum();
      renderLessonDetail();
      switchView('curriculum');
    };
  }

  const roadmap = $('#roadmapList');
  roadmap.innerHTML = lessons.map(l => {
    const done = isCompleted(l.id);
    const isNext = next && l.id === next.id;
    const stateCls = done ? 'done' : (isNext ? 'current' : '');
    const mark = done
      ? '<span class="roadmap-check" aria-label="Complete"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
      : (isNext ? '<span class="roadmap-check" aria-label="Up next"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5L19 12L8 19V5Z"/></svg></span>' : '');
    return '<li class="roadmap-item ' + stateCls + '">' +
      '<button class="roadmap-link" type="button" data-roadmap-lesson="' + l.id + '">' +
        '<span class="roadmap-day">' + (done ? '✓' : l.num) + '</span>' +
        '<span class="roadmap-copy"><span class="roadmap-title">' + escapeHtml(l.title) + '</span><span class="roadmap-sub">' + escapeHtml(l.short) + ' · ' + escapeHtml(l.time) + '</span></span>' +
        mark +
      '</button></li>';
  }).join('');

  $$('[data-roadmap-lesson]', roadmap).forEach(btn => {
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.roadmapLesson;
      renderCurriculum();
      renderLessonDetail();
      switchView('curriculum');
    });
  });
}

function renderCurriculum() {
  const list = $('#lessonList');
  list.innerHTML = lessons.map(l => {
    const done = isCompleted(l.id);
    const active = l.id === activeLessonId;
    return '<li class="lesson-list-item ' + (done ? 'done' : '') + '">' +
      '<button class="lesson-btn ' + (active ? 'active' : '') + '" data-lesson-id="' + l.id + '" type="button" aria-current="' + (active ? 'true' : 'false') + '">' +
        '<span class="lesson-num">' + (done ? '✓' : l.num) + '</span>' +
        '<span class="lesson-list-copy"><span class="lesson-list-name">' + l.num + '. ' + escapeHtml(l.short) + '</span><span class="lesson-list-time">' + escapeHtml(l.time) + (done ? ' · Done' : '') + '</span></span>' +
        (done ? '<span class="lesson-check-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : '<span class="lesson-status" aria-hidden="true"></span>') +
      '</button></li>';
  }).join('');

  $$('.lesson-btn', list).forEach(btn => {
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.lessonId;
      renderCurriculum();
      renderLessonDetail();
      switchView('curriculum');
      if (window.innerWidth <= 860) {
        const detail = $('#lessonDetail');
        if (detail) detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function renderStep(step) {
  let html = '<li class="lesson-step">';
  html += '<p class="lesson-step-title">' + escapeHtml(step.title) + '</p>';
  html += '<p class="lesson-step-desc">' + escapeHtml(step.desc) + '</p>';
  if (step.detail) html += '<p class="step-detail">' + escapeHtml(step.detail) + '</p>';
  if (step.code) {
    html += '<div class="code-block"><span class="code-label">' + escapeHtml(step.code.lang) + '</span><pre><code>' + escapeHtml(step.code.body) + '</code></pre></div>';
  }
  if (step.note) html += '<p class="step-note">' + escapeHtml(step.note) + '</p>';
  return html + '</li>';
}

function buildQuizHtml(lesson) {
  const selected = quizSelections[lesson.id];
  const correctIndex = lesson.quiz.answer;
  let feedback = '';
  let feedbackClass = '';

  if (selected !== undefined) {
    if (selected === correctIndex) {
      feedback = 'Correct. ' + lesson.quiz.explanation;
      feedbackClass = 'correct';
    } else {
      feedback = 'Not quite. ' + lesson.quiz.explanation;
      feedbackClass = 'wrong';
    }
  }

  const options = lesson.quiz.options.map((opt, i) => {
    let cls = 'quiz-option';
    if (selected !== undefined) {
      if (i === correctIndex) cls += ' correct';
      if (i === selected && selected !== correctIndex) cls += ' wrong';
    }
    return '<label class="' + cls + '"><input type="radio" name="quiz-' + lesson.id + '" value="' + i + '" ' + (selected === i ? 'checked' : '') + '><span>' + escapeHtml(opt) + '</span></label>';
  }).join('');

  return '<div class="quiz-box"><p class="quiz-question">' + escapeHtml(lesson.quiz.question) + '</p>' +
    '<div class="quiz-options">' + options + '</div>' +
    '<p class="quiz-feedback ' + feedbackClass + '" id="quizFeedback">' + escapeHtml(feedback) + '</p></div>';
}

function renderLessonDetail() {
  const lesson = lessons.find(l => l.id === activeLessonId) || lessons[0];
  const done = isCompleted(lesson.id);
  const idx = lessons.findIndex(l => l.id === lesson.id);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];

  const sectionsHtml = lesson.sections.map(sec => {
    const icon = sectionIcons[sec.icon] || '•';
    const stepsHtml = sec.steps.map(renderStep).join('');
    return '<div class="lesson-section"><h3 class="lesson-section-title"><span class="lesson-section-icon" aria-hidden="true">' + icon + '</span>' + escapeHtml(sec.heading) + '</h3><ol class="lesson-steps">' + stepsHtml + '</ol></div>';
  }).join('');

  const checkpointHtml = '<div class="lesson-section"><div class="checkpoint-box">' +
    '<p class="checkpoint-label">✓ Done when you can check every box</p><ul class="checkpoint-list">' +
    lesson.checkpoint.map(item => '<li>' + escapeHtml(item) + '</li>').join('') +
    '</ul></div></div>';

  const vocabHtml = '<div class="lesson-section"><h3 class="lesson-section-title"><span class="lesson-section-icon" aria-hidden="true">§</span> Words used in this lesson</h3>' +
    '<div class="vocab-grid">' + lesson.vocab.map(v => '<div class="vocab-item"><p class="vocab-term">' + escapeHtml(v.term) + '</p><p class="vocab-def">' + escapeHtml(v.def) + '</p></div>').join('') + '</div></div>';

  const prevBtn = prev ? '<button class="btn-secondary" type="button" data-nav-lesson="' + prev.id + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg> Previous</button>' : '';
  const nextBtn = next ? '<button class="btn-secondary" type="button" data-nav-lesson="' + next.id + '">Next <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '';

  $('#lessonDetail').innerHTML =
    '<div class="lesson-detail-header">' +
      '<div class="lesson-detail-top"><div>' +
        '<p class="eyebrow">Lesson ' + lesson.num + ' of ' + lessons.length + (done ? ' · Completed' : '') + '</p>' +
        '<h2 class="lesson-detail-title">' + escapeHtml(lesson.title) + '</h2>' +
        '<p class="lesson-detail-summary">' + escapeHtml(lesson.summary) + '</p>' +
      '</div>' + (done ? '<span class="badge badge-green">Done</span>' : '') + '</div>' +
      '<div class="lesson-detail-meta">' +
        '<span class="meta-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/><path d="M12 7V12L15 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' + escapeHtml(lesson.time) + '</span>' +
        '<span class="meta-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7H20M7 12H17M10 17H14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' + stepCount(lesson) + ' steps</span>' +
      '</div>' +
      '<div class="lesson-chip-row">' +
        '<span class="lesson-chip">Level <strong>' + escapeHtml(courseLevel.label) + '</strong></span>' +
        '<span class="lesson-chip">Before this <strong>' + escapeHtml(lesson.prerequisite) + '</strong></span>' +
        '<span class="lesson-chip">Finish with <strong>' + escapeHtml(lesson.outcome) + '</strong></span>' +
      '</div>' +
    '</div>' +
    sectionsHtml +
    '<div class="lesson-section"><div class="task-box"><p class="task-label">◆ Your task</p><p class="task-text">' + escapeHtml(lesson.task) + '</p></div></div>' +
    checkpointHtml +
    vocabHtml +
    '<div class="lesson-section"><h3 class="lesson-section-title"><span class="lesson-section-icon" aria-hidden="true">?</span> Quick knowledge check</h3>' + buildQuizHtml(lesson) + '</div>' +
    '<div class="lesson-footer">' +
      '<p class="lesson-progress-note">' + (done ? 'This lesson is complete. You can still review it anytime.' : 'Finish the task and checkpoints, then mark the lesson complete.') + '</p>' +
      '<div class="lesson-footer-right">' + prevBtn +
        '<button class="btn-complete ' + (done ? 'completed' : '') + '" type="button" id="completeLessonBtn">' +
          (done ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Completed' : 'Mark lesson complete') +
        '</button>' + nextBtn +
      '</div>' +
    '</div>';

  $$('input[name="quiz-' + lesson.id + '"]', $('#lessonDetail')).forEach(radio => {
    radio.addEventListener('change', e => {
      quizSelections[lesson.id] = parseInt(e.target.value, 10);
      if (quizSelections[lesson.id] === lesson.quiz.answer && !progress.quizCorrect.includes(lesson.id)) {
        progress.quizCorrect.push(lesson.id);
        saveProgress();
      }
      renderLessonDetail();
    });
  });

  $('#completeLessonBtn').addEventListener('click', () => {
    if (!isCompleted(lesson.id)) {
      progress.completed.push(lesson.id);
      saveProgress();
      const upcoming = nextLesson();
      showToast('Lesson ' + lesson.num + ' complete! ' + (upcoming ? 'Next: Lesson ' + upcoming.num + ' — ' + upcoming.short + '.' : 'Course finished.'));
    } else {
      progress.completed = progress.completed.filter(id => id !== lesson.id);
      saveProgress();
      showToast('Lesson marked incomplete. You can restore it anytime.');
    }
    renderAll();
  });

  $$('[data-nav-lesson]', $('#lessonDetail')).forEach(btn => {
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.navLesson;
      renderCurriculum();
      renderLessonDetail();
      $('#lessonDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ---------------------------- Navigation ------------------------------- */

function setSidebarCollapsed(collapsed) {
  const app = document.querySelector('.app');
  const btn = $('#sidebarCollapseBtn');
  app.classList.toggle('sidebar-collapsed', collapsed);
  if (btn) {
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    btn.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  }
  try { localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0'); } catch (e) { /* ignore */ }
}

function initSidebarCollapsed() {
  let collapsed = false;
  try { collapsed = localStorage.getItem(SIDEBAR_KEY) === '1'; } catch (e) { collapsed = false; }
  setSidebarCollapsed(collapsed);
}

function setLessonsPanelOpen(open) {
  const panel = $('#sidebarLessons');
  const btn = $('#sidebarLessonsToggle');
  if (panel) panel.classList.toggle('open', open);
  if (btn) {
    btn.setAttribute('aria-expanded', String(open));
    btn.title = open ? 'Hide lessons list' : 'Show lessons list';
  }
  try { localStorage.setItem(LESSONS_PANEL_KEY, open ? '1' : '0'); } catch (e) { /* ignore */ }
}

function initLessonsPanel() {
  let open = true;
  try {
    const stored = localStorage.getItem(LESSONS_PANEL_KEY);
    if (stored === '0') open = false;
    if (stored === '1') open = true;
  } catch (e) { open = true; }
  setLessonsPanelOpen(open);
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.setAttribute('aria-checked', String(dark));
    btn.classList.toggle('on', dark);
    btn.title = dark ? 'Turn dark mode off' : 'Turn dark mode on';
  }
  const m = document.getElementById('mobileThemeToggleBtn');
  if (m) {
    m.setAttribute('aria-pressed', String(dark));
    m.textContent = dark ? '☀️' : '🌙';
    m.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
}
function initTheme() {
  let theme = 'light';
  try { theme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) {}
  applyTheme(theme);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  applyTheme(next);
}

function applyCourseToUI() {
  const c = getCourse();
  const set = (id, html, prop='innerHTML') => { const el = document.getElementById(id); if (el) el[prop] = html; };
  set('sidebarTagline', c.sidebarTagline, 'textContent');
  set('goalText', c.goal, 'textContent');
  set('heroEyebrow', c.heroEyebrow, 'textContent');
  set('heroTitle', c.heroTitle);
  set('heroLead', c.heroLead, 'textContent');
  set('levelStripText', c.levelText);
  set('levelStripMeta', c.levelMeta);
  const tags = document.getElementById('projectTags');
  if (tags) tags.innerHTML = c.tags.map(t => '<span class="tag">' + escapeHtml(t) + '</span>').join('');
  document.querySelectorAll('[data-course]').forEach(btn => btn.classList.toggle('active', btn.dataset.course === activeCourseId));
  document.title = c.id === 'godot' ? 'GameDev Launchpad — Learn Godot in 15 Lessons' : 'GameDev Launchpad — Learn Unity Game Development in 15 Lessons';
  // resources/glossary basic swap
  const tools = document.getElementById('resourceTools');
  const links = document.getElementById('resourceLinks');
  const gloss = document.getElementById('glossaryGrid');
  if (c.id === 'godot') {
    if (tools) tools.innerHTML = `
      <a class="resource-card" href="https://godotengine.org/download" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="9" r="2.5" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="9" r="2.5" stroke="currentColor" stroke-width="1.6"/><path d="M6 14C6 12.3431 7.34315 11 9 11H15C16.6569 11 18 12.3431 18 14V16C18 17.1046 17.1046 18 16 18H8C6.89543 18 6 17.1046 6 16V14Z" stroke="currentColor" stroke-width="1.6"/></svg></div><span class="resource-badge">Engine</span></div><h3 class="resource-card-title">Godot 4</h3><p class="resource-card-desc">Free, lightweight engine used in this course. Download the standard build for GDScript.</p><span class="resource-link-label">godotengine.org</span></a>
      <a class="resource-card" href="https://www.kenney.nl/assets" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="15" width="8" height="4" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="15" width="8" height="4" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg></div><span class="resource-badge">Art</span></div><h3 class="resource-card-title">Kenney Assets</h3><p class="resource-card-desc">Free game assets (sprites, tiles, UI, audio). Great for prototyping.</p><span class="resource-link-label">kenney.nl</span></a>
      <a class="resource-card" href="https://docs.godotengine.org/en/stable/" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 4H17C18.1046 4 19 4.89543 19 6V20H7C5.89543 20 5 19.1046 5 18V6C5 4.89543 5.89543 4 7 4Z" stroke="currentColor" stroke-width="1.6"/><path d="M9 8H15M9 12H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><span class="resource-badge">Docs</span></div><h3 class="resource-card-title">Godot Docs</h3><p class="resource-card-desc">Official manual and tutorials. The best reference when you get stuck.</p><span class="resource-link-label">docs.godotengine.org</span></a>`;
    if (links) links.innerHTML = `
      <a class="resource-list-item" href="https://docs.godotengine.org/en/stable/getting_started/introduction/index.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Godot: Getting Started</p><p class="resource-list-desc">Official intro to editor, scenes, nodes, and scripting.</p></div></a>
      <a class="resource-list-item" href="https://docs.godotengine.org/en/stable/tutorials/2d/2d_movement.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Godot: 2D Movement</p><p class="resource-list-desc">Movement patterns useful for your car controller.</p></div></a>
      <a class="resource-list-item" href="https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Godot: Your First 2D Game</p><p class="resource-list-desc">A full official tutorial to reinforce this course.</p></div></a>
      <a class="resource-list-item" href="https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">GDScript Basics</p><p class="resource-list-desc">Language reference for variables, functions, signals, and classes.</p></div></a>`;
    if (gloss) gloss.innerHTML = `
      <div class="glossary-item"><p class="glossary-term">Node</p><p class="glossary-def">A building block with a specific job (sprite, collision, sound).</p></div>
      <div class="glossary-item"><p class="glossary-term">Scene</p><p class="glossary-def">A reusable tree of nodes saved as a .tscn file.</p></div>
      <div class="glossary-item"><p class="glossary-term">GDScript</p><p class="glossary-def">Godot's built-in scripting language.</p></div>
      <div class="glossary-item"><p class="glossary-term">CharacterBody2D</p><p class="glossary-def">A 2D physics body moved by code with <code>move_and_slide()</code>.</p></div>
      <div class="glossary-item"><p class="glossary-term">Signal</p><p class="glossary-def">A message emitted when an event happens; connect it to run code.</p></div>
      <div class="glossary-item"><p class="glossary-term">TileMap</p><p class="glossary-def">A node for painting grid-based maps from tiles.</p></div>
      <div class="glossary-item"><p class="glossary-term">CanvasLayer</p><p class="glossary-def">Draws UI separately from the moving camera.</p></div>
      <div class="glossary-item"><p class="glossary-term">Input Map</p><p class="glossary-def">Named actions mapped to keys/buttons/touch.</p></div>
      <div class="glossary-item"><p class="glossary-term">delta</p><p class="glossary-def">Time since last frame; use for smooth movement.</p></div>
      <div class="glossary-item"><p class="glossary-term">Export template</p><p class="glossary-def">Platform files needed to build/export your game.</p></div>`;
  } else {
    // restore Unity defaults by reloading the page's original content is not easy; set explicitly
    if (tools) tools.innerHTML = `
      <a class="resource-card" href="https://unity.com/download" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 4L20 9V16L12 21L4 16V9L12 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 9L16 11.5V15L12 17.5L8 15V11.5L12 9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></div><span class="resource-badge">Engine</span></div><h3 class="resource-card-title">Unity 6 LTS</h3><p class="resource-card-desc">The engine used in this course. Install it through Unity Hub with the 2D Core template.</p><span class="resource-link-label">unity.com/download</span></a>
      <a class="resource-card" href="https://www.kenney.nl/assets" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="5" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="15" width="8" height="4" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="13" y="15" width="8" height="4" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg></div><span class="resource-badge">Art</span></div><h3 class="resource-card-title">Kenney Assets</h3><p class="resource-card-desc">High-quality free game assets (sprites, tiles, UI, audio). Great for prototyping.</p><span class="resource-link-label">kenney.nl</span></a>
      <a class="resource-card" href="https://learn.unity.com/" target="_blank" rel="noopener noreferrer"><div class="resource-card-top"><div class="resource-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 4H17C18.1046 4 19 4.89543 19 6V20H7C5.89543 20 5 19.1046 5 18V6C5 4.89543 5.89543 4 7 4Z" stroke="currentColor" stroke-width="1.6"/><path d="M9 8H15M9 12H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><span class="resource-badge">Course</span></div><h3 class="resource-card-title">Unity Learn</h3><p class="resource-card-desc">Free official tutorials. Use "Unity Essentials" and "Create with Code" for extra practice.</p><span class="resource-link-label">learn.unity.com</span></a>`;
    if (links) links.innerHTML = `
      <a class="resource-list-item" href="https://docs.unity3d.com/Manual/index.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Unity Manual</p><p class="resource-list-desc">Official explanations of scenes, GameObjects, components, physics, and the Editor.</p></div></a>
      <a class="resource-list-item" href="https://docs.unity3d.com/ScriptReference/index.html" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Unity Scripting API</p><p class="resource-list-desc">Look up C# classes/methods like Rigidbody2D and Input.</p></div></a>
      <a class="resource-list-item" href="https://docs.unity3d.com/Packages/com.unity.inputsystem@latest" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Unity Input System</p><p class="resource-list-desc">Reference for keyboard, touch, and controller input.</p></div></a>
      <a class="resource-list-item" href="https://www.gamedeveloper.com/design" target="_blank" rel="noopener noreferrer"><div class="resource-list-body"><p class="resource-list-title">Game Developer: Design Articles</p><p class="resource-list-desc">Practical articles on game design, scope, and polish.</p></div></a>`;
    if (gloss) gloss.innerHTML = `
      <div class="glossary-item"><p class="glossary-term">Unity Editor</p><p class="glossary-def">The visual tool where you build scenes and press Play.</p></div>
      <div class="glossary-item"><p class="glossary-term">Scene</p><p class="glossary-def">One level or screen in Unity.</p></div>
      <div class="glossary-item"><p class="glossary-term">GameObject</p><p class="glossary-def">An object in a scene; components give it behaviour.</p></div>
      <div class="glossary-item"><p class="glossary-term">Component</p><p class="glossary-def">A reusable piece of functionality attached to a GameObject.</p></div>
      <div class="glossary-item"><p class="glossary-term">Prefab</p><p class="glossary-def">A saved GameObject template that updates all instances.</p></div>
      <div class="glossary-item"><p class="glossary-term">Rigidbody2D</p><p class="glossary-def">The 2D physics component for movement and forces.</p></div>
      <div class="glossary-item"><p class="glossary-term">Collider2D</p><p class="glossary-def">An invisible shape that defines collision boundaries.</p></div>
      <div class="glossary-item"><p class="glossary-term">FixedUpdate</p><p class="glossary-def">Unity method for physics code running on a fixed timestep.</p></div>
      <div class="glossary-item"><p class="glossary-term">Input System</p><p class="glossary-def">Unity package for keyboard, touch, and controller input.</p></div>
      <div class="glossary-item"><p class="glossary-term">Delta time</p><p class="glossary-def"><code>Time.deltaTime</code> is seconds since the last frame.</p></div>`;
  }
}

function switchCourse(courseId) {
  if (!courses[courseId]) return;
  activeCourseId = courseId;
  try { localStorage.setItem(COURSE_KEY, activeCourseId); } catch (e) {}
  lessons = getLessons();
  progress = loadProgress();
  Object.keys(quizSelections).forEach(k => delete quizSelections[k]);
  activeLessonId = (nextLesson() || lessons[0]).id;
  applyCourseToUI();
  renderAll();
  showToast('Switched to ' + getCourse().name + ' course.');
}

function switchView(view) {
  activeView = view;
  $$('.view').forEach(v => v.classList.add('hidden'));
  $('#view-' + view).classList.remove('hidden');
  $$('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view));
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSidebar() {
  $('#sidebar').classList.add('open');
  $('#sidebarOverlay').classList.add('show');
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'true');
}

function closeSidebar() {
  $('#sidebar').classList.remove('open');
  $('#sidebarOverlay').classList.remove('show');
  $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
}

/* ------------------------------ Init ----------------------------------- */

function init() {
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);

  initTheme();
  initSidebarCollapsed();
  initLessonsPanel();
  applyCourseToUI();
  document.querySelectorAll('[data-course]').forEach(btn => btn.addEventListener('click', () => switchCourse(btn.dataset.course)));
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  const mobileThemeBtn = document.getElementById('mobileThemeToggleBtn');
  if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', toggleTheme);
  $$('.nav-item').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));
  $('#mobileMenuBtn').addEventListener('click', () => {
    if ($('#sidebar').classList.contains('open')) closeSidebar(); else openSidebar();
  });
  $('#sidebarOverlay').addEventListener('click', closeSidebar);
  const collapseBtn = $('#sidebarCollapseBtn');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      const collapsed = document.querySelector('.app').classList.contains('sidebar-collapsed');
      setSidebarCollapsed(!collapsed);
    });
  }
  const lessonsToggle = $('#sidebarLessonsToggle');
  if (lessonsToggle) {
    lessonsToggle.addEventListener('click', () => {
      const panel = $('#sidebarLessons');
      const open = panel && panel.classList.contains('open');
      setLessonsPanelOpen(!open);
    });
  }

  $('#resetProgressBtn').addEventListener('click', () => {
    if (window.confirm('Reset all lesson progress? This cannot be undone.')) {
      progress = { completed: [], quizCorrect: [] };
      Object.keys(quizSelections).forEach(k => delete quizSelections[k]);
      saveProgress();
      renderAll();
      showToast('Progress reset. Fresh start!');
    }
  });

  const next = nextLesson();
  if (next) activeLessonId = next.id;
  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
