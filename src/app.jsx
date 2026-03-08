import { useState, useEffect, useRef, useCallback } from "react";

/* ================================================================
   100 DAYS TO PHYSICAL MASTERY
   Dr. Damir Simunac, DC | Active Health Spine & Sport
   ================================================================ */

// ==================== STRIPE PAYMENT LINKS ====================
// TODO: Replace placeholder URLs with your real Stripe payment links
const STRIPE_STANDALONE = 'https://buy.stripe.com/3cIfZh1zXgiZfCj7Epa7C0d';
const STRIPE_MEMBER     = 'https://buy.stripe.com/8x200j3I5eaRfCjcYJa7C0e';

// ==================== VIDEO ID MAPS ====================
const VM = {
  'Chair Squat':'W1QtHD0g2Fo','Air Squat':'7Ip7sFiX9Y0','Air Squats':'7Ip7sFiX9Y0',
  'Rear Foot Elevated Split Squat':'j7MnTWw0uyg','Rear Foot Elevated Split Squats':'j7MnTWw0uyg',
  'Reverse Lunge':'peWV0glsIZg','Front Foot Elevated Split Squat':'TzLhMr8CAss',
  'Front Foot Elevated Split Squats':'TzLhMr8CAss','DB Front Squat':'s7pMwav_dUw',
  'DB Split Squat':'Kl9iXFaHjxo','DB Split Squats':'Kl9iXFaHjxo','Goblet Squat':'JjlhhyiH-5o',
  'DB Reverse Lunge':'resUVFfuTY0','Split Squat':'s2gNETwWzsQ','Split Squats':'s2gNETwWzsQ',
  'Hip Hinge w/ Anti Shrug':'3vInR7hgxrs','Hip Hinge w/Anti Shrug':'3vInR7hgxrs',
  'Hip Hinge':'MEX-4r1fhFU','DB Hip Hinge':'F489eftEmG0','DB RDL':'AW4ZePd87wE',
  'Single Leg RDL':'lmAU9_-Rbhk','Single Leg RDL (Wall Assisted)':'KDigCB7Y4Yg',
  'DB Single Leg RDL':'k1_7TGKUWR8','Elevated Pushup':'La6eN9P-KTA',
  'Single Arm DB Floor Press':'gp5z_3JdqPw','Single Arm DB Overhead Press':'G9PPAPzsB4E',
  'Single Arm DB Press':'G9PPAPzsB4E','Pushup / Elevated Pushup':'lwq9o47Xk6I',
  'Banded Pull Aparts':'5XgDIVQAJM4','Banded Pull-Aparts':'5XgDIVQAJM4',
  'Banded Pull Downs':'wEvN1ZPMZAE','Single Arm DB Row':'YEpQrZTHP7Q',
  'Chair Lat Stretch':'kxcTBUJ41VI','Hip CARs':'fw6vPHyJTUg','Front Plank':'EG2jcdPW60U',
  'Side Plank (Knees)':'ZpY_MASKw5M','Side Plank':'YqkPleDWr_Q',
  'Supine Figure Four Stretch':'Y_J-4WrOU5I','Bird Dog':'c6dC7hrUmJE',
  'Glute Bridge':'z-OhHw2usIc','McGill Curl Up':'aMiV-YIeqWc','Cat Cow':'39zR__0aPq8',
  'Shoulder CARs':'a1e-HuDtw0Y','Supine Belly Breathing':'FYlIFtMYbG8',
  'Leg Lowers':'fT3sMmE38io','Hip Flexor Stretch':'qREAuXOgZuM',
  "World's Greatest Stretch":'UPy8RI2Iq6w','Swimmers (Kneeling/Standing)':'qPv8puHQW5Y',
  'Prone Swimmers':'qPv8puHQW5Y','Kneeling/Standing Swimmers':'qPv8puHQW5Y',
  'Single Leg Balance':'BSvenGaH-k8','Dead Bug':'Gwu9nAZIL6E',
};
const VF = {
  'Chair Squat':'37ClXitECIE','Air Squat':'NJWR-NTwdoI','Air Squats':'NJWR-NTwdoI',
  'Split Squat':'RZcoKLKSsOk','Split Squats':'RZcoKLKSsOk','Reverse Lunge':'fjdlDAA28jo',
  'Front Foot Elevated Split Squat':'U50FuanjdpA','Front Foot Elevated Split Squats':'U50FuanjdpA',
  'Rear Foot Elevated Split Squat':'80vighpaxoo','Rear Foot Elevated Split Squats':'80vighpaxoo',
  'Goblet Squat':'MeKeNySEM34','DB Front Squat':'AYOpu5r2oco','DB Reverse Lunge':'-wARl0rqZV0',
  'DB Split Squat':'BQ67VT0XvFs','DB Split Squats':'BQ67VT0XvFs','Single Leg RDL':'qzuOumORG_w',
  'Hip Hinge w/ Anti Shrug':'ZiYEdsS7yik','Hip Hinge w/Anti Shrug':'ZiYEdsS7yik',
  'Hip Hinge':'cR077EfI5Oc','DB Hip Hinge':'6S4LOS5AFZ0','DB RDL':'-pa41SjYR00',
  'Single Leg RDL (Wall Assisted)':'Pu4zdp_wbTA','DB Single Leg RDL':'Yw4yWrlGESE',
  'Elevated Pushup':'qT-mvUoMJHo','Pushup / Elevated Pushup':'qT-mvUoMJHo',
  'Single Arm DB Floor Press':'_FnTGlUIIPw','Single Arm DB Overhead Press':'PxOEcXah5cM',
  'Single Arm DB Press':'PxOEcXah5cM','Banded Pull Aparts':'TWlAJjMwM0M',
  'Banded Pull-Aparts':'TWlAJjMwM0M','Banded Pull Downs':'rng7GAM6NBQ',
  'Single Arm DB Row':'PexN5oXBUNI','Hip CARs':'He84HOwt7NE','Front Plank':'cXctThx7k_k',
  'Chair Lat Stretch':'22Q3VtNk8u4','Side Plank (Knees)':'h5TL98e9Y68',
  'Side Plank':'kAatwJEljU8','Supine Figure Four Stretch':'EaXuREVwRos',
  'Glute Bridge':'SiaGPQKy3WY','Bird Dog':'xuoMU4iQN8M','McGill Curl Up':'oXHXHM1QVIU',
};
const PLM='PL8Lxd-gopUDormreHXZOsOAwLgQZwkOIj';
const PLF='PL8Lxd-gopUDocOndR4frVXD0We9Pu8LXg';

function vidUrl(name,g){
  if(g==='female'&&VF[name]) return `https://www.youtube.com/watch?v=${VF[name]}&list=${PLF}`;
  if(VM[name]) return `https://www.youtube.com/watch?v=${VM[name]}&list=${PLM}`;
  return null;
}

// ==================== COOLDOWN (Same every session) ====================
const cooldown=[
  {name:"Cat Cow",rx:"3 min"},
  {name:"Supine Belly Breathing",rx:"5 min"},
  {name:"Supine Figure Four Stretch",rx:"60s / side"},
  {name:"Hip Flexor Stretch",rx:"60s / side"},
  {name:"Chair Lat Stretch",rx:"60s"},
];

// ==================== PROGRAM DATA ====================
const blocks=[
{id:1,name:"Block 1",theme:"The Call to Adventure",days:"Days 1 – 30",span:"12 Sessions",
tagline:"Leave the ordinary world behind.",
narrative:"Every transformation starts at a threshold. Block 1 is yours. You learn the movement patterns your body was designed for but has slowly forgotten. Hip hinges. Squats. Presses. Pulls. Nothing fancy. Everything essential. Your joints get visited before they get loaded. Your core learns to stabilize before anything else moves. The hardest part is walking through the door. After that, the work teaches you.",
color:"#0F766E",accent:"#14B8A6",
weeks:[
{label:"Week 1",sub:"Days 1–3",days:[
{day:1,focus:"Squat Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Banded Pull Aparts",rx:"16×"},{name:"Chair Squat",rx:"12×"},{name:"Single Arm DB Row",rx:"8×"}],bR:3},
{day:2,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8× / side"}],aR:3,b:[{name:"Hip Hinge w/ Anti Shrug",rx:"12×"},{name:"Single Arm DB Floor Press",rx:"8×"}],bR:3},
{day:3,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"20s × 2"},{name:"McGill Curl Up",rx:"8×"},{name:"Front Plank",rx:"20s × 2"},{name:"Dead Bug",rx:"8× / side"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Swimmers (Kneeling/Standing)",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Bird Dog",rx:"8×"}],bR:2},
]},
{label:"Week 2",sub:"Days 4–6",days:[
{day:4,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"}],aR:3,b:[{name:"Hip Hinge",rx:"16×"},{name:"Single Arm DB Row",rx:"10×"}],bR:3},
{day:5,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"20s × 2"},{name:"McGill Curl Up",rx:"10×"},{name:"Front Plank",rx:"20s × 2"},{name:"Dead Bug",rx:"10× / side"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Swimmers (Kneeling/Standing)",rx:"10×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Bird Dog",rx:"10×"}],bR:2},
{day:6,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Air Squat",rx:"12×"},{name:"Single Arm DB Press",rx:"8×"}],bR:3},
]},
{label:"Week 3",sub:"Days 7–9",days:[
{day:7,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"20s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"20s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Swimmers (Kneeling/Standing)",rx:"12×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Bird Dog",rx:"12×"}],bR:2},
{day:8,focus:"Squat Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Banded Pull Aparts",rx:"16×"},{name:"Air Squat",rx:"12×"},{name:"Single Arm DB Row",rx:"8×"}],bR:3},
{day:9,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8× / side"}],aR:3,b:[{name:"DB Hip Hinge",rx:"8×"},{name:"Single Arm DB Floor Press",rx:"8×"}],bR:3},
]},
{label:"Week 4",sub:"Days 10–12",days:[
{day:10,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"}],aR:3,b:[{name:"DB Hip Hinge",rx:"12×"},{name:"Single Arm DB Row",rx:"10×"}],bR:3},
{day:11,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"30s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank (Knees)",rx:"30s / side"},{name:"Swimmers (Kneeling/Standing)",rx:"12×"},{name:"Side Plank (Knees)",rx:"30s / side"},{name:"Bird Dog",rx:"12×"}],bR:2},
{day:12,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"12×"}],aR:3,b:[{name:"Air Squat",rx:"12×"},{name:"Single Arm DB Press",rx:"8×"}],bR:3},
]},
]},
{id:2,name:"Block 2",theme:"Apotheosis",days:"Days 31 – 60",span:"12 Sessions",
tagline:"The body you're building starts to show itself.",
narrative:"You didn't come this far to repeat the basics. Block 2 is where the work changes shape. Split squats. Goblet squats. Single-leg RDLs. Overhead pressing. The movements get more complex because you earned the right to do them. Your stability and control get tested in ways Block 1 only hinted at. This is the stage where people around you start to notice something's different.",
color:"#B45309",accent:"#F59E0B",
weeks:[
{label:"Week 5",sub:"Days 13–15",days:[
{day:13,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL (Wall Assisted)",rx:"8×"}],aR:2,b:[{name:"DB Hip Hinge",rx:"8×"},{name:"Single Arm DB Row",rx:"8×"},{name:"Single Leg RDL",rx:"4×"},{name:"Dead Bug",rx:"8×"}],bR:3},
{day:14,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"4×"},{name:"McGill Curl Up",rx:"8×"},{name:"Split Squat",rx:"8× / leg"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"DB Split Squats",rx:"6×"},{name:"Single Arm DB Press",rx:"8×"},{name:"Air Squat",rx:"12×"},{name:"Pushup / Elevated Pushup",rx:"8×"}],bR:3},
{day:15,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Swimmers (Kneeling/Standing)",rx:"3×"}],aR:3,b:[{name:"Front Plank",rx:"30s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"20s / side"},{name:"Single Leg RDL (Wall Assisted)",rx:"6×"},{name:"Side Plank",rx:"20s / side"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"3×"}],bR:2},
]},
{label:"Week 6",sub:"Days 16–18",days:[
{day:16,focus:"Squat Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Split Squat",rx:"8× / leg"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Banded Pull Aparts",rx:"10×"},{name:"Rear Foot Elevated Split Squat",rx:"6×"},{name:"Single Arm DB Row",rx:"8×"},{name:"Goblet Squat",rx:"6×"}],bR:4},
{day:17,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Swimmers (Kneeling/Standing)",rx:"5×"}],aR:3,b:[{name:"Front Plank",rx:"40s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"40s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"20s / side"},{name:"Single Leg RDL (Wall Assisted)",rx:"6×"},{name:"Side Plank",rx:"20s / side"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"4×"}],bR:2},
{day:18,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL (Wall Assisted)",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"6×"}],aR:2,b:[{name:"DB RDL",rx:"10×"},{name:"Single Arm DB Floor Press",rx:"8×"},{name:"Single Leg RDL",rx:"4×"},{name:"Pushup / Elevated Pushup",rx:"8×"}],bR:3},
]},
{label:"Week 7",sub:"Days 19–21",days:[
{day:19,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Split Squat",rx:"8×"},{name:"Single Arm DB Overhead Press",rx:"8×"},{name:"Goblet Squat",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"12×"}],bR:3},
{day:20,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Swimmers (Kneeling/Standing)",rx:"5×"}],aR:3,b:[{name:"Front Plank",rx:"50s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"50s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"30s / side"},{name:"Single Leg RDL (Wall Assisted)",rx:"9×"},{name:"Side Plank",rx:"30s / side"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
{day:21,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL (Wall Assisted)",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"6×"}],aR:2,b:[{name:"DB RDL",rx:"12×"},{name:"Single Arm DB Floor Press",rx:"8×"},{name:"Single Leg RDL",rx:"6×"},{name:"Pushup / Elevated Pushup",rx:"8×"}],bR:3},
]},
{label:"Week 8",sub:"Days 22–24",days:[
{day:22,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL (Wall Assisted)",rx:"8×"}],aR:2,b:[{name:"DB Hip Hinge",rx:"8×"},{name:"Single Arm DB Row",rx:"8×"},{name:"Single Leg RDL",rx:"6× / leg"},{name:"Dead Bug",rx:"12×"}],bR:3},
{day:23,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Swimmers (Kneeling/Standing)",rx:"5×"}],aR:3,b:[{name:"Front Plank",rx:"60s × 2"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"60s × 2"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"30s / side"},{name:"Single Leg RDL (Wall Assisted)",rx:"9×"},{name:"Side Plank",rx:"30s / side"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
{day:24,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"DB Split Squats",rx:"10×"},{name:"Single Arm DB Overhead Press",rx:"8×"},{name:"DB Front Squat",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"8×"}],bR:3},
]},
]},
{id:3,name:"Block 3",theme:"Freedom to Live",days:"Days 61 – 100",span:"12 Sessions",
tagline:"Return home in a body you trust.",
narrative:"The hero doesn't stay on the mountain. They come home. But they come home changed. Block 3 is where you own what you've built. Rear foot elevated split squats. Front squats. Loaded single-leg work at tempos that demand real control. These are not beginner exercises. They are the movements your body earned the right to do because of everything in Blocks 1 and 2. You finish this program stronger, more mobile, and more resilient than when you started. Physical autonomy. The freedom to live in a body you trust.",
color:"#047857",accent:"#34D399",
weeks:[
{label:"Week 9",sub:"Days 25–27",days:[
{day:25,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"4×"},{name:"McGill Curl Up",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:2,b:[{name:"DB RDL",rx:"12×"},{name:"Single Arm DB Floor Press",rx:"12×"},{name:"Single Leg RDL",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"12×"},{name:"Glute Bridge",rx:"12×"},{name:"Dead Bug",rx:"12×"}],bR:2},
{day:26,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Swimmers (Kneeling/Standing)",rx:"5×"}],aR:3,b:[{name:"Front Plank",rx:"30s × 3"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 3"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"20s / side × 2"},{name:"Single Leg RDL",rx:"9×"},{name:"Side Plank",rx:"20s / side × 2"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
{day:27,focus:"Squat Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Split Squat",rx:"8× / leg"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Banded Pull Aparts",rx:"10×"},{name:"Banded Pull Downs",rx:"10×"},{name:"Rear Foot Elevated Split Squat",rx:"6×"},{name:"Single Arm DB Row",rx:"6×"},{name:"DB Reverse Lunge",rx:"6×"}],bR:3},
]},
{label:"Week 10",sub:"Days 28–30",days:[
{day:28,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL",rx:"8×"}],aR:2,b:[{name:"DB Hip Hinge",rx:"8×"},{name:"Single Arm DB Row",rx:"8×"},{name:"DB Single Leg RDL",rx:"6× / leg"},{name:"Dead Bug",rx:"12×"},{name:"Glute Bridge",rx:"12×"}],bR:3},
{day:29,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"DB Split Squats",rx:"5×"},{name:"Single Arm DB Overhead Press",rx:"8×"},{name:"DB Front Squat",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"8×"},{name:"DB Reverse Lunge",rx:"5×"}],bR:3},
{day:30,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"30s × 3"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 3"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"20s / side × 2"},{name:"Single Leg RDL",rx:"9×"},{name:"Side Plank",rx:"20s / side × 2"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
]},
{label:"Week 11",sub:"Days 31–33",days:[
{day:31,focus:"Squat Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Split Squat",rx:"8× / leg"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Banded Pull Aparts",rx:"10×"},{name:"Banded Pull Downs",rx:"10×"},{name:"Front Foot Elevated Split Squat",rx:"6×"},{name:"Single Arm DB Row",rx:"6×"},{name:"Goblet Squat",rx:"6×"}],bR:3},
{day:32,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"30s × 3"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 3"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"30s / side × 2"},{name:"Single Leg RDL",rx:"9×"},{name:"Side Plank",rx:"30s / side × 2"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
{day:33,focus:"Hinge Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8× / side"}],aR:3,b:[{name:"Hip Hinge w/ Anti Shrug",rx:"12×"},{name:"Single Arm DB Floor Press",rx:"8×"}],bR:3},
]},
{label:"Week 12",sub:"Days 34–36",days:[
{day:34,focus:"Squat Push",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull-Aparts",rx:"8×"},{name:"McGill Curl Up",rx:"8×"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"World's Greatest Stretch",rx:"5 breaths / side"}],aR:3,b:[{name:"Rear Foot Elevated Split Squat",rx:"5×"},{name:"Single Arm DB Overhead Press",rx:"8×"},{name:"DB Front Squat",rx:"8×"},{name:"Pushup / Elevated Pushup",rx:"8×"},{name:"Front Foot Elevated Split Squat",rx:"5×"}],bR:3},
{day:35,focus:"Hinge Pull",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Banded Pull Aparts",rx:"8×"},{name:"Banded Pull Downs",rx:"8×"},{name:"Dead Bug",rx:"8×"},{name:"Glute Bridge",rx:"8×"},{name:"Leg Lowers",rx:"8×"},{name:"Single Leg RDL",rx:"8×"}],aR:2,b:[{name:"DB Hip Hinge",rx:"6×"},{name:"Single Arm DB Row",rx:"8×"},{name:"DB Single Leg RDL",rx:"6× / leg"},{name:"Dead Bug",rx:"12×"},{name:"Glute Bridge",rx:"12×"},{name:"DB RDL",rx:"6×"}],bR:2},
{day:36,focus:"Foundations",a:[{name:"Hip CARs",rx:"3× ea"},{name:"Single Leg Balance",rx:"30s / leg"},{name:"Shoulder CARs",rx:"3× ea"},{name:"Side Plank (Knees)",rx:"20s / side"},{name:"Glute Bridge",rx:"8×"},{name:"Single Leg Balance",rx:"30s / leg"}],aR:3,b:[{name:"Front Plank",rx:"30s × 3"},{name:"McGill Curl Up",rx:"12×"},{name:"Front Plank",rx:"30s × 3"},{name:"Dead Bug",rx:"12× / side"},{name:"Side Plank",rx:"30s / side × 3"},{name:"Single Leg RDL",rx:"9×"},{name:"Side Plank",rx:"30s / side × 3"},{name:"Bird Dog",rx:"12×"},{name:"Prone Swimmers",rx:"5×"}],bR:2},
]},
]},
];

// ==================== STYLES ====================
const S = {
  fonts: `@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600;700&display=swap');`,
  root: { fontFamily: "'Outfit', sans-serif", WebkitFontSmoothing: "antialiased" },
  serif: { fontFamily: "'Instrument Serif', serif" },
  mono: { fontFamily: "'Geist Mono', monospace" },
};

// ==================== MENTOR'S VOICE ====================
// Placed at known psychological dropout points in 12-week programs
const MENTOR_NOTES = {
  4: {
    title: "The soreness is information.",
    body: "You're 4 sessions in. Your body is talking — probably loudly. That's not damage. That's adaptation beginning. DOMS peaks around 72 hours and fades as your nervous system learns the patterns. Most people mistake this signal for a stop sign. It isn't. It's your body cataloguing new movement. Keep going.",
    quote: "The cave you fear to enter holds the treasure you seek.",
    author: "Joseph Campbell",
  },
  8: {
    title: "This is the week that separates everyone.",
    body: "Two weeks in. The novelty is gone. The results aren't visible yet. This is where 80% of people quietly stop — not dramatically, just one skipped session that becomes two. What you're feeling right now isn't failure approaching. It's adaptation in progress. The body changes on its own schedule, not yours. Stay in the room.",
    quote: "We must be willing to let go of the life we planned so as to have the life that is waiting for us.",
    author: "Joseph Campbell",
  },
  13: {
    title: "Block 2 is not a reset. It's a promotion.",
    body: "You finished Block 1. That's not nothing — most people never get here. The movements in Block 2 are harder because your body is ready for them. The split squats, the single-leg work, the overhead pressing — these aren't punishment. They're what you built the foundation for. You don't start over. You go deeper.",
    quote: "The privilege of a lifetime is being who you are.",
    author: "Joseph Campbell",
  },
  17: {
    title: "Halfway is the hardest mile.",
    body: "You're at the midpoint. Clinically, this is when I see the most people plateau — not because they're doing anything wrong, but because the finish line isn't close enough to pull them yet and the start is too far to push them. This is where discipline has to carry what motivation can't. The work you do in the next four sessions determines whether you finish.",
    quote: "It is by going down into the abyss that we recover the treasures of life.",
    author: "Joseph Campbell",
  },
  22: {
    title: "Hard means it's working.",
    body: "Block 2 fatigue is real. The movements are more demanding, the reps feel heavier, and your brain is telling you this is too much. It isn't. Accumulated fatigue at week 7-8 is one of the most reliable signs of genuine adaptation. You're not breaking down — you're being rebuilt. The difference between the two feels identical from the inside.",
    quote: "The greatest burden a child must bear is the unlived life of the parent.",
    author: "Joseph Campbell",
  },
  26: {
    title: "You've earned what's coming.",
    body: "Block 3 is the hardest block. Rear foot elevated split squats at tempo. Front squats. Loaded single-leg work with pauses. These aren't here to punish you — they're here because 25 sessions ago, your body couldn't handle them. It can now. You built this capacity deliberately. Walk into Block 3 like someone who knows what they've already survived.",
    quote: "The hero's journey always begins with the call. One way or another, a guide must come to say 'Look, you're in Sleepy Land. Wake. Come on a trip.'",
    author: "Joseph Campbell",
  },
  31: {
    title: "Don't coast. This is where it compounds.",
    body: "Five sessions left. I've watched hundreds of people mentally finish a program before their body does — they show up, but they're not really there. The last block is where the neurological adaptations solidify. The patterns your body has been learning for 10 weeks get locked in now. Phone down. Full effort. Five more.",
    quote: "We must let go of the life we have planned, so as to accept the one that is waiting for us.",
    author: "Joseph Campbell",
  },
  35: {
    title: "One left. Don't you dare skip it.",
    body: "35 sessions. You've moved more weight, built more capacity, and shown up more consistently than most people manage in a year. Session 36 isn't just a workout — it's the closing of a loop you opened 100 days ago. The version of you that opened this app on Day 1 had no idea you'd be here. Finish what you started.",
    quote: "The goal of life is to make your heartbeat match the beat of the universe.",
    author: "Joseph Campbell",
  },
};

function MentorNote({ dayNum }) {
  const note = MENTOR_NOTES[dayNum];
  const [dismissed, setDismissed] = useState(false);
  if (!note || dismissed) return null;

  return (
    <div style={{
      marginBottom: 24, borderRadius: 14, overflow: "hidden",
      border: "1px solid #d1ede8", background: "linear-gradient(135deg, #f0fdf9 0%, #fafaf8 100%)",
    }}>
      {/* header */}
      <div style={{
        padding: "12px 18px", background: "#0d7377",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 15 }}>🧭</span>
          <span style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "rgba(255,255,255,0.85)", textTransform: "uppercase" }}>
            Mentor's Voice · Session {dayNum}
          </span>
        </div>
        <button onClick={() => setDismissed(true)} style={{
          background: "none", border: "none", cursor: "pointer",
          color: "rgba(255,255,255,0.6)", fontSize: 16, padding: "0 2px", lineHeight: 1,
        }}>×</button>
      </div>

      {/* body */}
      <div style={{ padding: "20px 20px 18px" }}>
        <div style={{ ...S.serif, fontSize: 20, color: "#0d4f52", marginBottom: 12, lineHeight: 1.3 }}>
          {note.title}
        </div>
        <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.8, margin: "0 0 18px" }}>
          {note.body}
        </p>
        {/* Campbell quote */}
        <div style={{
          borderLeft: "3px solid #0d9488", paddingLeft: 14,
        }}>
          <div style={{ ...S.serif, fontSize: 15, fontStyle: "italic", color: "#0d4f52", lineHeight: 1.6, marginBottom: 4 }}>
            "{note.quote}"
          </div>
          <div style={{ ...S.mono, fontSize: 10, color: "#9ca3af", letterSpacing: 1 }}>
            — {note.author}
          </div>
        </div>
      </div>
    </div>
  );
}


function ExRow({ ex, gender, idx, total, onOpen }) {
  const url = vidUrl(ex.name, gender);
  return (
    <div
      onClick={() => onOpen(idx)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 18px", background: "#fff", cursor: "pointer",
        borderBottom: idx < total - 1 ? "1px solid #f0efe9" : "none",
        transition: "background 0.15s",
      }}
      onMouseEnter={e => e.currentTarget.style.background = "#fdfcfb"}
      onMouseLeave={e => e.currentTarget.style.background = "#fff"}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
        <div style={{
          ...S.mono, fontSize: 10, fontWeight: 500, color: "#9ca3af",
          width: 22, flexShrink: 0, textAlign: "center"
        }}>{idx + 1}</div>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#1a1d23", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{ex.name}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <span style={{
          ...S.mono, fontSize: 12, fontWeight: 500, color: "#6b7280",
          background: "#f8f7f4", padding: "4px 10px", borderRadius: 6,
        }}>{ex.rx}</span>
        {url && <span style={{ ...S.mono, fontSize: 11, color: "#0d7377" }}>▶</span>}
        <span style={{ color: "#d1d5db", fontSize: 14 }}>›</span>
      </div>
    </div>
  );
}

// ==================== REST TIMER ====================
const REST_PRESETS = [60, 90, 120];

function RestTimer() {
  const [selected, setSelected] = useState(90);
  const [remaining, setRemaining] = useState(null);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // Reset timer when component mounts (exercise changed)
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const start = (seconds) => {
    clearInterval(intervalRef.current);
    setRemaining(seconds);
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          // Vibrate on completion if supported
          try { navigator.vibrate?.([200, 100, 200]); } catch {}
          return 0;
        }
        return r - 1;
      });
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setRemaining(null);
  };

  const mins = remaining !== null ? Math.floor(remaining / 60) : null;
  const secs = remaining !== null ? remaining % 60 : null;
  const pct = remaining !== null ? (remaining / selected) * 100 : 100;
  const isDone = remaining === 0;

  return (
    <div style={{
      padding: "20px", background: "#f8f7f4", borderRadius: 14,
      border: `1px solid ${running ? "#0d7377" : isDone ? "#047857" : "#e8e6df"}`,
      marginBottom: 24, transition: "border-color 0.3s",
    }}>
      <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#9ca3af", textTransform: "uppercase", marginBottom: 14 }}>Rest Timer</div>

      {/* Preset selector */}
      {!running && !isDone && (
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {REST_PRESETS.map(s => (
            <button key={s} onClick={() => setSelected(s)} style={{
              flex: 1, padding: "8px 0", borderRadius: 8, border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 600, transition: "all 0.15s",
              background: selected === s ? "#1a1d23" : "#ede9e0",
              color: selected === s ? "#fff" : "#6b7280",
            }}>{s}s</button>
          ))}
        </div>
      )}

      {/* Timer display */}
      {(running || isDone) && (
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          {/* Progress ring */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: 10 }}>
            <svg width="96" height="96" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="48" cy="48" r="40" fill="none" stroke="#e8e6df" strokeWidth="6" />
              <circle
                cx="48" cy="48" r="40" fill="none"
                stroke={isDone ? "#047857" : "#0d7377"} strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - pct / 100)}`}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 0.9s linear, stroke 0.3s" }}
              />
            </svg>
            <div style={{
              position: "absolute", inset: 0, display: "flex", alignItems: "center",
              justifyContent: "center", flexDirection: "column",
            }}>
              {isDone ? (
                <span style={{ fontSize: 28 }}>✓</span>
              ) : (
                <span style={{ ...S.mono, fontSize: 22, fontWeight: 700, color: "#1a1d23" }}>
                  {mins > 0 ? `${mins}:${String(secs).padStart(2,'0')}` : `${secs}s`}
                </span>
              )}
            </div>
          </div>
          <div style={{ ...S.mono, fontSize: 11, color: isDone ? "#047857" : "#6b7280", fontWeight: isDone ? 600 : 400 }}>
            {isDone ? "Rest complete — next set!" : "resting..."}
          </div>
        </div>
      )}

      {/* Action button */}
      <button
        onClick={() => {
          if (running) { stop(); }
          else { start(selected); }
        }}
        style={{
          width: "100%", padding: "12px 0", borderRadius: 10, border: "none",
          cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "all 0.2s",
          background: running ? "#fee2e2" : isDone ? "#047857" : "#0d7377",
          color: running ? "#dc2626" : "#fff",
        }}
      >
        {running ? "Cancel" : isDone ? "Rest again" : `Start ${selected}s rest`}
      </button>
    </div>
  );
}


const secLabels = { a: "Movement Prep", b: "Strength", c: "Cooldown" };
const secColors = { a: "#0d7377", b: "#1a1d23", c: "#b45309" };

// ==================== FEELING CHECK-IN ====================
const FEELING_DIMS = [
  { key: 'energy',     label: 'Energy',     opts: ['⚡ Low', '⚡⚡ Good', '⚡⚡⚡ High'] },
  { key: 'soreness',   label: 'Soreness',   opts: ['😌 None', '😬 Some', '😣 A lot'] },
  { key: 'motivation', label: 'Motivation', opts: ['😑 Meh', '🙂 Ready', '🔥 Locked in'] },
];

function FeelingCheckIn({ dayNum, onComplete }) {
  const [scores, setScores] = useState({ energy: null, soreness: null, motivation: null });
  const allSelected = Object.values(scores).every(v => v !== null);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(12,13,15,0.92)",
      zIndex: 150, display: "flex", alignItems: "flex-end", justifyContent: "center",
      backdropFilter: "blur(8px)",
    }}>
      <div style={{
        width: "100%", maxWidth: 560, background: "#fff",
        borderRadius: "20px 20px 0 0", padding: "28px 24px 44px",
      }}>
        <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 2, color: "#9ca3af", textTransform: "uppercase", marginBottom: 6 }}>
          Day {dayNum} · Before you begin
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, color: "#1a1d23", marginBottom: 24, lineHeight: 1.3 }}>
          How are you showing up today?
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 28 }}>
          {FEELING_DIMS.map(({ key, label, opts }) => (
            <div key={key}>
              <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>
                {label}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {opts.map((opt, i) => (
                  <button key={i} onClick={() => setScores(s => ({ ...s, [key]: i + 1 }))} style={{
                    flex: 1, padding: "10px 6px", borderRadius: 10, border: "none",
                    cursor: "pointer", fontSize: 12, fontWeight: 500,
                    lineHeight: 1.3, textAlign: "center", transition: "all 0.15s",
                    background: scores[key] === i + 1 ? "#1a1d23" : "#f0efe9",
                    color: scores[key] === i + 1 ? "#fff" : "#6b7280",
                    boxShadow: scores[key] === i + 1 ? "0 2px 8px rgba(0,0,0,0.15)" : "none",
                  }}>{opt}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onComplete(null)} style={{
            flex: 1, padding: "14px 0", background: "transparent", color: "#9ca3af",
            border: "1px solid #e8e6df", borderRadius: 12, fontSize: 14, cursor: "pointer",
          }}>Skip</button>
          <button
            onClick={() => allSelected && onComplete(scores)}
            style={{
              flex: 2, padding: "14px 0", borderRadius: 12, border: "none",
              fontSize: 14, fontWeight: 600, cursor: allSelected ? "pointer" : "default",
              background: allSelected ? "#0d7377" : "#e8e6df",
              color: allSelected ? "#fff" : "#9ca3af",
              transition: "all 0.2s",
            }}
          >Let's go →</button>
        </div>
      </div>
    </div>
  );
}

// ==================== WEIGHT TRACKER ====================
function WeightTracker({ exerciseName }) {
  const storageKey = `100days_weight_${exerciseName.replace(/\s+/g, '_')}`;

  const loadHistory = () => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; } catch { return []; }
  };

  const [history, setHistory] = useState(loadHistory);
  const [input, setInput] = useState('');
  const [unit, setUnit] = useState(() => {
    try { return localStorage.getItem('100days_weight_unit') || 'lbs'; } catch { return 'lbs'; }
  });
  const [saved, setSaved] = useState(false);

  const last = history.length > 0 ? history[history.length - 1] : null;
  const prev = history.length > 1 ? history[history.length - 2] : null;

  const saveUnit = (u) => {
    setUnit(u);
    try { localStorage.setItem('100days_weight_unit', u); } catch {}
  };

  const handleSave = () => {
    const val = input.trim();
    if (!val) return;
    const entry = { weight: val, unit, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };
    const updated = [...history, entry];
    setHistory(updated);
    try { localStorage.setItem(storageKey, JSON.stringify(updated)); } catch {}
    setInput('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const trend = last && prev ? (
    parseFloat(last.weight) > parseFloat(prev.weight) ? '↑' :
    parseFloat(last.weight) < parseFloat(prev.weight) ? '↓' : '→'
  ) : null;

  const trendColor = trend === '↑' ? '#047857' : trend === '↓' ? '#dc2626' : '#9ca3af';

  return (
    <div style={{
      padding: "18px 20px", background: "#f8f7f4", borderRadius: 14,
      border: "1px solid #e8e6df", marginBottom: 24,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#9ca3af", textTransform: "uppercase" }}>
          Weight Log
        </div>
        {/* unit toggle */}
        <div style={{ display: "flex", background: "#ede9e0", borderRadius: 6, padding: 2 }}>
          {['lbs', 'kg'].map(u => (
            <button key={u} onClick={() => saveUnit(u)} style={{
              ...S.mono, fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 4,
              border: "none", cursor: "pointer", transition: "all 0.15s",
              background: unit === u ? "#fff" : "transparent",
              color: unit === u ? "#1a1d23" : "#9ca3af",
              boxShadow: unit === u ? "0 1px 2px rgba(0,0,0,0.08)" : "none",
            }}>{u}</button>
          ))}
        </div>
      </div>

      {/* last logged + trend */}
      {last && (
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
          <span style={{ ...S.serif, fontSize: 28, color: "#1a1d23", lineHeight: 1 }}>{last.weight}</span>
          <span style={{ ...S.mono, fontSize: 12, color: "#6b7280" }}>{last.unit}</span>
          <span style={{ ...S.mono, fontSize: 11, color: "#9ca3af" }}>last time · {last.date}</span>
          {trend && <span style={{ ...S.mono, fontSize: 13, color: trendColor, marginLeft: 4 }}>{trend}</span>}
        </div>
      )}

      {/* history sparkline — last 6 entries */}
      {history.length > 1 && (
        <div style={{ display: "flex", gap: 6, alignItems: "flex-end", marginBottom: 14, height: 32 }}>
          {history.slice(-6).map((h, i, arr) => {
            const vals = arr.map(x => parseFloat(x.weight)).filter(Boolean);
            const min = Math.min(...vals);
            const max = Math.max(...vals);
            const range = max - min || 1;
            const pct = ((parseFloat(h.weight) - min) / range);
            const barH = 8 + Math.round(pct * 24);
            const isLatest = i === arr.length - 1;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <div style={{
                  width: "100%", height: barH, borderRadius: 3,
                  background: isLatest ? "#0d7377" : "#d1d5db",
                  transition: "height 0.3s ease",
                }} />
                <span style={{ ...S.mono, fontSize: 9, color: "#9ca3af" }}>{h.weight}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* input row */}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="number"
          inputMode="decimal"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          placeholder={last ? `Last: ${last.weight} ${last.unit}` : `Weight in ${unit}`}
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 10,
            border: "1px solid #e8e6df", fontSize: 15, background: "#fff",
            outline: "none", fontFamily: "'Outfit', sans-serif",
            color: "#1a1d23",
          }}
        />
        <button onClick={handleSave} style={{
          padding: "10px 18px", borderRadius: 10, border: "none",
          background: saved ? "#047857" : "#1a1d23", color: "#fff",
          fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
          whiteSpace: "nowrap",
        }}>{saved ? "✓ Saved" : "Log it"}</button>
      </div>
    </div>
  );
}

function ExerciseDetailView({ allExercises, startIdx, gender, onClose, dayNum, blockName }) {
  const [idx, setIdx] = useState(startIdx);
  const [timerKey, setTimerKey] = useState(0);
  const ex = allExercises[idx];
  const url = vidUrl(ex.ex.name, gender);
  const isFirst = idx === 0;
  const isLast = idx === allExercises.length - 1;
  const sectionColor = secColors[ex.section];
  const sectionLabel = secLabels[ex.section];

  const goTo = (newIdx) => {
    setIdx(newIdx);
    setTimerKey(k => k + 1); // reset timer on navigation
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      {/* back */}
      <button onClick={onClose} style={{
        ...S.mono, fontSize: 12, fontWeight: 500, color: "#0d7377", background: "none",
        border: "none", cursor: "pointer", padding: 0, marginBottom: 24,
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <span style={{ fontSize: 16 }}>←</span> Day {dayNum}
      </button>

      {/* section badge + name */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{
            ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5,
            color: "#fff", background: sectionColor, padding: "4px 10px",
            borderRadius: 20, textTransform: "uppercase",
          }}>{sectionLabel}</span>
          <span style={{ ...S.mono, fontSize: 11, color: "#9ca3af" }}>
            {idx + 1} of {allExercises.length}
          </span>
        </div>
        <h2 style={{ ...S.serif, fontSize: 32, color: "#1a1d23", margin: "0 0 6px", lineHeight: 1.2 }}>{ex.ex.name}</h2>
        <div style={{
          ...S.mono, fontSize: 13, fontWeight: 600, color: sectionColor,
          background: sectionColor + "18", padding: "6px 14px", borderRadius: 8,
          display: "inline-block",
        }}>{ex.ex.rx}</div>
      </div>

      {/* video thumbnail + play button */}
      {url ? (
        <div style={{ marginBottom: 28 }}>
          <a href={url} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
            <div style={{
              position: "relative", borderRadius: 14, overflow: "hidden",
              background: "#1a1d23", aspectRatio: "16/9",
            }}>
              <img
                src={`https://img.youtube.com/vi/${gender === 'female' && VF[ex.ex.name] ? VF[ex.ex.name] : VM[ex.ex.name] || ''}/hqdefault.jpg`}
                alt={ex.ex.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                onError={e => { e.currentTarget.style.display = 'none'; }}
              />
              {/* play button overlay */}
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(0,0,0,0.28)",
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "rgba(255,255,255,0.92)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                }}>
                  <div style={{
                    width: 0, height: 0,
                    borderTop: "12px solid transparent",
                    borderBottom: "12px solid transparent",
                    borderLeft: "20px solid #1a1d23",
                    marginLeft: 4,
                  }} />
                </div>
              </div>
            </div>
            <div style={{ ...S.mono, fontSize: 11, color: "#6b7280", textAlign: "center", marginTop: 10 }}>
              Tap to open demo in YouTube ↗
            </div>
          </a>
        </div>
      ) : (
        <div style={{
          marginBottom: 28, padding: "32px 24px", background: "#f8f7f4",
          borderRadius: 14, textAlign: "center",
          border: "1px solid #e8e6df",
        }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
          <div style={{ fontSize: 14, color: "#6b7280" }}>No demo video for this exercise.</div>
        </div>
      )}

      {/* cue cards */}
      {(() => {
        const cues = CUE_CARDS[ex.ex.name];
        if (!cues) return (
          <div style={{
            padding: "18px 20px", background: "#f8f7f4", borderRadius: 14,
            border: "1px solid #e8e6df", marginBottom: 24,
          }}>
            <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>How to do this</div>
            <div style={{ fontSize: 14, color: "#4b5563", lineHeight: 1.7 }}>
              {ex.section === 'c' ? `Hold or perform ${ex.ex.rx}. This is recovery — keep breathing slow and controlled.` : `Complete ${ex.ex.rx} with full control through each rep.`}
            </div>
          </div>
        );
        return (
          <div style={{ marginBottom: 24 }}>
            <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#9ca3af", textTransform: "uppercase", marginBottom: 12 }}>
              Coaching Cues
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {cues.map((cue, i) => (
                <div key={i} style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  padding: "12px 16px", background: "#f8f7f4",
                  borderRadius: 12, border: "1px solid #e8e6df",
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                    background: sectionColor, display: "flex", alignItems: "center",
                    justifyContent: "center", ...S.mono, fontSize: 10,
                    fontWeight: 700, color: "#fff", marginTop: 1,
                  }}>{i + 1}</div>
                  <div style={{ fontSize: 14, color: "#374151", lineHeight: 1.65 }}>{cue}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* weight tracker — strength section only */}
      {ex.section === 'b' && <WeightTracker exerciseName={ex.ex.name} dayNum={dayNum} />}

      {/* weight tracker — strength section only */}
      {ex.section === 'b' && <WeightTracker exerciseName={ex.ex.name} />}

      {/* rest timer — strength section only */}
      {ex.section === 'b' && <RestTimer key={timerKey} />}

      {/* prev / next nav */}
      <div style={{ display: "flex", gap: 12 }}>
        <button
          onClick={() => goTo(idx - 1)}
          disabled={isFirst}
          style={{
            flex: 1, padding: "14px 0", borderRadius: 12, border: "1px solid #e8e6df",
            background: isFirst ? "#f8f7f4" : "#fff", color: isFirst ? "#d1d5db" : "#1a1d23",
            fontSize: 14, fontWeight: 600, cursor: isFirst ? "default" : "pointer",
            transition: "all 0.15s",
          }}
        >← Prev</button>
        <button
          onClick={() => goTo(idx + 1)}
          disabled={isLast}
          style={{
            flex: 1, padding: "14px 0", borderRadius: 12, border: "none",
            background: isLast ? "#e8e6df" : "#1a1d23", color: isLast ? "#9ca3af" : "#fff",
            fontSize: 14, fontWeight: 600, cursor: isLast ? "default" : "pointer",
            transition: "all 0.15s",
          }}
        >{isLast ? "Last exercise" : "Next →"}</button>
      </div>
    </div>
  );
}

// ==================== SECTION BLOCK ====================
const secStyles = {
  a: { letter: "A", label: "Movement Prep", bg: "#0d7377", light: "#d1ede8" },
  b: { letter: "B", label: "Strength", bg: "#1a1d23", light: "#e5e7eb" },
  c: { letter: "C", label: "Cooldown", bg: "#b45309", light: "#fde68a" },
};

function SectionBlock({ type, exercises, rounds, gender, globalOffset, onOpen }) {
  const s = secStyles[type];
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 18px", background: s.bg, borderRadius: "14px 14px 0 0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ ...S.mono, fontSize: 13, fontWeight: 600, color: "#fff", opacity: 0.6 }}>{s.letter}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{s.label}</span>
        </div>
        <span style={{ ...S.mono, fontSize: 11, fontWeight: 500, color: "#fff", opacity: 0.7 }}>
          {type === 'c' ? 'Recovery' : `${rounds} ${rounds === 1 ? 'Round' : 'Rounds'}`}
        </span>
      </div>
      <div style={{ border: "1px solid #e8e6df", borderTop: "none", borderRadius: "0 0 14px 14px", overflow: "hidden" }}>
        {exercises.map((ex, i) => (
          <ExRow
            key={i} ex={ex} gender={gender}
            idx={i} total={exercises.length}
            onOpen={(localIdx) => onOpen(globalOffset + localIdx)}
          />
        ))}
      </div>
    </div>
  );
}

// ==================== DAY DETAIL ====================
function DayDetail({ day, block, gender, completed, onToggle, onBack, feelingData, onSaveFeeling, sessionNotes, onSaveNote }) {
  const [instructionsOpen, setInstructionsOpen] = useState(true);
  const [activeExIdx, setActiveExIdx] = useState(null);
  const [showCheckin, setShowCheckin] = useState(() => !feelingData[day.day]);
  const [sessionStart, setSessionStart] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [noteText, setNoteText] = useState(() => (sessionNotes && sessionNotes[day.day]) || '');

  // Start timer after check-in completes
  useEffect(() => {
    if (!showCheckin && !sessionStart) {
      setSessionStart(Date.now());
    }
  }, [showCheckin]);

  // Tick every second
  useEffect(() => {
    if (!sessionStart) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - sessionStart) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionStart]);

  const formatElapsed = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  // Flatten all exercises across A, B, C with section tags for nav
  const allExercises = [
    ...day.a.map(ex => ({ ex, section: 'a' })),
    ...day.b.map(ex => ({ ex, section: 'b' })),
    ...cooldown.map(ex => ({ ex, section: 'c' })),
  ];

  if (showCheckin) return (
    <FeelingCheckIn
      dayNum={day.day}
      onComplete={(scores) => {
        if (scores) onSaveFeeling(day.day, scores);
        setShowCheckin(false);
      }}
    />
  );

  if (activeExIdx !== null) {
    return (
      <ExerciseDetailView
        allExercises={allExercises}
        startIdx={activeExIdx}
        gender={gender}
        onClose={() => setActiveExIdx(null)}
        dayNum={day.day}
      />
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <button onClick={onBack} style={{
        ...S.mono, fontSize: 12, fontWeight: 500, color: "#0d7377", background: "none",
        border: "none", cursor: "pointer", padding: 0, marginBottom: 24,
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <span style={{ fontSize: 16 }}>←</span> {block.name}
      </button>

      <div style={{ marginBottom: 28, paddingBottom: 24, borderBottom: "1px solid #e8e6df" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ ...S.serif, fontSize: 48, fontWeight: 400, color: "#1a1d23", lineHeight: 1 }}>
              {String(day.day).padStart(2, '0')}
            </span>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 600, color: "#1a1d23", margin: 0 }}>Day {day.day}</h2>
              <div style={{ ...S.mono, fontSize: 12, fontWeight: 500, color: block.color, marginTop: 2 }}>{day.focus}</div>
            </div>
          </div>
          {sessionStart && (
            <div style={{ textAlign: "right" }}>
              <div style={{ ...S.mono, fontSize: 22, fontWeight: 700, color: "#1a1d23", lineHeight: 1 }}>
                {formatElapsed(elapsed)}
              </div>
              <div style={{ ...S.mono, fontSize: 9, color: "#9ca3af", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4 }}>
                In session
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MENTOR'S VOICE */}
      <MentorNote dayNum={day.day} />

      {/* COLLAPSIBLE INSTRUCTIONS */}
      <div style={{
        marginBottom: 28, borderRadius: 12, border: "1px solid #e8e6df",
        overflow: "hidden", background: "#fdfcfb",
      }}>
        <button
          onClick={() => setInstructionsOpen(o => !o)}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 18px", background: "none", border: "none", cursor: "pointer",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 15 }}>📋</span>
            <span style={{ ...S.mono, fontSize: 11, fontWeight: 600, color: "#4b5563", letterSpacing: 1, textTransform: "uppercase" }}>How this session works</span>
          </div>
          <span style={{ ...S.mono, fontSize: 12, color: "#9ca3af", transition: "transform 0.2s", display: "inline-block", transform: instructionsOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
        </button>
        {instructionsOpen && (
          <div style={{ padding: "0 18px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { letter: "A", color: "#0d7377", label: "Movement Prep", instruction: `Complete all ${day.aR} rounds of Section A before moving on. Go through every exercise once, then repeat from the top.` },
              { letter: "B", color: "#1a1d23", label: "Strength", instruction: `Complete all ${day.bR} rounds of Section B the same way — one pass through every exercise, then restart. This is your main training block.` },
              { letter: "C", color: "#b45309", label: "Cooldown", instruction: "Work through each cooldown exercise once, in order. Hold positions, breathe slow. You're done after this." },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 8, background: s.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  ...S.mono, fontSize: 11, fontWeight: 700, color: "#fff", flexShrink: 0, marginTop: 1,
                }}>{s.letter}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1d23", marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>{s.instruction}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 4, paddingTop: 12, borderTop: "1px solid #e8e6df" }}>
              <div style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.6 }}>
                Tap any exercise to see the demo video and step through the session one exercise at a time.
              </div>
            </div>
          </div>
        )}
      </div>

      <SectionBlock type="a" exercises={day.a} rounds={day.aR} gender={gender} globalOffset={0} onOpen={setActiveExIdx} />
      <SectionBlock type="b" exercises={day.b} rounds={day.bR} gender={gender} globalOffset={day.a.length} onOpen={setActiveExIdx} />
      <SectionBlock type="c" exercises={cooldown} rounds={0} gender={gender} globalOffset={day.a.length + day.b.length} onOpen={setActiveExIdx} />

      <div style={{ borderTop: "1px solid #e8e6df", marginTop: 32, paddingTop: 24 }}>
        <button onClick={() => {
          onToggle(day.day, elapsed);
        }} style={{
          width: "100%", padding: "16px 0", borderRadius: 14, border: "none", cursor: "pointer",
          fontSize: 15, fontWeight: 600, transition: "all 0.2s",
          background: completed ? "#047857" : "#1a1d23", color: "#fff",
        }}>
          {completed ? '✓ Session Complete' : elapsed > 0 ? `Mark Complete · ${formatElapsed(elapsed)}` : 'Mark Session Complete'}
        </button>
        {completed && (
          <p style={{ ...S.mono, fontSize: 11, color: "#9ca3af", textAlign: "center", marginTop: 12, marginBottom: 0 }}>
            Tap again to unmark if needed
          </p>
        )}
      </div>

      {/* SESSION NOTES */}
      <div style={{ marginTop: 24, paddingBottom: 48 }}>
        <div style={{ marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <label style={{ ...S.mono, fontSize: 11, fontWeight: 600, color: "#4b5563", letterSpacing: 1, textTransform: "uppercase" }}>
            Session Notes
          </label>
          {noteText && noteText !== (sessionNotes && sessionNotes[day.day]) && (
            <span style={{ ...S.mono, fontSize: 10, color: "#d97706" }}>unsaved</span>
          )}
          {noteText && noteText === (sessionNotes && sessionNotes[day.day]) && (
            <span style={{ ...S.mono, fontSize: 10, color: "#047857" }}>saved ✓</span>
          )}
        </div>
        <textarea
          value={noteText}
          onChange={e => setNoteText(e.target.value)}
          onBlur={() => { if (onSaveNote) onSaveNote(day.day, noteText); }}
          placeholder="How did it feel? What was heavy, what was easy. Notes for next time."
          rows={4}
          style={{
            width: "100%", boxSizing: "border-box",
            padding: "14px 16px", borderRadius: 12,
            border: "1px solid #e8e6df", background: "#fdfcfb",
            fontSize: 14, color: "#1a1d23", lineHeight: 1.6,
            resize: "vertical", fontFamily: "inherit",
            outline: "none", transition: "border-color 0.15s",
          }}
          onFocus={e => { e.target.style.borderColor = block.color; }}
          onBlurCapture={e => { e.target.style.borderColor = "#e8e6df"; }}
        />
        {noteText.trim() && (
          <button
            onClick={() => { if (onSaveNote) onSaveNote(day.day, noteText); }}
            style={{
              marginTop: 10, padding: "10px 20px", borderRadius: 10, border: "none",
              background: block.color, color: "#fff",
              ...S.mono, fontSize: 12, fontWeight: 600, cursor: "pointer",
              letterSpacing: 0.5,
            }}
          >
            Save Note
          </button>
        )}
      </div>
    </div>
  );
}

// ==================== HERO JOURNEY SCREENS ====================

const ORACLE_DATA = [
  {
    block: 0,
    eyebrow: "The Call to Adventure",
    heading: "Every hero's journey begins with a single step across the threshold.",
    body: "You're about to start Block 1. The work here is foundational — not glamorous, not heavy, not impressive to anyone watching. Squat. Hinge. Push. Pull. Joint prep before every session. Breathing after. This is where you build the floor your strength will stand on. Most people skip this part. You won't.",
    cta: "I'm ready. Let's begin.",
    color: "#0F766E",
  },
  {
    block: 1,
    eyebrow: "The Road of Trials",
    heading: "You didn't survive Block 1 to repeat it.",
    body: "Block 2 is where the demand rises. Split squats. Goblet squats. Single-leg work. Overhead pressing. These movements ask more of your stability, your control, your focus. They're harder because you've earned the right to do them. Somewhere in the next 12 sessions, you'll catch yourself moving differently outside the gym. That's not luck. That's adaptation.",
    cta: "I've earned this. Continue.",
    color: "#B45309",
  },
  {
    block: 2,
    eyebrow: "The Return",
    heading: "The hero comes home changed.",
    body: "Block 3 is where you take ownership of what you've built. Rear foot elevated split squats. Front squats. Loaded single-leg work at tempos that demand real control. These aren't beginner exercises — they're the movements your body earned through 24 sessions of preparation. You finish this program more capable than when you started. Not because of volume. Because of competence.",
    cta: "Let's finish this.",
    color: "#047857",
  },
];

// ==================== MISSED SESSION RECOVERY ====================
function MissedSessionScreen({ daysMissed, nextDay, onContinue }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  const messages = [
    { threshold: 30, heading: "Welcome back.", body: "A month away. That's real life. The program doesn't judge — it just waits. Your body remembers more than you think." },
    { threshold: 14, heading: "You came back.", body: "Two weeks off. The work you did before this didn't disappear. Strength has a long memory. Pick up where you left off." },
    { threshold: 7,  heading: "The road's still here.", body: `${daysMissed} days since your last session. That's fine. The only wrong move is closing this app without starting.` },
    { threshold: 0,  heading: "It's been a few days.", body: "Life got in the way. It always does. You're here now — that's the only thing that counts." },
  ];

  const msg = messages.find(m => daysMissed >= m.threshold) || messages[messages.length - 1];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200, background: "#0c0d0f",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24,
      opacity: visible ? 1 : 0, transition: "opacity 0.5s ease",
    }}>
      <div style={{ maxWidth: 400, width: "100%", textAlign: "center" }}>
        {/* Days away badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "#1a1d23", borderRadius: 20, padding: "8px 18px",
          marginBottom: 32,
        }}>
          <span style={{ fontSize: 18 }}>⏱</span>
          <span style={{ ...S.mono, fontSize: 12, color: "#6b7280" }}>
            {daysMissed} day{daysMissed !== 1 ? 's' : ''} since last session
          </span>
        </div>

        <h2 style={{ ...S.serif, fontSize: 36, color: "#f8f7f4", margin: "0 0 16px", fontWeight: 400, lineHeight: 1.2 }}>
          {msg.heading}
        </h2>
        <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.8, margin: "0 0 48px" }}>
          {msg.body}
        </p>

        <button
          onClick={onContinue}
          style={{
            width: "100%", padding: "18px 0", background: "#0d7377", color: "#fff",
            border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600,
            cursor: "pointer", marginBottom: 12,
          }}
        >
          Continue to Day {nextDay} →
        </button>
        <div style={{ ...S.mono, fontSize: 11, color: "#374151" }}>
          No penalty. No reset. Just the next session.
        </div>
      </div>
    </div>
  );
}

function OracleScreen({ blockIdx, onContinue }) {
  const d = ORACLE_DATA[blockIdx];
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 28px",
    }}>
      <div style={{
        maxWidth: 520, width: "100%", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.7s ease",
      }}>
        <div style={{ ...S.mono, fontSize: 10, letterSpacing: 3, color: d.color, textTransform: "uppercase", marginBottom: 24 }}>
          {d.eyebrow}
        </div>
        <h2 style={{ ...S.serif, fontSize: "clamp(26px, 5vw, 38px)", color: "#f8f7f4", lineHeight: 1.25, margin: "0 0 28px", fontWeight: 400 }}>
          {d.heading}
        </h2>
        <p style={{ fontSize: 16, color: "#9ca3af", lineHeight: 1.85, margin: "0 0 48px" }}>
          {d.body}
        </p>
        <button
          onClick={onContinue}
          style={{
            padding: "16px 40px", background: d.color, color: "#fff",
            border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
          }}
        >{d.cta}</button>
      </div>
    </div>
  );
}

function CallAnsweredScreen({ onContinue }) {
  const [visible, setVisible] = useState(false);
  const [heroGoal, setHeroGoal] = useState('');
  const [step, setStep] = useState(0); // 0 = call answered, 1 = hero name

  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  if (step === 0) return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 28px",
    }}>
      <div style={{
        maxWidth: 480, width: "100%", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.8s ease",
      }}>
        <div style={{ fontSize: 48, marginBottom: 32 }}>⚔️</div>
        <h2 style={{ ...S.serif, fontSize: "clamp(28px, 6vw, 42px)", color: "#f8f7f4", lineHeight: 1.2, margin: "0 0 20px", fontWeight: 400 }}>
          Most people who download programs never start.
        </h2>
        <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.8, margin: "0 0 48px" }}>
          You just did.
        </p>
        <button
          onClick={() => setStep(1)}
          style={{
            padding: "16px 44px", background: "#0d7377", color: "#fff",
            border: "none", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer",
          }}
        >Begin</button>
      </div>
    </div>
  );

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 28px",
    }}>
      <div style={{ maxWidth: 480, width: "100%", textAlign: "center" }}>
        <div style={{ ...S.mono, fontSize: 10, letterSpacing: 3, color: "#0d9488", textTransform: "uppercase", marginBottom: 24 }}>
          One question
        </div>
        <h2 style={{ ...S.serif, fontSize: "clamp(22px, 4vw, 32px)", color: "#f8f7f4", lineHeight: 1.3, margin: "0 0 32px", fontWeight: 400 }}>
          What do you want to be able to do when this is over?
        </h2>
        <textarea
          value={heroGoal}
          onChange={e => setHeroGoal(e.target.value)}
          placeholder="Pick up my kid without my back hurting. Run without my knees aching. Feel strong again..."
          style={{
            width: "100%", padding: "16px", borderRadius: 12, border: "1px solid #2a2d35",
            background: "#15161a", color: "#f8f7f4", fontSize: 15, lineHeight: 1.6,
            resize: "none", height: 110, boxSizing: "border-box", outline: "none",
            fontFamily: "'Outfit', sans-serif",
          }}
        />
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <button
            onClick={() => onContinue('')}
            style={{
              flex: 1, padding: "14px 0", background: "transparent", color: "#4b5563",
              border: "1px solid #2a2d35", borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: "pointer",
            }}
          >Skip</button>
          <button
            onClick={() => onContinue(heroGoal)}
            style={{
              flex: 2, padding: "14px 0", background: "#0d7377", color: "#fff",
              border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
            }}
          >Remember this →</button>
        </div>
      </div>
    </div>
  );
}

function TheReturnScreen({ blockIdx, stats, onContinue, isFinal }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);
  const block = blocks[blockIdx];
  const nextBlock = blocks[blockIdx + 1];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 28px", overflowY: "auto",
    }}>
      <div style={{
        maxWidth: 520, width: "100%", textAlign: "center",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.7s ease",
      }}>
        <div style={{ fontSize: 52, marginBottom: 24 }}>{isFinal ? "🏆" : "⚡"}</div>
        <div style={{ ...S.mono, fontSize: 10, letterSpacing: 3, color: block.color, textTransform: "uppercase", marginBottom: 16 }}>
          {isFinal ? "Program Complete" : `${block.name} Complete`}
        </div>
        <h2 style={{ ...S.serif, fontSize: "clamp(26px, 5vw, 38px)", color: "#f8f7f4", lineHeight: 1.2, margin: "0 0 24px", fontWeight: 400 }}>
          {isFinal ? "You finished what you started." : "Threshold crossed."}
        </h2>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1,
          background: "#1a1d23", borderRadius: 14, overflow: "hidden", marginBottom: 32,
        }}>
          {[
            { n: stats.sessions, l: "Sessions" },
            { n: stats.exercises, l: "Exercises" },
            { n: stats.days + "d", l: "Elapsed" },
          ].map((s, i) => (
            <div key={i} style={{ padding: "20px 12px", background: "#0e0f12", textAlign: "center" }}>
              <div style={{ ...S.serif, fontSize: 32, color: "#f8f7f4", lineHeight: 1 }}>{s.n}</div>
              <div style={{ ...S.mono, fontSize: 10, color: "#4b5563", marginTop: 6, textTransform: "uppercase", letterSpacing: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {isFinal ? (
          <p style={{ fontSize: 15, color: "#9ca3af", lineHeight: 1.85, margin: "0 0 40px", fontStyle: "italic" }}>
            "The privilege of a lifetime is being who you are." — Joseph Campbell
          </p>
        ) : (
          <p style={{ fontSize: 15, color: "#9ca3af", lineHeight: 1.85, margin: "0 0 40px" }}>
            {nextBlock ? `Next: ${nextBlock.name}. ${ORACLE_DATA[blockIdx + 1]?.heading}` : ''}
          </p>
        )}

        <button
          onClick={onContinue}
          style={{
            width: "100%", padding: "16px 0", background: isFinal ? "#047857" : block.color,
            color: "#fff", border: "none", borderRadius: 12,
            fontSize: 15, fontWeight: 600, cursor: "pointer",
          }}
        >{isFinal ? "See your journey" : `Cross the threshold →`}</button>
      </div>
    </div>
  );
}

function TheBoonScreen({ heroGoal, onDone }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 28px", overflowY: "auto",
    }}>
      <div style={{
        maxWidth: 520, width: "100%",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.7s ease",
      }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🌿</div>
          <div style={{ ...S.mono, fontSize: 10, letterSpacing: 3, color: "#0d9488", textTransform: "uppercase", marginBottom: 16 }}>Beyond the 100</div>
          <h2 style={{ ...S.serif, fontSize: "clamp(24px, 5vw, 36px)", color: "#f8f7f4", lineHeight: 1.25, margin: "0 0 16px", fontWeight: 400 }}>
            The hero doesn't stop moving.
          </h2>
          {heroGoal && (
            <div style={{
              padding: "16px 20px", background: "#0d7377" + "22", border: "1px solid #0d7377" + "44",
              borderRadius: 12, marginBottom: 20,
            }}>
              <div style={{ ...S.mono, fontSize: 10, color: "#0d9488", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>You said you wanted to:</div>
              <div style={{ ...S.serif, fontSize: 18, color: "#f8f7f4", fontStyle: "italic", lineHeight: 1.4 }}>"{heroGoal}"</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 10 }}>How does that feel now?</div>
            </div>
          )}
          <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.8, margin: 0 }}>
            You built something real. Here's where to take it next.
          </p>
        </div>

        {/* Conversion CTAs */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>

          {/* Performance Lab */}
          <a
            href="https://activehealthchicago.janeapp.com/locations/active-health-performance-lab/book#/staff_member/1/treatment/13"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block", padding: "22px 24px",
              background: "#0d7377", borderRadius: 14,
              textDecoration: "none", transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            <div style={{ ...S.mono, fontSize: 10, color: "#5eead4", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Train in person</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#f8f7f4", marginBottom: 6 }}>Book the Performance Lab</div>
            <div style={{ fontSize: 13, color: "#99f6e4", lineHeight: 1.6 }}>
              90-minute comprehensive assessment. Find out exactly where your body is — and what to build next.
            </div>
            <div style={{ ...S.mono, fontSize: 12, color: "#5eead4", marginTop: 12 }}>Active Health Performance Lab, Northbrook →</div>
          </a>

          {/* MTI Community */}
          <a
            href="https://www.movetoimprove.co/100days"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block", padding: "22px 24px",
              background: "#0e0f12", border: "1px solid #1e2028", borderRadius: 14,
              textDecoration: "none", transition: "border-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#0d7377"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#1e2028"}
          >
            <div style={{ ...S.mono, fontSize: 10, color: "#0d9488", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Keep moving</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#f8f7f4", marginBottom: 6 }}>Continue with Move to Improve</div>
            <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>
              NYM, the Daily Standard, and the full MTI system. Built to keep what you just earned.
            </div>
            <div style={{ ...S.mono, fontSize: 12, color: "#0d9488", marginTop: 12 }}>movetoimprove.co →</div>
          </a>
        </div>

        <button
          onClick={onDone}
          style={{
            width: "100%", padding: "14px 0", background: "transparent", color: "#4b5563",
            border: "1px solid #1e2028", borderRadius: 12, fontSize: 13, fontWeight: 500,
            cursor: "pointer", marginTop: 8, ...S.mono, letterSpacing: 0.5,
          }}
        >Back to the app</button>
      </div>
    </div>
  );
}

function ShadowPrompt({ dayNum, onSave, onSkip }) {
  const [entry, setEntry] = useState('');
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(12,13,15,0.88)", zIndex: 150,
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      backdropFilter: "blur(8px)",
    }}>
      <div style={{
        width: "100%", maxWidth: 560, background: "#111216",
        borderRadius: "20px 20px 0 0", padding: "28px 24px 40px",
        border: "1px solid #1e2028", borderBottom: "none",
      }}>
        <div style={{ ...S.mono, fontSize: 10, letterSpacing: 2, color: "#4b5563", textTransform: "uppercase", marginBottom: 12 }}>
          The Shadow · Day {dayNum}
        </div>
        <div style={{ fontSize: 17, color: "#f8f7f4", marginBottom: 20, lineHeight: 1.4 }}>
          What tried to get in the way today?
        </div>
        <textarea
          value={entry}
          onChange={e => setEntry(e.target.value)}
          placeholder="Tired. Didn't want to. Work was brutal. Left knee felt off..."
          autoFocus
          style={{
            width: "100%", padding: "14px", borderRadius: 10, border: "1px solid #2a2d35",
            background: "#0e0f12", color: "#e5e7eb", fontSize: 14, lineHeight: 1.6,
            resize: "none", height: 90, boxSizing: "border-box", outline: "none",
            fontFamily: "'Outfit', sans-serif",
          }}
        />
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button onClick={onSkip} style={{
            flex: 1, padding: "13px 0", background: "transparent", color: "#4b5563",
            border: "1px solid #2a2d35", borderRadius: 10, fontSize: 14, cursor: "pointer",
          }}>Skip</button>
          <button onClick={() => onSave(entry)} style={{
            flex: 2, padding: "13px 0", background: "#1a1d23", color: "#f8f7f4",
            border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer",
          }}>Save it</button>
        </div>
      </div>
    </div>
  );
}

function TransformationLog({ completed, shadowEntries, feelingData, sessionDurations, sessionNotes, heroGoal, daysElapsed, onClose }) {
  const allDays = [];
  for (const b of blocks) for (const w of b.weeks) for (const d of w.days) allDays.push({ ...d, blockColor: b.color, blockName: b.name });
  const completedDays = allDays.filter(d => completed[d.day]).sort((a, b) => a.day - b.day);
  const totalSecs = Object.values(sessionDurations).reduce((a, b) => a + b, 0);
  const totalMins = Math.round(totalSecs / 60);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#0c0d0f", zIndex: 180,
      overflowY: "auto", padding: "0 0 80px",
    }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "32px 24px" }}>
        <button onClick={onClose} style={{
          ...S.mono, fontSize: 12, color: "#0d9488", background: "none", border: "none",
          cursor: "pointer", padding: 0, marginBottom: 32,
          display: "flex", alignItems: "center", gap: 6,
        }}>← Back</button>

        <div style={{ ...S.mono, fontSize: 10, letterSpacing: 3, color: "#0d9488", textTransform: "uppercase", marginBottom: 12 }}>Your Journey</div>
        <h2 style={{ ...S.serif, fontSize: 32, color: "#f8f7f4", margin: "0 0 8px", fontWeight: 400 }}>The Transformation Log</h2>

        {heroGoal && (
          <div style={{
            padding: "14px 18px", background: "#0d7377" + "18", border: "1px solid #0d7377" + "33",
            borderRadius: 12, marginBottom: 32, marginTop: 16,
          }}>
            <div style={{ ...S.mono, fontSize: 10, color: "#0d9488", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>Your goal</div>
            <div style={{ ...S.serif, fontSize: 17, color: "#f8f7f4", fontStyle: "italic" }}>"{heroGoal}"</div>
          </div>
        )}

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 36 }}>
          {[
            { n: completedDays.length, l: "Sessions done" },
            { n: Math.round((completedDays.length / 36) * 100) + "%", l: "Complete" },
            { n: totalMins > 0 ? `${totalMins}m` : daysElapsed + "d", l: totalMins > 0 ? "Time invested" : "On this journey" },
          ].map((s, i) => (
            <div key={i} style={{ padding: "16px 12px", background: "#0e0f12", border: "1px solid #1e2028", borderRadius: 12, textAlign: "center" }}>
              <div style={{ ...S.serif, fontSize: 26, color: "#f8f7f4", lineHeight: 1 }}>{s.n}</div>
              <div style={{ ...S.mono, fontSize: 10, color: "#4b5563", marginTop: 6, textTransform: "uppercase", letterSpacing: 1 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 2, background: "#1a1d23" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {completedDays.map((d, i) => {
              const shadow = shadowEntries[d.day];
              const mentorNote = MENTOR_NOTES[d.day];
              const feeling = feelingData[d.day];
              const duration = sessionDurations[d.day];
              const note = sessionNotes && sessionNotes[d.day];
              const durationStr = duration ? `${Math.round(duration/60)}m` : null;
              const feelingEmojis = feeling ? [
                ['⚡','⚡⚡','⚡⚡⚡'][feeling.energy - 1],
                ['😌','😬','😣'][feeling.soreness - 1],
                ['😑','🙂','🔥'][feeling.motivation - 1],
              ] : null;
              return (
                <div key={d.day} style={{ display: "flex", gap: 20, paddingBottom: 24, position: "relative" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                    background: d.blockColor, display: "flex", alignItems: "center",
                    justifyContent: "center", ...S.mono, fontSize: 11, fontWeight: 700,
                    color: "#fff", position: "relative", zIndex: 1,
                  }}>{d.day}</div>
                  <div style={{ paddingTop: 8, flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#f8f7f4" }}>{d.focus}</div>
                      {feelingEmojis && (
                        <div style={{ ...S.mono, fontSize: 13, letterSpacing: 2 }}>
                          {feelingEmojis.join(' ')}
                        </div>
                      )}
                      {durationStr && (
                        <div style={{ ...S.mono, fontSize: 10, color: "#4b5563", marginLeft: "auto" }}>
                          {durationStr}
                        </div>
                      )}
                    </div>
                    <div style={{ ...S.mono, fontSize: 11, color: "#4b5563", marginTop: 2 }}>{d.blockName}</div>
                    {shadow && (
                      <div style={{
                        marginTop: 8, padding: "10px 14px", background: "#15161a",
                        borderRadius: 8, border: "1px solid #1e2028",
                        fontSize: 13, color: "#6b7280", lineHeight: 1.5, fontStyle: "italic",
                      }}>"{shadow}"</div>
                    )}
                    {note && note.trim() && (
                      <div style={{
                        marginTop: 8, padding: "10px 14px", background: "#0f1318",
                        borderRadius: 8, border: "1px solid #1e2028",
                        fontSize: 13, color: "#9ca3af", lineHeight: 1.6,
                      }}>
                        <span style={{ ...S.mono, fontSize: 9, color: "#4b5563", letterSpacing: 1, textTransform: "uppercase", display: "block", marginBottom: 4 }}>Note</span>
                        {note}
                      </div>
                    )}
                    {mentorNote && i === completedDays.length - 1 && (
                      <div style={{
                        marginTop: 8, padding: "10px 14px", background: "#0d7377" + "18",
                        borderRadius: 8, border: "1px solid #0d7377" + "33",
                        fontSize: 13, color: "#9ca3af", lineHeight: 1.5,
                      }}>{mentorNote.body}</div>
                    )}
                  </div>
                </div>
              );
            })}
            {completedDays.length === 0 && (
              <div style={{ paddingLeft: 60, paddingTop: 8, fontSize: 14, color: "#4b5563" }}>
                Your story starts with the first session.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


function DayCard({ day, completed, onClick, blockColor }) {
  const preview = day.b.slice(0, 2).map(e => e.name).join(" · ");
  return (
    <div onClick={onClick} style={{
      position: "relative", padding: "18px 20px", background: completed ? "#f0fdf4" : "#fff",
      border: `1px solid ${completed ? "#bbf7d0" : "#e8e6df"}`, borderRadius: 14,
      cursor: "pointer", transition: "all 0.2s",
    }}
    onMouseEnter={e => { if(!completed) e.currentTarget.style.borderColor = blockColor; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = completed ? "#bbf7d0" : "#e8e6df"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {completed && (
        <div style={{
          position: "absolute", top: 14, right: 14, width: 22, height: 22,
          background: "#047857", borderRadius: "50%", display: "flex", alignItems: "center",
          justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700,
        }}>✓</div>
      )}
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
        <span style={{ ...S.serif, fontSize: 32, color: blockColor, lineHeight: 1 }}>
          {String(day.day).padStart(2, '0')}
        </span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1d23" }}>{day.focus}</div>
          <div style={{ ...S.mono, fontSize: 11, color: "#9ca3af" }}>{day.a.length + day.b.length + 5} exercises</div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.4 }}>{preview}</div>
    </div>
  );
}

// ==================== BLOCK VIEW ====================
// ==================== ROAD OF TRIALS MAP ====================
function RoadOfTrials({ block, completedDays, onDayClick }) {
  const allDays = block.weeks.flatMap(w => w.days);
  const completedCount = allDays.filter(d => completedDays[d.day]).length;
  const nextIncomplete = allDays.find(d => !completedDays[d.day]);

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      {/* Block header */}
      <div style={{ marginBottom: 36 }}>
        <div style={{ ...S.mono, fontSize: 11, fontWeight: 600, letterSpacing: 1.5, color: block.color, textTransform: "uppercase", marginBottom: 6 }}>
          {block.theme}
        </div>
        <h2 style={{ ...S.serif, fontSize: 32, fontWeight: 400, color: "#1a1d23", margin: "0 0 8px", lineHeight: 1.2 }}>
          {block.name}
        </h2>
        <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7, maxWidth: 420, margin: "0 0 16px" }}>
          {block.narrative}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 4, background: "#e8e6df", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 2, transition: "width 0.6s ease",
              background: `linear-gradient(90deg, ${block.color}, ${block.color}aa)`,
              width: `${(completedCount / allDays.length) * 100}%`,
            }} />
          </div>
          <span style={{ ...S.mono, fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" }}>
            {completedCount} / {allDays.length}
          </span>
        </div>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative", paddingLeft: 32 }}>
        {/* Vertical spine */}
        <div style={{
          position: "absolute", left: 15, top: 8, bottom: 8,
          width: 2, background: `linear-gradient(to bottom, ${block.color}60, #e8e6df)`,
          borderRadius: 2,
        }} />

        {block.weeks.map((week, wi) => {
          const weekDays = week.days;
          return (
            <div key={wi}>
              {/* Week label */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, marginTop: wi === 0 ? 0 : 28 }}>
                <div style={{
                  position: "absolute", left: 7, width: 18, height: 18, borderRadius: "50%",
                  background: "#faf9f6", border: `2px solid ${block.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: block.color + "80" }} />
                </div>
                <div style={{ paddingLeft: 16 }}>
                  <span style={{ ...S.mono, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: block.color, textTransform: "uppercase" }}>
                    {week.label}
                  </span>
                  <span style={{ ...S.mono, fontSize: 10, color: "#9ca3af", marginLeft: 10 }}>{week.sub}</span>
                </div>
              </div>

              {/* Sessions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {weekDays.map((day) => {
                  const completed = !!completedDays[day.day];
                  const isNext = nextIncomplete?.day === day.day;
                  const dayIdx = allDays.findIndex(d => d.day === day.day);
                  const isLocked = !completed && !isNext && !allDays.slice(0, dayIdx).every(d => completedDays[d.day]);
                  return (
                    <div key={day.day} style={{ display: "flex", alignItems: "center", gap: 0, position: "relative" }}>
                      {/* Dot on spine */}
                      <div style={{
                        position: "absolute", left: -24, width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
                        background: completed ? block.color : isNext ? "#fff" : "#faf9f6",
                        border: `2px solid ${completed ? block.color : isNext ? block.color : "#d1d5db"}`,
                        zIndex: 1,
                        boxShadow: isNext ? `0 0 0 3px ${block.color}20` : "none",
                      }} />
                      {/* Card */}
                      <div
                        onClick={() => onDayClick(day)}
                        style={{
                          flex: 1, display: "flex", alignItems: "center", gap: 14,
                          padding: "14px 16px", borderRadius: 12, cursor: "pointer",
                          background: completed ? "#f0fdf4" : isNext ? "#fff" : "#faf9f6",
                          border: `1.5px solid ${completed ? block.color + "50" : isNext ? block.color : "#e8e6df"}`,
                          boxShadow: isNext ? `0 2px 16px rgba(0,0,0,0.07)` : "none",
                          opacity: isLocked ? 0.45 : 1,
                          transition: "transform 0.12s, box-shadow 0.12s",
                        }}
                        onMouseEnter={e => { if (!isLocked) { e.currentTarget.style.transform = "translateX(3px)"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.09)"; }}}
                        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = isNext ? "0 2px 16px rgba(0,0,0,0.07)" : "none"; }}
                      >
                        {/* Day number */}
                        <div style={{
                          width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                          background: completed ? block.color : isNext ? block.color + "15" : "#f0efe9",
                          display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                        }}>
                          {completed
                            ? <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>✓</span>
                            : <span style={{ ...S.serif, fontSize: 13, color: isNext ? block.color : "#9ca3af" }}>{String(day.day).padStart(2,'0')}</span>
                          }
                          {isNext && (
                            <div style={{
                              position: "absolute", inset: -5, borderRadius: "50%",
                              border: `1.5px solid ${block.color}`,
                              animation: "trailPulse 2s ease-in-out infinite",
                            }} />
                          )}
                        </div>
                        {/* Text */}
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{
                            fontSize: 14, fontWeight: 600,
                            color: completed ? "#047857" : isNext ? "#1a1d23" : "#6b7280",
                          }}>{day.focus}</div>
                          <div style={{ ...S.mono, fontSize: 10, color: "#9ca3af", marginTop: 2 }}>
                            {completed ? "Complete · " : isNext ? "Up next · " : ""}{day.a.length + day.b.length + 5} exercises
                          </div>
                        </div>
                        {!isLocked && <span style={{ color: "#d1d5db", fontSize: 16, flexShrink: 0 }}>›</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <style>{`@keyframes trailPulse { 0%,100%{transform:scale(1);opacity:.5} 50%{transform:scale(1.2);opacity:.15} }`}</style>
    </div>
  );
}

function BlockView({ block, completedDays, onDayClick }) {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <RoadOfTrials block={block} completedDays={completedDays} onDayClick={onDayClick} />
    </div>
  );
}

// ==================== LANDING PAGE ====================
function Landing({ onEnter, onDemo }) {
  const pricingRef = useRef(null);
  const journeyRef = useRef(null);
  const howRef    = useRef(null);
  const whoRef    = useRef(null);

  const scrollTo = (ref) => (e) => { e.preventDefault(); ref.current?.scrollIntoView({ behavior: 'smooth' }); };

  const journeySteps = [
    { num: "01", title: "The Call to Adventure", sub: "Days 1–30 · 12 Sessions", body: "You've been meaning to do this for years. Maybe you started a dozen programs and dropped off by week three. Maybe your body has been sending signals you keep ignoring. This is the threshold. Block 1 strips everything back to the patterns that matter: squat, hinge, push, pull. Bodyweight and light dumbbells. Every session opens with joint prep, closes with breathing and mobility. No complexity. Just consistency. You build the floor your strength will stand on.", color: "#0F766E" },
    { num: "02", title: "Apotheosis", sub: "Days 31–60 · 12 Sessions", body: "You didn't survive Block 1 to repeat it. Block 2 is where the demands rise and your capacity rises with them. Split squats. Goblet squats. Single-leg RDLs. Overhead pressing. These movements ask more of your stability, your control, your focus. They're harder because you earned the right to do them. Somewhere in this block, you'll catch yourself moving differently outside the gym. Picking something up without thinking about it. Standing from a deep squat like it's nothing. That's not luck. That's adaptation.", color: "#B45309" },
    { num: "03", title: "Freedom to Live", sub: "Days 61–100 · 12 Sessions", body: "The hero comes home changed. Block 3 is where you take ownership of what you've built. Rear foot elevated split squats. Front squats. Loaded single-leg work at tempos that demand real control. These aren't beginner exercises. They're the movements your body earned through 24 sessions of progressive preparation. You finish this program more capable than when you started. Not because of volume. Because of competence. This is physical autonomy: the freedom to live in a body you trust.", color: "#047857" },
  ];

  // Sample session preview data for the "real session" section
  const sampleSession = {
    day: 1, focus: "Squat Pull",
    a: [
      { name: "Hip CARs", rx: "3× ea" },
      { name: "Shoulder CARs", rx: "3× ea" },
      { name: "Banded Pull-Aparts", rx: "8×" },
      { name: "McGill Curl Up", rx: "8×" },
      { name: "Glute Bridge", rx: "8×" },
    ],
    b: [
      { name: "Chair Squat", rx: "12×" },
      { name: "Single Arm DB Row", rx: "8×" },
    ],
    c: [
      { name: "Cat Cow", rx: "3 min" },
      { name: "Supine Belly Breathing", rx: "5 min" },
      { name: "Hip Flexor Stretch", rx: "60s / side" },
    ],
    aR: 3, bR: 3,
  };

  return (
    <div style={{ ...S.root, background: "#0c0d0f", color: "#e5e7eb", overflowX: "hidden" }}>
      <style>{S.fonts}{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(30px,-20px) scale(1.05); } }
        .fade-up  { animation: fadeUp 0.7s ease both; }
        .fade-up-d1 { animation: fadeUp 0.7s ease 0.12s both; }
        .fade-up-d2 { animation: fadeUp 0.7s ease 0.24s both; }
        .fade-up-d3 { animation: fadeUp 0.7s ease 0.36s both; }
        .lp-btn { transition: all 0.2s; }
        .lp-btn:hover { transform: translateY(-2px); opacity: 0.92; }
        .nav-link { color: #6b7280; font-size: 13px; text-decoration: none; transition: color 0.15s; }
        .nav-link:hover { color: #f8f7f4; }
        .stat-pill { display: flex; flex-direction: column; align-items: center; padding: 18px 28px; }
        .sample-row { display: flex; align-items: center; justify-content: space-between; padding: 11px 16px; border-bottom: 1px solid #1e2028; }
        .sample-row:last-child { border-bottom: none; }
      `}</style>

      {/* ── STICKY NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(12,13,15,0.88)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid #1a1d23",
      }}>
        <div style={{
          maxWidth: 780, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between", height: 56,
        }}>
          <span style={{ ...S.serif, fontSize: 16, fontStyle: "italic", color: "#f8f7f4" }}>100 Days</span>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            <a href="#who"     onClick={scrollTo(whoRef)}     className="nav-link">Who It's For</a>
            <a href="#journey" onClick={scrollTo(journeyRef)} className="nav-link">The Program</a>
            <a href="#how"     onClick={scrollTo(howRef)}     className="nav-link">How It Works</a>
            <a href="#pricing" onClick={scrollTo(pricingRef)} className="nav-link lp-btn" style={{
              color: "#fff", background: "#0d7377", padding: "7px 18px",
              borderRadius: 8, fontWeight: 600,
            }}>Get Access</a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{
        minHeight: "92vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "80px 24px 60px", position: "relative",
      }}>
        <div style={{
          position: "absolute", top: "15%", left: "25%", width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(13,115,119,0.10) 0%, transparent 70%)",
          animation: "drift 22s ease-in-out infinite", pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 640 }}>
          <div className="fade-up" style={{ ...S.mono, fontSize: 11, letterSpacing: 3, color: "#0d9488", textTransform: "uppercase", marginBottom: 24 }}>
            Active Health Spine & Sport
          </div>
          <h1 className="fade-up-d1" style={{ ...S.serif, fontSize: "clamp(44px, 8vw, 82px)", fontWeight: 400, lineHeight: 1.04, color: "#f8f7f4", margin: 0 }}>
            100 Days to<br />Physical Mastery
          </h1>
          <p className="fade-up-d2" style={{ fontSize: 17, color: "#9ca3af", marginTop: 22, lineHeight: 1.75, maxWidth: 520, margin: "22px auto 0" }}>
            12 weeks. 36 sessions. A complete strength and mobility system designed by a sports clinician — video for every exercise, a progression that earns its difficulty, a structure built to last.
          </p>
          <div className="fade-up-d3" style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
            <button className="lp-btn" onClick={scrollTo(pricingRef)} style={{
              padding: "14px 38px", background: "#0d7377", color: "#fff", border: "none",
              borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
            }}>Get Access — $49</button>
            <button className="lp-btn" onClick={onDemo} style={{
              padding: "14px 38px", background: "transparent", color: "#9ca3af",
              border: "1px solid #2a2d35", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
            }}>Try Day 1 free →</button>
          </div>
        </div>
      </div>

      {/* ── STAT BAR ── */}
      <div style={{ borderTop: "1px solid #1a1d23", borderBottom: "1px solid #1a1d23", background: "#0e0f12" }}>
        <div style={{
          maxWidth: 680, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
        }}>
          {[
            { n: "36", l: "Sessions" },
            { n: "88", l: "Video demos" },
            { n: "12", l: "Weeks" },
            { n: "1", l: "Hero" },
          ].map((s, i) => (
            <div key={i} className="stat-pill" style={{
              borderRight: i < 3 ? "1px solid #1a1d23" : "none",
            }}>
              <span style={{ ...S.serif, fontSize: 34, color: "#f8f7f4", lineHeight: 1 }}>{s.n}</span>
              <span style={{ ...S.mono, fontSize: 10, color: "#6b7280", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 6 }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHO THIS IS FOR ── */}
      <div ref={whoRef} id="who" style={{ maxWidth: 640, margin: "0 auto", padding: "80px 24px 60px" }}>
        <div style={{ ...S.mono, fontSize: 11, letterSpacing: 2, color: "#0d9488", textTransform: "uppercase", marginBottom: 14 }}>Who this is for</div>
        <p style={{ ...S.serif, fontSize: 28, color: "#f8f7f4", lineHeight: 1.45, fontStyle: "italic", margin: "0 0 20px" }}>
          You've tried the 30-day challenges. You've saved the YouTube playlists you never finished. You've downloaded apps with 200 exercises and no plan.
        </p>
        <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.85, margin: 0 }}>
          This isn't another workout. It's a system — written by a sports clinician who has spent 11 years figuring out why people break down, plateau, and quit. Every session is pre-built. Every movement is on video. The progression isn't random; it's clinical. Block 1 builds the foundation. Block 2 raises the demand. Block 3 is where you own it. You show up. The program does the rest.
        </p>
      </div>

      {/* ── THE HERO'S JOURNEY ── */}
      <div ref={journeyRef} id="journey" style={{ borderTop: "1px solid #1a1d23", padding: "72px 24px 80px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ ...S.mono, fontSize: 11, letterSpacing: 2, color: "#0d9488", textTransform: "uppercase", marginBottom: 14 }}>The Hero's Journey</div>
          <h2 style={{ ...S.serif, fontSize: 36, color: "#f8f7f4", margin: "0 0 12px", lineHeight: 1.2 }}>Three blocks. Three thresholds.</h2>
          <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.75, marginBottom: 52, maxWidth: 540 }}>
            Joseph Campbell mapped every hero's journey as a cycle: departure, transformation, return. Physical change follows the same arc.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {journeySteps.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 28 }}>
                <div style={{ flexShrink: 0, width: 3, background: `linear-gradient(to bottom, ${step.color}, transparent)`, borderRadius: 2, marginTop: 4 }} />
                <div>
                  <div style={{ ...S.mono, fontSize: 10, fontWeight: 600, letterSpacing: 2, color: step.color, textTransform: "uppercase", marginBottom: 8 }}>Block {step.num}</div>
                  <h3 style={{ ...S.serif, fontSize: 26, color: "#f8f7f4", margin: "0 0 4px" }}>{step.title}</h3>
                  <div style={{ ...S.mono, fontSize: 11, color: "#4b5563", marginBottom: 14 }}>{step.sub}</div>
                  <p style={{ fontSize: 14, color: "#9ca3af", lineHeight: 1.85, margin: 0 }}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── REAL SESSION PREVIEW ── */}
      <div style={{ borderTop: "1px solid #1a1d23", padding: "72px 24px", background: "#0a0b0d" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ ...S.mono, fontSize: 11, letterSpacing: 2, color: "#0d9488", textTransform: "uppercase", marginBottom: 14 }}>Real session, real structure</div>
          <h2 style={{ ...S.serif, fontSize: 32, color: "#f8f7f4", margin: "0 0 10px" }}>This is what Day 1 looks like.</h2>
          <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.75, marginBottom: 36 }}>
            Every session follows the same A / B / C structure. This is exactly what you'll see when you open Day 1 — nothing hidden, nothing vague.
          </p>

          {/* Session card mockup */}
          <div style={{ borderRadius: 16, border: "1px solid #1e2028", overflow: "hidden", background: "#111216" }}>
            {/* Card header */}
            <div style={{ padding: "18px 20px", borderBottom: "1px solid #1e2028", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ ...S.serif, fontSize: 40, color: "#f8f7f4", lineHeight: 1 }}>01</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#f8f7f4" }}>Day 1</div>
                <div style={{ ...S.mono, fontSize: 11, color: "#0d9488", marginTop: 2 }}>Squat Pull · Block 1</div>
              </div>
            </div>

            {/* Section A */}
            <div style={{ borderBottom: "1px solid #1e2028" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#0d7377" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ ...S.mono, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>A</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Movement Prep</span>
                </div>
                <span style={{ ...S.mono, fontSize: 10, color: "rgba(255,255,255,0.6)" }}>3 Rounds</span>
              </div>
              {sampleSession.a.map((ex, i) => (
                <div key={i} className="sample-row" style={{ background: "#111216" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...S.mono, fontSize: 10, color: "#4b5563", width: 16, textAlign: "center" }}>{i+1}</span>
                    <span style={{ fontSize: 13, color: "#e5e7eb" }}>{ex.name}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...S.mono, fontSize: 11, color: "#6b7280", background: "#1a1d23", padding: "3px 8px", borderRadius: 5 }}>{ex.rx}</span>
                    <span style={{ ...S.mono, fontSize: 10, color: "#0d9488" }}>▶</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Section B */}
            <div style={{ borderBottom: "1px solid #1e2028" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#1a1d23" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ ...S.mono, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.5)" }}>B</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Strength</span>
                </div>
                <span style={{ ...S.mono, fontSize: 10, color: "rgba(255,255,255,0.5)" }}>3 Rounds</span>
              </div>
              {sampleSession.b.map((ex, i) => (
                <div key={i} className="sample-row" style={{ background: "#111216" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...S.mono, fontSize: 10, color: "#4b5563", width: 16, textAlign: "center" }}>{i+1}</span>
                    <span style={{ fontSize: 13, color: "#e5e7eb" }}>{ex.name}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...S.mono, fontSize: 11, color: "#6b7280", background: "#1a1d23", padding: "3px 8px", borderRadius: 5 }}>{ex.rx}</span>
                    <span style={{ ...S.mono, fontSize: 10, color: "#0d9488" }}>▶</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Section C */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#92400e" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ ...S.mono, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>C</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>Cooldown</span>
                </div>
                <span style={{ ...S.mono, fontSize: 10, color: "rgba(255,255,255,0.6)" }}>Recovery</span>
              </div>
              {sampleSession.c.map((ex, i) => (
                <div key={i} className="sample-row" style={{ background: "#111216", borderBottom: i < sampleSession.c.length - 1 ? "1px solid #1e2028" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ ...S.mono, fontSize: 10, color: "#4b5563", width: 16, textAlign: "center" }}>{i+1}</span>
                    <span style={{ fontSize: 13, color: "#e5e7eb" }}>{ex.name}</span>
                  </div>
                  <span style={{ ...S.mono, fontSize: 11, color: "#6b7280", background: "#1a1d23", padding: "3px 8px", borderRadius: 5 }}>{ex.rx}</span>
                </div>
              ))}
            </div>
          </div>
          <p style={{ ...S.mono, fontSize: 11, color: "#4b5563", textAlign: "center", marginTop: 14 }}>
            Tap any exercise inside the app to open a full demo video + prev/next navigation.
          </p>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div ref={howRef} id="how" style={{ borderTop: "1px solid #1a1d23", padding: "72px 24px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ ...S.mono, fontSize: 11, letterSpacing: 2, color: "#0d9488", textTransform: "uppercase", marginBottom: 14 }}>How it works</div>
          <h2 style={{ ...S.serif, fontSize: 32, color: "#f8f7f4", margin: "0 0 48px" }}>Open. Follow. Close. Repeat.</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {[
              { n: "01", t: "Open the day", d: "Pick your block, tap the session. Every exercise is listed in order — no searching, no guessing what's next." },
              { n: "02", t: "Follow the structure", d: "Section A preps your joints. Section B is your training block. Section C brings you down. The architecture is the same every session — you don't have to think about it." },
              { n: "03", t: "Watch any demo", d: "Tap an exercise to pull up a full video — male or female, your choice. Prev/next arrows let you move through the session without leaving the demo view." },
              { n: "04", t: "Mark it complete", d: "One tap. Your progress bar updates. Come back next session and pick up exactly where you left off." },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                <div style={{
                  ...S.mono, fontSize: 12, fontWeight: 700, color: "#0d9488",
                  width: 36, flexShrink: 0, paddingTop: 2,
                }}>{s.n}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#f8f7f4", marginBottom: 6 }}>{s.t}</div>
                  <div style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.75 }}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PRICING ── */}
      <div ref={pricingRef} id="pricing" style={{ borderTop: "1px solid #1a1d23", padding: "80px 24px", background: "#0a0b0d" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>

          {/* Try Day 1 banner */}
          <div style={{
            padding: "20px 24px", marginBottom: 40,
            background: "#0d7377" + "12", border: "1px solid #0d7377" + "40",
            borderRadius: 14, display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 20, flexWrap: "wrap",
          }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#f8f7f4", marginBottom: 4 }}>
                Not sure yet? Try Day 1 free.
              </div>
              <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.5 }}>
                No account. No card. Full experience — cue cards, demos, rest timer.
              </div>
            </div>
            <button onClick={onDemo} style={{
              padding: "12px 28px", background: "transparent", color: "#0d9488",
              border: "1px solid #0d7377", borderRadius: 10, fontSize: 14,
              fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0,
            }}>Try Day 1 →</button>
          </div>

          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ ...S.mono, fontSize: 11, letterSpacing: 2, color: "#0d9488", textTransform: "uppercase", marginBottom: 14 }}>Pricing</div>
            <h2 style={{ ...S.serif, fontSize: 36, color: "#f8f7f4", margin: "0 0 10px" }}>One price. Lifetime access.</h2>
            <p style={{ fontSize: 14, color: "#6b7280", margin: 0 }}>No subscription. No monthly fees. Buy it once, use it forever.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>

            {/* Standalone */}
            <div style={{ border: "2px solid #0d7377", borderRadius: 18, padding: "36px 28px", position: "relative", background: "#0e1415" }}>
              <div style={{
                position: "absolute", top: -12, left: 24, ...S.mono,
                fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: "#fff",
                background: "#0d7377", padding: "5px 14px", borderRadius: 20, textTransform: "uppercase",
              }}>Standard</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#f8f7f4", marginBottom: 4 }}>Standalone</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 24 }}>
                <span style={{ ...S.serif, fontSize: 52, color: "#f8f7f4", lineHeight: 1 }}>$49</span>
                <span style={{ ...S.mono, fontSize: 12, color: "#6b7280" }}>one-time</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                {["Full 100-day program", "All 88 video demos (male + female)", "Day-by-day web app", "Progress tracking", "Lifetime access"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#9ca3af" }}>
                    <span style={{ color: "#0d9488", fontWeight: 700, fontSize: 15 }}>✓</span> {item}
                  </div>
                ))}
              </div>
              <a href={STRIPE_STANDALONE} target="_blank" rel="noopener noreferrer" className="lp-btn" style={{
                display: "block", width: "100%", padding: "15px 0", background: "#0d7377", color: "#fff",
                border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
                textDecoration: "none", textAlign: "center", boxSizing: "border-box",
              }}>Get Started →</a>
            </div>

            {/* Move to Improve */}
            <div style={{ border: "1px solid #1e2028", borderRadius: 18, padding: "36px 28px", background: "#0e0f12" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#f8f7f4", marginBottom: 4 }}>Move to Improve Member</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 24 }}>
                <span style={{ ...S.serif, fontSize: 52, color: "#f8f7f4", lineHeight: 1 }}>$29</span>
                <span style={{ ...S.mono, fontSize: 12, color: "#6b7280" }}>one-time</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                {["Everything in Standalone", "$20 member discount", "Any active Move to Improve tier qualifies", "Same lifetime access"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#9ca3af" }}>
                    <span style={{ color: "#0d9488", fontWeight: 700, fontSize: 15 }}>✓</span> {item}
                  </div>
                ))}
              </div>
              <a href={STRIPE_MEMBER} target="_blank" rel="noopener noreferrer" className="lp-btn" style={{
                display: "block", width: "100%", padding: "15px 0", background: "#1e2028", color: "#f8f7f4",
                border: "1px solid #2a2d35", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer",
                textDecoration: "none", textAlign: "center", boxSizing: "border-box",
              }}>Get Member Price</a>
              <p style={{ ...S.mono, fontSize: 10, color: "#4b5563", textAlign: "center", marginTop: 14, marginBottom: 0 }}>
                Active on any tier? You qualify.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ borderTop: "1px solid #1a1d23", padding: "48px 24px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div
            style={{ ...S.serif, fontSize: 20, color: "#f8f7f4", fontStyle: "italic", cursor: "default", userSelect: "none" }}
            onClick={(() => {
              let clicks = 0, timer;
              return () => {
                clicks++;
                clearTimeout(timer);
                if (clicks >= 3) { clicks = 0; onEnter(); }
                else { timer = setTimeout(() => { clicks = 0; }, 600); }
              };
            })()}
          >Small moves. Big freedom.</div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { label: "Who It's For", ref: whoRef },
              { label: "The Program", ref: journeyRef },
              { label: "How It Works", ref: howRef },
              { label: "Pricing", ref: pricingRef },
            ].map((l, i) => (
              <a key={i} href="#" onClick={scrollTo(l.ref)} className="nav-link" style={{ fontSize: 12 }}>{l.label}</a>
            ))}
          </div>
          <div style={{ ...S.mono, fontSize: 11, color: "#374151" }}>
            Dr. Damir Simunac ·{" "}
            <a href="https://www.activehealthchicago.com" style={{ color: "#4b5563", textDecoration: "none" }}>
              activehealthchicago.com
            </a>
            {" "}· © {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== APP ====================
export default function App() {
  const isPreview = typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'true';

  const load = (key, fallback) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
  const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

  const [view, setView]           = useState(isPreview ? 'app' : 'landing');
  const [demo, setDemo]           = useState(false);
  const [cBlock, setCBlock]       = useState(0);
  const [cDay, setCDay]           = useState(null);
  const [gender, setGender]       = useState('male');
  const [completed, setCompleted] = useState(() => load('100days_progress', {}));
  const [heroGoal, setHeroGoal]   = useState(() => load('100days_herogoal', ''));
  const [callDone, setCallDone]   = useState(() => load('100days_calldone', false));
  const [oracleSeen, setOracleSeen] = useState(() => load('100days_oracle', {}));
  const [shadowEntries, setShadowEntries] = useState(() => load('100days_shadow', {}));
  const [feelingData, setFeelingData]         = useState(() => load('100days_feeling', {}));
  const [sessionDurations, setSessionDurations] = useState(() => load('100days_durations', {}));
  const [sessionNotes, setSessionNotes]         = useState(() => load('100days_notes', {}));
  const [startDate]               = useState(() => load('100days_startdate', null) || (() => { const d = new Date().toISOString(); save('100days_startdate', d); return d; })());

  // Overlay state
  const [showOracle, setShowOracle]   = useState(null); // blockIdx
  const [showReturn, setShowReturn]   = useState(null); // blockIdx
  const [showBoon, setShowBoon]       = useState(false);
  const [showShadow, setShowShadow]   = useState(null); // dayNum
  const [showLog, setShowLog]         = useState(false);

  const total = 36;
  const done = Object.keys(completed).length;
  const pct = Math.round((done / total) * 100);
  const daysElapsed = Math.max(1, Math.round((Date.now() - new Date(startDate).getTime()) / 86400000));

  // Streak: count consecutive weeks with at least 3 sessions
  const streak = (() => {
    const allDays = blocks.flatMap(b => b.weeks.flatMap(w => w.days));
    const completedNums = new Set(Object.keys(completed).map(Number));
    let count = 0;
    for (const b of blocks) {
      for (const w of b.weeks) {
        const weekDone = w.days.filter(d => completedNums.has(d.day)).length;
        if (weekDone >= 3) count++;
        else if (weekDone === 0 && count > 0) break; // gap — stop counting
      }
    }
    return count;
  })();

  // Missed session recovery
  const daysMissed = daysElapsed - done;
  const nextIncompleteDay = (() => {
    for (const b of blocks) for (const w of b.weeks) for (const d of w.days) if (!completed[d.day]) return d.day;
    return null;
  })();
  const [showRecovery, setShowRecovery] = useState(() => {
    if (done === 0) return false; // never started
    try { return !sessionStorage.getItem('100days_recovery_seen') && daysMissed >= 5; } catch { return false; }
  });

  useEffect(() => { save('100days_progress', completed); }, [completed]);
  useEffect(() => { save('100days_shadow', shadowEntries); }, [shadowEntries]);
  useEffect(() => { save('100days_feeling', feelingData); }, [feelingData]);
  useEffect(() => { save('100days_durations', sessionDurations); }, [sessionDurations]);
  useEffect(() => { save('100days_notes', sessionNotes); }, [sessionNotes]);

  const saveFeeling = (dayNum, scores) => setFeelingData(p => ({ ...p, [dayNum]: scores }));
  const saveNote = (dayNum, text) => setSessionNotes(p => ({ ...p, [dayNum]: text }));

  const toggle = (d, elapsed) => {
    setCompleted(p => { const n = { ...p }; if (n[d]) delete n[d]; else n[d] = true; return n; });
    if (elapsed) setSessionDurations(p => ({ ...p, [d]: elapsed }));
    if (!completed[d]) setTimeout(() => setShowShadow(d), 400);
  };

  const findDay = (num) => {
    for (const b of blocks) for (const w of b.weeks) for (const d of w.days) if (d.day === num) return { day: d, block: b };
    return null;
  };

  // Check if a block is fully complete
  const blockComplete = (blockIdx) => {
    const b = blocks[blockIdx];
    return b.weeks.every(w => w.days.every(d => !!completed[d.day]));
  };

  // Block session counts for return screen
  const blockStats = (blockIdx) => {
    const b = blocks[blockIdx];
    const sessions = b.weeks.flatMap(w => w.days).filter(d => !!completed[d.day]).length;
    const exercises = b.weeks.flatMap(w => w.days).filter(d => !!completed[d.day])
      .reduce((sum, d) => sum + d.a.length + d.b.length + 5, 0);
    return { sessions, exercises, days: daysElapsed };
  };

  // When entering app, check for oracle trigger
  const enterBlock = (idx) => {
    setCBlock(idx);
    setCDay(null);
    if (!oracleSeen[idx]) {
      setShowOracle(idx);
      const updated = { ...oracleSeen, [idx]: true };
      setOracleSeen(updated);
      save('100days_oracle', updated);
    }
  };

  if (view === 'landing') return <Landing onEnter={() => setView('app')} onDemo={() => { setDemo(true); setView('app'); }} />;

  // Screens layered over the app
  if (showRecovery && !demo) return <MissedSessionScreen
    daysMissed={daysMissed}
    nextDay={nextIncompleteDay}
    onContinue={() => {
      try { sessionStorage.setItem('100days_recovery_seen', '1'); } catch {}
      setShowRecovery(false);
    }}
  />;

  if (!callDone && !demo) return <CallAnsweredScreen onContinue={(goal) => {
    setHeroGoal(goal);
    save('100days_herogoal', goal);
    setCallDone(true);
    save('100days_calldone', true);
    // Trigger block 0 oracle after call answered
    if (!oracleSeen[0]) {
      setShowOracle(0);
      const updated = { ...oracleSeen, 0: true };
      setOracleSeen(updated);
      save('100days_oracle', updated);
    }
  }} />;

  if (showOracle !== null && !demo) return <OracleScreen blockIdx={showOracle} onContinue={() => setShowOracle(null)} />;

  if (showReturn !== null) {
    const isFinal = showReturn === 2;
    return <TheReturnScreen
      blockIdx={showReturn}
      stats={blockStats(showReturn)}
      isFinal={isFinal}
      onContinue={() => {
        setShowReturn(null);
        if (isFinal) setShowBoon(true);
        else enterBlock(showReturn + 1);
      }}
    />;
  }

  if (showBoon) return <TheBoonScreen heroGoal={heroGoal} onDone={() => setShowBoon(false)} />;
  if (showLog) return <TransformationLog completed={completed} shadowEntries={shadowEntries} feelingData={feelingData} sessionDurations={sessionDurations} sessionNotes={sessionNotes} heroGoal={heroGoal} daysElapsed={daysElapsed} onClose={() => setShowLog(false)} />;

  const block = blocks[cBlock];

  return (
    <div style={{ ...S.root, minHeight: "100vh", background: "#faf9f6" }}>
      <style>{S.fonts}</style>

      {/* Shadow prompt overlay */}
      {showShadow && (
        <ShadowPrompt
          dayNum={showShadow}
          onSave={(text) => {
            if (text.trim()) setShadowEntries(p => ({ ...p, [showShadow]: text.trim() }));
            const dayInfo = findDay(showShadow);
            if (dayInfo) {
              const bIdx = blocks.findIndex(b => b.id === dayInfo.block.id);
              const newCompleted = { ...completed, [showShadow]: true };
              if (bIdx >= 0 && blocks[bIdx].weeks.every(w => w.days.every(d => !!newCompleted[d.day]))) {
                setShowShadow(null);
                setTimeout(() => setShowReturn(bIdx), 200);
                return;
              }
            }
            setShowShadow(null);
          }}
          onSkip={() => {
            const dayInfo = findDay(showShadow);
            if (dayInfo) {
              const bIdx = blocks.findIndex(b => b.id === dayInfo.block.id);
              const newCompleted = { ...completed, [showShadow]: true };
              if (bIdx >= 0 && blocks[bIdx].weeks.every(w => w.days.every(d => !!newCompleted[d.day]))) {
                setShowShadow(null);
                setTimeout(() => setShowReturn(bIdx), 200);
                return;
              }
            }
            setShowShadow(null);
          }}
        />
      )}

      {/* HEADER */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50, background: "rgba(250,249,246,0.92)",
        backdropFilter: "blur(12px)", borderBottom: "1px solid #e8e6df",
      }}>
        <div style={{
          maxWidth: 800, margin: "0 auto", padding: "12px 20px",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
          flexWrap: "wrap",
        }}>
          <button onClick={() => setView('landing')} style={{
            ...S.serif, fontSize: 16, fontStyle: "italic", color: "#0d7377",
            background: "none", border: "none", cursor: "pointer", padding: 0, flexShrink: 0,
          }}>100 Days</button>

          {/* Streak badge */}
          {streak > 0 && (
            <div style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "#fef3c7", border: "1px solid #fcd34d",
              borderRadius: 20, padding: "4px 12px", flexShrink: 0,
            }}>
              <span style={{ fontSize: 13 }}>🔥</span>
              <span style={{ ...S.mono, fontSize: 10, fontWeight: 700, color: "#92400e" }}>
                {streak} week{streak !== 1 ? 's' : ''}
              </span>
            </div>
          )}

          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
            <div style={{ display: "flex", gap: 2, background: "#f0efe9", borderRadius: 8, padding: 3 }}>
              {blocks.map((b, i) => (
                <button key={i} onClick={() => enterBlock(i)} style={{
                  ...S.mono, fontSize: 11, fontWeight: 500, padding: "6px 14px", borderRadius: 6,
                  border: "none", cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap",
                  background: cBlock === i ? "#fff" : "transparent",
                  color: cBlock === i ? "#1a1d23" : "#9ca3af",
                  boxShadow: cBlock === i ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                }}>Block {b.id}</button>
              ))}
            </div>

            <div style={{ display: "flex", background: "#f0efe9", borderRadius: 8, padding: 3 }}>
              {['male', 'female'].map(g => (
                <button key={g} onClick={() => setGender(g)} style={{
                  ...S.mono, fontSize: 11, fontWeight: 500, padding: "6px 14px", borderRadius: 6,
                  border: "none", cursor: "pointer", transition: "all 0.15s",
                  background: gender === g ? "#fff" : "transparent",
                  color: gender === g ? "#1a1d23" : "#9ca3af",
                  boxShadow: gender === g ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                }}>{g === 'male' ? 'Male' : 'Female'}</button>
              ))}
            </div>

            <button onClick={() => setShowLog(true)} style={{
              ...S.mono, fontSize: 11, fontWeight: 500, padding: "6px 12px", borderRadius: 8,
              background: "#f0efe9", border: "none", cursor: "pointer", color: "#6b7280",
            }}>📜</button>
          </div>
        </div>

        {/* PROGRESS BAR */}
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px 12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ ...S.mono, fontSize: 10, fontWeight: 500, color: "#9ca3af", letterSpacing: 1, textTransform: "uppercase" }}>Progress</span>
            <span style={{ ...S.mono, fontSize: 11, fontWeight: 600, color: "#0d7377" }}>{done}/{total}</span>
          </div>
          <div style={{ height: 3, background: "#e8e6df", borderRadius: 2, overflow: "hidden" }}>
            <div style={{
              height: "100%", background: "linear-gradient(90deg, #0d7377, #14b8a6)",
              borderRadius: 2, transition: "width 0.5s ease", width: `${pct}%`,
            }} />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "32px 20px 80px" }}>
        {cDay ? (() => {
          const f = findDay(cDay);
          if (!f) return null;
          // Demo mode: only Day 1 is accessible
          if (demo && f.day.day !== 1) return (
            <div style={{ maxWidth: 480, margin: "0 auto", textAlign: "center", paddingTop: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 20 }}>🔒</div>
              <h2 style={{ ...S.serif, fontSize: 28, color: "#1a1d23", margin: "0 0 12px", fontWeight: 400 }}>
                Day {f.day.day} is waiting.
              </h2>
              <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.7, margin: "0 0 32px" }}>
                You've seen what Day 1 can do. All 36 sessions, 88 video demos, weight tracking, and your full hero's journey unlock with one purchase.
              </p>
              <a href={STRIPE_STANDALONE} target="_blank" rel="noopener noreferrer" style={{
                display: "block", padding: "16px 0", background: "#1a1d23", color: "#fff",
                borderRadius: 12, fontSize: 15, fontWeight: 600, textDecoration: "none",
                marginBottom: 12,
              }}>Get Full Access — $49 →</a>
              <a href={STRIPE_MEMBER} target="_blank" rel="noopener noreferrer" style={{
                display: "block", padding: "14px 0", background: "transparent", color: "#0d7377",
                borderRadius: 12, fontSize: 14, fontWeight: 600, textDecoration: "none",
                border: "1px solid #0d7377",
              }}>Move to Improve Member? $49 →</a>
              <button onClick={() => setCDay(null)} style={{
                marginTop: 20, background: "none", border: "none", cursor: "pointer",
                ...S.mono, fontSize: 12, color: "#9ca3af",
              }}>← Back to Day 1</button>
            </div>
          );
          return <DayDetail day={f.day} block={f.block} gender={gender} completed={!!completed[cDay]} onToggle={toggle} onBack={() => setCDay(null)} feelingData={feelingData} onSaveFeeling={saveFeeling} sessionNotes={sessionNotes} onSaveNote={saveNote} />;
        })() : (
          <BlockView block={block} completedDays={completed} onDayClick={(d) => setCDay(d.day)} />
        )}
      </div>

      {/* Demo mode banner */}
      {demo && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
          background: "#1a1d23", borderTop: "1px solid #2a2d35",
          padding: "14px 20px", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 16, flexWrap: "wrap",
        }}>
          <div style={{ fontSize: 13, color: "#9ca3af" }}>
            <span style={{ color: "#f8f7f4", fontWeight: 600 }}>Preview mode</span> · Day 1 only
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={() => { setDemo(false); setView('landing'); setCDay(null); }} style={{
              ...S.mono, fontSize: 11, color: "#6b7280", background: "none",
              border: "none", cursor: "pointer", padding: 0,
            }}>← Back</button>
            <a href={STRIPE_STANDALONE} target="_blank" rel="noopener noreferrer" style={{
              padding: "9px 20px", background: "#0d7377", color: "#fff",
              borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: "none",
            }}>Unlock all 36 sessions →</a>
          </div>
        </div>
      )}
    </div>
  );
}
