'use strict';
const calmActivities = [
  {
    title: 'Find the Sunflower',
    group: 'Focus',
    mode: 'find',
    skill: 'Look for one meaningful target among a few choices.',
    invite: 'Can you find the flower that matches?',
    tip: 'Keep the model visible. Name or point to it first. Fewer choices are available; no speed or stillness is measured.',
    away: 'Find a familiar object together in a small, uncluttered space.'
  },
  {
    title: 'Leaf Friends',
    group: 'Focus',
    mode: 'match',
    skill: 'Attend to shape while other features vary.',
    invite: 'Find the leaf with the same shape.',
    tip: 'Show the two shapes first. Help compare their edges. This practises a specific visual task, not general concentration or reading ability.',
    away: 'Compare two large leaves or pictures, without needing to touch them.'
  },
  {
    title: 'One Clue at a Time',
    group: 'Focus',
    mode: 'clue',
    skill: 'Use a single relevant feature to make a choice.',
    invite: 'Find the picture that matches our clue.',
    tip: 'Model the current feature. Repeat the instruction naturally; colour-dependent tasks can be skipped.',
    away: 'Choose an object using one clue, such as its shape.'
  },
  {
    title: 'A New Garden Rule',
    group: 'Focus',
    mode: 'rule',
    skill: 'Explore changing which feature matters, with explicit help.',
    invite: 'A new clue! Let’s try it together.',
    tip: 'The rule changes only after you choose to continue. Explain and demonstrate it each time. Difficulty may reflect language, vision, or input access.',
    away: 'Sort two kinds of toys, then explicitly model a different way to group them.'
  },
  {
    title: 'Follow the Firefly',
    group: 'Focus',
    mode: 'path',
    skill: 'Follow a short visible sequence at your own pace.',
    invite: 'Help the firefly visit its three little homes.',
    tip: 'Choose each numbered home in order. These are position markers, not a reading test. The current home is highlighted. No tracking speed or precise dragging is needed.',
    away: 'Use three large cards to show a short play routine.'
  },
  {
    title: 'A Slow Little Look',
    group: 'Focus',
    mode: 'notice',
    skill: 'Look closely at one chosen picture and match three close-up details to it.',
    invite: 'Choose a picture to look at closely.',
    tip: 'An adult can describe a detail and wait. Pointing, signing, AAC, or simply exploring together all count as participation.',
    away: 'Notice one detail in a real object or shared picture book.'
  },
  {
    title: 'Choose My Pause',
    group: 'Relax',
    mode: 'comfort',
    skill: 'Communicate a preferred way to take a break.',
    invite: 'What would feel comfortable right now?',
    tip: 'Follow the child’s preference. Quiet, movement, company, and less input help different children. Calm is not a compliance requirement.',
    away: 'Keep the chosen break option available during everyday activities.'
  },
  {
    title: 'Here Around Me',
    group: 'Relax',
    mode: 'ground',
    skill:
      'Play I spy: find an everyday object in a room picture from its name or what it is for, then notice real ones nearby.',
    invite: 'I spy with my little eye… Find it in our room, then put it in the basket.',
    tip: 'Keep eyes open if preferred. The child can name, point to, or use AAC for an object in the room. Touch and sound are optional; do not require a sensory experience.',
    away: 'Notice a familiar object nearby, then choose whether to continue or stop.'
  },
  {
    title: 'Flower Breathing',
    group: 'Relax',
    mode: 'breath',
    skill: 'Explore a comfortable ordinary breath, or simply watch a flower.',
    invite: 'Watch the flower, or take one easy breath in your own time.',
    tip: 'No deep breaths, breath holding, fixed pace, or repeated forced breathing. Use the controls whenever comfortable. Skip breath focus if unpleasant, dizzy, or distressing.',
    away: 'If the child likes it, pause for an ordinary comfortable breath. Watching a still picture is an equal alternative.'
  },
  {
    title: 'Soft Little Hands',
    group: 'Relax',
    mode: 'hands',
    skill: 'Explore an optional small movement and comfortable rest.',
    invite: 'Let your hands rest. Open them gently if you like, then rest again.',
    tip: 'No squeezing, forced stretching, or touching by an adult without consent. Imagine the movement or watch instead if moving is uncomfortable.',
    away: 'Find a comfortable hand resting place with the child’s usual support.'
  },
  {
    title: 'Mountain, Your Way',
    group: 'Move',
    mode: 'pose',
    pose: 'mountain',
    skill: 'Explore a comfortable upright resting position.',
    invite: 'Sit comfortably, or stand with your usual support. Let your arms rest.',
    seated: 'Stay in your usual supported seat. Rest your arms and look ahead comfortably.',
    standing:
      'Stand only if this is already comfortable and safe, with your usual support. Keep both feet down.',
    tip: 'This is a yoga-inspired invitation, not posture correction. There is no need to hold still, straighten fully, or copy the picture exactly.',
    away: 'Find a comfortable starting position before a favourite activity.'
  },
  {
    title: 'Reach for the Sky',
    group: 'Move',
    mode: 'pose',
    pose: 'reach',
    skill: 'Explore a small optional upward reach.',
    invite: 'Let one or both hands float up, only as far as comfortable. Bring them back to rest.',
    seated: 'Keep your usual seated support. Lift a hand a little, or imagine a reach.',
    standing: 'Keep both feet down with usual support. Lift one or both hands only within an easy range.',
    tip: 'Shoulders need not rise overhead. Do not arch the back, strain, or stretch farther to match the drawing.',
    away: 'Try one comfortable little reach during a play break, or choose to watch.'
  },
  {
    title: 'Shoulder Clouds',
    group: 'Move',
    mode: 'pose',
    pose: 'shoulders',
    skill: 'Explore an optional small shoulder movement.',
    invite: 'Let your shoulders make a tiny comfortable circle, then rest.',
    seated: 'Stay supported and try a very small shoulder movement, or just watch.',
    standing: 'Use your usual support with both feet down. A small movement is enough.',
    tip: 'No neck circles or forced range. Stop if there is pain, discomfort, or fatigue.',
    away: 'Choose rest instead whenever that feels better.'
  },
  {
    title: 'Butterfly Wings',
    group: 'Move',
    mode: 'pose',
    pose: 'wings',
    skill: 'Explore gently opening and returning the arms.',
    invite: 'Let your elbows float a little apart, like small wings. Return to rest.',
    seated: 'Rest comfortably in your seat. Move a hand or elbow a little if you like.',
    standing: 'Use usual support. Keep the movement low and easy; one arm is fine.',
    tip: 'This is an arm movement, not a floor butterfly stretch. Do not pull limbs or push through stiffness.',
    away: 'Imagine butterfly wings together; movement is optional.'
  },
  {
    title: 'Seated Cat',
    group: 'Move',
    mode: 'pose',
    pose: 'cat',
    skill: 'Explore a small optional change in upper-back position.',
    invite: 'In your supported seat, soften your upper back a little, then return to comfortable rest.',
    seated: 'Keep your usual support and hands resting. A very small movement or watching is enough.',
    standing: 'This activity stays seated. Choose your usual supported seat or watch the picture.',
    tip: 'No deep rounding, backbend, neck drop, floor transfer, or movement beyond the child’s usual comfortable range. Skip if trunk movement is unsuitable.',
    away: 'Ask the child whether rest or a familiar permitted movement feels comfortable.'
  },
  {
    title: 'A Little Sunshine',
    group: 'Move',
    mode: 'pose',
    pose: 'sunshine',
    skill: 'Explore a tiny optional sideways reach.',
    invite: 'Let one hand move a little to the side, then return. Try the other only if comfortable.',
    seated: 'Remain supported. Keep the movement in your arm if leaning would be uncomfortable.',
    standing: 'Keep both feet down and usual support. A small arm reach is enough; no leaning is required.',
    tip: 'No deep side bend, overhead stretch, or loss of seated support. Watching is equally welcome.',
    away: 'Choose a small permitted arm movement, or imagine reaching toward sunshine.'
  },
  {
    title: 'Tree with Roots',
    group: 'Move',
    mode: 'pose',
    pose: 'tree',
    skill: 'Explore a supported tree shape without a balance challenge.',
    invite:
      'Imagine you are a tree with steady roots. Both feet stay down. Choose any comfortable arm shape.',
    seated: 'Your usual supported seat can be the tree’s roots. Hands may rest or open a little.',
    standing: 'Keep both feet on the ground with your usual support. Do not balance on one leg.',
    tip: 'This is an adapted tree image, not a single-leg yoga pose. Do not remove supports or practise balance from the screen.',
    away: 'Look at a real tree or picture and choose a comfortable way to represent it.'
  },
  {
    title: 'A Gentle Star',
    group: 'Move',
    mode: 'pose',
    pose: 'star',
    skill: 'Explore a comfortable open arm shape and return to rest.',
    invite: 'Make a little star with your hands, if you like. Let them return to rest.',
    seated: 'Keep your normal support. Open one or both arms a little, or picture a star.',
    standing: 'Keep both feet comfortably placed with usual support. There is no wide stance to copy.',
    tip: 'No maximum stretch, fixed hold, or repetition target. The picture is an idea, not a standard to meet.',
    away: 'Draw or point to a star if you prefer not to move.'
  },
  {
    title: 'My Quiet Nest',
    group: 'Relax',
    mode: 'rest',
    skill: 'Choose a comfortable rest with control over when to finish.',
    invite: 'Find a comfortable resting place. Eyes open or closed—your choice. Finish whenever you like.',
    tip: 'Use a familiar supported seat or usual safe resting position. No floor transfer, lying down, silence, or closed eyes is required. Quiet stillness may not suit every child.',
    away: 'Make a break space that fits the child’s sensory preferences, with their communication support nearby.'
  },
  {
    title: 'My Little Routine',
    group: 'Together',
    mode: 'routine',
    skill: 'Choose a personal mix of focus, movement or watching, and a pause.',
    invite: 'Build a little routine that feels right for you. You can change your mind.',
    tip: 'These are choices, not prerequisites or a behaviour reward. Skip any part. A brief shared activity can be enough.',
    away: 'Try the chosen routine away from the screen. Adjust it based on what the child communicates.'
  }
];
